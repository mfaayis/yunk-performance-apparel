import React from 'react';

export function YunkWordmark({ className = 'h-5' }: { className?: string }) {
  return (
    <span className={`inline-flex items-start select-none ${className}`} aria-label="YUNK">
      <svg
        viewBox="0 0 156 26"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-auto"
        role="img"
        aria-label="YUNK"
      >
        {/* Y */}
        <path
          d="M2 3H8.2L17 13.4L25.8 3H31.8L19.6 17.2V24H14.4V17.2L2 3Z"
          fill="currentColor"
        />
        {/* U */}
        <path
          d="M40 3H45.2V14.8C45.2 18.2 47.7 19.8 52.8 19.8C57.9 19.8 60.4 18.2 60.4 14.8V3H65.6V15.1C65.6 21.1 60.8 24.3 52.8 24.3C44.8 24.3 40 21.1 40 15.1V3Z"
          fill="currentColor"
        />
        {/* N */}
        <path
          d="M76.5 3H82.2L97.5 17.6V3H102.5V24H97L81.5 9.2V24H76.5V3Z"
          fill="currentColor"
        />
        {/* K */}
        <path
          d="M113.5 3H118.7V12.5L131.6 3H138.4L124.2 13.3L139.2 24H132.1L118.7 14.2V24H113.5V3Z"
          fill="currentColor"
        />
        {/* Registered mark ® */}
        <circle cx="147.5" cy="6.5" r="4.1" stroke="currentColor" strokeWidth="1.2" />
        <text
          x="147.5"
          y="8.7"
          textAnchor="middle"
          fill="currentColor"
          fontSize="6.2"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          R
        </text>
      </svg>
    </span>
  );
}

export function StretchFabricIcon({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 4L28 16L16 28L4 16L16 4Z" strokeOpacity="0.35" />
        <path d="M12 8L24 20" />
        <path d="M8 12L20 24" />
        <path d="M16 4L28 16" />
        <path d="M4 16L16 28" />
        <path d="M20 8L8 20" />
        <path d="M24 12L12 24" />
        <path d="M16 4L4 16" />
        <path d="M28 16L16 28" />
      </g>
    </svg>
  );
}

export function BreathableIcon({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 13H21.5C24 13 26 11.2 26 8.8C26 6.5 24 4.8 21.8 4.8C19.8 4.8 18.3 6 18 7.6" />
        <path d="M3 17H24.5C26.7 17 28.5 18.7 28.5 20.8C28.5 23 26.7 24.6 24.5 24.6C22.6 24.6 21.2 23.4 20.9 21.9" />
        <path d="M7 21H15.5C17.2 21 18.5 22.3 18.5 23.9C18.5 25.5 17.2 26.8 15.5 26.8C14.1 26.8 13 25.9 12.7 24.8" />
      </g>
    </svg>
  );
}

export function QuickDryIcon({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 6.5C16 6.5 9.5 14 9.5 19.2C9.5 22.8 12.4 25.7 16 25.7C19.6 25.7 22.5 22.8 22.5 19.2C22.5 14 16 6.5 16 6.5Z" />
        <path d="M6.5 12.5C5.2 14.5 4.8 17 5.5 19.5" />
        <path d="M4.2 17.5L5.5 19.8L7.6 18.3" />
        <path d="M25.5 19.5C26.8 17.5 27.2 15 26.5 12.5" />
        <path d="M27.8 14.5L26.5 12.2L24.4 13.7" />
      </g>
    </svg>
  );
}

export function AthleticFitIcon({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 5L27 11.2L16 17.4L5 11.2L16 5Z" />
        <path d="M5 16L16 22.2L27 16" />
        <path d="M5 20.8L16 27L27 20.8" />
      </g>
    </svg>
  );
}

/**
 * Photorealistic dark hydrophobic fabric water-droplets visual
 * for the 3rd hero thumbnail and 4th social tile (crisp SVG/CSS macro texture).
 */
