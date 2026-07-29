'use client';

import React, { useState } from 'react';
import { X, Sparkles, Check, ArrowRight, RotateCcw, ShoppingBag, Coffee } from 'lucide-react';
import { COFFEE_PRODUCTS, CoffeeProduct } from '@/lib/coffee-data';

interface RoastQuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: CoffeeProduct, grind: string, size: string) => void;
}

export const RoastQuizModal: React.FC<RoastQuizModalProps> = ({
  isOpen,
  onClose,
  onAddToCart,
}) => {
  const [step, setStep] = useState<number>(1);
  const [brewMethod, setBrewMethod] = useState<string>('');
  const [roastPref, setRoastPref] = useState<string>('');
  const [flavorPref, setFlavorPref] = useState<string>('');
  const [recommended, setRecommended] = useState<CoffeeProduct | null>(null);

  if (!isOpen) return null;

  const handleFinish = () => {
    // Basic logic to pick recommendation based on user choice
    let match = COFFEE_PRODUCTS[0]; // default Yirgacheffe

    if (roastPref === 'Dark' || brewMethod === 'French Press') {
      match = COFFEE_PRODUCTS.find(p => p.id === 'colombian-supremo-dark') || COFFEE_PRODUCTS[1];
    } else if (roastPref === 'Medium' || flavorPref === 'Caramel') {
      match = COFFEE_PRODUCTS.find(p => p.id === 'aura-signature-blend') || COFFEE_PRODUCTS[2];
    } else if (flavorPref === 'Floral') {
      match = COFFEE_PRODUCTS.find(p => p.id === 'ethiopian-yirgacheffe') || COFFEE_PRODUCTS[0];
    } else if (roastPref === 'Decaf') {
      match = COFFEE_PRODUCTS.find(p => p.id === 'swiss-water-decaf') || COFFEE_PRODUCTS[5];
    }

    setRecommended(match);
    setStep(4);
  };

  const resetQuiz = () => {
    setStep(1);
    setBrewMethod('');
    setRoastPref('');
    setFlavorPref('');
    setRecommended(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-[#FAF5ED] text-[#231812] w-full max-w-lg rounded-2xl shadow-2xl border border-[#E6DCCD] overflow-hidden flex flex-col relative animate-scale-in">
        
        {/* Header */}
        <div className="bg-[#362215] text-[#FAF5ED] px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-[#C89B58]" />
            <h3 className="font-serif-display text-xl font-bold">Coffee Match Finder</h3>
          </div>
          <button
            onClick={onClose}
            className="text-[#C4B3A5] hover:text-[#FAF5ED] p-1.5 rounded-lg transition-colors"
            aria-label="Close Quiz"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quiz Progress Indicator */}
        {step < 4 && (
          <div className="bg-[#F2EBE0] px-6 py-2 border-b border-[#E6DCCD] flex items-center justify-between text-xs text-[#7C5335] font-medium">
            <span>Step {step} of 3</span>
            <div className="flex space-x-1.5">
              <span className={`w-6 h-1.5 rounded-full ${step >= 1 ? 'bg-[#4A2E1B]' : 'bg-[#D6C9B8]'}`}></span>
              <span className={`w-6 h-1.5 rounded-full ${step >= 2 ? 'bg-[#4A2E1B]' : 'bg-[#D6C9B8]'}`}></span>
              <span className={`w-6 h-1.5 rounded-full ${step >= 3 ? 'bg-[#4A2E1B]' : 'bg-[#D6C9B8]'}`}></span>
            </div>
          </div>
        )}

        {/* Content Body */}
        <div className="p-6 space-y-6 flex-1">
          {step === 1 && (
            <div className="space-y-4">
              <h4 className="font-serif-display text-2xl font-bold text-[#231812]">
                How do you brew your daily coffee?
              </h4>
              <p className="text-xs text-[#6B5B51]">Select your primary brewing setup so we match the optimal grind and bean profile.</p>

              <div className="grid grid-cols-1 gap-2.5 pt-2">
                {[
                  { id: 'Pour Over', label: 'Pour Over / Chemex', desc: 'Clean, tea-like clarity & bright floral acidity' },
                  { id: 'Espresso', label: 'Espresso Machine / Moka Pot', desc: 'Concentrated, thick crema & intense body' },
                  { id: 'French Press', label: 'French Press / Immersion', desc: 'Rich, full-bodied chocolate & earthy notes' },
                  { id: 'Drip', label: 'Drip Machine / Filter', desc: 'Balanced, consistent everyday cup' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setBrewMethod(item.id);
                      setStep(2);
                    }}
                    className={`p-3.5 rounded-xl text-left border transition-all flex items-center justify-between ${
                      brewMethod === item.id
                        ? 'bg-[#4A2E1B] text-[#FAF5ED] border-[#4A2E1B]'
                        : 'bg-[#FBF8F3] border-[#E6DCCD] text-[#231812] hover:border-[#C89B58]'
                    }`}
                  >
                    <div>
                      <p className="text-sm font-bold">{item.label}</p>
                      <p className={`text-xs ${brewMethod === item.id ? 'text-[#D8C6B7]' : 'text-[#8E7C70]'}`}>
                        {item.desc}
                      </p>
                    </div>
                    {brewMethod === item.id && <Check className="w-5 h-5 text-[#C89B58]" />}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <h4 className="font-serif-display text-2xl font-bold text-[#231812]">
                What roast profile do you enjoy most?
              </h4>
              <p className="text-xs text-[#6B5B51]">Roast level alters acidity, sweetness, and body intensity.</p>

              <div className="grid grid-cols-1 gap-2.5 pt-2">
                {[
                  { id: 'Light', label: 'Light Roast', desc: 'Complex, vibrant, berry & floral undertones' },
                  { id: 'Medium', label: 'Medium Roast', desc: 'Balanced caramel, milk chocolate, and fruit sweetness' },
                  { id: 'Dark', label: 'Dark Roast', desc: 'Bold, low acidity, dark cacao, smoky & velvety' },
                  { id: 'Decaf', label: 'Swiss Water Decaf', desc: 'Full flavor without caffeine jitters' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setRoastPref(item.id);
                      setStep(3);
                    }}
                    className={`p-3.5 rounded-xl text-left border transition-all flex items-center justify-between ${
                      roastPref === item.id
                        ? 'bg-[#4A2E1B] text-[#FAF5ED] border-[#4A2E1B]'
                        : 'bg-[#FBF8F3] border-[#E6DCCD] text-[#231812] hover:border-[#C89B58]'
                    }`}
                  >
                    <div>
                      <p className="text-sm font-bold">{item.label}</p>
                      <p className={`text-xs ${roastPref === item.id ? 'text-[#D8C6B7]' : 'text-[#8E7C70]'}`}>
                        {item.desc}
                      </p>
                    </div>
                    {roastPref === item.id && <Check className="w-5 h-5 text-[#C89B58]" />}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <h4 className="font-serif-display text-2xl font-bold text-[#231812]">
                Select your favorite flavor notes:
              </h4>
              <p className="text-xs text-[#6B5B51]">Which aromatic notes describe your dream morning coffee?</p>

              <div className="grid grid-cols-1 gap-2.5 pt-2">
                {[
                  { id: 'Floral', label: 'Jasmine, Blueberry & Lemon', desc: 'Vibrant & fragrant' },
                  { id: 'Chocolate', label: 'Dark Cacao, Hazelnut & Oak', desc: 'Indulgent & deep' },
                  { id: 'Caramel', label: 'Salted Caramel & Toasted Almond', desc: 'Smooth & comforting' },
                  { id: 'Spice', label: 'Molasses & Pipe Tobacco', desc: 'Earthy & complex' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setFlavorPref(item.id);
                      handleFinish();
                    }}
                    className={`p-3.5 rounded-xl text-left border transition-all flex items-center justify-between ${
                      flavorPref === item.id
                        ? 'bg-[#4A2E1B] text-[#FAF5ED] border-[#4A2E1B]'
                        : 'bg-[#FBF8F3] border-[#E6DCCD] text-[#231812] hover:border-[#C89B58]'
                    }`}
                  >
                    <div>
                      <p className="text-sm font-bold">{item.label}</p>
                      <p className={`text-xs ${flavorPref === item.id ? 'text-[#D8C6B7]' : 'text-[#8E7C70]'}`}>
                        {item.desc}
                      </p>
                    </div>
                    {flavorPref === item.id && <Check className="w-5 h-5 text-[#C89B58]" />}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Results Step */}
          {step === 4 && recommended && (
            <div className="space-y-5 text-center py-2 animate-fade-in">
              <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#FAF5ED] border border-[#C89B58] text-[#7C5335] text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-[#C89B58]" />
                <span>Your Ideal Coffee Match</span>
              </div>

              <div className="bg-[#FBF8F3] p-4 rounded-xl border border-[#E6DCCD] text-left flex items-center space-x-4">
                <img
                  src={recommended.image}
                  alt={recommended.name}
                  className="w-24 h-28 object-cover rounded-lg border border-[#E6DCCD] shrink-0"
                  referrerPolicy="no-referrer"
                />
                <div className="space-y-1">
                  <span className="text-[10px] font-bold tracking-widest text-[#A85B3A] uppercase">
                    {recommended.roastLevel} Roast • {recommended.origin}
                  </span>
                  <h4 className="font-serif-display text-xl font-bold text-[#231812]">
                    {recommended.name}
                  </h4>
                  <p className="text-xs text-[#6B5B51] line-clamp-2">{recommended.description}</p>
                  
                  <div className="flex flex-wrap gap-1 pt-1">
                    {recommended.flavorNotes.map((note, idx) => (
                      <span key={idx} className="text-[10px] px-2 py-0.5 rounded-md bg-[#FAF5ED] border border-[#E6DCCD] text-[#7C5335]">
                        {note}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-[#6B5B51] bg-[#FAF5ED] p-3 rounded-lg border border-[#E6DCCD]">
                <span>Standard Price: <strong className="text-[#231812]">${recommended.price.toFixed(2)}</strong></span>
                <span className="text-[#A85B3A] font-bold">100% Organically Certified</span>
              </div>

              <div className="flex space-x-3 pt-2">
                <button
                  onClick={resetQuiz}
                  className="px-4 py-3 rounded-xl border border-[#E6DCCD] text-[#6B5B51] hover:bg-[#F2EBE0] text-xs font-semibold flex items-center justify-center space-x-1"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Retake Quiz</span>
                </button>

                <button
                  onClick={() => {
                    onAddToCart(recommended, brewMethod || 'Whole Bean', '250g');
                    onClose();
                  }}
                  className="flex-1 py-3 px-5 rounded-xl bg-[#4A2E1B] text-[#FAF5ED] text-sm font-semibold hover:bg-[#362215] transition-all flex items-center justify-center space-x-2 shadow-md"
                >
                  <ShoppingBag className="w-4 h-4 text-[#C89B58]" />
                  <span>Add Recommended Roast to Cart</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Back / Reset Footer for Steps 2 & 3 */}
        {step > 1 && step < 4 && (
          <div className="bg-[#F2EBE0] px-6 py-3 border-t border-[#E6DCCD] flex justify-between items-center">
            <button
              onClick={() => setStep(step - 1)}
              className="text-xs font-semibold text-[#7C5335] hover:text-[#231812] transition-colors"
            >
              ← Back
            </button>
            <button
              onClick={resetQuiz}
              className="text-xs text-[#8E7C70] hover:text-[#231812] transition-colors"
            >
              Start Over
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
