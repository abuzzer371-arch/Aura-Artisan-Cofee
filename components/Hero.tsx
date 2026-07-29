'use client';

import React from 'react';
import { ArrowRight, Sparkles, Award, ShieldCheck, Sun, Star, Coffee } from 'lucide-react';

interface HeroProps {
  onOpenQuiz: () => void;
  onExploreClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenQuiz, onExploreClick }) => {
  return (
    <section className="relative overflow-hidden pt-8 pb-16 lg:pt-14 lg:pb-24 bg-[#FBF8F3]">
      {/* Background Subtle Organic Glow Circles */}
      <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 rounded-full bg-[#E8DFD1]/50 blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 rounded-full bg-[#FAF5ED]/80 blur-2xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Text Column */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Top Organic Certification Badge */}
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#FAF5ED] border border-[#E6DCCD] text-[#7C5335] text-xs font-semibold tracking-wide uppercase shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-[#A85B3A]"></span>
              <span>100% Certified Organic & Direct Trade</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#231812] leading-[1.12] tracking-tight">
              Single-Origin Beans. <br />
              <span className="italic font-normal text-[#7C5335]">Roasted at Peak Altitude.</span>
            </h1>

            {/* Subtext */}
            <p className="text-base sm:text-lg text-[#6B5B51] max-w-xl leading-relaxed font-normal">
              Ethically cultivated under forest canopies in high-altitude volcanic micro-lots. Small-batch roasted daily with solar energy for pure, uncompromised flavor.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3.5 sm:space-y-0 sm:space-x-4 pt-2">
              <button
                onClick={onExploreClick}
                className="inline-flex items-center justify-center space-x-2.5 px-7 py-3.5 rounded-xl bg-[#4A2E1B] text-[#FAF5ED] font-semibold text-sm sm:text-base hover:bg-[#362215] transition-all shadow-md hover:shadow-lg transform active:scale-98 group cursor-pointer"
              >
                <span>Explore Bestsellers</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-[#C89B58]" />
              </button>

              <button
                onClick={onOpenQuiz}
                className="inline-flex items-center justify-center space-x-2 px-6 py-3.5 rounded-xl bg-[#FAF5ED] text-[#4A2E1B] border border-[#C89B58]/60 font-semibold text-sm sm:text-base hover:bg-[#F5EEE2] hover:border-[#C89B58] transition-all shadow-2xs cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#C89B58]" />
                <span>Find Your Roast Match</span>
              </button>
            </div>

            {/* Trust Badges Bar */}
            <div className="pt-6 border-t border-[#E6DCCD] grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div className="flex items-center space-x-2.5 text-xs text-[#6B5B51]">
                <div className="w-8 h-8 rounded-full bg-[#FAF5ED] border border-[#E6DCCD] flex items-center justify-center text-[#7C5335] shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-semibold text-[#231812]">USDA Organic</p>
                  <p className="text-[11px] text-[#8E7C70]">100% Pesticide Free</p>
                </div>
              </div>

              <div className="flex items-center space-x-2.5 text-xs text-[#6B5B51]">
                <div className="w-8 h-8 rounded-full bg-[#FAF5ED] border border-[#E6DCCD] flex items-center justify-center text-[#7C5335] shrink-0">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-semibold text-[#231812]">Direct Trade</p>
                  <p className="text-[11px] text-[#8E7C70]">Fair Pay Farmers</p>
                </div>
              </div>

              <div className="flex items-center space-x-2.5 text-xs text-[#6B5B51] col-span-2 sm:col-span-1">
                <div className="w-8 h-8 rounded-full bg-[#FAF5ED] border border-[#E6DCCD] flex items-center justify-center text-[#7C5335] shrink-0">
                  <Sun className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-semibold text-[#231812]">Solar Roasted</p>
                  <p className="text-[11px] text-[#8E7C70]">Near Zero Carbon</p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Hero Image Card Frame */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Outer Decorative Frame */}
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-[#C89B58]/30 via-[#7C5335]/20 to-transparent blur-lg opacity-70"></div>
              
              {/* Main Image Container */}
              <div className="relative rounded-2xl overflow-hidden border-2 border-[#E6DCCD] shadow-2xl bg-[#FAF5ED]">
                <img
                  src="/images/coffee_hero_banner.jpg"
                  alt="Aura Artisan Coffee Beans and Ceramic Mug"
                  className="w-full h-[380px] sm:h-[440px] object-cover object-center transform hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                
                {/* Floating Customer Rating Card Overlay */}
                <div className="absolute bottom-4 left-4 right-4 bg-[#FBF8F3]/95 backdrop-blur-md p-4 rounded-xl border border-[#E6DCCD] shadow-lg flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="flex -space-x-2">
                      <img className="inline-block h-8 w-8 rounded-full ring-2 ring-[#FAF5ED] object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100" alt="Customer" referrerPolicy="no-referrer" />
                      <img className="inline-block h-8 w-8 rounded-full ring-2 ring-[#FAF5ED] object-cover" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100" alt="Customer" referrerPolicy="no-referrer" />
                      <img className="inline-block h-8 w-8 rounded-full ring-2 ring-[#FAF5ED] object-cover" src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=100" alt="Customer" referrerPolicy="no-referrer" />
                    </div>
                    <div>
                      <div className="flex items-center text-[#C89B58] space-x-0.5">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-current" />
                        ))}
                        <span className="text-xs font-bold text-[#231812] ml-1.5">4.95 / 5</span>
                      </div>
                      <p className="text-[11px] text-[#6B5B51] font-medium">Loved by 12,400+ Coffee Aficionados</p>
                    </div>
                  </div>
                  
                  <div className="hidden sm:block text-right border-l border-[#E6DCCD] pl-3">
                    <span className="text-[10px] uppercase tracking-wider text-[#A85B3A] font-bold block">Roast Batch</span>
                    <span className="text-xs font-semibold text-[#231812]">#842 • Today</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
