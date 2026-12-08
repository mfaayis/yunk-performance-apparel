import React, { useState } from 'react';
import { ArrowRight, ArrowLeft, Plus } from 'lucide-react';
import { Product, formatINR } from '../data/catalog';
import { AppLink } from '../lib/router';

interface CollectionSectionProps {
  products: Product[];
  onQuickAdd: (product: Product, variantIndex: number) => void;
}

export function CollectionSection({
  products,
  onQuickAdd,
}: CollectionSectionProps) {
  const [pageStart, setPageStart] = useState(0);
  const [selectedVariants, setSelectedVariants] = useState<Record<string, number>>({});

  const visibleCount = 3;
  const maxStart = Math.max(0, products.length - visibleCount);
  const visibleProducts = products.slice(pageStart, pageStart + visibleCount);

  const handleNext = () => {
    setPageStart((prev) => (prev >= maxStart ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setPageStart((prev) => (prev <= 0 ? maxStart : prev - 1));
  };

  return (
    <section
      id="collection"
      className="w-full text-white py-20 lg:py-24 border-b border-white/10"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-14">
        <div className="flex flex-col lg:flex-row items-start lg:items-center gap-10 lg:gap-10">
          {/* Left Editorial Intro */}
          <div className="w-full lg:w-[270px] xl:w-[300px] shrink-0">
            <p className="font-mono text-[10px] font-bold tracking-[0.45em] uppercase text-[#FF003D] flex items-center gap-2.5">
              <span className="w-5 h-px bg-[#FF003D] inline-block" aria-hidden="true" />
              <span>THE COLLECTION</span>
            </p>

            <h2 className="mt-4 font-display text-[44px] sm:text-[52px] leading-[0.94] uppercase text-white">
              PERFORMANCE
              <br />
              <span className="text-[#FF003D]">ESSENTIALS.</span>
            </h2>

            <p className="mt-4 text-[14px] leading-[1.6] text-white/60 max-w-[255px]">
              Training apparel engineered for comfort, stretch-reveal mobility, and ruthless everyday structure.
            </p>

            <AppLink
              to="/shop"
              className="mt-7 bg-white hover:bg-[#FF003D] text-black hover:text-white px-7 py-3.5 rounded-full text-[11px] font-bold tracking-[0.14em] uppercase inline-flex items-center gap-3 transition-colors whitespace-nowrap"
            >
              <span>SHOP ALL</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.2} />
            </AppLink>
          </div>

          {/* Right Product Grid + Carousel Arrow */}
          <div className="w-full flex-1 min-w-0 flex items-center gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 flex-1">
              {visibleProducts.map((product) => {
                const variantIdx = selectedVariants[product.id] ?? 0;
                const activeVariant = product.variants[variantIdx] ?? product.variants[0];
                const productHref = `/product/${product.id}?variant=${variantIdx}`;

                return (
                  <article key={product.id} className="group flex flex-col">
                    {/* Dark Studio Image Card */}
                    <div className="relative aspect-[1/1.02] w-full rounded-[12px] overflow-hidden bg-[#111114] border border-white/10 group-hover:border-[#FF003D]/50 transition-all duration-200 group-hover:-translate-y-0.5">
                      <AppLink
                        to={productHref}
                        className="block w-full h-full"
                        aria-label={`View ${product.name} — ${activeVariant.name}`}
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

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onQuickAdd(product, variantIdx);
                        }}
                        className="absolute bottom-3 right-3 bg-white hover:bg-[#FF003D] text-black hover:text-white px-3.5 py-1.5 rounded-full text-[10.5px] font-bold tracking-[0.08em] uppercase inline-flex items-center gap-1 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 focus-visible:opacity-100 transition-all duration-150 shadow-md"
                      >
                        <Plus className="w-3 h-3" strokeWidth={2.5} />
                        <span>Quick Add</span>
                      </button>
                    </div>

                    {/* Product Info & Swatches Row */}
                    <div className="mt-3.5 flex items-start justify-between gap-2 px-0.5">
                      <AppLink to={productHref} className="text-left group/title">
                        <h3 className="text-[14px] font-bold text-white group-hover/title:text-[#FF003D] transition-colors leading-snug">
                          {product.name}
                        </h3>
                        <p className="text-[13px] font-mono text-white/60 tabular-nums mt-0.5">
                          {formatINR(product.price)}
                        </p>
                      </AppLink>

                      {/* Color Swatch Dots */}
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
                              className={`w-[13px] h-[13px] rounded-full transition-transform ${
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

            {/* Carousel Controls */}
            <div className="hidden sm:flex flex-col items-center gap-2 shrink-0 self-center -mt-10">
              <button
                type="button"
                onClick={handleNext}
                aria-label="View next products"
                className="w-10 h-10 rounded-full border border-white/25 hover:border-[#FF003D] hover:bg-[#FF003D] text-white flex items-center justify-center transition-colors"
              >
                <ArrowRight className="w-4 h-4" strokeWidth={1.8} />
              </button>
              {pageStart > 0 && (
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="View previous products"
                  className="w-8 h-8 rounded-full border border-white/15 hover:border-white text-white/70 hover:text-white flex items-center justify-center transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.8} />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
