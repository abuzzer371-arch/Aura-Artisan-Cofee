'use client';

import React, { useState } from 'react';
import { X, Check, Lock, ShieldCheck, Truck, CreditCard, Sparkles, Coffee, ArrowRight } from 'lucide-react';
import { CartItem } from './CartDrawer';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onClearCart: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cartItems,
  onClearCart,
}) => {
  const [step, setStep] = useState<'form' | 'confirmed'>('form');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [zip, setZip] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'apple' | 'shop'>('card');
  const [orderNumber, setOrderNumber] = useState('');

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => {
    let sizeMultiplier = 1;
    if (item.size === '500g') sizeMultiplier = 1.85;
    if (item.size === '1kg') sizeMultiplier = 3.40;

    let itemPrice = item.product.price * sizeMultiplier;
    if (item.isSubscription) itemPrice *= 0.85;

    return acc + itemPrice * item.quantity;
  }, 0);

  const shippingCost = subtotal >= 40 || cartItems.length === 0 ? 0 : 5.95;
  const grandTotal = subtotal + shippingCost;

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !address) return;

    const generatedNum = `AURA-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderNumber(generatedNum);
    setStep('confirmed');
    onClearCart();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in overflow-y-auto">
      <div className="bg-[#FAF5ED] text-[#231812] w-full max-w-2xl rounded-3xl shadow-2xl border border-[#E6DCCD] overflow-hidden my-8 relative animate-scale-in">
        
        {/* Header */}
        <div className="bg-[#362215] text-[#FAF5ED] px-6 py-4 flex items-center justify-between border-b border-[#4A2E1B]">
          <div className="flex items-center space-x-2">
            <Lock className="w-5 h-5 text-[#C89B58]" />
            <h3 className="font-serif-display text-xl font-bold">
              {step === 'form' ? 'Express Roasted Checkout' : 'Order Confirmed!'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-[#C4B3A5] hover:text-[#FAF5ED] p-1 rounded-md transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {step === 'form' ? (
          <form onSubmit={handleSubmitOrder} className="p-6 md:p-8 space-y-6">
            
            {/* Shipping Address */}
            <div className="space-y-3">
              <h4 className="font-serif-display text-lg font-bold text-[#231812] flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#A85B3A]" /> 1. Shipping Address
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block font-semibold mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Julian Hayes"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-[#FBF8F3] border border-[#E6DCCD] rounded-xl p-2.5 focus:outline-none focus:border-[#C89B58]"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1">Email Address (for roast tracking)</label>
                  <input
                    type="email"
                    required
                    placeholder="julian@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#FBF8F3] border border-[#E6DCCD] rounded-xl p-2.5 focus:outline-none focus:border-[#C89B58]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-semibold mb-1">Street Address</label>
                  <input
                    type="text"
                    required
                    placeholder="124 Organic Roasters Way"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full bg-[#FBF8F3] border border-[#E6DCCD] rounded-xl p-2.5 focus:outline-none focus:border-[#C89B58]"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1">City / Town</label>
                  <input
                    type="text"
                    required
                    placeholder="Portland"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full bg-[#FBF8F3] border border-[#E6DCCD] rounded-xl p-2.5 focus:outline-none focus:border-[#C89B58]"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1">Postal Code</label>
                  <input
                    type="text"
                    required
                    placeholder="97201"
                    value={zip}
                    onChange={(e) => setZip(e.target.value)}
                    className="w-full bg-[#FBF8F3] border border-[#E6DCCD] rounded-xl p-2.5 focus:outline-none focus:border-[#C89B58]"
                  />
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="space-y-3 pt-2 border-t border-[#E6DCCD]">
              <h4 className="font-serif-display text-lg font-bold text-[#231812] flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-[#A85B3A]" /> 2. Payment Method
              </h4>

              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'card', label: 'Credit Card', sub: 'Visa / MC / Amex' },
                  { id: 'apple', label: 'Apple Pay', sub: 'Instant Touch ID' },
                  { id: 'shop', label: 'Shop Pay', sub: '1-Click Checkout' }
                ].map((pm) => (
                  <button
                    key={pm.id}
                    type="button"
                    onClick={() => setPaymentMethod(pm.id as any)}
                    className={`p-3 rounded-xl border text-center transition-all ${
                      paymentMethod === pm.id
                        ? 'bg-[#4A2E1B] text-[#FAF5ED] border-[#4A2E1B]'
                        : 'bg-[#FBF8F3] border-[#E6DCCD] text-[#6B5B51] hover:border-[#C89B58]'
                    }`}
                  >
                    <p className="text-xs font-bold">{pm.label}</p>
                    <p className={`text-[10px] ${paymentMethod === pm.id ? 'text-[#D8C6B7]' : 'text-[#8E7C70]'}`}>
                      {pm.sub}
                    </p>
                  </button>
                ))}
              </div>

              {paymentMethod === 'card' && (
                <div className="space-y-2 bg-[#F2EBE0] p-3.5 rounded-xl border border-[#E6DCCD] text-xs">
                  <input
                    type="text"
                    required
                    placeholder="Card Number: •••• •••• •••• 4242"
                    defaultValue="4242 •••• •••• 4242"
                    className="w-full bg-[#FAF5ED] border border-[#E6DCCD] rounded-lg p-2 text-[#231812]"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      placeholder="MM/YY"
                      defaultValue="12/28"
                      className="bg-[#FAF5ED] border border-[#E6DCCD] rounded-lg p-2 text-[#231812]"
                    />
                    <input
                      type="text"
                      placeholder="CVC"
                      defaultValue="888"
                      className="bg-[#FAF5ED] border border-[#E6DCCD] rounded-lg p-2 text-[#231812]"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Order Total & Submit */}
            <div className="pt-4 border-t border-[#E6DCCD] flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase text-[#8E7C70] block">Total Amount Due</span>
                <span className="font-serif-display text-2xl font-bold text-[#4A2E1B]">
                  ${grandTotal.toFixed(2)}
                </span>
              </div>

              <button
                type="submit"
                className="py-3.5 px-7 rounded-xl bg-[#4A2E1B] text-[#FAF5ED] font-semibold text-xs sm:text-sm hover:bg-[#362215] transition-all shadow-md flex items-center space-x-2 cursor-pointer"
              >
                <Check className="w-4 h-4 text-[#C89B58]" />
                <span>Place Order • ${grandTotal.toFixed(2)}</span>
              </button>
            </div>

          </form>
        ) : (
          /* Confirmation Screen */
          <div className="p-8 text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-[#4A2E1B] text-[#C89B58] mx-auto flex items-center justify-center shadow-lg animate-bounce-short">
              <Check className="w-8 h-8 stroke-[3]" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold text-[#A85B3A] uppercase tracking-widest">
                Thank You For Choosing Organic Craft
              </span>
              <h3 className="font-serif-display text-3xl font-bold text-[#231812]">
                Your Order is Being Prepared for Roast!
              </h3>
              <p className="text-xs text-[#6B5B51] max-w-md mx-auto">
                We&apos;ve assigned your beans to batch <strong className="text-[#231812]">#{orderNumber}</strong>. You&apos;ll receive a roast date confirmation email shortly at <span className="text-[#231812] font-semibold">{email || 'your email'}</span>.
              </p>
            </div>

            <div className="bg-[#F2EBE0] p-4 rounded-2xl border border-[#E6DCCD] text-xs text-left max-w-md mx-auto space-y-2">
              <div className="flex justify-between font-semibold border-b border-[#E6DCCD] pb-2 text-[#231812]">
                <span>Order Reference</span>
                <span className="font-mono text-[#4A2E1B]">{orderNumber}</span>
              </div>
              <div className="flex justify-between text-[#6B5B51]">
                <span>Estimated Roast & Ship Date</span>
                <span className="font-medium text-[#231812]">Tomorrow Morning</span>
              </div>
              <div className="flex justify-between text-[#6B5B51]">
                <span>Shipping Method</span>
                <span className="font-medium text-[#231812]">Express Climate-Neutral Ground</span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="px-8 py-3.5 rounded-xl bg-[#4A2E1B] text-[#FAF5ED] font-semibold text-xs sm:text-sm hover:bg-[#362215] transition-colors shadow-md"
            >
              Back to Home Page
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
