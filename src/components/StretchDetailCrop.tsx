import React from 'react';

export type StretchCropVariant = 'seam' | 'drape' | 'relaxed' | 'stretched';

const DETAILS: Record<
  StretchCropVariant,
  { src: string; aspectRatio: string; alt: string }
> = {
  seam: {
    src: '/src/assets/images/detail_seam_hd.jpg',
    aspectRatio: '228 / 148',
    alt: 'Macro view of black athletic seam revealing crimson micro-mesh',
  },
  drape: {
    src: '/src/assets/images/detail_drape_hd.jpg',
    aspectRatio: '228 / 148',
    alt: 'Draped stretch-reveal technical fabric revealing crimson side channel',
  },
  relaxed: {
    src: '/src/assets/images/detail_relaxed_hd.jpg',
    aspectRatio: '105 / 82',
    alt: 'Relaxed subtle seam state',
  },
  stretched: {
    src: '/src/assets/images/detail_stretched_hd.jpg',
    aspectRatio: '105 / 82',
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
  const { src, aspectRatio, alt } = DETAILS[variant];

  return (
    <div
      className={`relative overflow-hidden bg-[#0B0B0D] ${className}`}
      style={{
        aspectRatio: aspectOverride ?? aspectRatio,
      }}
    >
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        className={`w-full h-full object-cover object-center select-none ${imgClassName}`}
      />
    </div>
  );
}
