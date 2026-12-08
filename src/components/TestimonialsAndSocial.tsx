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
        className="w-full text-white py-16 lg:py-20 border-b border-white/10"
      >
        <div className="max-w-[1440px] mx-auto px-6 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-start">
            {/* Left Heading */}
            <div className="lg:col-span-3 pt-1">
              <p className="font-mono text-[10px] font-bold tracking-[0.45em] uppercase text-[#FF003D] flex items-center gap-2.5">
                <span className="w-5 h-px bg-[#FF003D] inline-block" aria-hidden="true" />
                <span>ATHLETE REVIEWS</span>
              </p>
              <h2 className="mt-3 font-display text-3xl uppercase text-white">
                FIELD VERIFIED.
              </h2>
            </div>

            {/* Right 3 Customer Reviews */}
            <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10">
              {REVIEWS.map((review, index) => (
                <blockquote
                  key={review.id}
                  className={`${
                    index === 0 ? 'pb-6 md:pb-0 md:pr-8' : index === 1 ? 'py-6 md:py-0 md:px-8' : 'pt-6 md:pt-0 md:pl-8'
                  } flex flex-col justify-between`}
                >
                  <div>
                    <div
                      className="flex items-center gap-1 text-[#FF003D]"
                      aria-label={`${review.rating} out of 5 stars`}
                    >
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="w-3.5 h-3.5 fill-[#FF003D] text-[#FF003D]"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <p className="mt-3 text-[13.5px] leading-[1.6] text-white/75">
                      {review.quote}
                    </p>
                  </div>
                  <footer className="mt-4 text-[12px] font-mono font-bold text-white/90">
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
        className="w-full text-white py-12 lg:py-14 border-b border-white/10"
      >
        <div className="max-w-[1440px] mx-auto px-6 lg:px-14">
          <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6 lg:gap-8">
            {/* Left Handle Block */}
            <div className="w-full lg:w-[215px] shrink-0">
              <p className="font-mono text-[10px] font-bold tracking-[0.4em] uppercase text-[#FF003D] flex items-center gap-2">
                <span className="w-4 h-px bg-[#FF003D] inline-block" aria-hidden="true" />
                <span>FOLLOW US</span>
              </p>
              <button
                type="button"
                onClick={() => onSelectSocialPost(SOCIAL_POSTS[0])}
                className="mt-2.5 inline-flex items-center gap-3 text-[15px] font-bold text-white hover:text-[#FF003D] transition-colors group"
              >
                <span>@yunk.apparel</span>
                <ExternalLink
                  className="w-3.5 h-3.5 text-white/60 group-hover:text-[#FF003D] transition-colors"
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
                  className="group relative aspect-[16/10] rounded-[8px] overflow-hidden bg-[#111114] border border-white/10 hover:border-[#FF003D]/60 transition-all"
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
