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
      className="w-full bg-[#0A0A0B] text-white border-t border-white/10"
    >
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left Macro Fabric Visual */}
        <div className="lg:col-span-5 relative min-h-[280px] sm:min-h-[340px] lg:min-h-[400px] overflow-hidden bg-[#060606]">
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
              background: 'linear-gradient(to left, #0A0A0B 0%, transparent 100%)',
            }}
          />
        </div>

        {/* Center Editorial Column */}
        <div className="lg:col-span-3 flex flex-col justify-center px-6 sm:px-10 lg:px-9 py-12 lg:py-16">
          <div className="flex items-center gap-2 font-mono text-[11px] font-bold tracking-[0.16em] uppercase text-white/90">
            <span className="text-[#DC1422] font-extrabold text-[13px]" aria-hidden="true">
              /
            </span>
            <span>THE TECHNOLOGY</span>
          </div>

          <h2 className="mt-3.5 font-display uppercase text-[38px] lg:text-[44px] tracking-tight leading-[0.95] text-white">
            Engineered
            <br />
            Performance
          </h2>

          <p className="mt-4 text-[13.5px] leading-[1.65] text-white/65 max-w-[290px]">
            A fusion of advanced fabric, functional construction and an athletic fit that moves with you.
          </p>

          <AppLink
            to="/technology"
            className="mt-7 self-start inline-flex items-center gap-3 text-[11px] font-bold tracking-[0.12em] uppercase text-white hover:text-[#DC1422] transition-colors whitespace-nowrap"
          >
            <span>EXPLORE TECHNOLOGY</span>
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.2} />
          </AppLink>
        </div>

        {/* Right Stretch-Reveal Detail & Relaxed -> Stretched Visual Comparison */}
        <div className="lg:col-span-4 flex flex-col justify-center items-center px-6 sm:px-10 lg:px-12 py-12 lg:py-16 border-t lg:border-t-0 lg:border-l border-white/10">
          <div className="grid grid-cols-2 gap-3 w-full max-w-[360px] mb-5">
            <AppLink
              to="/technology"
              aria-label="Inspect stretch-reveal crimson mesh seam"
              className="group block rounded-[10px] overflow-hidden border border-white/20 hover:border-white/60 transition-all bg-[#080808]"
            >
              <StretchDetailCrop
                variant="seam"
                imgClassName="transition-transform duration-300 group-hover:scale-105"
              />
            </AppLink>
            <AppLink
              to="/technology"
              aria-label="Inspect draped stretch-reveal panel"
              className="group block rounded-[10px] overflow-hidden border border-white/20 hover:border-white/60 transition-all bg-[#080808]"
            >
              <StretchDetailCrop
                variant="drape"
                imgClassName="transition-transform duration-300 group-hover:scale-105"
              />
            </AppLink>
          </div>

          <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3.5 w-full max-w-[360px]">
            {/* RELAXED card */}
            <AppLink
              to="/technology"
              onMouseEnter={() => setPreviewState('relaxed')}
              className="group block text-center focus-visible:outline-2 focus-visible:outline-white rounded-lg"
            >
              <div
                className={`rounded-[10px] overflow-hidden border transition-all duration-200 bg-[#080808] ${
                  previewState === 'relaxed'
                    ? 'border-white/70'
                    : 'border-white/20 hover:border-white/45'
                }`}
              >
                <StretchDetailCrop
                  variant="relaxed"
                  imgClassName="transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <span className="block mt-2.5 text-[10.5px] font-bold tracking-[0.12em] uppercase text-white/90">
                RELAXED
              </span>
              <span className="block text-[10.5px] text-white/55">(Subtle)</span>
            </AppLink>

            {/* Arrow between states */}
            <div className="pb-8 text-white/65" aria-hidden="true">
              <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
            </div>

            {/* STRETCHED card */}
            <AppLink
              to="/technology"
              onMouseEnter={() => setPreviewState('stretched')}
              className="group block text-center focus-visible:outline-2 focus-visible:outline-white rounded-lg"
            >
              <div
                className={`rounded-[10px] overflow-hidden border transition-all duration-200 bg-[#080808] ${
                  previewState === 'stretched'
                    ? 'border-white/75 shadow-[0_0_24px_rgba(220,20,34,0.22)]'
                    : 'border-white/20 hover:border-white/45'
                }`}
              >
                <StretchDetailCrop
                  variant="stretched"
                  imgClassName="transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <span className="block mt-2.5 text-[10.5px] font-bold tracking-[0.12em] uppercase text-white/90">
                STRETCHED
              </span>
              <span className="block text-[10.5px] text-white/55">(Color Reveal)</span>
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
