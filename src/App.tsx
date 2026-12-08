/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FeatureStrip } from './components/FeatureStrip';
import { CollectionSection } from './components/CollectionSection';
import { TechnologySection } from './components/TechnologySection';
import { StorySection } from './components/StorySection';
import { TestimonialsAndSocial } from './components/TestimonialsAndSocial';
import { Footer } from './components/Footer';
import { CursorAura } from './components/CursorAura';
import { CartDrawer, FilmModal, SocialLightbox } from './components/Overlays';
import {
  CartItem,
  PRODUCTS,
  Product,
  SizeOption,
  SocialPost,
} from './data/catalog';
import { AppLink, useRouter } from './lib/router';
import { ShopPage } from './pages/ShopPage';
import { ProductPage } from './pages/ProductPage';
import { TechnologyPage } from './pages/TechnologyPage';
import { StoryPage } from './pages/StoryPage';
import {
  AccountPage,
  ContactPage,
  FaqsPage,
  ShippingPage,
  SizeGuidePage,
  SustainabilityPage,
} from './pages/InfoPages';

const STORAGE_KEY = 'yunk_apparel_bag_v1';

const DEFAULT_CART: CartItem[] = [
  {
    key: `${PRODUCTS[0].id}-${PRODUCTS[0].variants[0].id}-M`,
    productId: PRODUCTS[0].id,
    name: PRODUCTS[0].name,
    variantId: PRODUCTS[0].variants[0].id,
    variantName: PRODUCTS[0].variants[0].name,
    variantHex: PRODUCTS[0].variants[0].hex,
    size: 'M',
    price: PRODUCTS[0].price,
    quantity: 1,
    image: PRODUCTS[0].variants[0].image,
  },
];

