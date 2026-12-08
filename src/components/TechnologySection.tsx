import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ASSETS } from '../data/catalog';
import { StretchDetailCrop } from './StretchDetailCrop';
import { AppLink } from '../lib/router';

export function TechnologySection() {
  const [previewState, setPreviewState] = useState<'relaxed' | 'stretched'>('stretched');

  return (
    <section
      id="technology"
      className="w-full text-white border-b border-white/10"
    >
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left Macro Fabric Visual */}
        <div className="lg:col-span-5 relative min-h-[280px] sm:min-h-[340px] lg:min-h-[420px] overflow-hidden bg-[#060606]">
          <img
            src={ASSETS.techMesh}
            alt="Macro view of YUNK stretch-reveal crimson micro-mesh fabric"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center transition-transform duration-500"
            style={{
              transform: previewState === 'stretched' ? 'scale(1.06)' : 'scale(1)',
            }}
          />
          <div
            className="hidden lg:block absolute inset-y-0 right-0 w-24 pointer-events-none"
            style={{
              background: 'linear-gradient(to left, #000000 0%, transparent 100%)',
            }}
          />
        </div>

        {/* Center Editorial Column */}
        <div className="lg:col-span-3 flex flex-col justify-center px-6 sm:px-10 lg:px-9 py-12 lg:py-16">
          <p className="font-mono text-[10px] font-bold tracking-[0.45em] uppercase text-[#FF003D] flex items-center gap-2.5">
            <span className="w-5 h-px bg-[#FF003D] inline-block" aria-hidden="true" />
            <span>THE TECHNOLOGY</span>
          </p>

          <h2 className="mt-4 font-display text-[40px] lg:text-[46px] leading-[0.94] uppercase text-white">
            ENGINEERED
            <br />
            <span className="text-[#FF003D]">PERFORMANCE.</span>
          </h2>

          <p className="mt-4 text-[13.5px] leading-[1.65] text-white/65 max-w-[290px]">
            A fusion of twin-layer engineered fabric, functional seam geometry, and an athletic fit that moves with you.
          </p>

          <AppLink
            to="/technology"
            className="mt-7 self-start inline-flex items-center gap-3 text-[11px] font-mono font-bold tracking-[0.18em] uppercase text-white hover:text-[#FF003D] transition-colors whitespace-nowrap"
          >
            <span>EXPLORE TECHNOLOGY</span>
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.2} />
          </AppLink>
        </div>

        {/* Right Relaxed -> Stretched Visual Comparison */}
        <div className="lg:col-span-4 flex flex-col justify-center items-center px-6 sm:px-10 lg:px-12 py-12 lg:py-16 border-t lg:border-t-0 lg:border-l border-white/10">
          <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3.5 w-full max-w-[360px]">
            <AppLink
              to="/technology"
              onMouseEnter={() => setPreviewState('relaxed')}
              className="group block text-center focus-visible:outline-2 focus-visible:outline-white rounded-lg"
            >
              <div
                className={`rounded-[10px] overflow-hidden border transition-all duration-200 bg-[#080808] ${
                  previewState === 'relaxed'
                    ? 'border-white/75'
                    : 'border-white/20 hover:border-white/45'
                }`}
              >
                <StretchDetailCrop
                  variant="relaxed"
                  imgClassName="transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <span className="block mt-2.5 font-mono text-[10.5px] font-bold tracking-[0.14em] uppercase text-white/90">
                RELAXED
              </span>
              <span className="block text-[10.5px] text-white/55">(Subtle)</span>
            </AppLink>

            <div className="pb-8 text-white/65" aria-hidden="true">
              <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
            </div>

            <AppLink
              to="/technology"
              onMouseEnter={() => setPreviewState('stretched')}
              className="group block text-center focus-visible:outline-2 focus-visible:outline-white rounded-lg"
            >
              <div
                className={`rounded-[10px] overflow-hidden border transition-all duration-200 bg-[#080808] ${
                  previewState === 'stretched'
                    ? 'border-[#FF003D] neon-glow-red'
                    : 'border-white/20 hover:border-white/45'
                }`}
              >
                <StretchDetailCrop
                  variant="stretched"
                  imgClassName="transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <span className="block mt-2.5 font-mono text-[10.5px] font-bold tracking-[0.14em] uppercase text-white/90">
                STRETCHED
              </span>
              <span className="block text-[10.5px] text-[#FF003D]">(Color Reveal)</span>
            </AppLink>
          </div>

          <p className="mt-6 text-center text-[12px] leading-[1.6] text-white/55">
            Stretch-reveal design.
            <br />
            Colour details that come alive in motion.
          </p>
        </div>
      </div>
    </section>
  );
}
