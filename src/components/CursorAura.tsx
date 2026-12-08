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
      className="fixed inset-0 z-[35] overflow-hidden pointer-events-none"
    >
      {/* Primary smooth cursor spotlight */}
      <div
        ref={glowRef}
        className="absolute top-0 left-0 transition-opacity duration-700"
        style={{
          width: 680,
          height: 680,
          opacity: visible ? 1 : 0,
          willChange: 'transform',
        }}
      >
        <div
          className="w-full h-full rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(255,0,61,0.16) 0%, rgba(255,70,20,0.06) 45%, transparent 70%)',
            filter: 'blur(32px)',
          }}
        />
      </div>

      {/* Wide trailing ambient glow */}
      <div
        ref={ambientRef}
        className="absolute top-0 left-0 transition-opacity duration-1000"
        style={{
          width: 1300,
          height: 1300,
          opacity: visible ? 0.75 : 0,
          willChange: 'transform',
        }}
      >
        <div
          className="w-full h-full rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(255,0,61,0.07) 0%, rgba(255,80,0,0.03) 40%, transparent 70%)',
            filter: 'blur(72px)',
          }}
        />
      </div>
    </div>
  );
}
