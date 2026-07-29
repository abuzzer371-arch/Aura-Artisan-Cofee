'use client';

import React, { useState } from 'react';
import { ShoppingBag, Search, Menu, X, Sparkles, Coffee, Heart, Check } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenQuiz: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  activeSection?: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  onOpenCart,
  onOpenQuiz,
  searchQuery,
  setSearchQuery,
}) => {
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-300">
      {/* Announcement Bar */}
      {showAnnouncement && (
        <div className="bg-[#362215] text-[#FAF5ED] text-xs py-2 px-4 flex items-center justify-between border-b border-[#4A2E1B]">
          <div className="mx-auto flex items-center space-x-2 text-center">
            <span className="inline-block w-2 h-2 rounded-full bg-[#C89B58] animate-pulse"></span>
            <p className="tracking-wide">
              <span className="font-semibold text-[#C89B58]">FRESH ROAST GUARANTEE:</span> Roasted & shipped within 24 hours. Free express shipping over $40.
            </p>
          </div>
          <button
            onClick={() => setShowAnnouncement(false)}
            className="text-[#C4B3A5] hover:text-[#FAF5ED] transition-colors p-1"
            aria-label="Close notification"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Main Navigation Bar */}
      <nav className="bg-[#FBF8F3]/95 backdrop-blur-md border-b border-[#E6DCCD] px-4 sm:px-8 py-3.5 transition-all">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Brand Identity */}
          <a href="#" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 rounded-full bg-[#4A2E1B] text-[#FAF5ED] flex items-center justify-center font-serif-display text-xl font-bold shadow-md group-hover:bg-[#362215] transition-colors">
              A
            </div>
            <div className="flex flex-col">
              <span className="font-serif-display text-2xl font-bold tracking-wider text-[#231812] group-hover:text-[#4A2E1B] transition-colors leading-none">
                AURA
              </span>
              <span className="text-[10px] tracking-[0.25em] text-[#7C5335] font-semibold uppercase mt-0.5">
                Artisan Coffee
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center space-x-8 text-sm font-medium text-[#6B5B51]">
            <button
              onClick={() => scrollToSection('bestsellers')}
              className="hover:text-[#4A2E1B] transition-colors py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#4A2E1B] hover:after:w-full after:transition-all"
            >
              Bestselling Roasts
            </button>
            <button
              onClick={() => scrollToSection('ethos')}
              className="hover:text-[#4A2E1B] transition-colors py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#4A2E1B] hover:after:w-full after:transition-all"
            >
              Our Organic Ethos
            </button>
            <button
              onClick={() => scrollToSection('reviews')}
              className="hover:text-[#4A2E1B] transition-colors py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#4A2E1B] hover:after:w-full after:transition-all"
            >
              Customer Reviews
            </button>
            <button
              onClick={() => scrollToSection('newsletter')}
              className="hover:text-[#4A2E1B] transition-colors py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#4A2E1B] hover:after:w-full after:transition-all"
            >
              Join Craft Club
            </button>
          </div>

          {/* Right Action Icons */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            
            {/* Coffee Match Quiz Trigger Button */}
            <button
              onClick={onOpenQuiz}
              className="hidden sm:flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full bg-[#FAF5ED] border border-[#C89B58]/40 text-[#4A2E1B] text-xs font-semibold hover:bg-[#F5EEE2] hover:border-[#C89B58] transition-all shadow-xs"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#C89B58]" />
              <span>Find Your Match</span>
            </button>

            {/* Live Search Bar Toggle */}
            <div className="relative">
              {isSearchOpen ? (
                <div className="flex items-center bg-[#FAF5ED] border border-[#C89B58] rounded-full px-3 py-1 text-sm shadow-xs transition-all w-48 sm:w-64">
                  <Search className="w-4 h-4 text-[#7C5335] mr-2 shrink-0" />
                  <input
                    type="text"
                    placeholder="Search roast or notes..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-transparent border-none outline-none text-xs text-[#231812] placeholder-[#8E7C70]"
                    autoFocus
                  />
                  {searchQuery && (
                    <button onClick={() => setSearchQuery('')} className="text-[#8E7C70] hover:text-[#231812] p-0.5">
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                  <button 
                    onClick={() => {
                      setIsSearchOpen(false);
                      setSearchQuery('');
                    }} 
                    className="ml-1 text-[#8E7C70] hover:text-[#231812] text-xs font-medium pl-1 border-l border-[#E6DCCD]"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setIsSearchOpen(true)}
                  className="p-2 text-[#6B5B51] hover:text-[#4A2E1B] hover:bg-[#FAF5ED] rounded-full transition-colors"
                  title="Search Coffee"
                  aria-label="Search Coffee"
                >
                  <Search className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Shopping Cart Button */}
            <button
              onClick={onOpenCart}
              className="relative p-2 text-[#231812] hover:text-[#4A2E1B] bg-[#FAF5ED] border border-[#E6DCCD] hover:border-[#C89B58] rounded-full transition-all shadow-xs flex items-center justify-center group"
              aria-label="Shopping Cart"
            >
              <ShoppingBag className="w-5 h-5 group-hover:scale-105 transition-transform text-[#4A2E1B]" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-[#A85B3A] text-white text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-[#FBF8F3] shadow-xs animate-scale-in">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-[#6B5B51] hover:text-[#231812] transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-3 pt-3 border-t border-[#E6DCCD] pb-4 px-2 space-y-3 animate-fade-in">
            <button
              onClick={() => scrollToSection('bestsellers')}
              className="block w-full text-left py-2 px-3 text-sm font-medium text-[#231812] hover:bg-[#FAF5ED] rounded-lg"
            >
              Bestselling Roasts
            </button>
            <button
              onClick={() => scrollToSection('ethos')}
              className="block w-full text-left py-2 px-3 text-sm font-medium text-[#231812] hover:bg-[#FAF5ED] rounded-lg"
            >
              Our Organic Ethos
            </button>
            <button
              onClick={() => scrollToSection('reviews')}
              className="block w-full text-left py-2 px-3 text-sm font-medium text-[#231812] hover:bg-[#FAF5ED] rounded-lg"
            >
              Customer Reviews
            </button>
            <button
              onClick={() => scrollToSection('newsletter')}
              className="block w-full text-left py-2 px-3 text-sm font-medium text-[#231812] hover:bg-[#FAF5ED] rounded-lg"
            >
              Join Craft Club
            </button>
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenQuiz();
              }}
              className="w-full mt-2 flex items-center justify-center space-x-2 py-2.5 px-4 rounded-xl bg-[#4A2E1B] text-[#FAF5ED] text-sm font-semibold hover:bg-[#362215] transition-colors"
            >
              <Sparkles className="w-4 h-4 text-[#C89B58]" />
              <span>Take 30-Sec Coffee Match Quiz</span>
            </button>
          </div>
        )}
      </nav>
    </header>
  );
};
