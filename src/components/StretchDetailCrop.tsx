import React from 'react';

const SRC = '/assets/aistudio/image_47ef4e05.png';
const W = 315;
const H = 521;

export type StretchCropVariant = 'seam' | 'drape' | 'relaxed' | 'stretched';

const CROPS: Record<StretchCropVariant, { x1: number; y1: number; x2: number; y2: number; alt: string }> = {
  seam: {
    x1: 59 / W,
    y1: 49 / H,
    x2: 287 / W,
    y2: 197 / H,
    alt: 'Macro view of black athletic seam revealing crimson micro-mesh',
  },
  drape: {
    x1: 59 / W,
    y1: 218 / H,
    x2: 287 / W,
    y2: 367 / H,
    alt: 'Draped stretch-reveal technical fabric revealing crimson side channel',
  },
  relaxed: {
    x1: 59 / W,
    y1: 390 / H,
    x2: 164 / W,
    y2: 472 / H,
    alt: 'Relaxed subtle seam state',
  },
  stretched: {
    x1: 183 / W,
    y1: 390 / H,
    x2: 287 / W,
    y2: 473 / H,
    alt: 'Stretched colour reveal seam state',
  },
};

interface StretchDetailCropProps {
  variant: StretchCropVariant;
  className?: string;
  imgClassName?: string;
  aspectOverride?: string;
}

export function StretchDetailCrop({
  variant,
  className = '',
  imgClassName = '',
  aspectOverride,
}: StretchDetailCropProps) {
  const { x1, y1, x2, y2, alt } = CROPS[variant];
  const dx = x2 - x1;
  const dy = y2 - y1;

  return (
    <div
      className={`relative overflow-hidden bg-[#0B0B0D] ${className}`}
      style={{
        aspectRatio: aspectOverride ?? `${dx * W} / ${dy * H}`,
      }}
    >
      <img
        src={SRC}
        alt={alt}
        referrerPolicy="no-referrer"
        className={`absolute max-w-none select-none ${imgClassName}`}
        style={{
          width: `${100 / dx}%`,
          height: `${100 / dy}%`,
          left: `${(-x1 / dx) * 100}%`,
          top: `${(-y1 / dy) * 100}%`,
        }}
      />
    </div>
  );
}