export default function App() {
  const { pathname, search } = useRouter();

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return DEFAULT_CART;
  });

  const [cartOpen, setCartOpen] = useState(false);
  const [filmOpen, setFilmOpen] = useState(false);
  const [activeSocialPost, setActiveSocialPost] = useState<SocialPost | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    const titles: Record<string, string> = {
      '/': 'YUNK® — Performance Apparel | Built Differently',
      '/shop': 'Shop All — YUNK® Performance Apparel',
      '/collections': 'Drop 01 Collection — YUNK® Performance Apparel',
      '/technology': 'Stretch-Reveal Technology — YUNK®',
      '/story': 'Our Story — YUNK® Performance Apparel',
      '/sustainability': 'Sustainability — YUNK®',
      '/contact': 'Contact — YUNK®',
      '/faqs': 'FAQs — YUNK®',
      '/shipping': 'Shipping & Returns — YUNK®',
      '/returns': 'Shipping & Returns — YUNK®',
      '/size-guide': 'Size Guide — YUNK®',
      '/account': 'Member Account — YUNK®',
    };
    if (pathname.startsWith('/product/')) {
      const id = pathname.replace('/product/', '');
      const prod = PRODUCTS.find((p) => p.id === id);
      document.title = prod
        ? `${prod.name} (${prod.subtitle}) — YUNK®`
        : 'Product — YUNK®';
    } else if (pathname.startsWith('/shop/')) {
      document.title = 'Shop — YUNK® Performance Apparel';
    } else if (pathname.startsWith('/collections/')) {
      document.title = 'Collections — YUNK® Performance Apparel';
    } else {
      document.title = titles[pathname] ?? 'YUNK® — Performance Apparel';
    }
  }, [pathname]);

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToCart = (
    product: Product,
    variantIndex: number,
    size: SizeOption = 'M'
  ) => {
    const variant = product.variants[variantIndex] ?? product.variants[0];
    const key = `${product.id}-${variant.id}-${size}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          name: product.name,
          variantId: variant.id,
          variantName: variant.name,
          variantHex: variant.hex,
          size,
          price: product.price,
          quantity: 1,
          image: variant.image,
        },
      ];
    });

    setToast(`Added ${product.name} (${variant.name}, ${size}) to bag`);
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const handleClearCart = () => setCart([]);

  const renderPage = () => {
    if (pathname === '/') {
      return (
        <>
          <HeroSection onWatchFilm={() => setFilmOpen(true)} />
          <FeatureStrip />
          <CollectionSection
            products={PRODUCTS}
            onQuickAdd={(product, variantIndex) => {
              handleAddToCart(product, variantIndex, 'M');
              setCartOpen(true);
            }}
          />
          <TechnologySection />
          <StorySection />
          <TestimonialsAndSocial
            onSelectSocialPost={(post) => setActiveSocialPost(post)}
          />
        </>
      );
    }

    if (pathname === '/shop' || pathname.startsWith('/shop/')) {
      const slug = pathname === '/shop' ? undefined : pathname.slice('/shop/'.length);
      return (
        <ShopPage
          products={PRODUCTS}
          categorySlug={slug}
          mode="shop"
          onQuickAdd={(product, variantIndex) => {
            handleAddToCart(product, variantIndex, 'M');
            setCartOpen(true);
          }}
        />
      );
    }

    if (pathname === '/collections' || pathname.startsWith('/collections/')) {
      const slug =
        pathname === '/collections' ? undefined : pathname.slice('/collections/'.length);
      return (
        <ShopPage
          products={PRODUCTS}
          categorySlug={slug}
          mode="collections"
          onQuickAdd={(product, variantIndex) => {
            handleAddToCart(product, variantIndex, 'M');
            setCartOpen(true);
          }}
        />
      );
    }

    if (pathname.startsWith('/product/')) {
      const productId = pathname.slice('/product/'.length);
      return (
        <ProductPage
          productId={productId}
          search={search}
          products={PRODUCTS}
          onAddToCart={(product, variantIndex, size) => {
            handleAddToCart(product, variantIndex, size);
            setCartOpen(true);
          }}
        />
      );
    }

    if (pathname === '/technology') return <TechnologyPage />;
    if (pathname === '/story') return <StoryPage />;
    if (pathname === '/sustainability') return <SustainabilityPage />;
    if (pathname === '/contact') return <ContactPage />;
    if (pathname === '/faqs') return <FaqsPage />;
    if (pathname === '/shipping' || pathname === '/returns') return <ShippingPage />;
    if (pathname === '/size-guide') return <SizeGuidePage />;
    if (pathname === '/account') return <AccountPage />;

    return (
      <div className="min-h-[70vh] bg-[#080808] text-white pt-[140px] pb-24 px-6 text-center">
        <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#DC1422]">
          404 · PAGE NOT FOUND
        </p>
        <h1 className="mt-3 text-3xl font-extrabold">Page Not Found</h1>
        <p className="mt-3 text-sm text-white/65">
          The page you&apos;re looking for doesn&apos;t exist.
        </p>
        <div className="mt-7 flex items-center justify-center gap-3">
          <AppLink
            to="/"
            className="bg-white text-[#09090B] px-6 py-3 rounded-full text-[11px] font-bold tracking-[0.12em] uppercase hover:bg-neutral-200 transition-colors"
          >
            Back Home
          </AppLink>
          <AppLink
            to="/shop"
            className="border border-white/25 text-white px-6 py-3 rounded-full text-[11px] font-bold tracking-[0.12em] uppercase hover:border-white transition-colors"
          >
            Shop All
          </AppLink>
        </div>
      </div>
    );
  };

  return (
    <div className="relative min-h-screen text-white flex flex-col">
      <CursorAura />
      <div className="relative z-10 flex-1 flex flex-col">
        <Navbar
          currentPath={pathname}
          cartCount={totalCartCount}
          products={PRODUCTS}
          onOpenCart={() => setCartOpen(true)}
        />

        <main className="flex-1">{renderPage()}</main>

        <Footer />
      </div>

      {/* Global Interactive Overlays */}
      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      <FilmModal open={filmOpen} onClose={() => setFilmOpen(false)} />

      <SocialLightbox
        post={activeSocialPost}
        onClose={() => setActiveSocialPost(null)}
      />

      {/* Subtle Add-to-Bag Toast */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-6 right-6 z-50 bg-[#121214] border border-white/15 text-white px-4 py-3 rounded-lg shadow-2xl text-xs font-medium flex items-center gap-3"
        >
          <span>{toast}</span>
          <button
            type="button"
            onClick={() => {
              setToast(null);
              setCartOpen(true);
            }}
            className="text-[#DC1422] font-bold uppercase tracking-wider hover:underline"
          >
            View Bag
          </button>
        </div>
      )}
    </div>
  );
}
