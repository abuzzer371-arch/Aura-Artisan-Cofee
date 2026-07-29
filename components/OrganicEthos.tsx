'use client';

import React from 'react';
import { ShieldCheck, Heart, Leaf, Sun, Trees, Award, Globe, CheckCircle2 } from 'lucide-react';
import { SUSTAINABILITY_PILLARS } from '@/lib/coffee-data';

export const OrganicEthos: React.FC = () => {
  return (
    <section id="ethos" className="py-20 bg-[#FAF5ED] border-t border-[#E6DCCD] relative overflow-hidden">
      
      {/* Decorative Warm Ambient Glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-[#E8DFD1]/40 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#F2EBE0] border border-[#E6DCCD] text-[#7C5335] text-xs font-bold uppercase tracking-widest">
            <Leaf className="w-3.5 h-3.5 text-[#A85B3A]" />
            <span>Rooted In Ecology & Respect</span>
          </div>

          <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#231812]">
            Pure Organic Coffee. <br className="hidden sm:block" />
            <span className="italic font-normal text-[#7C5335]">Zero Shortcuts. Zero Harm.</span>
          </h2>

          <p className="text-sm sm:text-base text-[#6B5B51] leading-relaxed">
            Every bean in your bag tells a story of ecological stewardship, high-altitude soil vitality, and transparent partnerships with farming families who honor the earth.
          </p>
        </div>

        {/* Grid Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16">
          
          {/* Left Feature Column */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            <div className="p-6 rounded-2xl bg-[#FBF8F3] border border-[#E6DCCD] shadow-2xs space-y-3 hover:border-[#C89B58] transition-colors">
              <div className="w-10 h-10 rounded-xl bg-[#4A2E1B] text-[#C89B58] flex items-center justify-center">
                <Globe className="w-5 h-5" />
              </div>
              <h3 className="font-serif-display text-xl font-bold text-[#231812]">
                100% Direct & Fair Trade
              </h3>
              <p className="text-xs text-[#6B5B51] leading-relaxed">
                We bypass predatory brokers, paying smallholder coffee cooperatives 45% above Fairtrade minimums directly.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#FBF8F3] border border-[#E6DCCD] shadow-2xs space-y-3 hover:border-[#C89B58] transition-colors">
              <div className="w-10 h-10 rounded-xl bg-[#4A2E1B] text-[#C89B58] flex items-center justify-center">
                <Trees className="w-5 h-5" />
              </div>
              <h3 className="font-serif-display text-xl font-bold text-[#231812]">
                Shade-Grown Rainforest Canopy
              </h3>
              <p className="text-xs text-[#6B5B51] leading-relaxed">
                Cultivated naturally under shade canopy, allowing cherries to mature slowly for dense sugar content while preserving songbird ecosystems.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#FBF8F3] border border-[#E6DCCD] shadow-2xs space-y-3 hover:border-[#C89B58] transition-colors">
              <div className="w-10 h-10 rounded-xl bg-[#4A2E1B] text-[#C89B58] flex items-center justify-center">
                <Sun className="w-5 h-5" />
              </div>
              <h3 className="font-serif-display text-xl font-bold text-[#231812]">
                Solar-Powered Roasting
              </h3>
              <p className="text-xs text-[#6B5B51] leading-relaxed">
                Our roastery runs on 100% rooftop solar panels with zero gas emissions, roasting in small 15kg micro-batches for peak fresh aromatics.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#FBF8F3] border border-[#E6DCCD] shadow-2xs space-y-3 hover:border-[#C89B58] transition-colors">
              <div className="w-10 h-10 rounded-xl bg-[#4A2E1B] text-[#C89B58] flex items-center justify-center">
                <Leaf className="w-5 h-5" />
              </div>
              <h3 className="font-serif-display text-xl font-bold text-[#231812]">
                Compostable Plant-Wax Pouches
              </h3>
              <p className="text-xs text-[#6B5B51] leading-relaxed">
                Packaged in plant-lined kraft pouches with biodegradable degassing valves that safely decompose into organic soil.
              </p>
            </div>

          </div>

          {/* Right Imagery Banner */}
          <div className="lg:col-span-5 relative">
            <div className="rounded-3xl overflow-hidden border-2 border-[#E6DCCD] shadow-xl relative group">
              <img
                src="/images/coffee_brewing_art.jpg"
                alt="Chemex Pour-over Coffee Brewing Art"
                className="w-full h-[420px] object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#231812]/90 via-[#231812]/30 to-transparent p-6 flex flex-col justify-end text-white">
                <span className="text-xs font-bold uppercase tracking-widest text-[#C89B58] mb-1">
                  Artisanal Brew Craft
                </span>
                <h4 className="font-serif-display text-2xl font-bold mb-2">
                  &quot;Every sip honors the mountain soil.&quot;
                </h4>
                <p className="text-xs text-[#D8C6B7] leading-relaxed">
                  Slow-brewed pour-overs reveal bright floral jasmine, ripe stone fruits, and lingering cacao notes in every cup.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Impact Numbers Banner */}
        <div className="bg-[#362215] text-[#FAF5ED] rounded-2xl p-8 border border-[#5A3E2A] grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="space-y-1">
            <span className="font-serif-display text-3xl sm:text-4xl font-bold text-[#C89B58]">100%</span>
            <p className="text-xs text-[#C4B3A5]">Certified Organic</p>
          </div>
          <div className="space-y-1">
            <span className="font-serif-display text-3xl sm:text-4xl font-bold text-[#C89B58]">+45%</span>
            <p className="text-xs text-[#C4B3A5]">Above Fairtrade Pay</p>
          </div>
          <div className="space-y-1">
            <span className="font-serif-display text-3xl sm:text-4xl font-bold text-[#C89B58]">12.8k</span>
            <p className="text-xs text-[#C4B3A5]">Native Trees Canopy Planted</p>
          </div>
          <div className="space-y-1">
            <span className="font-serif-display text-3xl sm:text-4xl font-bold text-[#C89B58]">0%</span>
            <p className="text-xs text-[#C4B3A5]">Plastic & Synthetic Waste</p>
          </div>
        </div>

      </div>
    </section>
  );
};
