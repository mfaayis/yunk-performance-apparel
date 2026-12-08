import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown, Search, User, ShoppingBag, Menu, X } from 'lucide-react';
import { YunkWordmark } from './Icons';
import { Product, formatINR } from '../data/catalog';

interface NavbarProps {
  cartCount: number;
  products: Product[];
  onOpenCart: () => void;
  onOpenAccount: () => void;
  onSelectCategory: (category: string) => void;
  onSelectProduct: (product: Product) => void;
}

const SHOP_CATEGORIES = [
  { label: 'New Arrivals', value: 'New' },
  { label: 'T-Shirts', value: 'T-Shirts' },
  { label: 'Tanks', value: 'Tanks' },
  { label: 'Bottoms', value: 'Bottoms' },
  { label: 'Shop All', value: 'All' },
];

export function Navbar({
  cartCount,
  products,
  onOpenCart,
  onOpenAccount,
  onSelectCategory,
  onSelectProduct,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setShopOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 60);
    }
  }, [searchOpen]);

  const filteredProducts = searchQuery.trim()
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : products.slice(0, 3);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        scrolled || searchOpen || mobileMenuOpen
          ? 'bg-[#080808]/95 backdrop-blur-md border-b border-white/10'
          : 'bg-gradient-to-b from-black/75 via-black/30 to-transparent'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-14 h-[74px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#top"
          className="text-white hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          aria-label="YUNK Home"
        >
          <YunkWordmark className="h-[19px]" />
        </a>

        {/* Zone 2: Center Navigation Links */}
        <nav
          className="hidden md:flex items-center gap-9 text-[11px] font-semibold tracking-[0.14em] uppercase text-white/90"
          aria-label="Main navigation"
        >
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setShopOpen((prev) => !prev)}
              aria-expanded={shopOpen}
              className="inline-flex items-center gap-1.5 py-2 hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <span>SHOP</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  shopOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {shopOpen && (
              <div className="absolute left-0 top-full mt-2 w-48 bg-[#111112] border border-white/15 rounded-md shadow-2xl py-2 z-50">
                {SHOP_CATEGORIES.map((cat) => (
                  <button
                    key={cat.value}
                    type="button"
                    onClick={() => {
                      setShopOpen(false);
                      onSelectCategory(cat.value);
                    }}
                    className="w-full text-left px-4 py-2.5 text-[11px] font-medium tracking-[0.1em] uppercase text-white/80 hover:text-white hover:bg-white/5 transition-colors"
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <a
            href="#collection"
            className="py-2 hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            COLLECTIONS
          </a>
          <a
            href="#technology"
            className="py-2 hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            TECHNOLOGY
          </a>
          <a
            href="#story"
            className="py-2 hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            OUR STORY
          </a>
        </nav>

        {/* Zone 3: Action Icons */}
        <div className="flex items-center gap-5 shrink-0">
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            className="text-white/90 hover:text-white transition-colors p-1.5"
            aria-label="Search apparel"
          >
            {searchOpen ? <X className="w-[18px] h-[18px]" /> : <Search className="w-[18px] h-[18px]" strokeWidth={1.7} />}
          </button>

          <button
            type="button"
            onClick={onOpenAccount}
            className="text-white/90 hover:text-white transition-colors p-1.5"
            aria-label="Account and orders"
          >
            <User className="w-[18px] h-[18px]" strokeWidth={1.7} />
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            className="relative text-white/90 hover:text-white transition-colors p-1.5"
            aria-label={`Shopping bag with ${cartCount} items`}
          >
            <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.7} />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-1 min-w-[16px] h-[16px] px-1 rounded-full bg-[#DC1422] text-white text-[9px] font-bold flex items-center justify-center tabular-nums leading-none">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden text-white/90 hover:text-white p-1.5"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Expandable Live Search Drawer */}
      {searchOpen && (
        <div className="border-t border-white/10 bg-[#0B0B0C]">
          <div className="max-w-[1440px] mx-auto px-6 lg:px-14 py-6">
            <div className="relative max-w-xl">
              <Search className="w-4 h-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Performance Tee, Compression, Tanks, Shorts..."
                className="w-full bg-[#151517] border border-white/15 rounded-md pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-white/40"
              />
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl">
              {filteredProducts.length > 0 ? (
                filteredProducts.slice(0, 3).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setSearchOpen(false);
                      setSearchQuery('');
                      onSelectProduct(item);
                    }}
                    className="flex items-center gap-3.5 p-2.5 rounded-lg bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 text-left transition-colors"
                  >
                    <img
                      src={item.variants[0].image}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className="w-12 h-12 rounded object-cover bg-neutral-900 shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-white truncate">{item.name}</p>
                      <p className="text-[11px] text-white/55 truncate">{item.subtitle}</p>
                      <p className="text-xs font-medium text-white/90 tabular-nums mt-0.5">
                        {formatINR(item.price)}
                      </p>
                    </div>
                  </button>
                ))
              ) : (
                <p className="text-xs text-white/55 col-span-3">
                  No gear matched &ldquo;{searchQuery}&rdquo;. Try searching &ldquo;Tee&rdquo; or &ldquo;Shorts&rdquo;.
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#0B0B0C] px-6 py-5 space-y-4">
          <div className="flex flex-col space-y-3 text-xs font-semibold tracking-[0.14em] uppercase">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onSelectCategory('All');
              }}
              className="text-left py-1.5 text-white/90"
            >
              Shop All
            </button>
            <a
              href="#collection"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 text-white/90"
            >
              Collections
            </a>
            <a
              href="#technology"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 text-white/90"
            >
              Technology
            </a>
            <a
              href="#story"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 text-white/90"
            >
              Our Story
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
