import React, { useEffect, useRef } from 'react';

interface RingParticle {
  angle: number;
  baseRadius: number;
  orbitSpeed: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  thickness: number;
  alpha: number;
  phase: number;
  waveFreq: number;
  waveAmp: number;
  springRate: number;
  damping: number;
  kind: 'capsule' | 'dot';
  colorSlot: number; // 0: primary crimson, 1: bright scarlet, 2: ember/highlight, 3: neutral contrast
}

interface AmbientParticle {
  homeX: number;
  homeY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  length: number;
  thickness: number;
  phase: number;
  alpha: number;
  isCrimson: boolean;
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

    // 1. Dense orbital Antigravity swarm (~220 capsules & embers)
    const RING_COUNT = 220;
    const ringParticles: RingParticle[] = Array.from({ length: RING_COUNT }, (_, i) => {
      const band = i / RING_COUNT;
      // Gaussian-like concentration around 72px–138px with softer inner/outer scatter
      const u = (Math.random() + Math.random()) * 0.5;
      const baseRadius = 46 + u * 118;
      const isDot = i % 5 === 0;
      const slotRoll = Math.random();
      const colorSlot =
        slotRoll < 0.42 ? 0 : slotRoll < 0.7 ? 1 : slotRoll < 0.86 ? 2 : 3;

      return {
        angle: band * Math.PI * 2 + (Math.random() - 0.5) * 0.35,
        baseRadius,
        orbitSpeed: (0.0045 + Math.random() * 0.0075) * (i % 3 === 0 ? -0.75 : 1),
        x: width * 0.5,
        y: height * 0.5,
        vx: 0,
        vy: 0,
        length: isDot ? 2.2 : 5.5 + Math.random() * 6.5,
        thickness: isDot ? 2.2 : 1.7 + Math.random() * 1.1,
        alpha: 0.38 + Math.random() * 0.55,
        phase: Math.random() * Math.PI * 2,
        waveFreq: 3 + (i % 3),
        waveAmp: 8 + Math.random() * 16,
        // Varied spring rates give silky liquid trailing wake when cursor sweeps fast
        springRate: 0.065 + Math.random() * 0.075,
        damping: 0.78 + Math.random() * 0.08,
        kind: isDot ? 'dot' : 'capsule',
        colorSlot,
      };
    });

