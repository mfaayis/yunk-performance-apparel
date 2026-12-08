import React, { useState } from 'react';
import { ArrowRight, Play } from 'lucide-react';
import { ASSETS } from '../data/catalog';
import { StretchDetailCrop } from './StretchDetailCrop';
import { AppLink } from '../lib/router';

interface HeroSectionProps {
  onWatchFilm: () => void;
}

export function HeroSection({ onWatchFilm }: HeroSectionProps) {
  const [activeState, setActiveState] = useState<'relaxed' | 'stretched'>('stretched');

  return (
    <section
      id="top"
      className="relative w-full min-h-[660px] lg:h-[760px] max-h-[840px] bg-[#060606] overflow-hidden flex items-center"
    >
      {/* Background Campaign Photography */}
      <div className="absolute inset-0">
        <img
          src={ASSETS.heroAthlete}
          alt="YUNK Performance Apparel athlete in matte black and crimson tee"
          referrerPolicy="no-referrer"
          style={{ objectPosition: '50% 8%' }}
          className="w-full h-full object-cover lg:translate-x-[2%] scale-[1.04]"
        />

        {/* Directional dark editorial scrim preserving vivid crimson ribbon sweep and athlete clarity */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(90deg, rgba(6,6,6,0.78) 0%, rgba(6,6,6,0.34) 30%, rgba(6,6,6,0.04) 54%, rgba(6,6,6,0.52) 100%)',
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-20 pointer-events-none"
          style={{
            background: 'linear-gradient(to top, #080808 0%, transparent 100%)',
          }}
        />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 lg:px-14 pt-20 pb-14 flex items-center justify-between gap-8">
        {/* Left Editorial Lockup */}
        <div className="max-w-[540px]">
          <p className="text-[10.5px] sm:text-[11px] font-medium tracking-[0.36em] uppercase text-white/85 mb-3.5">
            PERFORMANCE APPAREL
          </p>

          <h1 className="select-none" aria-label="Built Differently">
            <span className="block font-editorial-italic font-bold text-white text-[58px] sm:text-[78px] lg:text-[94px] leading-[0.86] tracking-[-0.02em]">
              BUILT
            </span>
            <span className="block font-editorial-italic font-normal text-[#DC1422] text-[48px] sm:text-[64px] lg:text-[76px] leading-[0.96] tracking-[-0.015em] mt-1">
              DIFFERENTLY
            </span>
          </h1>

          <div className="w-6 h-[1.5px] bg-white/75 my-6" aria-hidden="true" />

          <p className="text-[14px] sm:text-[15px] leading-[1.6] text-white/85 max-w-[330px] font-normal">
            Athletic clothing engineered for movement, strength and everyday performance.
          </p>

          {/* Action Buttons */}
          <div className="mt-8 flex items-center gap-6 flex-wrap">
            <AppLink
              to="/collections"
              className="bg-white hover:bg-neutral-200 text-[#09090B] px-6 py-3.5 rounded-full text-[11px] font-bold tracking-[0.12em] uppercase inline-flex items-center gap-2.5 transition-all duration-150 whitespace-nowrap shrink-0 shadow-lg"
            >
              <span>SHOP COLLECTION</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.2} />
            </AppLink>

            <button
              type="button"
              onClick={onWatchFilm}
              className="group inline-flex items-center gap-3 text-[11px] font-semibold tracking-[0.13em] uppercase text-white/90 hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <span className="w-10 h-10 rounded-full glass-pill flex items-center justify-center transition-all group-hover:scale-105">
                <Play className="w-3 h-3 fill-white text-white ml-0.5" />
              </span>
              <span>WATCH FILM</span>
            </button>
          </div>
        </div>

        {/* Right Side: Frosted Apple Glass Stretch-Reveal Panel */}
        <div className="hidden md:flex flex-col gap-3.5 w-[236px] lg:w-[258px] shrink-0 glass-dark rounded-2xl p-3.5">
          <div className="flex items-center justify-between px-1">
            <span className="text-[9.5px] font-bold tracking-[0.18em] uppercase text-white/75">
              STRETCH-REVEAL
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#DC1422] shadow-[0_0_8px_#DC1422]" />
          </div>

          {/* Card 1: Top Macro Seam Reveal */}
          <AppLink
            to="/technology"
            aria-label="Inspect stretch-reveal crimson mesh seam"
            className="group block w-full rounded-[12px] overflow-hidden border border-white/25 hover:border-white/75 transition-all shadow-xl"
          >
            <StretchDetailCrop
              variant="seam"
              imgClassName="transition-transform duration-300 group-hover:scale-105"
            />
          </AppLink>

          {/* Card 2: Middle Draped Crimson Channel */}
          <AppLink
            to="/technology"
            aria-label="Inspect draped stretch-reveal panel"
            className="group block w-full rounded-[12px] overflow-hidden border border-white/25 hover:border-white/75 transition-all shadow-xl"
          >
            <StretchDetailCrop
              variant="drape"
              imgClassName="transition-transform duration-300 group-hover:scale-105"
            />
          </AppLink>

          {/* Cards 3 & 4: Relaxed (Subtle) & Stretched (Color Reveal) */}
          <div className="grid grid-cols-2 gap-3 pt-0.5">
            <AppLink
              to="/technology"
              onMouseEnter={() => setActiveState('relaxed')}
              className="group block text-center focus-visible:outline-2 focus-visible:outline-white rounded-lg"
            >
              <div
                className={`rounded-[10px] overflow-hidden border transition-all ${
                  activeState === 'relaxed'
                    ? 'border-white/85'
                    : 'border-white/25 hover:border-white/65'
                }`}
              >
                <StretchDetailCrop
                  variant="relaxed"
                  imgClassName="transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <span className="block mt-2 text-[11px] leading-[1.3] font-medium text-white/90">
                Relaxed
                <br />
                <span className="text-white/65">(Subtle)</span>
              </span>
            </AppLink>

            <AppLink
              to="/technology"
              onMouseEnter={() => setActiveState('stretched')}
              className="group block text-center focus-visible:outline-2 focus-visible:outline-white rounded-lg"
            >
              <div
                className={`rounded-[10px] overflow-hidden border transition-all ${
                  activeState === 'stretched'
                    ? 'border-white/85 shadow-[0_0_18px_rgba(220,20,34,0.28)]'
                    : 'border-white/25 hover:border-white/65'
                }`}
              >
                <StretchDetailCrop
                  variant="stretched"
                  imgClassName="transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <span className="block mt-2 text-[11px] leading-[1.3] font-medium text-white/90">
                Stretched
                <br />
                <span className="text-white/65">(Color Reveal)</span>
              </span>
            </AppLink>
          </div>
        </div>
      </div>
    </section>
  );
}
