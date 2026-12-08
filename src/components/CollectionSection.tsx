import React, { useState } from 'react';
import { ArrowRight, ArrowLeft, Plus } from 'lucide-react';
import { Product, formatINR } from '../data/catalog';

interface CollectionSectionProps {
  products: Product[];
  onOpenProduct: (product: Product, variantIndex: number) => void;
  onQuickAdd: (product: Product, variantIndex: number) => void;
  onShopAll: () => void;
}

export function CollectionSection({
  products,
  onOpenProduct,
  onQuickAdd,
  onShopAll,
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
      className="w-full bg-[#F4F2EE] text-[#111111] py-16 lg:py-22"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-14">
        <div className="flex flex-col lg:flex-row items-start lg:items-center gap-10 lg:gap-8">
          {/* Left Editorial Intro */}
          <div className="w-full lg:w-[260px] xl:w-[285px] shrink-0">
            <div className="flex items-center gap-2 text-[11px] font-bold tracking-[0.14em] uppercase text-[#111111]">
              <span className="text-[#DC1422] font-extrabold text-[13px]" aria-hidden="true">
                /
              </span>
              <span>THE COLLECTION</span>
            </div>

            <h2 className="mt-4 text-[34px] sm:text-[38px] xl:text-[42px] font-extrabold tracking-[-0.03em] leading-[1.06] text-[#111111]">
              Performance
              <br />
              Essentials
            </h2>

            <p className="mt-4 text-[14px] leading-[1.6] text-[#4E4E4E] max-w-[235px]">
              Training apparel designed for comfort, mobility and style.
            </p>

            <button
              type="button"
              onClick={onShopAll}
              className="mt-7 bg-[#0B0B0B] hover:bg-[#232325] text-white px-7 py-3.5 rounded-[5px] text-[11px] font-bold tracking-[0.12em] uppercase inline-flex items-center gap-3.5 transition-colors whitespace-nowrap"
            >
              <span>SHOP ALL</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.2} />
            </button>
          </div>

          {/* Right Product Grid + Carousel Arrow */}
          <div className="w-full flex-1 min-w-0 flex items-center gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 flex-1">
              {visibleProducts.map((product) => {
                const variantIdx = selectedVariants[product.id] ?? 0;
                const activeVariant = product.variants[variantIdx] ?? product.variants[0];

                return (
                  <article key={product.id} className="group flex flex-col">
                    {/* Dark Studio Image Card */}
                    <div
                      onClick={() => onOpenProduct(product, variantIdx)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onOpenProduct(product, variantIdx);
                        }
                      }}
                      className="relative aspect-[1/1.02] w-full rounded-[12px] overflow-hidden bg-[#17171A] cursor-pointer transition-transform duration-200 group-hover:-translate-y-0.5"
                    >
                      <img
                        src={activeVariant.image}
                        alt={`${product.name} — ${activeVariant.name}`}
                        referrerPolicy="no-referrer"
                        className={`w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03] ${
                          activeVariant.filterClass ?? ''
                        }`}
                      />

                      {/* Subtle Quick Add CTA on hover */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onQuickAdd(product, variantIdx);
                        }}
                        className="absolute bottom-3 right-3 bg-white/95 hover:bg-white text-[#0B0B0B] px-3 py-1.5 rounded-full text-[10.5px] font-bold tracking-[0.08em] uppercase inline-flex items-center gap-1 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 focus-visible:opacity-100 transition-all duration-150 shadow-md"
                      >
                        <Plus className="w-3 h-3" strokeWidth={2.5} />
                        <span>Quick Add</span>
                      </button>
                    </div>

                    {/* Product Info & Swatches Row */}
                    <div className="mt-3 flex items-start justify-between gap-2 px-0.5">
                      <button
                        type="button"
                        onClick={() => onOpenProduct(product, variantIdx)}
                        className="text-left group/title"
                      >
                        <h3 className="text-[13.5px] font-bold text-[#111111] group-hover/title:text-[#DC1422] transition-colors leading-snug">
                          {product.name}
                        </h3>
                        <p className="text-[13px] font-medium text-[#555555] tabular-nums mt-0.5">
                          {formatINR(product.price)}
                        </p>
                      </button>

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
                                  ? 'ring-[1.5px] ring-offset-[2px] ring-offset-[#F4F2EE] ring-[#111111] scale-105'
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
                className="w-10 h-10 rounded-full border border-[#111111]/45 hover:border-[#111111] hover:bg-[#111111] hover:text-white text-[#111111] flex items-center justify-center transition-colors"
              >
                <ArrowRight className="w-4 h-4" strokeWidth={1.8} />
              </button>
              {pageStart > 0 && (
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="View previous products"
                  className="w-8 h-8 rounded-full border border-[#111111]/25 hover:border-[#111111] hover:bg-[#111111] hover:text-white text-[#111111]/70 flex items-center justify-center transition-colors"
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