export function HydrophobicFabricVisual({ className = '' }: { className?: string }) {
  return (
    <div
      className={`relative overflow-hidden bg-[#121214] ${className}`}
      style={{
        backgroundImage:
          'radial-gradient(circle at 30% 25%, rgba(255,255,255,0.12) 0%, transparent 55%), repeating-linear-gradient(45deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 1px, transparent 1px, transparent 3px), repeating-linear-gradient(-45deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 1px, transparent 1px, transparent 3px)',
      }}
    >
      <svg
        viewBox="0 0 320 200"
        className="w-full h-full object-cover"
        preserveAspectRatio="xMidYMid slice"
        aria-label="Hydrophobic quick-dry technical mesh with water droplets"
      >
        <defs>
          <radialGradient id="dropMain" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="28%" stopColor="#a1a1aa" stopOpacity="0.55" />
            <stop offset="70%" stopColor="#18181b" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#09090b" stopOpacity="0.95" />
          </radialGradient>
          <radialGradient id="dropRim" cx="72%" cy="76%" r="55%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
          <filter id="dropShadow" x="-25%" y="-25%" width="150%" height="150%">
            <feDropShadow dx="2" dy="5" stdDeviation="3.5" floodColor="#000000" floodOpacity="0.85" />
          </filter>
        </defs>

        {/* Fine diagonal knit sheen */}
        <rect width="320" height="200" fill="url(#dropRim)" opacity="0.18" />

        {/* Large glossy droplets */}
        <g filter="url(#dropShadow)">
          <ellipse cx="96" cy="96" rx="28" ry="22" transform="rotate(-12 96 96)" fill="url(#dropMain)" />
          <ellipse cx="87" cy="88" rx="8" ry="4" transform="rotate(-24 87 88)" fill="#ffffff" opacity="0.85" />
          <ellipse cx="106" cy="108" rx="9" ry="3.5" transform="rotate(-14 106 108)" fill="#ffffff" opacity="0.28" />

          <ellipse cx="206" cy="72" rx="19" ry="15" transform="rotate(8 206 72)" fill="url(#dropMain)" />
          <ellipse cx="200" cy="67" rx="5.5" ry="2.6" transform="rotate(-15 200 67)" fill="#ffffff" opacity="0.82" />

          <ellipse cx="164" cy="134" rx="22" ry="16" transform="rotate(-6 164 134)" fill="url(#dropMain)" />
          <ellipse cx="156" cy="128" rx="6.5" ry="3" transform="rotate(-20 156 128)" fill="#ffffff" opacity="0.8" />

          <circle cx="248" cy="124" r="11" fill="url(#dropMain)" />
          <circle cx="244" cy="120" r="3" fill="#ffffff" opacity="0.8" />

          <circle cx="54" cy="144" r="9.5" fill="url(#dropMain)" />
          <circle cx="51" cy="141" r="2.5" fill="#ffffff" opacity="0.8" />

          <circle cx="144" cy="64" r="8" fill="url(#dropMain)" />
          <circle cx="141" cy="61" r="2.2" fill="#ffffff" opacity="0.75" />

          <circle cx="272" cy="84" r="6.5" fill="url(#dropMain)" />
          <circle cx="270" cy="82" r="1.8" fill="#ffffff" opacity="0.75" />

          <circle cx="122" cy="156" r="5.5" fill="url(#dropMain)" />
          <circle cx="64" cy="56" r="5" fill="url(#dropMain)" />
          <circle cx="222" cy="158" r="6" fill="url(#dropMain)" />
          <circle cx="188" cy="102" r="4.2" fill="url(#dropMain)" />
          <circle cx="286" cy="146" r="4.5" fill="url(#dropMain)" />
        </g>
      </svg>
    </div>
  );
}

export function HeroStretchIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        {/* Inward curved stretch square */}
        <path d="M6.5 6.5C10.5 8.8 17.5 8.8 21.5 6.5C19.2 10.5 19.2 17.5 21.5 21.5C17.5 19.2 10.5 19.2 6.5 21.5C8.8 17.5 8.8 10.5 6.5 6.5Z" />
        {/* Corner outward ticks */}
        <path d="M4.5 8.5V4.5H8.5" />
        <path d="M19.5 4.5H23.5V8.5" />
        <path d="M23.5 19.5V23.5H19.5" />
        <path d="M8.5 23.5H4.5V19.5" />
      </g>
    </svg>
  );
}

export function HeroMoistureIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <path
        d="M14 4.5C14 4.5 7.5 12.2 7.5 17.2C7.5 20.8 10.4 23.7 14 23.7C17.6 23.7 20.5 20.8 20.5 17.2C20.5 12.2 14 4.5 14 4.5Z"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HeroLeafIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 6C13.5 6 7 11.2 7 19.5V22H9.5C17.8 22 22 15.5 22 6Z" />
        <path d="M7 22L16.5 12.5" />
      </g>
    </svg>
  );
}

export function GmwearWordmark({ className = 'h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 218 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="GMWEAR"
    >
      <text
        x="2"
        y="19"
        fill="currentColor"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontWeight="800"
        fontStyle="italic"
        fontSize="21"
        letterSpacing="4.5"
        transform="scale(1.18, 0.96)"
      >
        GMWEAR
      </text>
    </svg>
  );
}

