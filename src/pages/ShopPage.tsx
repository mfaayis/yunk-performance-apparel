import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Plus } from 'lucide-react';
import { Product, formatINR } from '../data/catalog';
import { AppLink } from '../lib/router';

export const CATEGORY_ROUTES = [
  { label: 'All', value: 'All', slug: '' },
  { label: 'New Arrivals', value: 'New', slug: 'new' },
  { label: 'T-Shirts', value: 'T-Shirts', slug: 't-shirts' },
  { label: 'Tanks', value: 'Tanks', slug: 'tanks' },
  { label: 'Bottoms', value: 'Bottoms', slug: 'bottoms' },
] as const;

export function categoryFromSlug(slug?: string): string {
  if (!slug) return 'All';
  const match = CATEGORY_ROUTES.find(
    (c) => c.slug.toLowerCase() === slug.toLowerCase()
  );
  return match ? match.value : 'All';
}

interface ShopPageProps {
  products: Product[];
  categorySlug?: string;
  mode?: 'shop' | 'collections';
  onQuickAdd: (product: Product, variantIndex: number) => void;
}

export function ShopPage({
  products,
  categorySlug,
  mode = 'shop',
  onQuickAdd,
}: ShopPageProps) {
  const [selectedVariants, setSelectedVariants] = useState<Record<string, number>>({});
  const activeCategory = categoryFromSlug(categorySlug);

  const filtered = products.filter((p) => {
    if (activeCategory === 'All') return true;
    if (activeCategory === 'New') return Boolean(p.isNew);
    return p.category === activeCategory;
  });

  const basePath = mode === 'collections' ? '/collections' : '/shop';

  return (
    <div className="min-h-screen flex flex-col text-white">
      {/* Dark Editorial Page Header */}
      <section className="pt-[112px] pb-14 border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-14">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <AppLink
              to="/"
              className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.16em] uppercase text-white/65 hover:text-[#FF003D] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </AppLink>
            <span className="font-mono text-[11px] font-semibold tracking-[0.16em] uppercase text-white/50 tabular-nums">
              {filtered.length} {filtered.length === 1 ? 'Piece' : 'Pieces'}
            </span>
          </div>

          <div className="mt-6 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="font-mono text-[10px] font-bold tracking-[0.42em] uppercase text-[#FF003D] flex items-center gap-2.5">
                <span className="w-5 h-px bg-[#FF003D] inline-block" aria-hidden="true" />
                <span>{mode === 'collections' ? 'DROP 01 COLLECTION' : 'YUNK® STORE'}</span>
              </p>
              <h1 className="mt-3 font-display text-[48px] sm:text-[64px] uppercase leading-[0.94]">
                {mode === 'collections' ? (
                  <>
                    BUILT DIFFERENTLY{' '}
                    <span className="text-[#FF003D] text-glow-red">
                      DROP 01
                    </span>
                  </>
                ) : activeCategory === 'All' ? (
                  'PERFORMANCE ESSENTIALS'
                ) : activeCategory === 'New' ? (
                  'NEW ARRIVALS'
                ) : (
                  activeCategory.toUpperCase()
                )}
              </h1>
              <p className="mt-3 text-sm text-white/65 max-w-xl leading-relaxed">
                {mode === 'collections'
                  ? 'Engineered silhouettes built around stretch-reveal micro-mesh paneling, 4-way recovery knits, and zero-distraction athletic tailoring.'
                  : 'Technical training tops, compression layers, and 4-way stretch bottoms engineered for movement in and beyond the gym.'}
              </p>
            </div>

            {mode === 'collections' && (
              <AppLink
                to="/technology"
                className="self-start lg:self-end inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-white/25 hover:border-white text-[11px] font-bold tracking-[0.12em] uppercase text-white transition-colors whitespace-nowrap"
              >
                <span>Explore Fabric Tech</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </AppLink>
            )}
          </div>

          {/* URL-backed Category Tabs */}
          <div className="mt-8 flex flex-wrap items-center gap-2">
            {CATEGORY_ROUTES.map((cat) => {
              const target = cat.slug ? `${basePath}/${cat.slug}` : basePath;
              const isActive = activeCategory === cat.value;
              return (
                <AppLink
                  key={cat.value}
                  to={target}
                  className={`px-4 py-2 rounded-full text-[11px] font-bold tracking-[0.1em] uppercase transition-colors ${
                    isActive
                      ? 'bg-white text-[#09090B]'
                      : 'bg-[#161618] text-white/75 hover:bg-[#222226] hover:text-white'
                  }`}
                >
                  {cat.label}
                </AppLink>
              );
            })}
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="flex-1 py-14 lg:py-16">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
            {filtered.map((product) => {
              const variantIdx = selectedVariants[product.id] ?? 0;
              const activeVariant = product.variants[variantIdx] ?? product.variants[0];
              const productHref = `/product/${product.id}?variant=${variantIdx}`;

              return (
                <article key={product.id} className="group flex flex-col">
                  <div className="relative aspect-[1/1.04] w-full rounded-[12px] overflow-hidden bg-[#111114] border border-white/10 group-hover:border-[#FF003D]/50 transition-all duration-200 group-hover:-translate-y-0.5">
                    <AppLink
                      to={productHref}
                      className="block w-full h-full"
                      aria-label={`View ${product.name} — ${product.subtitle}`}
                    >
                      <img
                        src={activeVariant.image}
                        alt={`${product.name} — ${activeVariant.name}`}
                        referrerPolicy="no-referrer"
                        className={`w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03] ${
                          activeVariant.filterClass ?? ''
                        }`}
                      />
                    </AppLink>

                    {product.isNew && (
                      <span className="absolute top-3 left-3 bg-[#FF003D] text-white px-2.5 py-1 rounded font-mono text-[10px] font-bold tracking-[0.12em] uppercase pointer-events-none">
                        New
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => onQuickAdd(product, variantIdx)}
                      className="absolute bottom-3 right-3 bg-white hover:bg-[#FF003D] text-black hover:text-white px-3.5 py-1.5 rounded-full text-[10.5px] font-bold tracking-[0.08em] uppercase inline-flex items-center gap-1 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 focus-visible:opacity-100 transition-all duration-150 shadow-md"
                    >
                      <Plus className="w-3 h-3" strokeWidth={2.5} />
                      <span>Quick Add</span>
                    </button>
                  </div>

                  <div className="mt-3.5 flex items-start justify-between gap-3 px-0.5">
                    <AppLink to={productHref} className="text-left group/title min-w-0">
                      <h2 className="text-[15px] font-bold text-white group-hover/title:text-[#FF003D] transition-colors leading-snug">
                        {product.name}
                      </h2>
                      <p className="text-xs text-white/55 mt-0.5">{product.subtitle}</p>
                      <p className="text-[13.5px] font-mono font-semibold text-white tabular-nums mt-1">
                        {formatINR(product.price)}
                      </p>
                    </AppLink>

                    <div
                      className="flex items-center gap-1.5 pt-1 shrink-0"
                      role="radiogroup"
                      aria-label={`Color options for ${product.name}`}
                    >
                      {product.variants.map((variant, idx) => {
                        const isSelected = idx === variantIdx;
                        return (
                          <button
                            key={variant.id}
                            type="button"
                            onClick={() =>
                              setSelectedVariants((prev) => ({
                                ...prev,
                                [product.id]: idx,
                              }))
                            }
                            aria-label={variant.name}
                            aria-checked={isSelected}
                            role="radio"
                            title={variant.name}
                            className={`w-[14px] h-[14px] rounded-full transition-transform ${
                              isSelected
                                ? 'ring-[1.5px] ring-offset-[2px] ring-offset-black ring-white scale-105'
                                : 'hover:scale-110'
                            }`}
                            style={{ backgroundColor: variant.hex }}
                          />
                        );
                      })}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
