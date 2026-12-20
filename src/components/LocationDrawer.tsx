import React, { useMemo, useState } from 'react';
import { X, MapPin, Crosshair, Search, Check } from 'lucide-react';
import { DELIVERY_LOCATIONS } from '../data/mockData';
import { useCart } from '../context/CartContext';

interface LocationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LocationDrawer: React.FC<LocationDrawerProps> = ({ isOpen, onClose }) => {
  const { selectedLocation, setSelectedLocation } = useCart();
  const [query, setQuery] = useState('');
  const [locating, setLocating] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return DELIVERY_LOCATIONS;
    return DELIVERY_LOCATIONS.filter(
      (loc) =>
        loc.area.toLowerCase().includes(q) ||
        loc.city.toLowerCase().includes(q) ||
        loc.address.toLowerCase().includes(q) ||
        loc.pincode.includes(q)
    );
  }, [query]);

  if (!isOpen) return null;

  const handleUseCurrentLocation = () => {
    setLocating(true);
    window.setTimeout(() => {
      setLocating(false);
      setSelectedLocation(DELIVERY_LOCATIONS[0]);
      onClose();
    }, 650);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-start">
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-[1px] animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Select delivery location"
        className="relative z-10 w-full max-w-[420px] h-full bg-white flex flex-col shadow-2xl animate-slide-in-left"
      >
        <div className="px-6 pt-6 pb-4">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close location drawer"
            className="p-2 -ml-2 rounded-full hover:bg-[#F1F1F6] text-[#282C3F] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <h2 className="mt-3 text-[20px] font-extrabold text-[#282C3F] tracking-tight">
            Choose delivery location
          </h2>

          <div className="relative mt-4">
            <Search className="w-4 h-4 text-[#686B78] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for area, street name, pincode..."
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#D4D4DA] text-[14px] font-medium text-[#282C3F] placeholder:text-[#93959F] focus:outline-none focus:ring-2 focus:ring-[#FC8019]/40 focus:border-[#FC8019]"
              autoFocus
            />
          </div>
        </div>

        <div className="px-6 pb-4">
          <button
            type="button"
            onClick={handleUseCurrentLocation}
            disabled={locating}
            className="w-full flex items-center gap-3.5 px-4 py-3.5 rounded-xl border border-[#E2E2E7] hover:border-[#FC8019] text-left transition-colors cursor-pointer"
          >
            <Crosshair
              className={`w-5 h-5 text-[#FC8019] shrink-0 ${locating ? 'animate-spin' : ''}`}
            />
            <div>
              <p className="text-[14px] font-bold text-[#282C3F]">
                {locating ? 'Detecting location...' : 'Get current location'}
              </p>
              <p className="text-[12px] text-[#686B78]">Using GPS</p>
            </div>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 pb-8">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#93959F] mb-3">
            Popular delivery areas
          </p>

          {filtered.length === 0 ? (
            <p className="text-[14px] text-[#686B78] py-8 text-center">
              No areas match &ldquo;{query}&rdquo;.
            </p>
          ) : (
            <ul className="divide-y divide-[#E9E9EB]">
              {filtered.map((loc) => {
                const isSelected = loc.id === selectedLocation.id;
                return (
                  <li key={loc.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedLocation(loc);
                        onClose();
                      }}
                      className="w-full py-3.5 flex items-start justify-between gap-3 text-left group cursor-pointer"
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <MapPin
                          className={`w-4.5 h-4.5 mt-0.5 shrink-0 ${
                            isSelected
                              ? 'text-[#FC8019]'
                              : 'text-[#686B78] group-hover:text-[#FC8019]'
                          }`}
                        />
                        <div className="min-w-0">
                          <p
                            className={`text-[14.5px] font-bold transition-colors ${
                              isSelected
                                ? 'text-[#FC8019]'
                                : 'text-[#282C3F] group-hover:text-[#FC8019]'
                            }`}
                          >
                            {loc.area}, {loc.city}
                          </p>
                          <p className="text-[12.5px] text-[#686B78] mt-0.5 line-clamp-1">
                            {loc.address}
                          </p>
                        </div>
                      </div>

                      {isSelected && <Check className="w-4 h-4 text-[#1BA672] shrink-0 mt-1" />}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </aside>
    </div>
  );
};
