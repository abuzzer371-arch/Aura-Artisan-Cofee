'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Bestsellers } from '@/components/Bestsellers';
import { OrganicEthos } from '@/components/OrganicEthos';
import { ReviewsSection } from '@/components/ReviewsSection';
import { Newsletter } from '@/components/Newsletter';
import { Footer } from '@/components/Footer';
import { CartDrawer, CartItem } from '@/components/CartDrawer';
import { RoastQuizModal } from '@/components/RoastQuizModal';
import { ProductQuickViewModal } from '@/components/ProductQuickViewModal';
import { CheckoutModal } from '@/components/CheckoutModal';
import { Toast, ToastMessage } from '@/components/Toast';
import { CoffeeProduct } from '@/lib/coffee-data';

export default function Home() {
  // Application State
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<CoffeeProduct | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMessage, setToastMessage] = useState<ToastMessage | null>(null);

  // Cart Management Handlers
  const handleAddToCart = (
    product: CoffeeProduct,
    grind: string,
    size: string,
    isSubscription: boolean = false
  ) => {
    const itemId = `${product.id}-${grind}-${size}-${isSubscription ? 'sub' : 'onetime'}`;

    setCartItems((prevItems) => {
      const existingIndex = prevItems.findIndex((item) => item.id === itemId);
      if (existingIndex > -1) {
        const updated = [...prevItems];
        updated[existingIndex].quantity += 1;
        return updated;
      } else {
        return [
          ...prevItems,
          {
            id: itemId,
            product,
            grind,
            size,
            quantity: 1,
            isSubscription,
          },
        ];
      }
    });

    // Trigger feedback Toast notification
    setToastMessage({
      id: `${Date.now()}`,
      title: `Added to Your Roasted Cart!`,
      description: `1x ${product.name} (${grind}, ${size}${isSubscription ? ' • Subscribed' : ''})`,
      type: 'success',
    });

    // Open Cart Drawer
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleExploreClick = () => {
    const element = document.getElementById('bestsellers');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FBF8F3] text-[#231812] font-sans antialiased selection:bg-[#C89B58]/30">
      
      {/* Toast Alert */}
      <Toast toast={toastMessage} onClose={() => setToastMessage(null)} />

      {/* Top Navbar */}
      <Navbar
        cartCount={cartItems.reduce((acc, curr) => acc + curr.quantity, 0)}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenQuiz={() => setIsQuizOpen(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* Hero Section */}
      <Hero
        onOpenQuiz={() => setIsQuizOpen(true)}
        onExploreClick={handleExploreClick}
      />

      {/* Bestsellers Section */}
      <Bestsellers
        searchQuery={searchQuery}
        onAddToCart={handleAddToCart}
        onQuickView={(product) => setQuickViewProduct(product)}
      />

      {/* Organic Ethos & Sustainability */}
      <OrganicEthos />

      {/* Reviews Section */}
      <ReviewsSection />

      {/* Craft Club Newsletter */}
      <Newsletter />

      {/* Footer */}
      <Footer />

      {/* Interactive Modals & Drawers */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onOpenCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      <RoastQuizModal
        isOpen={isQuizOpen}
        onClose={() => setIsQuizOpen(false)}
        onAddToCart={handleAddToCart}
      />

      <ProductQuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        onClearCart={handleClearCart}
      />

    </div>
  );
}
