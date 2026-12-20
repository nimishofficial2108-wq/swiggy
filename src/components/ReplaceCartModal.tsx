import React from 'react';
import { useCart } from '../context/CartContext';

export const ReplaceCartModal: React.FC = () => {
  const { pendingReplacement, confirmReplaceCart, cancelReplaceCart } = useCart();

  if (!pendingReplacement) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-black/55 backdrop-blur-[1px] animate-fade-in"
        onClick={cancelReplaceCart}
        aria-hidden="true"
      />

      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="replace-cart-title"
        className="relative z-10 w-full max-w-[440px] bg-white rounded-2xl p-6 sm:p-7 shadow-2xl animate-scale-up"
      >
        <h3
          id="replace-cart-title"
          className="text-[20px] font-extrabold text-[#282C3F] tracking-tight"
        >
          Items already in cart
        </h3>
        <p className="mt-2 text-[14px] text-[#686B78] leading-relaxed">
          Your cart contains items from{' '}
          <strong className="text-[#282C3F]">
            {pendingReplacement.existingRestaurantName}
          </strong>
          . Would you like to reset your cart to add items from{' '}
          <strong className="text-[#282C3F]">{pendingReplacement.restaurant.name}</strong>?
        </p>

        <div className="mt-6 flex items-center gap-3">
          <button
            type="button"
            onClick={cancelReplaceCart}
            className="flex-1 py-3 rounded-xl border-2 border-[#1BA672] text-[#1BA672] text-[13px] font-extrabold uppercase tracking-wide hover:bg-[#EBF7F2] transition-colors cursor-pointer"
          >
            No
          </button>
          <button
            type="button"
            onClick={confirmReplaceCart}
            className="flex-1 py-3 rounded-xl bg-[#1BA672] text-white text-[13px] font-extrabold uppercase tracking-wide hover:bg-[#169162] transition-colors cursor-pointer"
          >
            Yes, start afresh
          </button>
        </div>
      </div>
    </div>
  );
};
