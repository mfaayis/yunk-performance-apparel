import React from 'react';
import { ExternalLink, Star } from 'lucide-react';
import { REVIEWS, SOCIAL_POSTS, SocialPost } from '../data/catalog';
import { HydrophobicFabricVisual } from './Icons';

interface TestimonialsAndSocialProps {
  onSelectSocialPost: (post: SocialPost) => void;
}

export function TestimonialsAndSocial({ onSelectSocialPost }: TestimonialsAndSocialProps) {
  return (
    <>
      {/* WHAT OUR CUSTOMERS SAY */}
      <section
        aria-label="Customer reviews"
        className="w-full bg-[#F4F2EE] text-[#111111] py-12 lg:py-14"
      >
        <div className="max-w-[1440px] mx-auto px-6 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-start">
            {/* Left Heading */}
            <div className="lg:col-span-3 pt-1">
              <div className="flex items-center gap-2 text-[11px] font-bold tracking-[0.14em] uppercase text-[#111111]">
                <span className="text-[#DC1422] font-extrabold text-[13px]" aria-hidden="true">
                  /
                </span>
                <span>WHAT OUR CUSTOMERS SAY</span>
              </div>
            </div>

            {/* Right 3 Customer Reviews */}
            <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-black/12">
              {REVIEWS.map((review, index) => (
                <blockquote
                  key={review.id}
                  className={`${
                    index === 0 ? 'pb-6 md:pb-0 md:pr-8' : index === 1 ? 'py-6 md:py-0 md:px-8' : 'pt-6 md:pt-0 md:pl-8'
                  } flex flex-col justify-between`}
                >
                  <div>
                    <div
                      className="flex items-center gap-1 text-[#C81D25]"
                      aria-label={`${review.rating} out of 5 stars`}
                    >
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="w-3.5 h-3.5 fill-[#C81D25] text-[#C81D25]"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <p className="mt-3 text-[13.5px] leading-[1.6] text-[#27272A]">
                      {review.quote}
                    </p>
                  </div>
                  <footer className="mt-4 text-[12.5px] font-bold text-[#111111]">
                    {review.author}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FOLLOW US @yunk.apparel */}
      <section
        aria-label="Follow YUNK on Instagram"
        className="w-full bg-[#080809] text-white py-10 lg:py-12 border-t border-white/10"
      >
        <div className="max-w-[1440px] mx-auto px-6 lg:px-14">
          <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6 lg:gap-8">
            {/* Left Handle Block */}
            <div className="w-full lg:w-[215px] shrink-0">
              <div className="flex items-center gap-2 text-[10.5px] font-bold tracking-[0.14em] uppercase text-white/90">
                <span className="text-[#DC1422] font-extrabold text-[12px]" aria-hidden="true">
                  /
                </span>
                <span>FOLLOW US</span>
              </div>
              <button
                type="button"
                onClick={() => onSelectSocialPost(SOCIAL_POSTS[0])}
                className="mt-2.5 inline-flex items-center gap-3 text-[15px] font-bold text-white hover:text-[#DC1422] transition-colors group"
              >
                <span>@yunk.apparel</span>
                <ExternalLink
                  className="w-3.5 h-3.5 text-white/60 group-hover:text-[#DC1422] transition-colors"
                  strokeWidth={1.8}
                />
              </button>
            </div>

            {/* Right 5 Editorial Tiles */}
            <div className="w-full flex-1 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
              {SOCIAL_POSTS.map((post) => (
                <button
                  key={post.id}
                  type="button"
                  onClick={() => onSelectSocialPost(post)}
                  aria-label={`View post: ${post.caption}`}
                  className="group relative aspect-[16/10] rounded-[8px] overflow-hidden bg-[#141416] border border-white/10 hover:border-white/30 transition-all"
                >
                  {post.type === 'hydrophobic' ? (
                    <HydrophobicFabricVisual className="w-full h-full transition-transform duration-300 group-hover:scale-105" />
                  ) : (
                    <img
                      src={post.image}
                      alt={post.caption}
                      referrerPolicy="no-referrer"
                      style={{ objectPosition: post.objectPosition }}
                      className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 ${
                        post.imageClass ?? ''
                      }`}
                    />
                  )}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
