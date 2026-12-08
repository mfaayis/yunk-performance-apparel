import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ASSETS } from '../data/catalog';
import { AppLink } from '../lib/router';

export function StoryPage() {
  return (
    <div className="min-h-screen bg-[#080808] ambient-crimson-bg text-white pt-[112px] pb-20">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-14">
        <AppLink
          to="/"
          className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] uppercase text-white/65 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Home</span>
        </AppLink>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7 rounded-2xl overflow-hidden bg-[#121214] border border-white/10 aspect-[16/10]">
            <img
              src={ASSETS.storyGym}
              alt="Athlete resting against squat rack in YUNK black and crimson performance tee"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-[50%_24%]"
            />
          </div>

          <div className="lg:col-span-5 glass-dark rounded-2xl p-6 sm:p-8">
            <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-white/80">
              <span className="text-[#DC1422] mr-2">/</span>
              OUR STORY
            </p>
            <h1 className="mt-3 text-[36px] sm:text-[48px] font-extrabold tracking-[-0.03em] leading-[1.05]">
              More Than{' '}
              <span className="font-editorial-italic font-normal text-[#DC1422]">
                Activewear.
              </span>
            </h1>
            <p className="mt-5 text-sm sm:text-[15px] leading-[1.75] text-white/75">
              YUNK began with a simple frustration: training apparel either looked loud and cheap, or felt fragile after ten washes. We engineered a quiet, sculptural alternative built for heavy barbell sessions, late-night sprints, and everything between.
            </p>
            <p className="mt-4 text-sm sm:text-[15px] leading-[1.75] text-white/70">
              Every seam on the Performance Tee is mapped to shoulder rotation so the garment works with your frame instead of fighting it — pairing matte obsidian restraint at rest with stretch-reveal intensity under load.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <AppLink
                to="/collections"
                className="bg-white hover:bg-neutral-200 text-[#09090B] px-6 py-3.5 rounded-full text-[11px] font-bold tracking-[0.12em] uppercase inline-flex items-center gap-2 transition-colors"
              >
                <span>Explore Drop 01</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </AppLink>
              <AppLink
                to="/technology"
                className="px-6 py-3.5 rounded-full border border-white/25 hover:border-white text-[11px] font-bold tracking-[0.12em] uppercase text-white transition-colors"
              >
                Fabric Engineering
              </AppLink>
            </div>
          </div>
        </div>

        {/* Brand Values */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-white/10 pt-12">
          {[
            {
              index: '01',
              title: 'Purposeful Restraint',
              body: 'Zero loud logos or disposable trends. Every line exists to frame posture and release heat where athletes generate it most.',
            },
            {
              index: '02',
              title: 'Tested Under Iron',
              body: 'Prototyped across hundreds of compound sessions, high-rep conditioning blocks, and wash cycles before Drop 01 shipped.',
            },
            {
              index: '03',
              title: 'Built Beyond the Gym',
              body: 'Tailored drape and 175 GSM structure transition cleanly from the training floor into daily movement.',
            },
          ].map((item) => (
            <div key={item.index} className="p-6 rounded-2xl glass-dark">
              <span className="text-[11px] font-bold tracking-[0.16em] text-[#DC1422]">
                {item.index}
              </span>
              <h2 className="mt-2 text-lg font-extrabold">{item.title}</h2>
              <p className="mt-2.5 text-sm text-white/65 leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
