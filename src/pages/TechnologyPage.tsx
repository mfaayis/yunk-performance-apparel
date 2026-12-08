import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, SlidersHorizontal } from 'lucide-react';
import { ASSETS } from '../data/catalog';
import { StretchDetailCrop } from '../components/StretchDetailCrop';
import { AppLink } from '../lib/router';

export function TechnologyPage() {
  const [stretch, setStretch] = useState(65);
  const [previewState, setPreviewState] = useState<'relaxed' | 'stretched'>('stretched');

  return (
    <div className="min-h-screen bg-[#080808] text-white pt-[112px] pb-20">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-14">
        <AppLink
          to="/"
          className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] uppercase text-white/65 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Home</span>
        </AppLink>

        {/* Header */}
        <div className="mt-6 max-w-2xl">
          <p className="font-mono text-[11px] font-bold tracking-[0.16em] uppercase text-white/80">
            <span className="text-[#DC1422] mr-2">/</span>
            THE TECHNOLOGY
          </p>
          <h1 className="mt-3 font-display uppercase text-[44px] sm:text-[58px] tracking-tight leading-[0.94]">
            Stretch-Reveal{' '}
            <span className="text-[#FF003D] text-glow-red">
              Knit Architecture
            </span>
          </h1>
          <p className="mt-4 text-sm sm:text-[15px] text-white/70 leading-relaxed">
            A fusion of twin-layer engineered fabric, functional seam geometry, and an athletic fit that opens micro-ventilation channels dynamically as your muscles flex under load.
          </p>
        </div>

        {/* Interactive Lab + Relaxed/Stretched Comparison */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive Stretch Simulator */}
          <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-white/15 bg-[#0C0C0E]">
            <div className="relative h-72 sm:h-96 overflow-hidden bg-[#060606]">
              <img
                src={ASSETS.techMesh}
                alt="Interactive stretch-reveal knit simulator"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-150"
                style={{
                  transform: `scale(${1 + (stretch / 100) * 0.55})`,
                  filter: `saturate(${0.7 + (stretch / 100) * 0.7}) brightness(${0.72 + (stretch / 100) * 0.4})`,
                }}
              />
              <div
                className="absolute inset-0 pointer-events-none transition-opacity duration-150"
                style={{
                  background: 'rgba(8,8,9,0.55)',
                  opacity: Math.max(0, 1 - stretch / 75),
                }}
              />
              <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-[11px] font-bold tracking-[0.14em] uppercase">
                <span>
                  {stretch < 35
                    ? 'RELAXED STATE'
                    : stretch < 75
                      ? 'ACTIVE FLEX'
                      : 'PEAK STRETCH-REVEAL'}
                </span>
                <span className="tabular-nums text-[#DC1422]">
                  +{Math.round(stretch * 0.42)}% AIRFLOW
                </span>
              </div>
            </div>

            <div className="p-5 border-t border-white/10 flex items-center gap-4">
              <SlidersHorizontal className="w-4 h-4 text-white/60 shrink-0" />
              <label htmlFor="tech-page-stretch-slider" className="text-xs text-white/75 whitespace-nowrap">
                Simulate Tension
              </label>
              <input
                id="tech-page-stretch-slider"
                type="range"
                min={0}
                max={100}
                value={stretch}
                onChange={(e) => setStretch(Number(e.target.value))}
                className="flex-1 accent-[#DC1422]"
              />
              <span className="text-xs font-bold tabular-nums w-10 text-right">{stretch}%</span>
            </div>
          </div>

          {/* Right Comparison Cards */}
          <div className="lg:col-span-5 rounded-2xl border border-white/15 bg-[#0C0C0E] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-white/60">
                DUAL-STATE RESPONSE
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight">
                Subtle at rest. Vivid in motion.
              </h2>
              <p className="mt-3 text-xs sm:text-sm text-white/65 leading-relaxed">
                When standing at rest, the matte obsidian outer ribs sit flush for a clean streetwear silhouette. Under overhead presses, rows, or sprints, the ribs part to expose the perforated colour mesh beneath.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-[10px] overflow-hidden border border-white/15 bg-[#080808]">
                  <StretchDetailCrop variant="seam" />
                </div>
                <div className="rounded-[10px] overflow-hidden border border-white/15 bg-[#080808]">
                  <StretchDetailCrop variant="drape" />
                </div>
              </div>

              <div className="mt-5 grid grid-cols-[1fr_auto_1fr] items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => {
                    setPreviewState('relaxed');
                    setStretch(18);
                  }}
                  className="group text-center focus-visible:outline-2 focus-visible:outline-white rounded-lg"
                >
                  <div
                    className={`rounded-[10px] overflow-hidden border transition-all duration-200 bg-[#080808] ${
                      previewState === 'relaxed'
                        ? 'border-white/80'
                        : 'border-white/20 hover:border-white/45'
                    }`}
                  >
                    <StretchDetailCrop variant="relaxed" />
                  </div>
                  <span className="block mt-2.5 text-[10.5px] font-bold tracking-[0.12em] uppercase text-white/90">
                    RELAXED
                  </span>
                  <span className="block text-[10.5px] text-white/55">(Subtle)</span>
                </button>

                <div className="pb-8 text-white/65" aria-hidden="true">
                  <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setPreviewState('stretched');
                    setStretch(88);
                  }}
                  className="group text-center focus-visible:outline-2 focus-visible:outline-white rounded-lg"
                >
                  <div
                    className={`rounded-[10px] overflow-hidden border transition-all duration-200 bg-[#080808] ${
                      previewState === 'stretched'
                        ? 'border-white/85 shadow-[0_0_24px_rgba(220,20,34,0.25)]'
                        : 'border-white/20 hover:border-white/45'
                    }`}
                  >
                    <StretchDetailCrop variant="stretched" />
                  </div>
                  <span className="block mt-2.5 text-[10.5px] font-bold tracking-[0.12em] uppercase text-white/90">
                    STRETCHED
                  </span>
                  <span className="block text-[10.5px] text-white/55">(Color Reveal)</span>
                </button>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap gap-3">
              <AppLink
                to="/shop"
                className="bg-white hover:bg-neutral-200 text-[#09090B] px-6 py-3 rounded-full text-[11px] font-bold tracking-[0.12em] uppercase inline-flex items-center gap-2 transition-colors"
              >
                <span>Shop Stretch-Reveal Gear</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </AppLink>
              <AppLink
                to="/collections"
                className="px-6 py-3 rounded-full border border-white/25 hover:border-white text-[11px] font-bold tracking-[0.12em] uppercase text-white transition-colors"
              >
                View Drop 01
              </AppLink>
            </div>
          </div>
        </div>

        {/* 3 Engineering Pillars */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              title: '175 GSM Knit',
              body: 'Substantial enough to drape cleanly off the chest without clinging, while staying featherlight during high-heat conditioning.',
            },
            {
              title: '4-Way Recovery',
              body: '12% high-modulus elastane engineered to snap back to its sculpted shoulder silhouette wash after wash.',
            },
            {
              title: 'Hydrophobic Finish',
              body: 'Micro-capillary channels pull sweat away from the skin and evaporate moisture in under 12 minutes.',
            },
          ].map((pillar) => (
            <div
              key={pillar.title}
              className="p-6 rounded-xl bg-[#111113] border border-white/10"
            >
              <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#DC1422]">
                {pillar.title}
              </p>
              <p className="mt-2.5 text-sm text-white/70 leading-relaxed">{pillar.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
