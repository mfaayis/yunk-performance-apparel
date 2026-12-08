import React, { useEffect, useRef, useState } from 'react';

export function CursorAura() {
  const glowRef = useRef<HTMLDivElement>(null);
  const ambientRef = useRef<HTMLDivElement>(null);
  const mousePos = useRef({
    x: typeof window !== 'undefined' ? window.innerWidth / 2 : 600,
    y: typeof window !== 'undefined' ? window.innerHeight / 2 : 400,
  });
  const glowPos = useRef({ ...mousePos.current });
  const ambientPos = useRef({ ...mousePos.current });
  const rafRef = useRef<number | undefined>(undefined);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isTouchDevice || reducedMotion) return;

    const onMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      setVisible(true);
    };

    const onLeave = () => {
      setVisible(false);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const animate = () => {
      glowPos.current.x = lerp(glowPos.current.x, mousePos.current.x, 0.1);
      glowPos.current.y = lerp(glowPos.current.y, mousePos.current.y, 0.1);
      ambientPos.current.x = lerp(ambientPos.current.x, mousePos.current.x, 0.035);
      ambientPos.current.y = lerp(ambientPos.current.y, mousePos.current.y, 0.035);

      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${glowPos.current.x}px, ${glowPos.current.y}px, 0) translate(-50%, -50%)`;
      }
      if (ambientRef.current) {
        ambientRef.current.style.transform = `translate3d(${ambientPos.current.x}px, ${ambientPos.current.y}px, 0) translate(-50%, -50%)`;
      }
      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none bg-black"
    >
      {/* Primary smooth cursor spotlight */}
      <div
        ref={glowRef}
        className="absolute top-0 left-0 transition-opacity duration-700"
        style={{
          width: 720,
          height: 720,
          opacity: visible ? 1 : 0,
          willChange: 'transform',
        }}
      >
        <div
          className="w-full h-full rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(255,0,61,0.22) 0%, rgba(255,70,20,0.08) 45%, transparent 70%)',
            filter: 'blur(32px)',
          }}
        />
      </div>

      {/* Wide trailing ambient glow */}
      <div
        ref={ambientRef}
        className="absolute top-0 left-0 transition-opacity duration-1000"
        style={{
          width: 1400,
          height: 1400,
          opacity: visible ? 0.8 : 0,
          willChange: 'transform',
        }}
      >
        <div
          className="w-full h-full rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(255,0,61,0.09) 0%, rgba(255,80,0,0.04) 40%, transparent 70%)',
            filter: 'blur(72px)',
          }}
        />
      </div>

      {/* Subtle ambient corner glow */}
      <div
        className="absolute -bottom-44 -right-36 w-[520px] h-[520px] rounded-full opacity-35"
        style={{
          background:
            'radial-gradient(circle, rgba(255,0,61,0.16) 0%, transparent 70%)',
          filter: 'blur(50px)',
        }}
      />

      {/* Ultra-subtle architectural grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.16) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.16) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />
    </div>
  );
}