    // 2. Full-viewport subtle ambient field that parts & aligns as the cursor sweeps by
    let ambientParticles: AmbientParticle[] = [];
    const buildAmbient = () => {
      const spacing = width < 768 ? 115 : 100;
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;
      const list: AmbientParticle[] = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const homeX = (c + 0.15 + Math.random() * 0.7) * spacing;
          const homeY = (r + 0.15 + Math.random() * 0.7) * spacing;
          list.push({
            homeX,
            homeY,
            x: homeX,
            y: homeY,
            vx: 0,
            vy: 0,
            angle: Math.random() * Math.PI * 2,
            length: 4 + Math.random() * 3.5,
            thickness: 1.4,
            phase: Math.random() * Math.PI * 2,
            alpha: 0.11 + Math.random() * 0.14,
            isCrimson: Math.random() > 0.65,
          });
        }
      }
      ambientParticles = list;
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
      buildAmbient();
    };

    resize();
    window.addEventListener('resize', resize);

    const pointer = { x: width * 0.5, y: height * 0.5 };
    const lead = { x: width * 0.5, y: height * 0.5 };
    const prevLead = { x: width * 0.5, y: height * 0.5 };

    let active = false;
    let visibility = 0;
    let hoveringInteractive = false;
    let hoverFactor = 0;
    let isLightSurface = false;
    let clickWave = 0;
    let time = 0;
    let rafId = 0;

    const spawnRingAt = (x: number, y: number) => {
      for (let i = 0; i < ringParticles.length; i++) {
        const p = ringParticles[i];
        p.x = x + Math.cos(p.angle) * p.baseRadius;
        p.y = y + Math.sin(p.angle) * p.baseRadius;
        p.vx = 0;
        p.vy = 0;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      if (!active && visibility < 0.05) {
        lead.x = e.clientX;
        lead.y = e.clientY;
        prevLead.x = e.clientX;
        prevLead.y = e.clientY;
        spawnRingAt(e.clientX, e.clientY);
      }
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      active = true;

      const el = e.target as HTMLElement | null;
      hoveringInteractive = Boolean(
        el?.closest('a, button, [role="button"], input, textarea, select')
      );
      isLightSurface = Boolean(el?.closest('[class*="bg-[#F4F2EE]"]'));
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      clickWave = 1;
      for (let i = 0; i < ringParticles.length; i++) {
        const p = ringParticles[i];
        const dx = p.x - lead.x;
        const dy = p.y - lead.y;
        const d = Math.max(Math.hypot(dx, dy), 1);
        const impulse = 5.5 + Math.random() * 5;
        p.vx += (dx / d) * impulse;
        p.vy += (dy / d) * impulse;
      }
    };

    const onMouseLeave = () => {
      active = false;
      hoveringInteractive = false;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    const animate = () => {
      time += 0.016;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // Silky critically-damped lead cursor tracking
      lead.x += (pointer.x - lead.x) * 0.22;
      lead.y += (pointer.y - lead.y) * 0.22;

      const vxLead = lead.x - prevLead.x;
      const vyLead = lead.y - prevLead.y;
      const cursorSpeed = Math.min(Math.hypot(vxLead, vyLead), 55);
      const speedNorm = Math.min(cursorSpeed / 28, 1);
      prevLead.x = lead.x;
      prevLead.y = lead.y;

      visibility += ((active ? 1 : 0) - visibility) * 0.1;
      hoverFactor += ((hoveringInteractive ? 1 : 0) - hoverFactor) * 0.12;
      clickWave *= 0.88;

      // 1. Ambient field: reacts fluidly when cursor sweeps nearby
      const ambientMagnetRadius = 210;
      for (let i = 0; i < ambientParticles.length; i++) {
        const a = ambientParticles[i];
        const floatX = a.homeX + Math.sin(time * 0.75 + a.phase) * 10;
        const floatY = a.homeY + Math.cos(time * 0.65 + a.phase * 1.2) * 10;

        let destX = floatX;
        let destY = floatY;
        let targetAngle = Math.sin(time * 0.5 + a.phase) * 0.4 + a.phase * 0.2;
        let influence = 0;

        if (visibility > 0.02) {
          const dx = floatX - lead.x;
          const dy = floatY - lead.y;
          const dist = Math.hypot(dx, dy);
          if (dist < ambientMagnetRadius && dist > 1) {
            influence = (1 - dist / ambientMagnetRadius) * visibility;
            const radial = Math.atan2(dy, dx);
            // Gentle radial push + tangential curl
            const push = influence * 26;
            destX += Math.cos(radial) * push - Math.sin(radial) * influence * 10;
            destY += Math.sin(radial) * push + Math.cos(radial) * influence * 10;
            targetAngle = radial;
          }
        }

        a.vx = (a.vx + (destX - a.x) * 0.08) * 0.82;
        a.vy = (a.vy + (destY - a.y) * 0.08) * 0.82;
        a.x += a.vx;
        a.y += a.vy;
        a.angle = lerpAngle(a.angle, targetAngle, 0.12 + influence * 0.15);

        ctx.setTransform(dpr, 0, 0, dpr, a.x * dpr, a.y * dpr);
        ctx.rotate(a.angle);
        ctx.globalAlpha = a.alpha + influence * 0.25;
        ctx.fillStyle = a.isCrimson
          ? '#DC1422'
          : isLightSurface
            ? '#52525B'
            : '#71717A';
        const len = a.length + influence * 3;
        const r = a.thickness * 0.5;
        ctx.beginPath();
        ctx.roundRect(-len * 0.5, -r, len, a.thickness, r);
        ctx.fill();
      }

      // 2. Primary Antigravity fluid particle ring around the cursor
      if (visibility > 0.01) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        // Very subtle soft atmospheric aura behind capsules (zero glass/blur)
        const auraRadius = 155 * (1 - hoverFactor * 0.22);
        const grad = ctx.createRadialGradient(
          lead.x,
          lead.y,
          10,
          lead.x,
          lead.y,
          auraRadius
        );
        grad.addColorStop(0, `rgba(220, 20, 34, ${0.1 * visibility})`);
        grad.addColorStop(0.55, `rgba(220, 20, 34, ${0.035 * visibility})`);
        grad.addColorStop(1, 'rgba(220, 20, 34, 0)');
        ctx.globalAlpha = 1;
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(lead.x, lead.y, auraRadius, 0, Math.PI * 2);
        ctx.fill();

        const radiusScale = (1 - hoverFactor * 0.26) + speedNorm * 0.16 + clickWave * 0.32;

        for (let i = 0; i < ringParticles.length; i++) {
          const p = ringParticles[i];

          // Angular orbital drift accelerates gracefully during fast cursor sweeps
          p.angle += p.orbitSpeed * (1 + speedNorm * 1.6);

          // Multi-harmonic organic wave deformation (creates Antigravity's living liquid boundary)
          const wave =
            Math.sin(p.angle * p.waveFreq + time * 1.65 + p.phase * 0.35) * p.waveAmp +
            Math.cos(p.angle * 2 - time * 1.15) * 9;

          const targetRadius = (p.baseRadius + wave) * radiusScale;

          // Subtle aerodynamic trail offset behind moving cursor
          const trailStretch = (p.baseRadius / 110) * 1.1;
          const targetX =
            lead.x + Math.cos(p.angle) * targetRadius - vxLead * trailStretch;
          const targetY =
            lead.y + Math.sin(p.angle) * targetRadius - vyLead * trailStretch;

          p.vx = (p.vx + (targetX - p.x) * p.springRate) * p.damping;
          p.vy = (p.vy + (targetY - p.y) * p.springRate) * p.damping;
          p.x += p.vx;
          p.y += p.vy;

          // Align capsule radially outward from lead center + subtle velocity swirl tilt
          const dx = p.x - lead.x;
          const dy = p.y - lead.y;
          const radialAngle = Math.atan2(dy, dx);
          const velMag = Math.hypot(p.vx, p.vy);
          const velAngle = velMag > 0.6 ? Math.atan2(p.vy, p.vx) : radialAngle;
          const velBlend = Math.min(velMag / 18, 0.55);
          const drawAngle = lerpAngle(radialAngle, velAngle, velBlend);

          // Conic color shimmer smoothly rotating around the ring
          const conic =
            (Math.sin(radialAngle * 2 - time * 1.35) + 1) * 0.5;

          let color: string;
          if (p.colorSlot === 0) {
            color = '#DC1422';
          } else if (p.colorSlot === 1) {
            color = conic > 0.45 ? '#FF2E3D' : '#E61C2A';
          } else if (p.colorSlot === 2) {
            color = conic > 0.5 ? '#FF6B76' : '#DC1422';
          } else {
            color = isLightSurface ? '#18181B' : '#F4F4F5';
          }

          const dynamicLen =
            p.length * (0.9 + speedNorm * 0.55) + Math.min(velMag * 0.4, 8);
          const alpha =
            p.alpha * visibility * (1 - hoverFactor * 0.22);

          ctx.setTransform(dpr, 0, 0, dpr, p.x * dpr, p.y * dpr);
          ctx.globalAlpha = alpha;
          ctx.fillStyle = color;

          if (p.kind === 'dot') {
            ctx.beginPath();
            ctx.arc(0, 0, p.thickness * 0.55, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.rotate(drawAngle);
            const r = p.thickness * 0.5;
            ctx.beginPath();
            ctx.roundRect(-dynamicLen * 0.5, -r, dynamicLen, p.thickness, r);
            ctx.fill();
          }
        }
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
