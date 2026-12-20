import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const Toast: React.FC = () => {
  const { toastMessage } = useCart();

  if (!toastMessage) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 md:bottom-8 left-1/2 -translate-x-1/2 z-[70] max-w-[calc(100%-32px)] px-4 py-2.5 rounded-full bg-[#282C3F] text-white text-[13px] font-semibold shadow-[0_10px_28px_rgba(0,0,0,0.28)] flex items-center gap-2 whitespace-nowrap animate-toast-up pointer-events-none"
    >
      <CheckCircle2 className="w-4 h-4 text-[#60B246] shrink-0" />
      <span className="truncate">{toastMessage}</span>
    </div>
  );
};
