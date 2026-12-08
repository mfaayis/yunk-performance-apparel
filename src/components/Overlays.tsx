import React, { useState, useEffect } from 'react';
import {
  X,
  Plus,
  Minus,
  Trash2,
  ArrowRight,
  Check,
  Play,
  Pause,
  SlidersHorizontal,
  Ruler,
  Package,
  ShieldCheck,
} from 'lucide-react';
import {
  ASSETS,
  CartItem,
  FAQS,
  Product,
  SIZE_GUIDE,
  SizeOption,
  SocialPost,
  formatINR,
} from '../data/catalog';
import { HydrophobicFabricVisual } from './Icons';

/* -------------------------------------------------------------------------- */
/* 1. SHOPPING BAG & CHECKOUT DRAWER                                          */
/* -------------------------------------------------------------------------- */

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemove: (key: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [orderId, setOrderId] = useState('');
  const [orderTotal, setOrderTotal] = useState(0);

  useEffect(() => {
    if (!open) {
      setTimeout(() => setStep('bag'), 200);
    }
  }, [open]);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const freeShipThreshold = 1999;
  const shipping = subtotal === 0 || subtotal >= freeShipThreshold ? 0 : 149;
  const total = subtotal + shipping;
  const remainingForFreeShip = Math.max(0, freeShipThreshold - subtotal);

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim() || !customerAddress.trim()) return;
    setOrderId(`YNK-2026-${Math.floor(1000 + Math.random() * 9000)}`);
    setOrderTotal(total);
    onClearCart();
    setStep('confirmed');
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping Bag">
      <div className="fixed inset-0 bg-black/70 backdrop-blur-xs" onClick={onClose} />

      <div className="relative z-10 w-full max-w-[440px] bg-[#0D0D0F] text-white h-full flex flex-col border-l border-white/10 shadow-2xl">
        {/* Header */}
        <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between">
          <div>
            <h2 className="text-sm font-bold tracking-[0.14em] uppercase">
              {step === 'bag'
                ? `YOUR BAG (${items.reduce((acc, i) => acc + i.quantity, 0)})`
                : step === 'checkout'
                  ? 'EXPRESS CHECKOUT'
                  : 'ORDER CONFIRMED'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close bag"
            className="p-1.5 text-white/60 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        {step === 'bag' && (
          <>
            {items.length > 0 && (
              <div className="px-6 py-3 bg-white/[0.03] border-b border-white/10">
                <p className="text-[11.5px] text-white/75">
                  {remainingForFreeShip === 0
                    ? 'You unlocked Free Express Shipping across India.'
                    : `Add ${formatINR(remainingForFreeShip)} more for Free Express Shipping.`}
                </p>
                <div className="mt-2 h-1 w-full bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#DC1422] transition-all duration-300"
                    style={{ width: `${Math.min(100, (subtotal / freeShipThreshold) * 100)}%` }}
                  />
                </div>
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {items.length === 0 ? (
                <div className="py-16 text-center">
                  <p className="text-sm font-semibold text-white">Your bag is empty</p>
                  <p className="mt-1.5 text-xs text-white/55">
                    Explore our Performance Essentials engineered for movement.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-6 bg-white text-[#09090B] px-6 py-3 rounded-full text-[11px] font-bold tracking-[0.12em] uppercase hover:bg-neutral-200 transition-colors"
                  >
                    CONTINUE SHOPPING
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={item.key}
                    className="flex gap-4 pb-4 border-b border-white/10 last:border-0"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className="w-20 h-24 rounded-md object-cover object-top bg-neutral-900 shrink-0"
                    />
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-sm font-bold text-white truncate">{item.name}</h3>
                          <button
                            type="button"
                            onClick={() => onRemove(item.key)}
                            aria-label={`Remove ${item.name}`}
                            className="text-white/40 hover:text-[#DC1422] transition-colors p-0.5"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <p className="text-xs text-white/55 mt-0.5">
                          {item.variantName} · Size {item.size}
                        </p>
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        <div className="inline-flex items-center border border-white/15 rounded">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, -1)}
                            aria-label="Decrease quantity"
                            className="px-2.5 py-1 text-white/75 hover:text-white"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2 text-xs font-semibold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, 1)}
                            aria-label="Increase quantity"
                            className="px-2.5 py-1 text-white/75 hover:text-white"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="text-sm font-bold tabular-nums">
                          {formatINR(item.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="p-6 border-t border-white/10 bg-[#0A0A0B] space-y-3">
                <div className="flex justify-between text-xs text-white/65">
                  <span>Subtotal</span>
                  <span className="tabular-nums text-white">{formatINR(subtotal)}</span>
                </div>
                <div className="flex justify-between text-xs text-white/65">
                  <span>Express Shipping</span>
                  <span className="tabular-nums text-white">
                    {shipping === 0 ? 'FREE' : formatINR(shipping)}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-bold pt-2 border-t border-white/10">
                  <span>Total</span>
                  <span className="tabular-nums">{formatINR(total)}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setStep('checkout')}
                  className="w-full mt-2 bg-white hover:bg-neutral-200 text-[#09090B] py-3.5 rounded-full text-[11px] font-bold tracking-[0.14em] uppercase inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <span>PROCEED TO CHECKOUT</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </>
        )}

        {step === 'checkout' && (
          <form onSubmit={handlePlaceOrder} className="flex-1 flex flex-col justify-between overflow-y-auto">
            <div className="p-6 space-y-4">
              <p className="text-xs text-white/60">
                Cash on Delivery &amp; UPI available at doorstep. Free 14-day size exchanges.
              </p>

              <div>
                <label className="block text-[11px] font-semibold tracking-[0.1em] uppercase text-white/70 mb-1.5">
                  Full Name
                </label>
                <input
                  required
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Arjun Menon"
                  className="w-full bg-[#151517] border border-white/15 rounded px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-white/50"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold tracking-[0.1em] uppercase text-white/70 mb-1.5">
                  Phone Number
                </label>
                <input
                  required
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full bg-[#151517] border border-white/15 rounded px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-white/50"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold tracking-[0.1em] uppercase text-white/70 mb-1.5">
                  Delivery Address &amp; PIN
                </label>
                <textarea
                  required
                  rows={3}
                  value={customerAddress}
                  onChange={(e) => setCustomerAddress(e.target.value)}
                  placeholder="14 Indiranagar 100ft Rd, Bengaluru 560038"
                  className="w-full bg-[#151517] border border-white/15 rounded px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-white/50"
                />
              </div>

              <div className="p-3.5 rounded bg-white/[0.04] border border-white/10 flex items-center justify-between text-xs">
                <span className="text-white/70">Payment Method</span>
                <span className="font-semibold text-white">Pay on Delivery / UPI</span>
              </div>
            </div>

            <div className="p-6 border-t border-white/10 space-y-3 bg-[#0A0A0B]">
              <div className="flex justify-between text-sm font-bold">
                <span>Payable Total</span>
                <span className="tabular-nums">{formatINR(total)}</span>
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep('bag')}
                  className="px-4 py-3.5 rounded-full border border-white/20 text-[11px] font-bold tracking-[0.12em] uppercase hover:border-white/50 transition-colors"
                >
                  BACK
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-[#DC1422] hover:bg-[#b8101c] text-white py-3.5 rounded-full text-[11px] font-bold tracking-[0.14em] uppercase transition-colors"
                >
                  CONFIRM ORDER
                </button>
              </div>
            </div>
          </form>
        )}

        {step === 'confirmed' && (
          <div className="flex-1 p-8 flex flex-col items-center justify-center text-center">
            <div className="w-12 h-12 rounded-full bg-[#DC1422]/15 border border-[#DC1422] text-[#DC1422] flex items-center justify-center">
              <Check className="w-6 h-6" />
            </div>
            <h3 className="mt-5 text-lg font-extrabold tracking-tight">
              Order #{orderId} Confirmed
            </h3>
            <p className="mt-2 text-xs text-white/65 leading-relaxed max-w-xs">
              Preparing shipment for {customerName}. Dispatch confirmation and tracking link will arrive via SMS.
            </p>
            <div className="mt-6 w-full p-4 rounded-lg bg-white/[0.04] border border-white/10 text-left text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-white/55">Total Paid / COD</span>
                <span className="font-bold tabular-nums">{formatINR(orderTotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/55">Estimated Delivery</span>
                <span className="font-medium">2–4 Business Days</span>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="mt-8 bg-white text-[#09090B] px-7 py-3 rounded-full text-[11px] font-bold tracking-[0.12em] uppercase hover:bg-neutral-200 transition-colors"
            >
              DONE
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. PRODUCT QUICK-VIEW / PURCHASE MODAL                                     */
/* -------------------------------------------------------------------------- */

interface ProductModalProps {
  product: Product | null;
  initialVariantIndex: number;
  onClose: () => void;
  onAddToCart: (product: Product, variantIndex: number, size: SizeOption) => void;
}

export function ProductModal({
  product,
  initialVariantIndex,
  onClose,
  onAddToCart,
}: ProductModalProps) {
  const [variantIdx, setVariantIdx] = useState(initialVariantIndex);
  const [size, setSize] = useState<SizeOption>('M');
  const [showSizeGuide, setShowSizeGuide] = useState(false);

  useEffect(() => {
    setVariantIdx(initialVariantIndex);
    setSize('M');
    setShowSizeGuide(false);
  }, [product, initialVariantIndex]);

  if (!product) return null;

  const activeVariant = product.variants[variantIdx] ?? product.variants[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label={product.name}>
      <div className="fixed inset-0 bg-black/75 backdrop-blur-xs" onClick={onClose} />

      <div className="relative z-10 w-full max-w-3xl bg-[#101012] text-white rounded-xl border border-white/15 overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-2 max-h-[90vh]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product view"
          className="absolute top-3.5 right-3.5 z-20 w-8 h-8 rounded-full bg-black/60 hover:bg-black text-white/80 hover:text-white flex items-center justify-center transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left Image */}
        <div className="bg-[#18181B] aspect-square md:aspect-auto md:h-full overflow-hidden">
          <img
            src={activeVariant.image}
            alt={`${product.name} — ${activeVariant.name}`}
            referrerPolicy="no-referrer"
            className={`w-full h-full object-cover object-top ${activeVariant.filterClass ?? ''}`}
          />
        </div>

        {/* Right Contiguous Purchase Module */}
        <div className="p-6 sm:p-8 flex flex-col justify-between overflow-y-auto">
          <div>
            <p className="text-[10.5px] font-bold tracking-[0.14em] uppercase text-white/55">
              <span className="text-[#DC1422] mr-1.5">/</span>
              {product.category} · {product.gsm}
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight">{product.name}</h2>
            <p className="text-xs text-white/60 mt-0.5">{product.subtitle}</p>
            <p className="mt-3 text-xl font-bold tabular-nums">{formatINR(product.price)}</p>

            <p className="mt-4 text-xs leading-relaxed text-white/70">{product.description}</p>

            {/* Colorway Picker */}
            <div className="mt-5">
              <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-white/65">
                Colour: <span className="text-white">{activeVariant.name}</span>
              </p>
              <div className="mt-2.5 flex items-center gap-2.5">
                {product.variants.map((v, idx) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setVariantIdx(idx)}
                    aria-label={v.name}
                    className={`w-6 h-6 rounded-full transition-transform ${
                      idx === variantIdx
                        ? 'ring-2 ring-offset-2 ring-offset-[#101012] ring-white scale-105'
                        : 'opacity-80 hover:opacity-100'
                    }`}
                    style={{ backgroundColor: v.hex }}
                  />
                ))}
              </div>
            </div>

            {/* Size Picker */}
            <div className="mt-5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold tracking-[0.1em] uppercase text-white/65">
                  Size: <span className="text-white">{size}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setShowSizeGuide((prev) => !prev)}
                  className="inline-flex items-center gap-1 text-[11px] text-white/60 hover:text-white underline underline-offset-4"
                >
                  <Ruler className="w-3 h-3" />
                  <span>{showSizeGuide ? 'Hide Size Guide' : 'Size Guide'}</span>
                </button>
              </div>

              <div className="mt-2.5 grid grid-cols-4 gap-2">
                {(['S', 'M', 'L', 'XL'] as SizeOption[]).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSize(s)}
                    className={`py-2.5 rounded text-xs font-bold border transition-colors ${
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
                <div className="mt-3 p-3 rounded bg-white/[0.04] border border-white/10 text-[11px]">
                  <div className="grid grid-cols-4 font-bold text-white/60 pb-1.5 border-b border-white/10">
                    <span>Size</span>
                    <span>Chest</span>
                    <span>Length</span>
                    <span>Shoulder</span>
                  </div>
                  {SIZE_GUIDE.map((row) => (
                    <div
                      key={row.size}
                      className="grid grid-cols-4 py-1 text-white/80 tabular-nums"
                    >
                      <span className="font-semibold text-white">{row.size}</span>
                      <span>{row.chest}</span>
                      <span>{row.length}</span>
                      <span>{row.shoulder}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <p className="mt-4 text-[11px] text-white/45">{product.fabric}</p>
          </div>

          <button
            type="button"
            onClick={() => {
              onAddToCart(product, variantIdx, size);
              onClose();
            }}
            className="mt-6 w-full bg-white hover:bg-neutral-200 text-[#09090B] py-3.5 rounded-full text-[11px] font-bold tracking-[0.14em] uppercase transition-colors"
          >
            ADD TO BAG — {formatINR(product.price)}
          </button>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. FULL CATALOG MODAL                                                      */
/* -------------------------------------------------------------------------- */

interface CatalogModalProps {
  open: boolean;
  initialCategory: string;
  products: Product[];
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
}

export function CatalogModal({
  open,
  initialCategory,
  products,
  onClose,
  onSelectProduct,
}: CatalogModalProps) {
  const [activeCat, setActiveCat] = useState(initialCategory || 'All');

  useEffect(() => {
    setActiveCat(initialCategory || 'All');
  }, [initialCategory, open]);

  if (!open) return null;

  const categories = ['All', 'New', 'T-Shirts', 'Tanks', 'Bottoms'];
  const list = products.filter((p) => {
    if (activeCat === 'All') return true;
    if (activeCat === 'New') return Boolean(p.isNew);
    return p.category === activeCat;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Full Catalog">
      <div className="fixed inset-0 bg-black/75 backdrop-blur-xs" onClick={onClose} />

      <div className="relative z-10 w-full max-w-5xl max-h-[88vh] bg-[#F4F2EE] text-[#111111] rounded-xl overflow-hidden shadow-2xl flex flex-col">
        <div className="px-6 sm:px-8 py-5 border-b border-black/10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-[10.5px] font-bold tracking-[0.14em] uppercase">
              <span className="text-[#DC1422] mr-1.5">/</span>
              DROP 01 ARCHIVE
            </p>
            <h2 className="text-xl font-extrabold tracking-tight mt-0.5">
              Performance Essentials
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 bg-black/5 p-1 rounded-md">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCat(cat)}
                  className={`px-3 py-1.5 rounded text-[11px] font-bold tracking-[0.06em] uppercase transition-colors ${
                    activeCat === cat
                      ? 'bg-[#0B0B0B] text-white'
                      : 'text-[#4B4B4B] hover:text-[#111111]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close catalog"
              className="p-2 text-black/60 hover:text-black"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6 sm:p-8 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {list.map((product) => (
            <button
              key={product.id}
              type="button"
              onClick={() => {
                onClose();
                onSelectProduct(product);
              }}
              className="group text-left"
            >
              <div className="aspect-square rounded-xl overflow-hidden bg-[#18181B]">
                <img
                  src={product.variants[0].image}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="mt-3 flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold text-[#111111] group-hover:text-[#DC1422] transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-xs text-[#555555]">{product.subtitle}</p>
                </div>
                <span className="text-sm font-semibold text-[#111111] tabular-nums">
                  {formatINR(product.price)}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. WATCH FILM CAMPAIGN MODAL                                               */
/* -------------------------------------------------------------------------- */

export function FilmModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(14);

  useEffect(() => {
    if (!open) {
      setProgress(14);
      setPlaying(true);
      return;
    }
    if (!playing) return;
    const timer = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 1));
    }, 280);
    return () => clearInterval(timer);
  }, [open, playing]);

  if (!open) return null;

  const sceneIdx = progress < 34 ? 0 : progress < 68 ? 1 : 2;
  const scenes = [
    {
      label: '01 · BUILT DIFFERENTLY',
      caption: 'Engineered in matte obsidian compression knit for high-output movement.',
      image: ASSETS.heroAthlete,
    },
    {
      label: '02 · STRETCH-REVEAL MESH',
      caption: 'Micro-perforated crimson vents expand dynamically under load.',
      image: ASSETS.techMesh,
    },
    {
      label: '03 · BEYOND THE GYM',
      caption: 'From compound lifts to recovery hours — made for a life in motion.',
      image: ASSETS.storyGym,
    },
  ];
  const currentScene = scenes[sceneIdx];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="YUNK Brand Campaign Film">
      <div className="fixed inset-0 bg-black/85 backdrop-blur-sm" onClick={onClose} />

      <div className="relative z-10 w-full max-w-4xl bg-[#09090B] border border-white/15 rounded-xl overflow-hidden shadow-2xl">
        <div className="relative aspect-video bg-black overflow-hidden">
          <img
            src={currentScene.image}
            alt={currentScene.label}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover transition-transform duration-700"
            style={{ transform: playing ? 'scale(1.06)' : 'scale(1)' }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/40" />

          <button
            type="button"
            onClick={onClose}
            aria-label="Close film"
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
            <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#DC1422]">
              {currentScene.label}
            </p>
            <p className="mt-1.5 text-lg sm:text-xl font-bold text-white max-w-xl">
              {currentScene.caption}
            </p>

            {/* Controls & Scrubber */}
            <div className="mt-5 flex items-center gap-4">
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? 'Pause film' : 'Play film'}
                className="w-9 h-9 rounded-full bg-white text-[#09090B] flex items-center justify-center shrink-0 hover:bg-neutral-200 transition-colors"
              >
                {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
              </button>

              <div className="flex-1 flex items-center gap-2">
                {scenes.map((s, idx) => (
                  <button
                    key={s.label}
                    type="button"
                    onClick={() => setProgress(idx * 34 + 2)}
                    className="flex-1 h-1.5 rounded-full bg-white/20 overflow-hidden"
                    aria-label={`Jump to chapter ${idx + 1}`}
                  >
                    <div
                      className="h-full bg-[#DC1422] transition-all duration-200"
                      style={{
                        width:
                          idx < sceneIdx
                            ? '100%'
                            : idx === sceneIdx
                              ? `${Math.min(100, ((progress - idx * 34) / 34) * 100)}%`
                              : '0%',
                      }}
                    />
                  </button>
                ))}
              </div>

              <span className="text-[11px] font-semibold tabular-nums text-white/70">
                00:{String(Math.floor((progress / 100) * 45)).padStart(2, '0')} / 00:45
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. INTERACTIVE TECHNOLOGY LAB MODAL                                        */
/* -------------------------------------------------------------------------- */

export function TechnologyModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [stretch, setStretch] = useState(65);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="YUNK Fabric Technology">
      <div className="fixed inset-0 bg-black/80 backdrop-blur-xs" onClick={onClose} />

      <div className="relative z-10 w-full max-w-3xl bg-[#0D0D0F] text-white border border-white/15 rounded-xl overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="px-6 sm:px-8 py-5 border-b border-white/10 flex items-center justify-between">
          <div>
            <p className="text-[10.5px] font-bold tracking-[0.14em] uppercase text-white/60">
              <span className="text-[#DC1422] mr-1.5">/</span>
              THE TECHNOLOGY
            </p>
            <h2 className="text-xl font-extrabold mt-0.5">Stretch-Reveal Knit Architecture</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close technology modal"
            className="p-1.5 text-white/60 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          {/* Interactive Stretch Simulator */}
          <div className="rounded-lg overflow-hidden border border-white/15 bg-[#070708]">
            <div className="relative h-60 overflow-hidden">
              <img
                src={ASSETS.techMesh}
                alt="Interactive stretch-reveal knit simulator"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-150"
                style={{
                  transform: `scale(${1 + (stretch / 100) * 0.55})`,
                  filter: `saturate(${0.7 + (stretch / 100) * 0.7}) brightness(${0.72 + (stretch / 100) * 0.4})`,
                }}
              />
              <div
                className="absolute inset-0 pointer-events-none transition-opacity duration-150"
                style={{
                  background: 'rgba(8,8,9,0.55)',
                  opacity: Math.max(0, 1 - stretch / 75),
                }}
              />
              <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] font-bold tracking-[0.12em] uppercase">
                <span>{stretch < 35 ? 'RELAXED STATE' : stretch < 75 ? 'ACTIVE FLEX' : 'PEAK STRETCH-REVEAL'}</span>
                <span className="tabular-nums text-[#DC1422]">+{Math.round(stretch * 0.42)}% AIRFLOW</span>
              </div>
            </div>

            <div className="p-4 border-t border-white/10 flex items-center gap-4">
              <SlidersHorizontal className="w-4 h-4 text-white/60 shrink-0" />
              <label htmlFor="stretch-slider" className="text-xs text-white/75 whitespace-nowrap">
                Simulate Tension
              </label>
              <input
                id="stretch-slider"
                type="range"
                min={0}
                max={100}
                value={stretch}
                onChange={(e) => setStretch(Number(e.target.value))}
                className="flex-1 accent-[#DC1422]"
              />
              <span className="text-xs font-bold tabular-nums w-10 text-right">{stretch}%</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-lg bg-white/[0.03] border border-white/10">
              <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#DC1422]">
                175 GSM Knit
              </p>
              <p className="mt-1.5 text-xs text-white/70 leading-relaxed">
                Substantial enough to drape cleanly off the chest, light enough for high-heat conditioning.
              </p>
            </div>
            <div className="p-4 rounded-lg bg-white/[0.03] border border-white/10">
              <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#DC1422]">
                4-Way Recovery
              </p>
              <p className="mt-1.5 text-xs text-white/70 leading-relaxed">
                12% high-modulus elastane returns to its sculpted shoulder silhouette wash after wash.
              </p>
            </div>
            <div className="p-4 rounded-lg bg-white/[0.03] border border-white/10">
              <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#DC1422]">
                Hydrophobic Finish
              </p>
              <p className="mt-1.5 text-xs text-white/70 leading-relaxed">
                Micro-capillary channels pull moisture away from skin and dry in under 12 minutes.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 6. EDITORIAL / HELP / ACCOUNT / SOCIAL LIGHTBOX MODALS                     */
/* -------------------------------------------------------------------------- */

export type InfoModalType =
  | null
  | 'story'
  | 'sustainability'
  | 'contact'
  | 'faqs'
  | 'shipping'
  | 'size-guide'
  | 'account';

interface InfoModalProps {
  type: InfoModalType;
  onClose: () => void;
}

export function InfoModal({ type, onClose }: InfoModalProps) {
  const [contactSent, setContactSent] = useState(false);

  useEffect(() => {
    setContactSent(false);
  }, [type]);

  if (!type) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
      <div className="fixed inset-0 bg-black/75 backdrop-blur-xs" onClick={onClose} />

      <div className="relative z-10 w-full max-w-xl bg-[#0E0E10] text-white border border-white/15 rounded-xl overflow-hidden shadow-2xl max-h-[85vh] overflow-y-auto">
        <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between">
          <h2 className="text-sm font-bold tracking-[0.14em] uppercase">
            {type === 'story' && 'OUR STORY — YUNK®'}
            {type === 'sustainability' && 'SUSTAINABILITY'}
            {type === 'contact' && 'CONTACT YUNK®'}
            {type === 'faqs' && 'FREQUENTLY ASKED QUESTIONS'}
            {type === 'shipping' && 'SHIPPING & RETURNS'}
            {type === 'size-guide' && 'ATHLETIC FIT SIZE GUIDE'}
            {type === 'account' && 'MEMBER ACCOUNT'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1 text-white/60 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4 text-sm text-white/75 leading-relaxed">
          {type === 'story' && (
            <>
              <img
                src={ASSETS.storyGym}
                alt="YUNK Gym Ethos"
                referrerPolicy="no-referrer"
                className="w-full h-48 object-cover rounded-lg"
              />
              <h3 className="text-xl font-extrabold text-white pt-1">More Than Activewear.</h3>
              <p>
                YUNK began with a simple frustration: training apparel either looked loud and cheap, or felt fragile after ten washes. We engineered a quiet, sculptural alternative built for heavy barbell sessions, late-night sprints, and everything between.
              </p>
              <p>
                Every seam on the Performance Tee is mapped to shoulder rotation so the garment works with your frame instead of fighting it.
              </p>
            </>
          )}

          {type === 'sustainability' && (
            <>
              <p className="text-white font-semibold">Built to outlast seasonal cycles.</p>
              <p>
                Over 72% of our micro-polyester yarn is spun from certified post-consumer recycled filament, dyed using closed-loop low-water processes. By engineering high-recovery knits that hold structure across 200+ washes, we reduce replacement waste.
              </p>
            </>
          )}

          {type === 'contact' && (
            contactSent ? (
              <div className="py-6 text-center space-y-2">
                <Check className="w-8 h-8 text-[#DC1422] mx-auto" />
                <p className="text-white font-bold">Message received.</p>
                <p className="text-xs text-white/60">Our studio team replies within 24 hours at support@yunk.apparel.</p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setContactSent(true);
                }}
                className="space-y-3"
              >
                <p className="text-xs text-white/60">
                  Questions on sizing, wholesale, or athlete partnerships? Drop us a line.
                </p>
                <input
                  required
                  type="email"
                  placeholder="Your email"
                  className="w-full bg-[#151517] border border-white/15 rounded px-3.5 py-2.5 text-sm text-white placeholder:text-white/40"
                />
                <textarea
                  required
                  rows={3}
                  placeholder="How can we help?"
                  className="w-full bg-[#151517] border border-white/15 rounded px-3.5 py-2.5 text-sm text-white placeholder:text-white/40"
                />
                <button
                  type="submit"
                  className="bg-white text-[#09090B] px-6 py-2.5 rounded-full text-[11px] font-bold tracking-[0.12em] uppercase hover:bg-neutral-200 transition-colors"
                >
                  SEND MESSAGE
                </button>
              </form>
            )
          )}

          {type === 'faqs' && (
            <div className="space-y-4">
              {FAQS.map((item) => (
                <div key={item.q} className="pb-4 border-b border-white/10 last:border-0">
                  <h3 className="text-xs font-bold uppercase tracking-wide text-white">{item.q}</h3>
                  <p className="mt-1.5 text-xs text-white/65 leading-relaxed">{item.a}</p>
                </div>
              ))}
            </div>
          )}

          {type === 'shipping' && (
            <div className="space-y-4 text-xs">
              <div className="flex items-start gap-3">
                <Package className="w-5 h-5 text-[#DC1422] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-white uppercase tracking-wide">Express Dispatch</h3>
                  <p className="mt-1 text-white/65">
                    Orders placed before 4 PM IST dispatch same day. Free shipping above ₹1,999 (₹149 flat fee below).
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-[#DC1422] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-white uppercase tracking-wide">14-Day Hassle-Free Exchanges</h3>
                  <p className="mt-1 text-white/65">
                    Need a different size? Instant doorstep pickup and free replacement dispatch within 14 days of delivery.
                  </p>
                </div>
              </div>
            </div>
          )}

          {type === 'size-guide' && (
            <div>
              <p className="text-xs text-white/60 mb-4">
                Tailored athletic taper. Measurements shown in inches for garment flat-lay.
              </p>
              <div className="rounded-lg border border-white/10 overflow-hidden text-xs">
                <div className="grid grid-cols-4 bg-white/[0.04] px-4 py-2.5 font-bold uppercase tracking-wider text-white/70">
                  <span>Size</span>
                  <span>Chest</span>
                  <span>Length</span>
                  <span>Shoulder</span>
                </div>
                {SIZE_GUIDE.map((row) => (
                  <div
                    key={row.size}
                    className="grid grid-cols-4 px-4 py-3 border-t border-white/10 tabular-nums"
                  >
                    <span className="font-bold text-white">{row.size}</span>
                    <span>{row.chest}</span>
                    <span>{row.length}</span>
                    <span>{row.shoulder}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {type === 'account' && (
            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-white/[0.04] border border-white/10">
                <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#DC1422]">
                  YUNK PERFORMANCE CLUB
                </p>
                <p className="mt-1 text-sm font-bold text-white">Track Orders &amp; Early Drops</p>
                <p className="mt-1 text-xs text-white/60">
                  Sign in with your order email to check live dispatch status or manage exchanges.
                </p>
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  onClose();
                }}
                className="space-y-3"
              >
                <input
                  required
                  type="email"
                  placeholder="Email address"
                  className="w-full bg-[#151517] border border-white/15 rounded px-3.5 py-2.5 text-sm text-white placeholder:text-white/40"
                />
                <button
                  type="submit"
                  className="w-full bg-white text-[#09090B] py-3 rounded-full text-[11px] font-bold tracking-[0.14em] uppercase hover:bg-neutral-200 transition-colors"
                >
                  SEND MAGIC LOGIN LINK
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

interface SocialLightboxProps {
  post: SocialPost | null;
  onClose: () => void;
  onShopProduct: (productId: string) => void;
}

export function SocialLightbox({ post, onClose, onShopProduct }: SocialLightboxProps) {
  if (!post) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Instagram Post">
      <div className="fixed inset-0 bg-black/80 backdrop-blur-xs" onClick={onClose} />

      <div className="relative z-10 w-full max-w-lg bg-[#0E0E10] text-white border border-white/15 rounded-xl overflow-hidden shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close gallery view"
          className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-black/65 text-white flex items-center justify-center hover:bg-black"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="aspect-[16/10] bg-black overflow-hidden">
          {post.type === 'hydrophobic' ? (
            <HydrophobicFabricVisual className="w-full h-full" />
          ) : (
            <img
              src={post.image}
              alt={post.caption}
              referrerPolicy="no-referrer"
              style={{ objectPosition: post.objectPosition }}
              className="w-full h-full object-cover"
            />
          )}
        </div>

        <div className="p-6">
          <div className="flex items-center justify-between text-xs text-white/60">
            <span className="font-bold text-white">@yunk.apparel</span>
            <span className="tabular-nums">{post.likes} likes</span>
          </div>
          <p className="mt-2.5 text-sm text-white/80 leading-relaxed">{post.caption}</p>
          <button
            type="button"
            onClick={() => {
              onClose();
              onShopProduct(post.productId);
            }}
            className="mt-5 w-full bg-white hover:bg-neutral-200 text-[#09090B] py-3 rounded-full text-[11px] font-bold tracking-[0.12em] uppercase inline-flex items-center justify-center gap-2 transition-colors"
          >
            <span>SHOP FEATURED PIECE</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
