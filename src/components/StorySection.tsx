import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ASSETS } from '../data/catalog';
import { AppLink } from '../lib/router';

export function StorySection() {
  return (
    <section
      id="story"
      className="w-full text-white border-b border-white/10"
    >
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left Full-Bleed Editorial Gym Photograph */}
        <div className="lg:col-span-7 relative min-h-[300px] sm:min-h-[380px] lg:min-h-[430px] overflow-hidden bg-[#060606]">
          <img
            src={ASSETS.storyGym}
            alt="Athlete resting against squat rack in YUNK black and crimson performance tee"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-[50%_24%]"
          />
          <div
            className="hidden lg:block absolute inset-y-0 right-0 w-28 pointer-events-none"
            style={{
              background: 'linear-gradient(to left, #000000 0%, transparent 100%)',
            }}
          />
        </div>

        {/* Right Brand Manifesto Copy */}
        <div className="lg:col-span-5 flex flex-col justify-center px-6 sm:px-10 lg:px-16 py-14 lg:py-20">
          <p className="font-mono text-[10px] font-bold tracking-[0.45em] uppercase text-[#FF003D] flex items-center gap-2.5">
            <span className="w-5 h-px bg-[#FF003D] inline-block" aria-hidden="true" />
            <span>OUR STORY</span>
          </p>

          <h2 className="mt-4 font-display text-[44px] lg:text-[54px] leading-[0.94] uppercase text-white">
            MORE THAN
            <br />
            <span className="text-[#FF003D]">ACTIVEWEAR.</span>
          </h2>

          <p className="mt-4 text-[14px] leading-[1.68] text-white/65 max-w-[375px]">
            YUNK is built on the idea of movement — in and beyond the gym. Functional, versatile, and engineered for a life in motion.
          </p>

          <AppLink
            to="/story"
            className="mt-7 self-start inline-flex items-center gap-3 text-[11px] font-mono font-bold tracking-[0.18em] uppercase text-white hover:text-[#FF003D] transition-colors whitespace-nowrap"
          >
            <span>READ OUR STORY</span>
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.2} />
          </AppLink>
        </div>
      </div>
    </section>
  );
}
