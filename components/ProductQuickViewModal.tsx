'use client';

import React, { useState } from 'react';
import { X, Star, ShoppingBag, Check, ShieldCheck, Flame, RefreshCw, Sparkles, MapPin, Mountain } from 'lucide-react';
import { CoffeeProduct } from '@/lib/coffee-data';

interface ProductQuickViewModalProps {
  product: CoffeeProduct | null;
  onClose: () => void;
  onAddToCart: (product: CoffeeProduct, grind: string, size: string, isSubscription?: boolean) => void;
}

export const ProductQuickViewModal: React.FC<ProductQuickViewModalProps> = ({
  product,
  onClose,
  onAddToCart,
}) => {
  const [selectedGrind, setSelectedGrind] = useState<string>('Whole Bean');
  const [selectedSize, setSelectedSize] = useState<string>('250g');
  const [isSubscription, setIsSubscription] = useState<boolean>(false);
  const [subInterval, setSubInterval] = useState<string>('Every 3 Weeks');

  if (!product) return null;

  // Price calculations
  let sizeMultiplier = 1;
  if (selectedSize === '500g') sizeMultiplier = 1.85;
  if (selectedSize === '1kg') sizeMultiplier = 3.40;

  let basePrice = product.price * sizeMultiplier;
  if (isSubscription) basePrice *= 0.85; // 15% discount
  const finalPrice = basePrice.toFixed(2);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in overflow-y-auto">
      <div className="bg-[#FAF5ED] text-[#231812] w-full max-w-3xl rounded-3xl shadow-2xl border border-[#E6DCCD] overflow-hidden relative my-8 animate-scale-in">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-[#362215]/80 hover:bg-[#362215] text-[#FAF5ED] p-2 rounded-full transition-colors shadow-md"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-0">
          
          {/* Left Column Image & Spec Highlights */}
          <div className="md:col-span-5 bg-[#F2EBE0] p-6 flex flex-col justify-between border-b md:border-b-0 md:border-r border-[#E6DCCD]">
            <div className="relative rounded-2xl overflow-hidden border border-[#E6DCCD] shadow-md mb-4 bg-white">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-64 md:h-80 object-cover object-center"
                referrerPolicy="no-referrer"
              />
              {product.badge && (
                <span className="absolute top-3 left-3 bg-[#362215] text-[#C89B58] text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  {product.badge}
                </span>
              )}
            </div>

            {/* Micro Specs */}
            <div className="space-y-2 bg-[#FAF5ED] p-3.5 rounded-xl border border-[#E6DCCD] text-xs">
              <div className="flex items-center justify-between">
                <span className="text-[#8E7C70] flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> Origin</span>
                <span className="font-semibold text-[#231812]">{product.origin}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#8E7C70] flex items-center gap-1"><Mountain className="w-3.5 h-3.5" /> Altitude</span>
                <span className="font-semibold text-[#231812]">{product.altitude}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#8E7C70]">Cupping Score</span>
                <span className="font-bold text-[#A85B3A]">{product.cuppingScore} / 100</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#8E7C70]">Processing</span>
                <span className="font-medium text-[#231812]">{product.processMethod}</span>
              </div>
            </div>
          </div>

          {/* Right Column Customizer Form */}
          <div className="md:col-span-7 p-6 md:p-8 space-y-5">
            
            <div>
              <div className="flex items-center space-x-2 text-xs text-[#C89B58] font-bold mb-1">
                <Star className="w-4 h-4 fill-current" />
                <span>{product.rating} ({product.reviewCount} Verified Reviews)</span>
              </div>

              <h3 className="font-serif-display text-2xl md:text-3xl font-bold text-[#231812]">
                {product.name}
              </h3>
              <p className="text-xs text-[#A85B3A] font-semibold">{product.subtitle}</p>
            </div>

            <p className="text-xs sm:text-sm text-[#6B5B51] leading-relaxed">
              {product.description}
            </p>

            {/* Flavor Notes */}
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#8E7C70] block mb-1.5">
                Aromatic Flavor Profile
              </span>
              <div className="flex flex-wrap gap-1.5">
                {product.flavorNotes.map((note, idx) => (
                  <span key={idx} className="text-xs px-3 py-1 rounded-lg bg-[#F2EBE0] border border-[#E6DCCD] font-medium text-[#4A2E1B]">
                    ☕ {note}
                  </span>
                ))}
              </div>
            </div>

            {/* Grind Selection */}
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#8E7C70] block mb-1.5">
                Select Grind Type
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                {['Whole Bean', 'Espresso', 'Drip', 'French Press'].map((grind) => (
                  <button
                    key={grind}
                    onClick={() => setSelectedGrind(grind)}
                    className={`py-2 text-xs font-semibold rounded-xl border transition-all text-center ${
                      selectedGrind === grind
                        ? 'bg-[#4A2E1B] text-[#FAF5ED] border-[#4A2E1B]'
                        : 'bg-[#FBF8F3] border-[#E6DCCD] text-[#6B5B51] hover:border-[#C89B58]'
                    }`}
                  >
                    {grind}
                  </button>
                ))}
              </div>
            </div>

            {/* Bag Weight */}
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#8E7C70] block mb-1.5">
                Bag Weight
              </span>
              <div className="flex space-x-2">
                {['250g', '500g', '1kg'].map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`flex-1 py-2 text-xs font-semibold rounded-xl border transition-all text-center ${
                      selectedSize === size
                        ? 'bg-[#C89B58] text-[#231812] border-[#C89B58] font-bold'
                        : 'bg-[#FBF8F3] border-[#E6DCCD] text-[#6B5B51] hover:border-[#C89B58]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Purchase Options: One-time vs Subscription */}
            <div className="p-3.5 rounded-2xl bg-[#F2EBE0] border border-[#E6DCCD] space-y-2.5">
              
              <label className="flex items-center justify-between cursor-pointer">
                <div className="flex items-center space-x-2.5">
                  <input
                    type="radio"
                    name="purchaseType"
                    checked={!isSubscription}
                    onChange={() => setIsSubscription(false)}
                    className="accent-[#4A2E1B]"
                  />
                  <div>
                    <span className="text-xs font-bold text-[#231812]">One-time Purchase</span>
                    <p className="text-[10px] text-[#8E7C70]">Ships within 24h of roasting</p>
                  </div>
                </div>
              </label>

              <label className="flex items-center justify-between cursor-pointer border-t border-[#E6DCCD] pt-2.5">
                <div className="flex items-center space-x-2.5">
                  <input
                    type="radio"
                    name="purchaseType"
                    checked={isSubscription}
                    onChange={() => setIsSubscription(true)}
                    className="accent-[#4A2E1B]"
                  />
                  <div>
                    <span className="text-xs font-bold text-[#231812] flex items-center gap-1">
                      Subscribe & Save 15% <span className="bg-[#A85B3A] text-white text-[9px] font-bold px-1.5 py-0.5 rounded">POPULAR</span>
                    </span>
                    <p className="text-[10px] text-[#7C5335]">Cancel or modify anytime easily</p>
                  </div>
                </div>
              </label>

              {isSubscription && (
                <div className="pt-1 flex items-center space-x-2">
                  <span className="text-[11px] text-[#6B5B51]">Frequency:</span>
                  <select
                    value={subInterval}
                    onChange={(e) => setSubInterval(e.target.value)}
                    className="text-xs bg-[#FAF5ED] border border-[#E6DCCD] rounded-lg px-2 py-1 text-[#231812] focus:outline-none"
                  >
                    <option>Every 2 Weeks</option>
                    <option>Every 3 Weeks</option>
                    <option>Every 4 Weeks</option>
                  </select>
                </div>
              )}

            </div>

            {/* Add To Cart Bar */}
            <div className="pt-2 flex items-center justify-between space-x-4">
              <div>
                <span className="text-[10px] uppercase text-[#8E7C70] block">Total Price</span>
                <span className="font-serif-display text-3xl font-bold text-[#231812]">${finalPrice}</span>
              </div>

              <button
                onClick={() => {
                  onAddToCart(product, selectedGrind, selectedSize, isSubscription);
                  onClose();
                }}
                className="flex-1 py-3.5 px-6 rounded-xl bg-[#4A2E1B] text-[#FAF5ED] font-semibold text-sm hover:bg-[#362215] transition-all shadow-md flex items-center justify-center space-x-2 active:scale-98"
              >
                <ShoppingBag className="w-4 h-4 text-[#C89B58]" />
                <span>{isSubscription ? 'Subscribe Now' : 'Add to Cart'}</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
