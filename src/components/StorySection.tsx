import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ASSETS } from '../data/catalog';

interface StorySectionProps {
  onReadStory: () => void;
}

export function StorySection({ onReadStory }: StorySectionProps) {
  return (
    <section
      id="story"
      className="w-full bg-[#0E0E10] text-white border-t border-white/10"
    >
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left Full-Bleed Editorial Gym Photograph */}
        <div className="lg:col-span-7 relative min-h-[300px] sm:min-h-[380px] lg:min-h-[430px] overflow-hidden bg-[#080808]">
          <img
            src={ASSETS.storyGym}
            alt="Athlete resting against squat rack in YUNK black and crimson performance tee"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-[50%_24%]"
          />
          <div
            className="hidden lg:block absolute inset-y-0 right-0 w-28 pointer-events-none"
            style={{
              background: 'linear-gradient(to left, #0E0E10 0%, transparent 100%)',
            }}
          />
        </div>

        {/* Right Brand Manifesto Copy */}
        <div className="lg:col-span-5 flex flex-col justify-center px-6 sm:px-10 lg:px-16 py-14 lg:py-20">
          <div className="flex items-center gap-2 text-[11px] font-bold tracking-[0.14em] uppercase text-white/90">
            <span className="text-[#DC1422] font-extrabold text-[13px]" aria-hidden="true">
              /
            </span>
            <span>OUR STORY</span>
          </div>

          <h2 className="mt-3.5 text-[36px] lg:text-[44px] font-extrabold tracking-[-0.03em] leading-[1.06] text-white">
            More Than
            <br />
            Activewear.
          </h2>

          <p className="mt-4 text-[14px] leading-[1.68] text-white/65 max-w-[375px]">
            YUNK is built on the idea of movement — in and beyond the gym. Functional, versatile and made for a life in motion.
          </p>

          <button
            type="button"
            onClick={onReadStory}
            className="mt-7 self-start inline-flex items-center gap-3 text-[11px] font-bold tracking-[0.12em] uppercase text-white hover:text-[#DC1422] transition-colors whitespace-nowrap"
          >
            <span>READ OUR STORY</span>
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.2} />
          </button>
        </div>
      </div>
    </section>
  );
}
