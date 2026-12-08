import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { YunkWordmark } from './Icons';

interface FooterProps {
  onSelectCategory: (category: string) => void;
  onOpenModal: (modal: 'story' | 'technology' | 'sustainability' | 'contact' | 'faqs' | 'shipping' | 'size-guide') => void;
}

export function Footer({ onSelectCategory, onOpenModal }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="w-full bg-[#080809] text-white border-t border-white/10">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-14 pt-14 pb-10">
        {/* Top 5-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Col 1: Brand */}
          <div className="lg:col-span-3">
            <a href="#top" className="inline-block text-white" aria-label="YUNK Home">
              <YunkWordmark className="h-[18px]" />
            </a>
            <p className="mt-4 text-[12.5px] leading-[1.65] text-white/55 max-w-[215px]">
              Performance apparel for training, recovery and everyday life.
            </p>
          </div>

          {/* Col 2: SHOP */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-bold tracking-[0.14em] uppercase text-white">
              SHOP
            </h3>
            <ul className="mt-4 space-y-2.5 text-[12.5px] text-white/55">
              {[
                { label: 'New Arrivals', value: 'New' },
                { label: 'T-Shirts', value: 'T-Shirts' },
                { label: 'Tanks', value: 'Tanks' },
                { label: 'Bottoms', value: 'Bottoms' },
                { label: 'Accessories', value: 'All' },
              ].map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(item.value)}
                    className="hover:text-white transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: ABOUT */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-bold tracking-[0.14em] uppercase text-white">
              ABOUT
            </h3>
            <ul className="mt-4 space-y-2.5 text-[12.5px] text-white/55">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal('story')}
                  className="hover:text-white transition-colors"
                >
                  Our Story
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal('technology')}
                  className="hover:text-white transition-colors"
                >
                  Technology
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal('sustainability')}
                  className="hover:text-white transition-colors"
                >
                  Sustainability
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal('contact')}
                  className="hover:text-white transition-colors"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: HELP */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-bold tracking-[0.14em] uppercase text-white">
              HELP
            </h3>
            <ul className="mt-4 space-y-2.5 text-[12.5px] text-white/55">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal('faqs')}
                  className="hover:text-white transition-colors"
                >
                  FAQs
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal('shipping')}
                  className="hover:text-white transition-colors"
                >
                  Shipping
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal('shipping')}
                  className="hover:text-white transition-colors"
                >
                  Returns
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal('size-guide')}
                  className="hover:text-white transition-colors"
                >
                  Size Guide
                </button>
              </li>
            </ul>
          </div>

          {/* Col 5: STAY IN THE LOOP */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-bold tracking-[0.14em] uppercase text-white">
              STAY IN THE LOOP
            </h3>
            <p className="mt-4 text-[12.5px] leading-[1.6] text-white/55">
              Get updates on new drops, exclusive offers and more.
            </p>

            <form onSubmit={handleSubmit} className="mt-4" noValidate>
              <div className="flex items-stretch border border-white/25 rounded-[3px] overflow-hidden focus-within:border-white/70 transition-colors">
                <label htmlFor="yunk-newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="yunk-newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (subscribed) setSubscribed(false);
                    if (error) setError('');
                  }}
                  placeholder="Enter your email"
                  className="flex-1 min-w-0 bg-transparent px-3.5 py-2.5 text-[12.5px] text-white placeholder:text-white/40 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="w-11 bg-white hover:bg-neutral-200 text-[#09090B] flex items-center justify-center shrink-0 transition-colors"
                >
                  {subscribed ? (
                    <Check className="w-4 h-4" strokeWidth={2.4} />
                  ) : (
                    <ArrowRight className="w-4 h-4" strokeWidth={2} />
                  )}
                </button>
              </div>

              {error && <p className="mt-2 text-[11.5px] text-[#DC1422]">{error}</p>}
              {subscribed && (
                <p className="mt-2 text-[11.5px] text-white/75">
                  You&apos;re in. Early access to Drop 02 will land in your inbox.
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Copyright & Social Row */}
        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[11.5px] text-white/45">© 2026 YUNK®. All rights reserved.</p>

          <div className="flex items-center gap-5 text-white/70">
            {/* Instagram */}
            <button
              type="button"
              onClick={() => onOpenModal('contact')}
              aria-label="YUNK on Instagram"
              className="hover:text-white transition-colors"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="w-4 h-4">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
              </svg>
            </button>

            {/* YouTube */}
            <button
              type="button"
              onClick={() => onOpenModal('contact')}
              aria-label="YUNK on YouTube"
              className="hover:text-white transition-colors"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-[18px] h-[18px]">
                <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8ZM10 15.2V8.8l5.3 3.2-5.3 3.2Z" />
              </svg>
            </button>

            {/* Spotify */}
            <button
              type="button"
              onClick={() => onOpenModal('contact')}
              aria-label="YUNK Training Playlists on Spotify"
              className="hover:text-white transition-colors"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.58 14.43a.62.62 0 0 1-.85.2c-2.34-1.43-5.28-1.75-8.75-.96a.62.62 0 1 1-.27-1.22c3.8-.87 7.05-.49 9.67 1.12a.62.62 0 0 1 .2.86Zm1.22-2.72a.78.78 0 0 1-1.07.26c-2.68-1.65-6.77-2.12-9.94-1.16a.78.78 0 1 1-.45-1.49c3.62-1.1 8.13-.57 11.2 1.32a.78.78 0 0 1 .26 1.07Zm.1-2.83C14.7 8.97 9.4 8.79 6.32 9.73a.94.94 0 1 1-.54-1.8c3.53-1.07 9.38-.86 13.09 1.34a.94.94 0 0 1-.97 1.61Z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
