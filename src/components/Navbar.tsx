import React, { useState, useRef, useEffect } from 'react';
import {
  ChevronDown,
  Search,
  BadgePercent,
  LifeBuoy,
  User,
  ShoppingBag,
  LogOut,
  MapPin,
} from 'lucide-react';
import { useCart } from '../context/CartContext';

interface NavbarProps {
  onGoHome: () => void;
  onOpenLocation: () => void;
  onOpenSearch: () => void;
  onToggleOffers: () => void;
  offersActive: boolean;
  onOpenHelp: () => void;
  onOpenAuth: () => void;
  onOpenCart: () => void;
}

export const SwiggyLogoIcon: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect width="48" height="48" rx="12" fill="#FC8019" />
    <path
      d="M24 9.5C17.4 9.5 12.2 14.6 12.2 21.1C12.2 25.1 14.2 28.1 16.9 30.8C19.3 33.2 22.1 35.8 23.4 38.4C23.6 38.9 24.4 38.9 24.6 38.4C25.9 35.8 28.7 33.2 31.1 30.8C33.8 28.1 35.8 25.1 35.8 21.1C35.8 14.6 30.6 9.5 24 9.5Z"
      fill="white"
    />
    <path
      d="M24.2 15.2C21.9 15.2 20.1 16.9 20.1 19.1C20.1 20.8 21.3 22 23 22.3C24.2 22.5 24.6 22.9 24.6 23.7C24.6 24.5 23.9 25 22.9 25C21.7 25 20.8 24.4 20.1 23.7L18.4 25.6C19.6 26.8 21.1 27.5 23 27.5C25.6 27.5 27.5 25.9 27.5 23.5C27.5 21.6 26.2 20.4 24.3 20C23.2 19.8 22.8 19.4 22.8 18.8C22.8 18.1 23.4 17.6 24.3 17.6C25.2 17.6 26 18 26.6 18.6L28.2 16.8C27.2 15.8 25.8 15.2 24.2 15.2Z"
      fill="#FC8019"
    />
  </svg>
);

