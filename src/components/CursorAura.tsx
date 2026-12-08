import React, { useEffect, useRef } from 'react';

interface FieldParticle {
  homeX: number;
  homeY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  baseLength: number;
  baseThickness: number;
  ringBias: number;
  phase: number;
  baseAlpha: number;
  hueWeight: number; // 0..1 determines crimson vs neutral accent
}

function lerpAngle(current: number, target: number, t: number): number {
  const diff = Math.atan2(Math.sin(target - current), Math.cos(target - current));
  return current + diff * t;
}

export function CursorAura() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointer = window.matchMedia('(pointer: fine)');
    if (reducedMotion.matches || !finePointer.matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let particles: FieldParticle[] = [];

    const buildField = () => {
      // Stratified jittered grid so particles feel organically distributed with zero clumping
      const spacing = width < 768 ? 96 : 84;
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;
      const next: FieldParticle[] = [];

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const homeX = (c + 0.15 + Math.random() * 0.7) * spacing;
          const homeY = (r + 0.15 + Math.random() * 0.7) * spacing;
          next.push({
            homeX,
            homeY,
            x: homeX,
            y: homeY,
            vx: 0,
            vy: 0,
            angle: Math.random() * Math.PI * 2,
            baseLength: 4 + Math.random() * 4.5,
            baseThickness: 1.5 + Math.random() * 0.9,
            ringBias: (Math.random() - 0.5) * 34,
            phase: Math.random() * Math.PI * 2,
            baseAlpha: 0.14 + Math.random() * 0.16,
            hueWeight: Math.random(),
          });
        }
      }
      particles = next;
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildField();
    };

    resize();
    window.addEventListener('resize', resize);

    const target = { x: width * 0.5, y: height * 0.5 };
    const magnet = { x: width * 0.5, y: height * 0.5 };
    let magnetActive = false;
    let magnetStrength = 0;
    let clickPulse = 0;
    let hoveringInteractive = false;
    let isLightSurface = false;
    let time = 0;
    let rafId = 0;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      if (!magnetActive) {
        magnet.x = e.clientX;
        magnet.y = e.clientY;
      }
      target.x = e.clientX;
      target.y = e.clientY;
      magnetActive = true;

      const el = e.target as HTMLElement | null;
      hoveringInteractive = Boolean(
        el?.closest('a, button, [role="button"], input, textarea, select')
      );
      isLightSurface = Boolean(el?.closest('[class*="bg-[#F4F2EE]"]'));
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      clickPulse = 1;
    };

    const onMouseLeave = () => {
      magnetActive = false;
      hoveringInteractive = false;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    const drawCapsule = (
      x: number,
      y: number,
      angle: number,
      length: number,
      thickness: number,
      color: string,
      alpha: number
    ) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      const r = thickness * 0.5;
      ctx.beginPath();
      ctx.roundRect(-length * 0.5, -r, length, thickness, r);
      ctx.fill();
      ctx.restore();
    };

    const animate = () => {
      time += 0.016;
      ctx.clearRect(0, 0, width, height);

      magnet.x += (target.x - magnet.x) * 0.13;
      magnet.y += (target.y - magnet.y) * 0.13;

      magnetStrength += ((magnetActive ? 1 : 0) - magnetStrength) * 0.08;
      clickPulse *= 0.88;

      const magnetRadius = 230;
      const baseRingRadius = (hoveringInteractive ? 68 : 96) + clickPulse * 46;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Gentle organic ambient float around each particle's home anchor
        const ambientX = p.homeX + Math.sin(time * 0.85 + p.phase) * 9;
        const ambientY = p.homeY + Math.cos(time * 0.72 + p.phase * 1.3) * 9;

        const dxHomeToMagnet = ambientX - magnet.x;
        const dyHomeToMagnet = ambientY - magnet.y;
        const distFromMagnet = Math.hypot(dxHomeToMagnet, dyHomeToMagnet);

        let destX = ambientX;
        let destY = ambientY;
        let targetAngle = Math.sin(time * 0.6 + p.phase) * 0.45 + p.phase * 0.25;
        let ringInfluence = 0;

        if (magnetStrength > 0.01 && distFromMagnet < magnetRadius) {
          // Smooth falloff inside the magnetic capture zone
          const proximity = 1 - distFromMagnet / magnetRadius;
          ringInfluence = Math.pow(proximity, 0.75) * magnetStrength;

          const radialAngle = Math.atan2(dyHomeToMagnet, dxHomeToMagnet);

          // Organic Antigravity wave modulation along the orbital ring
          const wave =
            Math.sin(radialAngle * 4 + time * 1.55) * 13 +
            Math.cos(radialAngle * 3 - time * 1.15) * 8;
          const swirlOffset = Math.sin(time * 0.9 + p.phase) * 0.12;
          const orbitalAngle = radialAngle + swirlOffset;
          const targetR = baseRingRadius + p.ringBias * 0.55 + wave;

          const ringX = magnet.x + Math.cos(orbitalAngle) * targetR;
          const ringY = magnet.y + Math.sin(orbitalAngle) * targetR;

          destX = ambientX + (ringX - ambientX) * ringInfluence;
          destY = ambientY + (ringY - ambientY) * ringInfluence;

          // Capsules snap radially to point toward/from the cursor like iron filings
          targetAngle = radialAngle;
        }

        // Damped spring integration
        const spring = 0.068;
        const damping = 0.82;
        p.vx = (p.vx + (destX - p.x) * spring) * damping;
        p.vy = (p.vy + (destY - p.y) * spring) * damping;
        p.x += p.vx;
        p.y += p.vy;

        p.angle = lerpAngle(p.angle, targetAngle, 0.14 + ringInfluence * 0.18);

        // Conic color band around the cursor + adaptive contrast for light/dark sections
        const angleAroundCursor = Math.atan2(p.y - magnet.y, p.x - magnet.x);
        const conicBand = (Math.sin(angleAroundCursor * 2 - time * 1.2) + 1) * 0.5;

        let color: string;
        if (ringInfluence > 0.22) {
          if (conicBand > 0.55 || p.hueWeight > 0.62) {
            color = p.hueWeight > 0.8 ? '#FF3B47' : '#DC1422';
          } else if (conicBand > 0.25) {
            color = '#E61C2A';
          } else {
            color = isLightSurface ? '#27272A' : '#E4E4E7';
          }
        } else {
          color =
            p.hueWeight > 0.72
              ? '#DC1422'
              : isLightSurface
                ? '#52525B'
                : '#71717A';
        }

        const velocity = Math.hypot(p.vx, p.vy);
        const capsuleLen =
          p.baseLength * (1 + ringInfluence * 0.65) + Math.min(velocity * 0.45, 7);
        const capsuleThick = p.baseThickness * (1 + ringInfluence * 0.25);
        const alpha = Math.min(
          0.9,
          p.baseAlpha + ringInfluence * (hoveringInteractive ? 0.48 : 0.66)
        );

        drawCapsule(p.x, p.y, p.angle, capsuleLen, capsuleThick, color, alpha);
      }

      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-[45] pointer-events-none"
    />
  );
}
