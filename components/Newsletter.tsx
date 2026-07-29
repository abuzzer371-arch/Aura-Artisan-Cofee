'use client';

import React, { useState } from 'react';
import { Mail, Check, Copy, Sparkles, Coffee, Gift, ShieldCheck } from 'lucide-react';

export const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && email.includes('@')) {
      setSubmitted(true);
    }
  };

  const copyPromoCode = () => {
    navigator.clipboard.writeText('AURA15');
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <section id="newsletter" className="py-20 bg-[#362215] text-[#FAF5ED] relative overflow-hidden">
      
      {/* Decorative Warm Ambient Glows */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-[#C89B58]/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#7C5335]/20 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-8 relative z-10">
        <div className="bg-[#4A2E1B] rounded-3xl p-8 sm:p-12 border border-[#5A3E2A] shadow-2xl relative overflow-hidden">
          
          <div className="max-w-2xl mx-auto text-center space-y-6">
            
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#362215] border border-[#5A3E2A] text-[#C89B58] text-xs font-bold uppercase tracking-widest">
              <Gift className="w-3.5 h-3.5" />
              <span>Exclusive Welcome Offer</span>
            </div>

            <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
              Join The Craft Coffee Club. <br />
              <span className="italic font-normal text-[#C89B58]">Claim 15% Off Your First Bag.</span>
            </h2>

            <p className="text-xs sm:text-sm text-[#C4B3A5] leading-relaxed">
              Subscribers receive first access to ultra-limited micro-lots, masterclass pour-over guides, and invitations to private virtual tasting sessions.
            </p>

            {submitted ? (
              <div className="bg-[#362215] p-6 rounded-2xl border border-[#C89B58]/50 space-y-3 animate-fade-in">
                <div className="w-10 h-10 rounded-full bg-[#C89B58] text-[#231812] mx-auto flex items-center justify-center">
                  <Check className="w-6 h-6 stroke-[3]" />
                </div>
                <h3 className="font-serif-display text-2xl font-bold text-[#FAF5ED]">Welcome to the Craft Club!</h3>
                <p className="text-xs text-[#C4B3A5]">Use your exclusive 15% discount code at checkout:</p>
                
                <div className="flex items-center justify-center space-x-2 bg-[#4A2E1B] p-3 rounded-xl border border-[#5A3E2A] max-w-xs mx-auto">
                  <span className="font-mono text-lg font-bold text-[#C89B58] tracking-wider">AURA15</span>
                  <button
                    onClick={copyPromoCode}
                    className="p-1.5 hover:bg-[#362215] rounded-md transition-colors text-[#FAF5ED]"
                    title="Copy Code"
                  >
                    {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
                {copied && <p className="text-[11px] text-green-400 font-medium">Copied to clipboard!</p>}
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto pt-2">
                <div className="relative flex-1">
                  <Mail className="w-5 h-5 text-[#8E7C70] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    placeholder="Enter your email address..."
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-[#362215] border border-[#5A3E2A] text-[#FAF5ED] placeholder-[#8E7C70] text-xs sm:text-sm focus:outline-none focus:border-[#C89B58] transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  className="py-3.5 px-7 rounded-xl bg-[#C89B58] text-[#231812] font-bold text-xs sm:text-sm hover:bg-[#D8AB68] transition-all shadow-md active:scale-98 shrink-0 cursor-pointer"
                >
                  Claim 15% Off
                </button>
              </form>
            )}

            {/* Perks Bullet List */}
            <div className="pt-6 border-t border-[#5A3E2A] grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-[#C4B3A5]">
              <div className="flex items-center justify-center space-x-2">
                <Check className="w-4 h-4 text-[#C89B58]" />
                <span>Zero Spam Guarantee</span>
              </div>
              <div className="flex items-center justify-center space-x-2">
                <Check className="w-4 h-4 text-[#C89B58]" />
                <span>Early Micro-lot Drops</span>
              </div>
              <div className="flex items-center justify-center space-x-2">
                <Check className="w-4 h-4 text-[#C89B58]" />
                <span>Unsubscribe Anytime</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
