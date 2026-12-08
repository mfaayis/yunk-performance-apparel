import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Package, ShieldCheck } from 'lucide-react';
import { FAQS, SIZE_GUIDE } from '../data/catalog';
import { AppLink } from '../lib/router';

interface PageShellProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

function InfoPageShell({ eyebrow, title, subtitle, children }: PageShellProps) {
  return (
    <div className="min-h-screen bg-[#080808] text-white pt-[112px] pb-20">
      <div className="max-w-4xl mx-auto px-6 lg:px-10">
        <AppLink
          to="/"
          className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] uppercase text-white/65 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Home</span>
        </AppLink>

        <div className="mt-6">
          <p className="font-mono text-[11px] font-bold tracking-[0.16em] uppercase text-white/80">
            <span className="text-[#DC1422] mr-2">/</span>
            {eyebrow}
          </p>
          <h1 className="mt-2.5 font-display uppercase text-4xl sm:text-5xl tracking-tight leading-[0.96]">{title}</h1>
          {subtitle && (
            <p className="mt-3 text-sm text-white/65 leading-relaxed max-w-2xl">{subtitle}</p>
          )}
        </div>

        <div className="mt-10 rounded-2xl border border-white/12 bg-[#0E0E10] p-6 sm:p-8">
          {children}
        </div>
      </div>
    </div>
  );
}

export function SustainabilityPage() {
  return (
    <InfoPageShell
      eyebrow="ABOUT YUNK®"
      title="Sustainability"
      subtitle="Built to outlast seasonal cycles with closed-loop recycled performance yarns."
    >
      <div className="space-y-4 text-sm text-white/75 leading-relaxed">
        <p className="text-white font-semibold">Built to outlast seasonal cycles.</p>
        <p>
          Over 72% of our micro-polyester yarn is spun from certified post-consumer recycled filament, dyed using closed-loop low-water processes. By engineering high-recovery knits that hold structure across 200+ washes, we reduce replacement waste.
        </p>
        <div className="pt-4">
          <AppLink
            to="/shop"
            className="inline-flex items-center gap-2 bg-white text-[#09090B] px-6 py-3 rounded-full text-[11px] font-bold tracking-[0.12em] uppercase hover:bg-neutral-200 transition-colors"
          >
            <span>Shop Drop 01</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </AppLink>
        </div>
      </div>
    </InfoPageShell>
  );
}

export function ContactPage() {
  const [contactSent, setContactSent] = useState(false);

  return (
    <InfoPageShell
      eyebrow="SUPPORT"
      title="Contact YUNK®"
      subtitle="Questions on sizing, wholesale, or athlete partnerships? Our studio team replies within 24 hours."
    >
      {contactSent ? (
        <div className="py-8 text-center space-y-3">
          <Check className="w-9 h-9 text-[#DC1422] mx-auto" />
          <p className="text-lg font-bold text-white">Message received.</p>
          <p className="text-xs text-white/60">
            Our studio team replies within 24 hours at support@yunk.apparel.
          </p>
          <button
            type="button"
            onClick={() => setContactSent(false)}
            className="mt-3 text-xs underline underline-offset-4 text-white/75 hover:text-white"
          >
            Send another message
          </button>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setContactSent(true);
          }}
          className="space-y-4 max-w-lg"
        >
          <div>
            <label className="block text-[11px] font-semibold tracking-[0.1em] uppercase text-white/70 mb-1.5">
              Email Address
            </label>
            <input
              required
              type="email"
              placeholder="you@example.com"
              className="w-full bg-[#151517] border border-white/15 rounded px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-white/50"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold tracking-[0.1em] uppercase text-white/70 mb-1.5">
              Message
            </label>
            <textarea
              required
              rows={4}
              placeholder="How can we help?"
              className="w-full bg-[#151517] border border-white/15 rounded px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-white/50"
            />
          </div>
          <button
            type="submit"
            className="bg-white text-[#09090B] px-7 py-3 rounded-full text-[11px] font-bold tracking-[0.12em] uppercase hover:bg-neutral-200 transition-colors"
          >
            SEND MESSAGE
          </button>
        </form>
      )}
    </InfoPageShell>
  );
}

