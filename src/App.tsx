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
import {
  CartDrawer,
  CatalogModal,
  FilmModal,
  InfoModal,
  InfoModalType,
  ProductModal,
  SocialLightbox,
  TechnologyModal,
} from './components/Overlays';
import {
  CartItem,
  PRODUCTS,
  Product,
  SizeOption,
  SocialPost,
} from './data/catalog';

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
  const [techOpen, setTechOpen] = useState(false);
  const [catalogOpen, setCatalogOpen] = useState(false);
  const [catalogCategory, setCatalogCategory] = useState('All');
  const [infoModal, setInfoModal] = useState<InfoModalType>(null);
  const [activeSocialPost, setActiveSocialPost] = useState<SocialPost | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<{
    product: Product;
    variantIndex: number;
  } | null>(null);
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

  const handleOpenCategory = (category: string) => {
    setCatalogCategory(category);
    setCatalogOpen(true);
  };

  const handleShopCollectionScroll = () => {
    const el = document.getElementById('collection');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#080808] text-white flex flex-col">
      <Navbar
        cartCount={totalCartCount}
        products={PRODUCTS}
        onOpenCart={() => setCartOpen(true)}
        onOpenAccount={() => setInfoModal('account')}
        onSelectCategory={handleOpenCategory}
        onSelectProduct={(product) => setSelectedProduct({ product, variantIndex: 0 })}
      />

      <main className="flex-1">
        <HeroSection
          onShopCollection={handleShopCollectionScroll}
          onWatchFilm={() => setFilmOpen(true)}
          onExploreTechnology={() => setTechOpen(true)}
        />

        <FeatureStrip />

        <CollectionSection
          products={PRODUCTS}
          onOpenProduct={(product, variantIndex) =>
            setSelectedProduct({ product, variantIndex })
          }
          onQuickAdd={(product, variantIndex) => {
            handleAddToCart(product, variantIndex, 'M');
            setCartOpen(true);
          }}
          onShopAll={() => handleOpenCategory('All')}
        />

        <TechnologySection onExploreTechnology={() => setTechOpen(true)} />

        <StorySection onReadStory={() => setInfoModal('story')} />

        <TestimonialsAndSocial
          onSelectSocialPost={(post) => setActiveSocialPost(post)}
        />
      </main>

      <Footer
        onSelectCategory={handleOpenCategory}
        onOpenModal={(modal) => {
          if (modal === 'technology') {
            setTechOpen(true);
          } else {
            setInfoModal(modal);
          }
        }}
      />

      {/* Interactive Overlays */}
      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      <ProductModal
        product={selectedProduct?.product ?? null}
        initialVariantIndex={selectedProduct?.variantIndex ?? 0}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={(product, variantIndex, size) => {
          handleAddToCart(product, variantIndex, size);
          setCartOpen(true);
        }}
      />

      <CatalogModal
        open={catalogOpen}
        initialCategory={catalogCategory}
        products={PRODUCTS}
        onClose={() => setCatalogOpen(false)}
        onSelectProduct={(product) => setSelectedProduct({ product, variantIndex: 0 })}
      />

      <FilmModal open={filmOpen} onClose={() => setFilmOpen(false)} />

      <TechnologyModal open={techOpen} onClose={() => setTechOpen(false)} />

      <InfoModal type={infoModal} onClose={() => setInfoModal(null)} />

      <SocialLightbox
        post={activeSocialPost}
        onClose={() => setActiveSocialPost(null)}
        onShopProduct={(productId) => {
          const found = PRODUCTS.find((p) => p.id === productId) ?? PRODUCTS[0];
          setSelectedProduct({ product: found, variantIndex: 0 });
        }}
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
