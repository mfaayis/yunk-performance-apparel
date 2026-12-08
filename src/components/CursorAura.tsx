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
  const [isLightSurface, setIsLightSurface] = useState(false);

  useEffect(() => {
    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isTouchDevice || reducedMotion) return;

    const onMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      setVisible(true);

      const el = e.target as HTMLElement | null;
      const surface = el?.closest(
        'section[class*="bg-[#"], header, footer, [class*="bg-[#080808]"], [class*="bg-[#F4F2EE]"]'
      );
      const onLight = Boolean(
        surface &&
          typeof surface.className === 'string' &&
          surface.className.includes('bg-[#F4F2EE]')
      );
      setIsLightSurface(onLight);
    };

    const onLeave = () => {
      setVisible(false);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const animate = () => {
      glowPos.current.x = lerp(glowPos.current.x, mousePos.current.x, 0.11);
      glowPos.current.y = lerp(glowPos.current.y, mousePos.current.y, 0.11);
      ambientPos.current.x = lerp(ambientPos.current.x, mousePos.current.x, 0.04);
      ambientPos.current.y = lerp(ambientPos.current.y, mousePos.current.y, 0.04);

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
      {/* Primary subtle cursor spotlight */}
      <div
        ref={glowRef}
        className="absolute top-0 left-0 transition-opacity duration-500"
        style={{
          width: 420,
          height: 420,
          opacity: visible ? 1 : 0,
          willChange: 'transform',
        }}
      >
        {/* Dark-background glow (crimson) */}
        <div
          className="absolute inset-0 rounded-full transition-opacity duration-400"
          style={{
            opacity: isLightSurface ? 0 : 1,
            background:
              'radial-gradient(circle, rgba(255,0,61,0.09) 0%, rgba(255,50,20,0.03) 45%, transparent 70%)',
            filter: 'blur(24px)',
          }}
        />
        {/* Light-background glow (black) */}
        <div
          className="absolute inset-0 rounded-full transition-opacity duration-400"
          style={{
            opacity: isLightSurface ? 1 : 0,
            background:
              'radial-gradient(circle, rgba(0,0,0,0.09) 0%, rgba(0,0,0,0.03) 45%, transparent 70%)',
            filter: 'blur(24px)',
          }}
        />
      </div>

      {/* Wide trailing ambient glow */}
      <div
        ref={ambientRef}
        className="absolute top-0 left-0 transition-opacity duration-700"
        style={{
          width: 820,
          height: 820,
          opacity: visible ? 0.7 : 0,
          willChange: 'transform',
        }}
      >
        {/* Dark-background ambient (crimson) */}
        <div
          className="absolute inset-0 rounded-full transition-opacity duration-500"
          style={{
            opacity: isLightSurface ? 0 : 1,
            background:
              'radial-gradient(circle, rgba(255,0,61,0.035) 0%, transparent 70%)',
            filter: 'blur(52px)',
          }}
        />
        {/* Light-background ambient (black) */}
        <div
          className="absolute inset-0 rounded-full transition-opacity duration-500"
          style={{
            opacity: isLightSurface ? 1 : 0,
            background:
              'radial-gradient(circle, rgba(0,0,0,0.035) 0%, transparent 70%)',
            filter: 'blur(52px)',
          }}
        />
      </div>
    </div>
  );
}
