'use client';

import React, { useState } from 'react';
import { Star, ShoppingBag, Eye, Check, Flame, SlidersHorizontal, Info } from 'lucide-react';
import { COFFEE_PRODUCTS, CoffeeProduct } from '@/lib/coffee-data';

interface BestsellersProps {
  searchQuery: string;
  onAddToCart: (product: CoffeeProduct, grind: string, size: string) => void;
  onQuickView: (product: CoffeeProduct) => void;
}

export const Bestsellers: React.FC<BestsellersProps> = ({
  searchQuery,
  onAddToCart,
  onQuickView,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  
  // Per-product grind and size selections state
  const [productGrinds, setProductGrinds] = useState<{ [key: string]: string }>({});
  const [productSizes, setProductSizes] = useState<{ [key: string]: string }>({});

  const handleGrindChange = (productId: string, grind: string) => {
    setProductGrinds(prev => ({ ...prev, [productId]: grind }));
  };

  const handleSizeChange = (productId: string, size: string) => {
    setProductSizes(prev => ({ ...prev, [productId]: size }));
  };

  // Filter products based on search or category
  const filteredProducts = COFFEE_PRODUCTS.filter((product) => {
    const matchesCategory =
      selectedCategory === 'all' ||
      (selectedCategory === 'single-origin' && product.category === 'single-origin') ||
      (selectedCategory === 'blend' && product.category === 'blend') ||
      (selectedCategory === 'decaf' && product.category === 'decaf');

    const matchesSearch =
      !searchQuery ||
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.origin.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.flavorNotes.some((note) => note.toLowerCase().includes(searchQuery.toLowerCase())) ||
      product.roastLevel.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <section id="bestsellers" className="py-16 sm:py-24 bg-[#FBF8F3] relative border-t border-[#E6DCCD]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center space-x-2 text-xs font-bold text-[#A85B3A] uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-[#A85B3A]"></span>
              <span>Fresh Batch Roasted</span>
            </div>
            <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#231812]">
              Organic Bestsellers
            </h2>
            <p className="text-sm sm:text-base text-[#6B5B51] leading-relaxed">
              Hand-picked single origins and signature blends crafted for exquisite morning rituals. Ethically sourced directly from high-altitude shade farms.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div className="mt-6 md:mt-0 flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'All Roasts' },
              { id: 'single-origin', label: 'Single Origin' },
              { id: 'blend', label: 'Signature Blends' },
              { id: 'decaf', label: 'Swiss Water Decaf' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedCategory(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  selectedCategory === tab.id
                    ? 'bg-[#4A2E1B] text-[#FAF5ED] shadow-sm'
                    : 'bg-[#FAF5ED] border border-[#E6DCCD] text-[#6B5B51] hover:bg-[#F2EBE0] hover:text-[#231812]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Search Feedback Message if active */}
        {searchQuery && (
          <div className="mb-8 p-3 rounded-xl bg-[#FAF5ED] border border-[#E6DCCD] text-xs text-[#7C5335] flex items-center justify-between">
            <span>
              Showing results for: <strong className="text-[#231812]">&quot;{searchQuery}&quot;</strong> ({filteredProducts.length} roasts found)
            </span>
          </div>
        )}

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 bg-[#FAF5ED] rounded-2xl border border-[#E6DCCD]">
            <p className="font-serif-display text-xl text-[#231812] mb-2">No matching roasts found</p>
            <p className="text-xs text-[#6B5B51]">Try adjusting your search terms or filter selection.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => {
              const currentGrind = productGrinds[product.id] || 'Whole Bean';
              const currentSize = productSizes[product.id] || '250g';
              
              // Calculate price based on bag size
              let sizeMultiplier = 1;
              if (currentSize === '500g') sizeMultiplier = 1.85;
              if (currentSize === '1kg') sizeMultiplier = 3.40;
              const displayPrice = (product.price * sizeMultiplier).toFixed(2);

              return (
                <div
                  key={product.id}
                  className="bg-[#FAF5ED] rounded-2xl border border-[#E6DCCD] overflow-hidden shadow-xs hover:shadow-xl hover:border-[#C89B58]/60 transition-all duration-300 flex flex-col group relative"
                >
                  
                  {/* Image Container */}
                  <div className="relative aspect-4/3 overflow-hidden bg-[#F2EBE0]">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />

                    {/* Badge Overlay */}
                    {product.badge && (
                      <span className="absolute top-3 left-3 bg-[#362215]/90 backdrop-blur-md text-[#C89B58] text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest border border-[#5A3E2A]">
                        {product.badge}
                      </span>
                    )}

                    {/* Origin Tag Overlay */}
                    <span className="absolute bottom-3 left-3 bg-[#FBF8F3]/90 backdrop-blur-xs text-[#231812] text-[11px] font-medium px-2.5 py-1 rounded-md border border-[#E6DCCD]">
                      📍 {product.origin}
                    </span>

                    {/* Quick View Floating Button */}
                    <button
                      onClick={() => onQuickView(product)}
                      className="absolute top-3 right-3 p-2 bg-[#FBF8F3]/90 hover:bg-[#4A2E1B] text-[#231812] hover:text-[#FAF5ED] rounded-full transition-colors shadow-sm"
                      title="Quick View Details"
                      aria-label="Quick View Details"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Card Content Body */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    
                    <div className="space-y-2">
                      
                      {/* Rating Stars & Roast Level Indicator */}
                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center text-[#C89B58] space-x-1">
                          <Star className="w-3.5 h-3.5 fill-current" />
                          <span className="font-bold text-[#231812]">{product.rating}</span>
                          <span className="text-[#8E7C70]">({product.reviewCount})</span>
                        </div>

                        <div className="flex items-center space-x-1.5 text-[11px] font-medium text-[#7C5335]">
                          <Flame className="w-3 h-3 text-[#A85B3A]" />
                          <span>{product.roastLevel} Roast</span>
                        </div>
                      </div>

                      {/* Product Name */}
                      <h3 className="font-serif-display text-2xl font-bold text-[#231812] group-hover:text-[#4A2E1B] transition-colors">
                        {product.name}
                      </h3>

                      <p className="text-xs text-[#7C5335] italic font-medium">{product.subtitle}</p>

                      {/* Flavor Notes Chips */}
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {product.flavorNotes.map((note, index) => (
                          <span
                            key={index}
                            className="text-[11px] px-2.5 py-0.5 rounded-full bg-[#F2EBE0] border border-[#E6DCCD] text-[#6B5B51]"
                          >
                            {note}
                          </span>
                        ))}
                      </div>

                    </div>

                    {/* Selector Options: Grind & Size */}
                    <div className="space-y-2.5 pt-2 border-t border-[#E6DCCD]">
                      
                      {/* Grind Selector */}
                      <div>
                        <span className="text-[10px] font-bold text-[#8E7C70] uppercase tracking-wider block mb-1">
                          Grind Selection
                        </span>
                        <div className="grid grid-cols-4 gap-1">
                          {['Whole Bean', 'Espresso', 'Drip', 'French Press'].map((grind) => (
                            <button
                              key={grind}
                              onClick={() => handleGrindChange(product.id, grind)}
                              className={`py-1 text-[10px] font-semibold rounded-md border transition-all text-center truncate px-0.5 cursor-pointer ${
                                currentGrind === grind
                                  ? 'bg-[#4A2E1B] text-[#FAF5ED] border-[#4A2E1B]'
                                  : 'bg-[#FBF8F3] border-[#E6DCCD] text-[#6B5B51] hover:border-[#C89B58]'
                              }`}
                            >
                              {grind === 'Whole Bean' ? 'Whole' : grind}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Size Selector */}
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold text-[#8E7C70] uppercase tracking-wider">
                          Bag Weight
                        </span>
                        <div className="flex space-x-1">
                          {['250g', '500g', '1kg'].map((size) => (
                            <button
                              key={size}
                              onClick={() => handleSizeChange(product.id, size)}
                              className={`px-2.5 py-0.5 text-[11px] font-semibold rounded-md border transition-all cursor-pointer ${
                                currentSize === size
                                  ? 'bg-[#C89B58] text-[#231812] border-[#C89B58] font-bold'
                                  : 'bg-[#FBF8F3] border-[#E6DCCD] text-[#6B5B51] hover:border-[#C89B58]'
                              }`}
                            >
                              {size}
                            </button>
                          ))}
                        </div>
                      </div>

                    </div>

                    {/* Price and Buy Button Row */}
                    <div className="pt-2 flex items-center justify-between">
                      <div>
                        <div className="flex items-baseline space-x-1.5">
                          <span className="font-serif-display text-2xl font-bold text-[#231812]">
                            ${displayPrice}
                          </span>
                          {product.originalPrice && currentSize === '250g' && (
                            <span className="text-xs text-[#8E7C70] line-through">
                              ${product.originalPrice.toFixed(2)}
                            </span>
                          )}
                        </div>
                        <span className="text-[10px] text-[#A85B3A] font-medium block">
                          Roasted Fresh To Order
                        </span>
                      </div>

                      <button
                        onClick={() => onAddToCart(product, currentGrind, currentSize)}
                        className="px-5 py-2.5 rounded-xl bg-[#4A2E1B] text-[#FAF5ED] font-semibold text-xs hover:bg-[#362215] transition-all shadow-xs flex items-center space-x-2 active:scale-95 cursor-pointer"
                      >
                        <ShoppingBag className="w-3.5 h-3.5 text-[#C89B58]" />
                        <span>Add to Cart</span>
                      </button>
                    </div>

                  </div>

                </div>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
};