export function FaqsPage() {
  return (
    <InfoPageShell
      eyebrow="HELP CENTER"
      title="Frequently Asked Questions"
      subtitle="Everything about stretch-reveal engineering, sizing, washing, and exchanges."
    >
      <div className="space-y-5">
        {FAQS.map((item) => (
          <div key={item.q} className="pb-5 border-b border-white/10 last:border-0 last:pb-0">
            <h2 className="text-xs font-bold uppercase tracking-wider text-white">{item.q}</h2>
            <p className="mt-2 text-sm text-white/70 leading-relaxed">{item.a}</p>
          </div>
        ))}
      </div>
    </InfoPageShell>
  );
}

export function ShippingPage() {
  return (
    <InfoPageShell
      eyebrow="HELP CENTER"
      title="Shipping & Returns"
      subtitle="Fast dispatch across India with free 14-day doorstep size exchanges."
    >
      <div className="space-y-6 text-sm">
        <div className="flex items-start gap-3.5">
          <Package className="w-5 h-5 text-[#DC1422] shrink-0 mt-0.5" />
          <div>
            <h2 className="font-bold text-white uppercase tracking-wide text-xs">
              Express Dispatch
            </h2>
            <p className="mt-1.5 text-white/70 leading-relaxed">
              Orders placed before 4 PM IST dispatch same day. Free shipping above ₹1,999 (₹149 flat fee below). Estimated delivery: 2–4 business days.
            </p>
          </div>
        </div>
        <div className="flex items-start gap-3.5">
          <ShieldCheck className="w-5 h-5 text-[#DC1422] shrink-0 mt-0.5" />
          <div>
            <h2 className="font-bold text-white uppercase tracking-wide text-xs">
              14-Day Hassle-Free Exchanges &amp; Returns
            </h2>
            <p className="mt-1.5 text-white/70 leading-relaxed">
              Need a different size? Instant doorstep pickup and free replacement dispatch within 14 days of delivery for unworn items with tags attached.
            </p>
          </div>
        </div>
      </div>
    </InfoPageShell>
  );
}

export function SizeGuidePage() {
  return (
    <InfoPageShell
      eyebrow="FIT & SIZING"
      title="Athletic Fit Size Guide"
      subtitle="Tailored athletic taper through the chest and waist. Measurements shown in inches for garment flat-lay."
    >
      <div className="rounded-lg border border-white/10 overflow-hidden text-xs sm:text-sm">
        <div className="grid grid-cols-4 bg-[#151517] px-4 py-3 font-bold uppercase tracking-wider text-white/70">
          <span>Size</span>
          <span>Chest</span>
          <span>Length</span>
          <span>Shoulder</span>
        </div>
        {SIZE_GUIDE.map((row) => (
          <div
            key={row.size}
            className="grid grid-cols-4 px-4 py-3.5 border-t border-white/10 tabular-nums"
          >
            <span className="font-bold text-white">{row.size}</span>
            <span className="text-white/80">{row.chest}</span>
            <span className="text-white/80">{row.length}</span>
            <span className="text-white/80">{row.shoulder}</span>
          </div>
        ))}
      </div>
    </InfoPageShell>
  );
}

export function AccountPage() {
  const [sentEmail, setSentEmail] = useState<string | null>(null);
  const [email, setEmail] = useState('');

  return (
    <InfoPageShell
      eyebrow="YUNK PERFORMANCE CLUB"
      title="Member Account"
      subtitle="Sign in with your order email to check live dispatch status, manage exchanges, or access Drop 02 early."
    >
      {sentEmail ? (
        <div className="py-6 space-y-3">
          <Check className="w-8 h-8 text-[#DC1422]" />
          <p className="text-base font-bold text-white">Magic link sent</p>
          <p className="text-xs text-white/65">
            Check <span className="text-white font-medium">{sentEmail}</span> to access your YUNK orders and early drops.
          </p>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (email.trim()) setSentEmail(email.trim());
          }}
          className="space-y-4 max-w-md"
        >
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email address"
            className="w-full bg-[#151517] border border-white/15 rounded px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-white/50"
          />
          <button
            type="submit"
            className="w-full bg-white text-[#09090B] py-3 rounded-full text-[11px] font-bold tracking-[0.14em] uppercase hover:bg-neutral-200 transition-colors"
          >
            SEND MAGIC LOGIN LINK
          </button>
        </form>
      )}
    </InfoPageShell>
  );
}
