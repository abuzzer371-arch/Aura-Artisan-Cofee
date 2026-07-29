'use client';

import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, Truck, Tag, Check, Lock } from 'lucide-react';
import { CoffeeProduct } from '@/lib/coffee-data';

export interface CartItem {
  id: string; // unique item id based on product + grind + size
  product: CoffeeProduct;
  grind: string;
  size: string;
  quantity: number;
  isSubscription?: boolean;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onOpenCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onOpenCheckout,
}) => {
  const [promoCode, setPromoCode] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);

  if (!isOpen) return null;

  // Calculate Subtotal
  const subtotal = cartItems.reduce((acc, item) => {
    let sizeMultiplier = 1;
    if (item.size === '500g') sizeMultiplier = 1.85;
    if (item.size === '1kg') sizeMultiplier = 3.40;

    let itemPrice = item.product.price * sizeMultiplier;
    if (item.isSubscription) itemPrice *= 0.85;

    return acc + itemPrice * item.quantity;
  }, 0);

  const discountAmount = discountApplied ? subtotal * 0.15 : 0;
  const freeShippingThreshold = 40;
  const shippingCost = subtotal >= freeShippingThreshold || cartItems.length === 0 ? 0 : 5.95;
  const grandTotal = subtotal - discountAmount + shippingCost;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'AURA15') {
      setDiscountApplied(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs animate-fade-in">
      <div className="w-full max-w-md bg-[#FAF5ED] h-full shadow-2xl flex flex-col justify-between border-l border-[#E6DCCD] animate-slide-left relative">
        
        {/* Cart Header */}
        <div className="p-6 bg-[#362215] text-[#FAF5ED] flex items-center justify-between border-b border-[#4A2E1B]">
          <div className="flex items-center space-x-2.5">
            <ShoppingBag className="w-5 h-5 text-[#C89B58]" />
            <h3 className="font-serif-display text-xl font-bold">Your Roasted Cart</h3>
            <span className="text-xs bg-[#4A2E1B] text-[#C89B58] px-2 py-0.5 rounded-full font-bold">
              {cartItems.reduce((a, b) => a + b.quantity, 0)}
            </span>
          </div>
          <button
            onClick={onClose}
            className="text-[#C4B3A5] hover:text-[#FAF5ED] p-1.5 rounded-lg transition-colors"
            aria-label="Close Cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Progress Meter */}
        <div className="bg-[#F2EBE0] px-6 py-3 border-b border-[#E6DCCD] text-xs text-[#7C5335]">
          {subtotal >= freeShippingThreshold ? (
            <div className="flex items-center space-x-2 font-bold text-[#A85B3A]">
              <Truck className="w-4 h-4 shrink-0" />
              <span>🎉 You unlocked FREE Express Roast Shipping!</span>
            </div>
          ) : (
            <div className="space-y-1.5">
              <div className="flex justify-between font-medium">
                <span>Free Express Shipping Bar</span>
                <span>Add ${(freeShippingThreshold - subtotal).toFixed(2)} more</span>
              </div>
              <div className="w-full bg-[#E6DCCD] h-2 rounded-full overflow-hidden">
                <div
                  className="bg-[#C89B58] h-full rounded-full transition-all duration-300"
                  style={{ width: `${Math.min(100, (subtotal / freeShippingThreshold) * 100)}%` }}
                ></div>
              </div>
            </div>
          )}
        </div>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 divide-y divide-[#E6DCCD]">
          {cartItems.length === 0 ? (
            <div className="text-center py-16 space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#F2EBE0] text-[#8E7C70] mx-auto flex items-center justify-center">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <h4 className="font-serif-display text-xl font-bold text-[#231812]">Your cart is empty</h4>
              <p className="text-xs text-[#6B5B51] max-w-xs mx-auto">
                Explore our single origin organic roasts and add fresh beans to your daily brew ritual.
              </p>
              <button
                onClick={onClose}
                className="mt-2 px-6 py-2.5 rounded-xl bg-[#4A2E1B] text-[#FAF5ED] font-semibold text-xs hover:bg-[#362215] transition-colors"
              >
                Browse Coffee Roasts
              </button>
            </div>
          ) : (
            cartItems.map((item) => {
              let sizeMultiplier = 1;
              if (item.size === '500g') sizeMultiplier = 1.85;
              if (item.size === '1kg') sizeMultiplier = 3.40;
              let itemUnitPrice = item.product.price * sizeMultiplier;
              if (item.isSubscription) itemUnitPrice *= 0.85;

              return (
                <div key={item.id} className="pt-4 first:pt-0 flex space-x-4 items-start">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-16 h-20 object-cover rounded-xl border border-[#E6DCCD] shrink-0 bg-[#F2EBE0]"
                    referrerPolicy="no-referrer"
                  />

                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex justify-between items-start">
                      <h4 className="font-serif-display text-base font-bold text-[#231812] truncate">
                        {item.product.name}
                      </h4>
                      <button
                        onClick={() => onRemoveItem(item.id)}
                        className="text-[#8E7C70] hover:text-[#A85B3A] p-1 transition-colors"
                        title="Remove item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <p className="text-[11px] text-[#7C5335]">
                      {item.grind} • {item.size}
                      {item.isSubscription && (
                        <span className="ml-1 text-[9px] bg-[#A85B3A] text-white px-1.5 py-0.2 rounded font-bold">
                          SUB 15% OFF
                        </span>
                      )}
                    </p>

                    <div className="flex items-center justify-between pt-2">
                      <div className="flex items-center border border-[#E6DCCD] rounded-lg bg-[#FBF8F3]">
                        <button
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          className="px-2 py-1 text-[#6B5B51] hover:text-[#231812] transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 text-xs font-bold text-[#231812]">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          className="px-2 py-1 text-[#6B5B51] hover:text-[#231812] transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="font-serif-display text-base font-bold text-[#231812]">
                        ${(itemUnitPrice * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer Summary & Checkout CTA */}
        {cartItems.length > 0 && (
          <div className="p-6 bg-[#FBF8F3] border-t border-[#E6DCCD] space-y-4">
            
            {/* Promo Code Form */}
            {!discountApplied ? (
              <form onSubmit={handleApplyPromo} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Promo Code (e.g. AURA15)"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  className="flex-1 bg-[#FAF5ED] border border-[#E6DCCD] rounded-xl px-3 py-2 text-xs text-[#231812] placeholder-[#8E7C70] focus:outline-none focus:border-[#C89B58]"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#FAF5ED] border border-[#C89B58] text-[#4A2E1B] rounded-xl text-xs font-semibold hover:bg-[#F5EEE2] transition-colors"
                >
                  Apply
                </button>
              </form>
            ) : (
              <div className="flex items-center justify-between bg-[#FAF5ED] p-2.5 rounded-xl border border-[#C89B58] text-xs text-[#7C5335]">
                <span className="flex items-center gap-1.5 font-bold">
                  <Tag className="w-3.5 h-3.5 text-[#C89B58]" /> Code AURA15 Applied (-15%)
                </span>
                <span className="text-[#A85B3A] font-bold">-${discountAmount.toFixed(2)}</span>
              </div>
            )}

            {/* Calculations */}
            <div className="space-y-1.5 text-xs text-[#6B5B51]">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-[#231812]">${subtotal.toFixed(2)}</span>
              </div>
              {discountApplied && (
                <div className="flex justify-between text-[#A85B3A]">
                  <span>Craft Club Discount (15%)</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Express Roasted Shipping</span>
                <span className="font-semibold text-[#231812]">
                  {shippingCost === 0 ? 'FREE' : `$${shippingCost.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-[#E6DCCD] text-sm font-bold text-[#231812]">
                <span>Total</span>
                <span className="font-serif-display text-xl text-[#4A2E1B]">${grandTotal.toFixed(2)}</span>
              </div>
            </div>

            {/* Checkout Button */}
            <button
              onClick={onOpenCheckout}
              className="w-full py-3.5 px-6 rounded-xl bg-[#4A2E1B] text-[#FAF5ED] font-semibold text-sm hover:bg-[#362215] transition-all shadow-md flex items-center justify-center space-x-2 active:scale-98 cursor-pointer"
            >
              <Lock className="w-4 h-4 text-[#C89B58]" />
              <span>Proceed to Checkout • ${grandTotal.toFixed(2)}</span>
            </button>

            <p className="text-[10px] text-center text-[#8E7C70] flex items-center justify-center gap-1">
              <Check className="w-3 h-3 text-[#A85B3A]" /> Fresh Roasted Guarantee • Secure 256-Bit SSL
            </p>

          </div>
        )}

      </div>
    </div>
  );
};
