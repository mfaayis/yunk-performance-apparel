import React, { useState } from 'react';
import { ArrowRight, Play, ShoppingBag, Zap } from 'lucide-react';
import { AppLink } from '../lib/router';

interface HeroSectionProps {
  onWatchFilm: () => void;
}

export function HeroSection({ onWatchFilm }: HeroSectionProps) {
  const [hoveredLine, setHoveredLine] = useState(false);

  return (
    <section
      id="top"
      className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-28 pb-16 overflow-hidden"
    >
      {/* Subtle hero radial atmospheric accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 75% 45% at 50% 58%, rgba(255,0,61,0.11) 0%, transparent 70%)',
          }}
        />
      </div>

      <div className="relative z-10 flex flex-col items-center max-w-5xl mx-auto">
        {/* Eyebrow Pill Badge */}
        <div className="mb-8 inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-[#FF003D]/35 bg-[#FF003D]/5 text-[#FF003D] font-mono text-[10px] uppercase tracking-[0.38em]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#FF003D] animate-pulse inline-block" />
          <span>ONLY THE STRETCH REVEALS · NOT ORDINARY GEAR</span>
        </div>

        {/* Massive Stacked Display Typography */}
        <h1
          aria-label="Engineered For Motion. Built Differently."
          className="select-none flex flex-col items-center"
          onMouseEnter={() => setHoveredLine(true)}
          onMouseLeave={() => setHoveredLine(false)}
        >
          <span className="block font-display text-[13.5vw] sm:text-[10.5vw] lg:text-[8.4vw] leading-[0.88] tracking-tight text-white uppercase">
            ENGINEERED
          </span>
          <span className="block font-display text-[13.5vw] sm:text-[10.5vw] lg:text-[8.4vw] leading-[0.88] tracking-tight text-white uppercase">
            FOR MOTION.
          </span>
          <span
            className={`block font-display text-[13.5vw] sm:text-[10.5vw] lg:text-[8.4vw] leading-[0.9] tracking-tight text-[#FF003D] uppercase text-glow-red transition-transform duration-300 ${
              hoveredLine ? 'scale-[1.015]' : ''
            }`}
          >
            BUILT DIFFERENTLY.
          </span>
        </h1>

        {/* Editorial Copy */}
        <p className="max-w-xl text-white/65 text-sm sm:text-base leading-relaxed mt-8 mb-10 font-medium">
          Twin-layer 175 GSM performance apparel with stretch-reveal crimson micro-mesh. Matte obsidian at rest — precision-engineered to flex, vent heat, and reveal colour under load.{' '}
          <span className="text-[#FF003D] uppercase tracking-widest text-xs ml-1 font-bold font-mono">
            DROP 01 COLLECTION
          </span>
        </p>

        {/* Action Pill CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
          <AppLink
            to="/product/perf-tee-crimson"
            className="bg-[#FF003D] hover:bg-[#ff1c52] text-white px-8 py-4 rounded-full font-sans font-bold text-xs sm:text-sm inline-flex items-center gap-3 transition-all uppercase tracking-wider neon-glow-red hover:scale-[1.03] whitespace-nowrap"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>SHOP NOW — ₹1,499</span>
          </AppLink>

          <AppLink
            to="/collections"
            className="bg-white text-black px-8 py-4 rounded-full font-sans font-bold text-xs sm:text-sm inline-flex items-center gap-3 hover:bg-[#FF003D] hover:text-white transition-all uppercase tracking-wider hover:scale-[1.03] whitespace-nowrap"
          >
            <span>SHOP COLLECTION</span>
            <ArrowRight className="w-4 h-4" />
          </AppLink>

          <AppLink
            to="/technology"
            className="border border-white/20 text-white px-8 py-4 rounded-full font-sans font-bold text-xs sm:text-sm inline-flex items-center gap-3 hover:border-[#FF003D] hover:text-[#FF003D] transition-all uppercase tracking-wider hover:scale-[1.03] whitespace-nowrap"
          >
            <span>HOW IT WORKS</span>
            <Zap className="w-4 h-4" />
          </AppLink>
        </div>

        {/* Secondary Campaign Film Trigger */}
        <button
          type="button"
          onClick={onWatchFilm}
          className="mb-14 inline-flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.25em] text-white/55 hover:text-[#FF003D] transition-colors"
        >
          <Play className="w-3 h-3 fill-current" />
          <span>WATCH CAMPAIGN FILM (00:45)</span>
        </button>

        {/* 4-Column Stats Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 pt-10 border-t border-white/10 w-full max-w-4xl">
          {[
            { value: '500+', label: 'ATHLETES TESTED' },
            { value: '4.9★', label: 'AVG. RATING' },
            { value: '175 GSM', label: 'STRETCH-REVEAL' },
            { value: '48HR', label: 'EXPRESS DISPATCH' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl md:text-4xl font-display text-white">
                {stat.value}
              </div>
              <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-white/40 mt-1.5">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
