import React from 'react';
import { Home, Search, BadgePercent, LifeBuoy, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface MobileBottomNavProps {
  onGoHome: () => void;
  onOpenSearch: () => void;
  onToggleOffers: () => void;
  offersActive: boolean;
  onOpenHelp: () => void;
  onOpenCart: () => void;
  isHome: boolean;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  onGoHome,
  onOpenSearch,
  onToggleOffers,
  offersActive,
  onOpenHelp,
  onOpenCart,
  isHome,
}) => {
  const { totalItems } = useCart();

  return (
    <nav
      aria-label="Mobile navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 h-14 bg-white border-t border-[#E9E9EB] shadow-[0_-4px_16px_rgba(40,44,63,0.06)] flex items-center justify-around px-1"
    >
      <button
        type="button"
        onClick={onGoHome}
        className={`flex flex-col items-center justify-center gap-0.5 flex-1 h-full text-[10px] font-bold transition-colors cursor-pointer ${
          isHome && !offersActive ? 'text-[#FC8019]' : 'text-[#686B78]'
        }`}
      >
        <Home className="w-4.5 h-4.5" />
        <span>Swiggy</span>
      </button>

      <button
        type="button"
        onClick={onOpenSearch}
        className="flex flex-col items-center justify-center gap-0.5 flex-1 h-full text-[10px] font-bold text-[#686B78] cursor-pointer"
      >
        <Search className="w-4.5 h-4.5" />
        <span>Search</span>
      </button>

      <button
        type="button"
        onClick={onToggleOffers}
        className={`flex flex-col items-center justify-center gap-0.5 flex-1 h-full text-[10px] font-bold transition-colors cursor-pointer ${
          offersActive ? 'text-[#FC8019]' : 'text-[#686B78]'
        }`}
      >
        <BadgePercent className="w-4.5 h-4.5" />
        <span>Offers</span>
      </button>

      <button
        type="button"
        onClick={onOpenHelp}
        className="flex flex-col items-center justify-center gap-0.5 flex-1 h-full text-[10px] font-bold text-[#686B78] cursor-pointer"
      >
        <LifeBuoy className="w-4.5 h-4.5" />
        <span>Help</span>
      </button>

      <button
        type="button"
        onClick={onOpenCart}
        className={`relative flex flex-col items-center justify-center gap-0.5 flex-1 h-full text-[10px] font-bold cursor-pointer ${
          totalItems > 0 ? 'text-[#1BA672]' : 'text-[#686B78]'
        }`}
      >
        <span className="relative">
          <ShoppingBag className="w-4.5 h-4.5" />
          {totalItems > 0 && (
            <span className="absolute -top-1.5 -right-2 min-w-[15px] h-[15px] px-0.5 rounded-full bg-[#1BA672] text-white text-[9px] font-extrabold flex items-center justify-center tabular-nums">
              {totalItems}
            </span>
          )}
        </span>
        <span>Cart</span>
      </button>
    </nav>
  );
};
