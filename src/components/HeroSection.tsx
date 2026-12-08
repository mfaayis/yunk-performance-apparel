import React from 'react';
import { ArrowRight, Play } from 'lucide-react';
import { ASSETS } from '../data/catalog';
import { AppLink } from '../lib/router';

interface HeroSectionProps {
  onWatchFilm: () => void;
}

export function HeroSection({ onWatchFilm }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative w-full min-h-[660px] lg:h-[760px] max-h-[840px] bg-[#060606] overflow-hidden flex items-center"
    >
      {/* Background Campaign Photography */}
      <div className="absolute inset-0">
        <img
          src={ASSETS.heroAthlete}
          alt="YUNK Performance Apparel athletes in matte black and crimson stretch-reveal tees"
          referrerPolicy="no-referrer"
          style={{ objectPosition: '55% 10%' }}
          className="w-full h-full object-cover lg:translate-x-[5%]"
        />

        {/* Directional dark editorial scrim preserving left-side typography contrast and crisp right-side athletes */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(90deg, rgba(6,6,6,0.84) 0%, rgba(6,6,6,0.48) 28%, rgba(6,6,6,0.04) 52%, rgba(6,6,6,0.16) 100%)',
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
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 lg:px-14 pt-20 pb-14 flex items-center">
        {/* Left Editorial Lockup */}
        <div className="max-w-[500px]">
          <p className="font-mono text-[10.5px] sm:text-[11px] font-medium tracking-[0.36em] uppercase text-white/85 mb-3.5">
            PERFORMANCE APPAREL
          </p>

          <h1 className="select-none uppercase" aria-label="Built Differently">
            <span className="block font-display text-white text-[64px] sm:text-[88px] lg:text-[106px] leading-[0.86] tracking-tight">
              BUILT
            </span>
            <span className="block font-display text-[#FF003D] text-glow-red text-[54px] sm:text-[74px] lg:text-[90px] leading-[0.92] tracking-tight mt-1">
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
              <span className="w-9 h-9 rounded-full border border-white/65 group-hover:border-white group-hover:bg-white/10 flex items-center justify-center transition-all">
                <Play className="w-3 h-3 fill-white text-white ml-0.5" />
              </span>
              <span>WATCH FILM</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
