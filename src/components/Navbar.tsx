import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown, Search, User, ShoppingBag, Menu, X } from 'lucide-react';
import { YunkWordmark } from './Icons';
import { Product, formatINR } from '../data/catalog';
import { AppLink } from '../lib/router';

interface NavbarProps {
  currentPath: string;
  cartCount: number;
  products: Product[];
  onOpenCart: () => void;
}

const SHOP_CATEGORIES = [
  { label: 'New Arrivals', to: '/shop/new' },
  { label: 'T-Shirts', to: '/shop/t-shirts' },
  { label: 'Tanks', to: '/shop/tanks' },
  { label: 'Bottoms', to: '/shop/bottoms' },
  { label: 'Shop All', to: '/shop' },
];

export function Navbar({
  currentPath,
  cartCount,
  products,
  onOpenCart,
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

  useEffect(() => {
    setShopOpen(false);
    setSearchOpen(false);
    setMobileMenuOpen(false);
  }, [currentPath]);

  const filteredProducts = searchQuery.trim()
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : products.slice(0, 3);

  const solidBar = currentPath !== '/' || scrolled || searchOpen || mobileMenuOpen;
  const isShopActive = currentPath.startsWith('/shop');
  const isCollectionsActive = currentPath.startsWith('/collections');
  const isTechActive = currentPath === '/technology';
  const isStoryActive = currentPath === '/story';

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        solidBar
          ? 'glass-nav'
          : 'bg-gradient-to-b from-black/70 via-black/25 to-transparent'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-14 h-[74px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <AppLink
          to="/"
          className="text-white hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          aria-label="YUNK Home"
        >
          <YunkWordmark className="h-[19px]" />
        </AppLink>

        {/* Zone 2: Center Apple-style Floating Glass Navigation Capsule */}
        <nav
          className="hidden md:flex items-center gap-7 px-6 py-2 rounded-full glass-pill text-[11px] font-semibold tracking-[0.14em] uppercase text-white/90"
          aria-label="Main navigation"
        >
          <div className="relative flex items-center gap-1" ref={dropdownRef}>
            <AppLink
              to="/shop"
              className={`py-1 hover:text-white transition-colors whitespace-nowrap shrink-0 ${
                isShopActive ? 'text-white underline underline-offset-8 decoration-[#DC1422] decoration-2' : ''
              }`}
            >
              SHOP
            </AppLink>
            <button
              type="button"
              onClick={() => setShopOpen((prev) => !prev)}
              aria-expanded={shopOpen}
              aria-label="Toggle shop categories"
              className="p-0.5 hover:text-white transition-colors"
            >
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  shopOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {shopOpen && (
              <div className="absolute left-0 top-full mt-3.5 w-52 glass-dark-elevated rounded-2xl py-2 z-50 overflow-hidden">
                {SHOP_CATEGORIES.map((cat) => (
                  <AppLink
                    key={cat.to}
                    to={cat.to}
                    onClick={() => setShopOpen(false)}
                    className="block w-full text-left px-4 py-2.5 text-[11px] font-medium tracking-[0.1em] uppercase text-white/80 hover:text-white hover:bg-white/10 transition-colors"
                  >
                    {cat.label}
                  </AppLink>
                ))}
              </div>
            )}
          </div>

          <AppLink
            to="/collections"
            className={`py-1 hover:text-white transition-colors whitespace-nowrap shrink-0 ${
              isCollectionsActive ? 'text-white underline underline-offset-8 decoration-[#DC1422] decoration-2' : ''
            }`}
          >
            COLLECTIONS
          </AppLink>
          <AppLink
            to="/technology"
            className={`py-1 hover:text-white transition-colors whitespace-nowrap shrink-0 ${
              isTechActive ? 'text-white underline underline-offset-8 decoration-[#DC1422] decoration-2' : ''
            }`}
          >
            TECHNOLOGY
          </AppLink>
          <AppLink
            to="/story"
            className={`py-1 hover:text-white transition-colors whitespace-nowrap shrink-0 ${
              isStoryActive ? 'text-white underline underline-offset-8 decoration-[#DC1422] decoration-2' : ''
            }`}
          >
            OUR STORY
          </AppLink>
        </nav>

        {/* Zone 3: Action Icons */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            className="text-white/90 hover:text-white transition-all p-2 rounded-full hover:bg-white/10"
            aria-label="Search apparel"
          >
            {searchOpen ? <X className="w-[18px] h-[18px]" /> : <Search className="w-[18px] h-[18px]" strokeWidth={1.7} />}
          </button>

          <AppLink
            to="/account"
            className="text-white/90 hover:text-white transition-all p-2 rounded-full hover:bg-white/10"
            aria-label="Account and orders"
          >
            <User className="w-[18px] h-[18px]" strokeWidth={1.7} />
          </AppLink>

          <button
            type="button"
            onClick={onOpenCart}
            className="relative text-white/90 hover:text-white transition-all p-2 rounded-full hover:bg-white/10"
            aria-label={`Shopping bag with ${cartCount} items`}
          >
            <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.7} />
            {cartCount > 0 && (
              <span className="absolute top-0.5 right-0.5 min-w-[16px] h-[16px] px-1 rounded-full bg-[#DC1422] text-white text-[9px] font-bold flex items-center justify-center tabular-nums leading-none shadow-sm">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden text-white/90 hover:text-white p-2 rounded-full hover:bg-white/10"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Expandable Live Search Drawer */}
      {searchOpen && (
        <div className="border-t border-white/12 glass-dark-elevated">
          <div className="max-w-[1440px] mx-auto px-6 lg:px-14 py-6">
            <div className="relative max-w-xl">
              <Search className="w-4 h-4 text-white/45 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Performance Tee, Compression, Tanks, Shorts..."
                className="w-full glass-dark rounded-full pl-11 pr-4 py-2.5 text-sm text-white placeholder:text-white/45 focus:outline-none focus:border-white/45"
              />
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl">
              {filteredProducts.length > 0 ? (
                filteredProducts.slice(0, 3).map((item) => (
                  <AppLink
                    key={item.id}
                    to={`/product/${item.id}`}
                    onClick={() => {
                      setSearchOpen(false);
                      setSearchQuery('');
                    }}
                    className="flex items-center gap-3.5 p-2.5 rounded-2xl glass-dark hover:border-white/30 text-left transition-all"
                  >
                    <img
                      src={item.variants[0].image}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className="w-12 h-12 rounded-xl object-cover bg-neutral-900 shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-white truncate">{item.name}</p>
                      <p className="text-[11px] text-white/55 truncate">{item.subtitle}</p>
                      <p className="text-xs font-medium text-white/90 tabular-nums mt-0.5">
                        {formatINR(item.price)}
                      </p>
                    </div>
                  </AppLink>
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
        <div className="md:hidden border-t border-white/12 glass-dark-elevated px-6 py-5 space-y-4">
          <div className="flex flex-col space-y-3 text-xs font-semibold tracking-[0.14em] uppercase">
            <AppLink
              to="/shop"
              onClick={() => setMobileMenuOpen(false)}
              className="text-left py-1.5 text-white/90"
            >
              Shop All
            </AppLink>
            <AppLink
              to="/collections"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 text-white/90"
            >
              Collections
            </AppLink>
            <AppLink
              to="/technology"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 text-white/90"
            >
              Technology
            </AppLink>
            <AppLink
              to="/story"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 text-white/90"
            >
              Our Story
            </AppLink>
          </div>
        </div>
      )}
    </header>
  );
}
