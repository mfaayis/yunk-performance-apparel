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
      className="w-full bg-[#09090A] ambient-crimson-bg border-y border-white/10"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-14 py-7 lg:py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {FEATURES.map(({ title, subtitle, Icon }) => (
            <div
              key={title}
              className="glass-dark rounded-2xl flex items-center gap-4 px-5 py-4 transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="w-11 h-11 rounded-xl glass-pill flex items-center justify-center shrink-0">
                <Icon className="w-6 h-6 text-white/95" />
              </div>
              <div>
                <h2 className="text-[11px] font-bold tracking-[0.12em] uppercase text-white">
                  {title}
                </h2>
                <p className="text-[12px] text-white/60 mt-0.5 leading-snug">{subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
