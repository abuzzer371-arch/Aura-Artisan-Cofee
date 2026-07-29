'use client';

import React from 'react';
import { Coffee, Heart, MapPin, Mail, Phone, ShieldCheck, Sun, Leaf, Instagram, Twitter, Facebook } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#231812] text-[#FAF5ED] border-t border-[#4A2E1B] pt-16 pb-12 relative overflow-hidden">
      
      {/* Background Subtle Gradient Glow */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#4A2E1B]/30 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10 space-y-12">
        
        {/* Main Footer Links & Brand Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-[#4A2E1B] text-[#C89B58] flex items-center justify-center font-serif-display text-2xl font-bold border border-[#5A3E2A]">
                A
              </div>
              <div className="flex flex-col">
                <span className="font-serif-display text-2xl font-bold tracking-wider text-[#FAF5ED]">
                  AURA
                </span>
                <span className="text-[10px] tracking-[0.25em] text-[#C89B58] font-semibold uppercase">
                  Artisan Organic Coffee
                </span>
              </div>
            </div>

            <p className="text-xs text-[#C4B3A5] leading-relaxed max-w-sm">
              Dedicated to pure single-origin shade-grown organic coffee. Sourced direct from high-altitude micro-lots and solar roasted daily in small batches.
            </p>

            <div className="flex space-x-3 pt-2 text-[#C89B58]">
              <a href="#" className="w-8 h-8 rounded-full bg-[#362215] border border-[#5A3E2A] flex items-center justify-center hover:bg-[#C89B58] hover:text-[#231812] transition-colors" aria-label="Instagram">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-[#362215] border border-[#5A3E2A] flex items-center justify-center hover:bg-[#C89B58] hover:text-[#231812] transition-colors" aria-label="Twitter">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-[#362215] border border-[#5A3E2A] flex items-center justify-center hover:bg-[#C89B58] hover:text-[#231812] transition-colors" aria-label="Facebook">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 1: Organic Roasts */}
          <div className="space-y-3">
            <h4 className="font-serif-display text-lg font-bold text-[#C89B58]">Organic Roasts</h4>
            <ul className="space-y-2 text-xs text-[#C4B3A5]">
              <li><a href="#bestsellers" className="hover:text-[#FAF5ED] transition-colors">Ethiopian Yirgacheffe</a></li>
              <li><a href="#bestsellers" className="hover:text-[#FAF5ED] transition-colors">Sierra Nevada Dark</a></li>
              <li><a href="#bestsellers" className="hover:text-[#FAF5ED] transition-colors">Aura Solstice Blend</a></li>
              <li><a href="#bestsellers" className="hover:text-[#FAF5ED] transition-colors">Antigua Volcanic Gold</a></li>
              <li><a href="#bestsellers" className="hover:text-[#FAF5ED] transition-colors">Cusco Swiss Decaf</a></li>
            </ul>
          </div>

          {/* Column 2: Our Ethos */}
          <div className="space-y-3">
            <h4 className="font-serif-display text-lg font-bold text-[#C89B58]">Our Ethos</h4>
            <ul className="space-y-2 text-xs text-[#C4B3A5]">
              <li><a href="#ethos" className="hover:text-[#FAF5ED] transition-colors">Direct Fair Trade</a></li>
              <li><a href="#ethos" className="hover:text-[#FAF5ED] transition-colors">Shade-Grown Farming</a></li>
              <li><a href="#ethos" className="hover:text-[#FAF5ED] transition-colors">Solar Batch Roasting</a></li>
              <li><a href="#ethos" className="hover:text-[#FAF5ED] transition-colors">Compostable Bags</a></li>
              <li><a href="#reviews" className="hover:text-[#FAF5ED] transition-colors">Customer Reviews</a></li>
            </ul>
          </div>

          {/* Column 3: Solar Roastery */}
          <div className="space-y-3">
            <h4 className="font-serif-display text-lg font-bold text-[#C89B58]">Solar Roastery</h4>
            <div className="space-y-2 text-xs text-[#C4B3A5]">
              <p className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-[#C89B58] shrink-0 mt-0.5" />
                <span>124 NW Coffee Craft Ave, Portland, OR 97209</span>
              </p>
              <p className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-[#C89B58] shrink-0" />
                <span>roasters@auracoffee.com</span>
              </p>
              <p className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-[#C89B58] shrink-0" />
                <span>+1 (800) 555-ROAST</span>
              </p>
            </div>
          </div>

        </div>

        {/* Origin Pills Ribbon */}
        <div className="py-4 px-6 rounded-2xl bg-[#362215] border border-[#4A2E1B] flex flex-wrap items-center justify-between gap-3 text-xs text-[#C4B3A5]">
          <span className="text-[#C89B58] font-bold uppercase tracking-wider text-[11px]">
            Direct Sourced Micro-Lots:
          </span>
          <div className="flex flex-wrap gap-2 text-[11px]">
            <span className="px-3 py-1 rounded-full bg-[#4A2E1B] border border-[#5A3E2A]">📍 Gedeo, Ethiopia</span>
            <span className="px-3 py-1 rounded-full bg-[#4A2E1B] border border-[#5A3E2A]">📍 Santa Marta, Colombia</span>
            <span className="px-3 py-1 rounded-full bg-[#4A2E1B] border border-[#5A3E2A]">📍 Antigua, Guatemala</span>
            <span className="px-3 py-1 rounded-full bg-[#4A2E1B] border border-[#5A3E2A]">📍 Cusco, Peru</span>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 border-t border-[#362215] flex flex-col sm:flex-row items-center justify-between text-xs text-[#8E7C70] gap-4">
          <p>© {new Date().getFullYear()} Aura Artisan Coffee Roasters LLC. All Rights Reserved.</p>
          <div className="flex space-x-6 text-[11px]">
            <a href="#" className="hover:text-[#FAF5ED] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#FAF5ED] transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-[#FAF5ED] transition-colors">Organic Certifications</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
