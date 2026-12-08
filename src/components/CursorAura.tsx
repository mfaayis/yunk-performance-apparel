import React, { useEffect, useRef } from 'react';

interface Particle {
  angle: number;
  baseRadius: number;
  radiusOffset: number;
  speed: number;
  length: number;
  thickness: number;
  alpha: number;
  color: string;
  phase: number;
  wobbleAmp: number;
}

const PALETTE = ['#DC1422', '#E61C2A', '#FF3B47', '#A1A1AA', '#71717A'];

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

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const count = 84;
    const particles: Particle[] = Array.from({ length: count }, (_, i) => {
      const ringProgress = i / count;
      const baseRadius = 26 + Math.pow(Math.random(), 0.75) * 110;
      return {
        angle: ringProgress * Math.PI * 2 + (Math.random() - 0.5) * 0.35,
        baseRadius,
        radiusOffset: 0,
        speed: (0.004 + Math.random() * 0.008) * (i % 2 === 0 ? 1 : -0.65),
        length: 3.5 + Math.random() * 6.5,
        thickness: 1.3 + Math.random() * 1.1,
        alpha: 0.24 + Math.random() * 0.58,
        color: PALETTE[i % PALETTE.length],
        phase: Math.random() * Math.PI * 2,
        wobbleAmp: 4 + Math.random() * 10,
      };
    });

    const target = { x: width / 2, y: height / 2 };
    const smooth = { x: width / 2, y: height / 2 };
    const prevSmooth = { x: width / 2, y: height / 2 };
    let visibility = 0;
    let targetVisibility = 0;
    let hoveringInteractive = false;
    let hoverScale = 1;
    let rafId = 0;
    let time = 0;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      if (targetVisibility === 0) {
        smooth.x = e.clientX;
        smooth.y = e.clientY;
        prevSmooth.x = e.clientX;
        prevSmooth.y = e.clientY;
      }
      target.x = e.clientX;
      target.y = e.clientY;
      targetVisibility = 1;

      const el = e.target as HTMLElement | null;
      hoveringInteractive = Boolean(
        el?.closest('a, button, [role="button"], input, textarea, select')
      );
    };

    const onMouseLeave = () => {
      targetVisibility = 0;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    const draw = () => {
      time += 0.016;
      ctx.clearRect(0, 0, width, height);

      visibility += (targetVisibility - visibility) * 0.1;
      smooth.x += (target.x - smooth.x) * 0.14;
      smooth.y += (target.y - smooth.y) * 0.14;

      const vx = smooth.x - prevSmooth.x;
      const vy = smooth.y - prevSmooth.y;
      const speed = Math.min(Math.hypot(vx, vy), 40);
      prevSmooth.x = smooth.x;
      prevSmooth.y = smooth.y;

      const desiredScale = hoveringInteractive ? 0.72 : 1 + speed * 0.012;
      hoverScale += (desiredScale - hoverScale) * 0.12;

      if (visibility > 0.01) {
        const motionAngle = speed > 0.4 ? Math.atan2(vy, vx) : 0;
        const velocityInfluence = Math.min(speed / 24, 1);

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.angle += p.speed * (1 + velocityInfluence * 1.4);

          const breathe = Math.sin(time * 1.8 + p.phase) * p.wobbleAmp;
          const r = (p.baseRadius + breathe) * hoverScale;

          const lagX = -vx * (p.baseRadius / 95) * 1.4;
          const lagY = -vy * (p.baseRadius / 95) * 1.4;

          const px = smooth.x + Math.cos(p.angle) * r + lagX;
          const py = smooth.y + Math.sin(p.angle) * r + lagY;

          // Orient capsule tangentially around cursor, blending smoothly toward velocity vector when moving fast
          const tangent = p.angle + Math.PI / 2;
          const angleDiff = Math.atan2(
            Math.sin(motionAngle - tangent),
            Math.cos(motionAngle - tangent)
          );
          const drawAngle =
            velocityInfluence > 0.25
              ? tangent + angleDiff * (velocityInfluence * 0.55)
              : tangent;

          const dashLen = p.length * (1 + velocityInfluence * 0.55);

          ctx.save();
          ctx.translate(px, py);
          ctx.rotate(drawAngle);
          ctx.globalAlpha = p.alpha * visibility;
          ctx.strokeStyle = p.color;
          ctx.lineWidth = p.thickness;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(-dashLen * 0.5, 0);
          ctx.lineTo(dashLen * 0.5, 0);
          ctx.stroke();
          ctx.restore();
        }
      }

      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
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
