'use client';

import React, { useEffect } from 'react';
import { CheckCircle2, ShoppingBag, X } from 'lucide-react';

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  type?: 'success' | 'info';
}

interface ToastProps {
  toast: ToastMessage | null;
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ toast, onClose }) => {
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => {
      onClose();
    }, 4000);
    return () => clearTimeout(timer);
  }, [toast, onClose]);

  if (!toast) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 max-w-sm w-full bg-[#362215] text-[#FAF5ED] p-4 rounded-xl shadow-2xl border border-[#5A3E2A] flex items-start space-x-3 transition-all transform duration-300 animate-bounce-short">
      <div className="p-2 bg-[#4A2E1B] rounded-lg text-[#C89B58] shrink-0 mt-0.5">
        <ShoppingBag className="w-5 h-5" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <h4 className="font-medium text-sm text-[#F5EEE2]">{toast.title}</h4>
          <button 
            onClick={onClose}
            className="text-[#B5A599] hover:text-[#FAF5ED] p-1 rounded-md transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        {toast.description && (
          <p className="text-xs text-[#C4B3A5] mt-1 leading-relaxed">
            {toast.description}
          </p>
        )}
      </div>
    </div>
  );
};
