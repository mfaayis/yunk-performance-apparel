import React from 'react';
import {
  StretchFabricIcon,
  BreathableIcon,
  QuickDryIcon,
  AthleticFitIcon,
} from './Icons';

const FEATURES = [
  {
    title: 'STRETCH FABRIC',
    subtitle: 'Moves with your body',
    Icon: StretchFabricIcon,
  },
  {
    title: 'BREATHABLE',
    subtitle: 'All-day comfort',
    Icon: BreathableIcon,
  },
  {
    title: 'QUICK DRY',
    subtitle: 'Stay focused',
    Icon: QuickDryIcon,
  },
  {
    title: 'ATHLETIC FIT',
    subtitle: 'Engineered for performance',
    Icon: AthleticFitIcon,
  },
];

export function FeatureStrip() {
  return (
    <section
      aria-label="Fabric performance highlights"
      className="w-full border-y border-white/10 bg-black/50"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-14 py-7">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-white/10">
          {FEATURES.map(({ title, subtitle, Icon }) => (
            <div
              key={title}
              className="flex items-center justify-start lg:justify-center gap-4 px-4 py-3.5 lg:py-1"
            >
              <Icon className="w-7 h-7 text-[#FF003D] shrink-0" />
              <div>
                <h3 className="font-mono text-[11px] font-bold tracking-[0.16em] uppercase text-white">
                  {title}
                </h3>
                <p className="text-[12px] text-white/55 mt-0.5 leading-snug">{subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