export const Navbar: React.FC<NavbarProps> = ({
  onGoHome,
  onOpenLocation,
  onOpenSearch,
  onToggleOffers,
  offersActive,
  onOpenHelp,
  onOpenAuth,
  onOpenCart,
}) => {
  const { selectedLocation, totalItems, user, logoutUser } = useCart();
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full bg-white shadow-[0_15px_40px_-20px_rgba(40,44,63,0.15)] border-b border-[#E9E9EB]/70">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
        {/* Left: Logo + Location Selector */}
        <div className="flex items-center gap-3 sm:gap-6 min-w-0">
          <button
            type="button"
            onClick={onGoHome}
            className="shrink-0 transition-transform duration-150 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FC8019] rounded-xl cursor-pointer"
            aria-label="Swiggy Home"
          >
            <SwiggyLogoIcon className="w-9 h-9 sm:w-11 sm:h-11" />
          </button>

          <button
            type="button"
            onClick={onOpenLocation}
            className="group flex items-center gap-2 text-left min-w-0 max-w-[200px] sm:max-w-[300px] py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FC8019] rounded-lg cursor-pointer"
          >
            <span className="font-bold text-sm text-[#282C3F] border-b-2 border-[#282C3F] pb-0.5 whitespace-nowrap group-hover:text-[#FC8019] group-hover:border-[#FC8019] transition-colors">
              {selectedLocation.area}
            </span>
            <span className="hidden sm:inline text-[13px] text-[#686B78] truncate">
              {selectedLocation.address}
            </span>
            <ChevronDown className="w-4 h-4 text-[#FC8019] shrink-0" />
          </button>
        </div>

        {/* Right: Desktop Navigation Actions */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-9 shrink-0" aria-label="Primary navigation">
          <button
            type="button"
            onClick={onOpenSearch}
            className="flex items-center gap-2 text-[15px] font-medium text-[#282C3F] hover:text-[#FC8019] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Search className="w-4 h-4" />
            <span>Search</span>
          </button>

          <button
            type="button"
            onClick={onToggleOffers}
            className={`relative flex items-center gap-2 text-[15px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              offersActive ? 'text-[#FC8019]' : 'text-[#282C3F] hover:text-[#FC8019]'
            }`}
          >
            <BadgePercent className="w-4 h-4" />
            <span>Offers</span>
            <sup className="text-[9px] font-extrabold tracking-wide text-[#FC8019] -ml-1 -top-2">
              NEW
            </sup>
          </button>

          <button
            type="button"
            onClick={onOpenHelp}
            className="flex items-center gap-2 text-[15px] font-medium text-[#282C3F] hover:text-[#FC8019] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <LifeBuoy className="w-4 h-4" />
            <span>Help</span>
          </button>

          {user ? (
            <div className="relative" ref={menuRef}>
              <button
                type="button"
                onClick={() => setUserMenuOpen((prev) => !prev)}
                className="flex items-center gap-2 text-[15px] font-semibold text-[#282C3F] hover:text-[#FC8019] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="w-7 h-7 rounded-full bg-[#282C3F] text-white text-xs font-bold flex items-center justify-center">
                  {user.initials}
                </span>
                <span className="max-w-[100px] truncate">{user.name.split(' ')[0]}</span>
              </button>

              {userMenuOpen && (
                <div className="absolute right-0 mt-3 w-52 bg-white rounded-xl shadow-[0_12px_32px_rgba(40,44,63,0.16)] border border-[#E9E9EB] py-2 animate-fade-in">
                  <div className="px-4 py-2 border-b border-[#E9E9EB]">
                    <p className="text-sm font-bold text-[#282C3F] truncate">{user.name}</p>
                    <p className="text-xs text-[#686B78] tabular-nums">+91 {user.phone}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setUserMenuOpen(false);
                      onOpenLocation();
                    }}
                    className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-[#282C3F] hover:bg-[#F1F1F6] transition-colors cursor-pointer"
                  >
                    <MapPin className="w-4 h-4 text-[#686B78]" />
                    Change Address
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setUserMenuOpen(false);
                      logoutUser();
                    }}
                    className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-[#E43B4F] hover:bg-[#FFF5F6] transition-colors cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              type="button"
              onClick={onOpenAuth}
              className="flex items-center gap-2 text-[15px] font-medium text-[#282C3F] hover:text-[#FC8019] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <User className="w-4 h-4" />
              <span>Sign In</span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenCart}
            className="flex items-center gap-2 text-[15px] font-semibold text-[#282C3F] hover:text-[#FC8019] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="relative flex items-center justify-center">
              <ShoppingBag className={`w-5 h-5 ${totalItems > 0 ? 'text-[#1BA672]' : ''}`} />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#1BA672] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {totalItems}
                </span>
              )}
            </span>
            <span>Cart</span>
          </button>
        </nav>

        {/* Mobile Quick Actions */}
        <div className="flex md:hidden items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            className="p-2.5 rounded-full text-[#282C3F] hover:bg-[#F1F1F6] active:scale-95 transition-all cursor-pointer"
            aria-label="Search"
          >
            <Search className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={onOpenAuth}
            className="p-2.5 rounded-full text-[#282C3F] hover:bg-[#F1F1F6] active:scale-95 transition-all cursor-pointer"
            aria-label={user ? 'Account' : 'Sign In'}
          >
            {user ? (
              <span className="w-6 h-6 rounded-full bg-[#282C3F] text-white text-[10px] font-bold flex items-center justify-center">
                {user.initials}
              </span>
            ) : (
              <User className="w-5 h-5" />
            )}
          </button>
          <button
            type="button"
            onClick={onOpenCart}
            className="relative p-2.5 rounded-full text-[#282C3F] hover:bg-[#F1F1F6] active:scale-95 transition-all cursor-pointer"
            aria-label="Cart"
          >
            <ShoppingBag className={`w-5 h-5 ${totalItems > 0 ? 'text-[#1BA672]' : ''}`} />
            {totalItems > 0 && (
              <span className="absolute top-1 right-1 min-w-[17px] h-[17px] px-1 rounded-full bg-[#1BA672] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
