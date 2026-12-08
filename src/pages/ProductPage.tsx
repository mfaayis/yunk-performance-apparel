import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Package, Ruler, ShieldCheck } from 'lucide-react';
import { Product, SIZE_GUIDE, SizeOption, formatINR } from '../data/catalog';
import { AppLink } from '../lib/router';

interface ProductPageProps {
  productId: string;
  search: string;
  products: Product[];
  onAddToCart: (product: Product, variantIndex: number, size: SizeOption) => void;
}

export function ProductPage({
  productId,
  search,
  products,
  onAddToCart,
}: ProductPageProps) {
  const product = products.find((p) => p.id === productId);
  const queryVariant = Number(new URLSearchParams(search).get('variant') ?? '0');
  const safeInitial =
    product && Number.isFinite(queryVariant) && queryVariant >= 0 && queryVariant < product.variants.length
      ? queryVariant
      : 0;

  const [variantIdx, setVariantIdx] = useState(safeInitial);
  const [size, setSize] = useState<SizeOption>('M');
  const [showSizeGuide, setShowSizeGuide] = useState(false);

  useEffect(() => {
    setVariantIdx(safeInitial);
    setSize('M');
    setShowSizeGuide(false);
  }, [productId, safeInitial]);

  if (!product) {
    return (
      <div className="min-h-screen bg-[#080808] text-white pt-[130px] pb-24 px-6 lg:px-14">
        <div className="max-w-xl mx-auto text-center">
          <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#DC1422]">
            404 · NOT FOUND
          </p>
          <h1 className="mt-3 text-3xl font-extrabold">Piece Not Found</h1>
          <p className="mt-3 text-sm text-white/65">
            This item is no longer available or the URL may be incorrect.
          </p>
          <AppLink
            to="/shop"
            className="mt-7 inline-flex items-center gap-2 bg-white text-[#09090B] px-6 py-3 rounded-full text-[11px] font-bold tracking-[0.12em] uppercase hover:bg-neutral-200 transition-colors"
          >
            <span>Browse All Gear</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </AppLink>
        </div>
      </div>
    );
  }

  const activeVariant = product.variants[variantIdx] ?? product.variants[0];
  const related = products.filter((p) => p.id !== product.id).slice(0, 3);

  return (
    <div className="min-h-screen bg-[#080808] ambient-crimson-bg text-white pt-[96px]">
      {/* Breadcrumb Bar */}
      <div className="border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-14 py-4 flex flex-wrap items-center justify-between gap-4">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-white/55">
            <AppLink to="/" className="hover:text-white transition-colors">
              Home
            </AppLink>
            <span>/</span>
            <AppLink to="/shop" className="hover:text-white transition-colors">
              Shop
            </AppLink>
            <span>/</span>
            <span className="text-white">{product.name}</span>
          </nav>

          <AppLink
            to="/shop"
            className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.12em] uppercase text-white/70 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Essentials</span>
          </AppLink>
        </div>
      </div>

      {/* Main Product Layout */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-14 py-10 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Studio Gallery */}
          <div className="lg:col-span-6 space-y-4">
            <div className="aspect-[1/1.05] w-full rounded-2xl overflow-hidden bg-[#141416] border border-white/10">
              <img
                src={activeVariant.image}
                alt={`${product.name} — ${activeVariant.name}`}
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover object-top ${activeVariant.filterClass ?? ''}`}
              />
            </div>

            {product.variants.length > 1 && (
              <div className="grid grid-cols-3 gap-3">
                {product.variants.map((v, idx) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setVariantIdx(idx)}
                    className={`aspect-[4/3] rounded-lg overflow-hidden bg-[#141416] border transition-all ${
                      idx === variantIdx
                        ? 'border-white ring-1 ring-white'
                        : 'border-white/10 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={v.image}
                      alt={v.name}
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover object-top ${v.filterClass ?? ''}`}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Purchase Details (Frosted Glass Panel) */}
          <div className="lg:col-span-6 lg:sticky lg:top-24 glass-dark rounded-2xl p-6 sm:p-8">
            <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-white/60">
              <span className="text-[#DC1422] mr-1.5">/</span>
              {product.category} · {product.gsm}
            </p>
            <h1 className="mt-2.5 text-3xl sm:text-4xl font-extrabold tracking-tight">
              {product.name}
            </h1>
            <p className="mt-1 text-sm text-white/60">{product.subtitle}</p>
            <p className="mt-4 text-2xl font-bold tabular-nums">{formatINR(product.price)}</p>

            <p className="mt-5 text-sm leading-relaxed text-white/75">{product.description}</p>

            {/* Colorway Picker */}
            <div className="mt-7">
              <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-white/65">
                Colour: <span className="text-white">{activeVariant.name}</span>
              </p>
              <div className="mt-3 flex items-center gap-3">
                {product.variants.map((v, idx) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setVariantIdx(idx)}
                    aria-label={v.name}
                    className={`w-7 h-7 rounded-full transition-transform ${
                      idx === variantIdx
                        ? 'ring-2 ring-offset-2 ring-offset-[#080808] ring-white scale-105'
                        : 'opacity-80 hover:opacity-100'
                    }`}
                    style={{ backgroundColor: v.hex }}
                  />
                ))}
              </div>
            </div>

            {/* Size Picker */}
            <div className="mt-7">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-white/65">
                  Size: <span className="text-white">{size}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setShowSizeGuide((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 text-xs text-white/65 hover:text-white underline underline-offset-4"
                >
                  <Ruler className="w-3.5 h-3.5" />
                  <span>{showSizeGuide ? 'Hide Size Guide' : 'Size Guide'}</span>
                </button>
              </div>

              <div className="mt-3 grid grid-cols-4 gap-2.5">
                {(['S', 'M', 'L', 'XL'] as SizeOption[]).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSize(s)}
                    className={`py-3 rounded-md text-xs font-bold border transition-colors ${
                      size === s
                        ? 'bg-white text-[#09090B] border-white'
                        : 'bg-transparent text-white/80 border-white/15 hover:border-white/45'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>

              {showSizeGuide && (
                <div className="mt-4 p-4 rounded-lg bg-white/[0.04] border border-white/10 text-xs">
                  <div className="grid grid-cols-4 font-bold text-white/60 pb-2 border-b border-white/10">
                    <span>Size</span>
                    <span>Chest</span>
                    <span>Length</span>
                    <span>Shoulder</span>
                  </div>
                  {SIZE_GUIDE.map((row) => (
                    <div key={row.size} className="grid grid-cols-4 py-1.5 text-white/85 tabular-nums">
                      <span className="font-semibold text-white">{row.size}</span>
                      <span>{row.chest}</span>
                      <span>{row.length}</span>
                      <span>{row.shoulder}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => onAddToCart(product, variantIdx, size)}
              className="mt-8 w-full bg-white hover:bg-neutral-200 text-[#09090B] py-4 rounded-full text-[11px] font-bold tracking-[0.14em] uppercase transition-colors"
            >
              ADD TO BAG — {formatINR(product.price)}
            </button>

            <div className="mt-7 pt-6 border-t border-white/10 space-y-3 text-xs text-white/65">
              <div className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-[#DC1422] shrink-0" />
                <span>{product.fabric}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Package className="w-4 h-4 text-[#DC1422] shrink-0" />
                <span>Free express shipping across India above ₹1,999</span>
              </div>
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#DC1422] shrink-0" />
                <span>14-day hassle-free doorstep size exchange</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="bg-[#F4F2EE] text-[#111111] py-14 border-t border-white/10">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-14">
          <div className="flex items-center justify-between gap-4 mb-8">
            <div>
              <p className="text-[11px] font-bold tracking-[0.14em] uppercase">
                <span className="text-[#DC1422] mr-1.5">/</span>
                COMPLETE THE KIT
              </p>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight">More From Drop 01</h2>
            </div>
            <AppLink
              to="/shop"
              className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.12em] uppercase hover:text-[#DC1422] transition-colors"
            >
              <span>Shop All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </AppLink>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {related.map((item) => (
              <AppLink
                key={item.id}
                to={`/product/${item.id}`}
                className="group block"
              >
                <div className="aspect-[1/1.02] rounded-[12px] overflow-hidden bg-[#17171A]">
                  <img
                    src={item.variants[0].image}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="mt-3 flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-bold group-hover:text-[#DC1422] transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-xs text-[#555555]">{item.subtitle}</p>
                  </div>
                  <span className="text-sm font-semibold tabular-nums">
                    {formatINR(item.price)}
                  </span>
                </div>
              </AppLink>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
