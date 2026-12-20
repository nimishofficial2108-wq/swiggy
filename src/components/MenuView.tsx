import React, { useMemo, useState, useRef, useEffect } from 'react';
import {
  ArrowLeft,
  ChevronDown,
  ChevronRight,
  Search,
  Star,
  Tag,
  UtensilsCrossed,
  ShoppingBag,
  X,
  Plus,
  Minus,
  MapPin,
  Clock,
} from 'lucide-react';
import { Restaurant } from '../types';
import { useCart } from '../context/CartContext';
import { FoodImage } from './FoodImage';
import { VegBadge } from './VegBadge';

interface MenuViewProps {
  restaurant: Restaurant;
  onBack: () => void;
  onOpenCart: () => void;
}

export const MenuView: React.FC<MenuViewProps> = ({ restaurant, onBack, onOpenCart }) => {
  const {
    selectedLocation,
    addItem,
    decrementItem,
    getItemQuantity,
    totalItems,
    bill,
    showToast,
  } = useCart();

  const [dishQuery, setDishQuery] = useState('');
  const [dietFilter, setDietFilter] = useState<'all' | 'veg' | 'nonveg'>('all');
  const [bestsellerOnly, setBestsellerOnly] = useState(false);
  const [collapsedSections, setCollapsedSections] = useState<Record<string, boolean>>({});
  const [browseMenuOpen, setBrowseMenuOpen] = useState(false);
  const browseRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [restaurant.id]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (browseRef.current && !browseRef.current.contains(e.target as Node)) {
        setBrowseMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const filteredMenu = useMemo(() => {
    const q = dishQuery.trim().toLowerCase();
    return restaurant.menu
      .map((section) => {
        const items = section.items.filter((dish) => {
          if (dietFilter === 'veg' && !dish.isVeg) return false;
          if (dietFilter === 'nonveg' && dish.isVeg) return false;
          if (bestsellerOnly && !dish.isBestseller) return false;
          if (
            q &&
            !dish.name.toLowerCase().includes(q) &&
            !dish.description.toLowerCase().includes(q)
          ) {
            return false;
          }
          return true;
        });
        return { ...section, items };
      })
      .filter((section) => section.items.length > 0);
  }, [restaurant.menu, dishQuery, dietFilter, bestsellerOnly]);

  const totalMatchingDishes = filteredMenu.reduce((sum, s) => sum + s.items.length, 0);

  const toggleSection = (title: string) => {
    setCollapsedSections((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  const handleCopyCoupon = (code: string) => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    showToast(`Coupon "${code}" copied! Apply it in Cart.`);
  };

  const scrollToCategory = (title: string) => {
    setCollapsedSections((prev) => ({ ...prev, [title]: false }));
    setBrowseMenuOpen(false);
    const id = `menu-section-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
    window.setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY - 140;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    }, 40);
  };

  return (
    <div className="max-w-[860px] mx-auto px-4 sm:px-6 pt-5 pb-32 animate-fade-in">
      {/* Breadcrumb */}
      <nav
        className="flex items-center gap-1.5 text-[12px] text-[#93959F] mb-5 overflow-x-auto no-scrollbar"
        aria-label="Breadcrumb"
      >
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1 text-[#686B78] hover:text-[#282C3F] font-medium whitespace-nowrap cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Home</span>
        </button>
        <span aria-hidden="true">/</span>
        <span className="whitespace-nowrap">{selectedLocation.city}</span>
        <span aria-hidden="true">/</span>
        <span className="text-[#282C3F] font-semibold truncate">{restaurant.name}</span>
      </nav>

      {/* Restaurant Title & Info Card */}
      <h1 className="text-[26px] sm:text-[30px] font-extrabold tracking-tight text-[#282C3F] mb-4">
        {restaurant.name}
      </h1>

      <div className="rounded-[24px] p-4 bg-gradient-to-b from-white to-[#F1F1F6]">
        <div className="rounded-[20px] bg-white border border-[#E9E9EB] p-5 shadow-[0_8px_24px_-8px_rgba(40,44,63,0.1)]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-[15px] font-bold text-[#282C3F] tabular-nums">
              <span className="w-5 h-5 rounded-full bg-[#1BA672] inline-flex items-center justify-center text-white shrink-0">
                <Star className="w-3 h-3 fill-white stroke-white" />
              </span>
              <span>{restaurant.rating.toFixed(1)}</span>
              <span className="text-[#686B78] font-semibold">({restaurant.totalRatings})</span>
              <span className="text-[#93959F]" aria-hidden="true">
                •
              </span>
              <span>₹{restaurant.costForTwo} for two</span>
            </div>

            {restaurant.isPureVeg && (
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1BA672]">
                <VegBadge isVeg size="sm" />
                <span>Pure Veg</span>
              </span>
            )}
          </div>

          <p className="mt-1.5 text-[14px] font-semibold text-[#FC8019] underline underline-offset-4 decoration-[#FC8019]/50">
            {restaurant.cuisines.join(', ')}
          </p>

          <div className="mt-4 pt-3.5 border-t border-[#E9E9EB] flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-[#282C3F]">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#686B78] shrink-0" />
              <span className="font-bold">Outlet</span>
              <span className="text-[#686B78]">{restaurant.locality}</span>
            </div>
            <div className="flex items-center gap-2 tabular-nums">
              <Clock className="w-4 h-4 text-[#686B78] shrink-0" />
              <span className="font-bold">{restaurant.deliveryTimeLabel}</span>
              <span className="text-[#93959F]" aria-hidden="true">
                •
              </span>
              <span className="text-[#686B78]">{restaurant.distanceKm.toFixed(1)} km</span>
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal Offers Strip */}
      {restaurant.offers.length > 0 && (
        <section className="mt-8">
          <div className="flex items-center justify-between mb-3.5">
            <h2 className="text-[19px] font-extrabold tracking-tight text-[#282C3F]">
              Deals for you
            </h2>
            <span className="text-xs font-medium text-[#686B78]">Tap to copy code</span>
          </div>

          <div className="flex gap-3.5 overflow-x-auto no-scrollbar pb-2">
            {restaurant.offers.map((offer) => (
              <button
                key={offer.code}
                type="button"
                onClick={() => handleCopyCoupon(offer.code)}
                className="flex items-center gap-3 px-4 py-3 rounded-2xl border border-[#E9E9EB] bg-white hover:border-[#FC8019] transition-colors text-left shrink-0 min-w-[260px] cursor-pointer group"
              >
                <span className="w-10 h-10 rounded-full bg-[#FFF3E8] text-[#FC8019] flex items-center justify-center shrink-0 group-hover:bg-[#FC8019] group-hover:text-white transition-colors">
                  <Tag className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[15px] font-extrabold text-[#282C3F] truncate">
                    {offer.headline}
                  </p>
                  <p className="text-[12px] font-semibold text-[#686B78] truncate">
                    {offer.subtext}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Menu Header Divider */}
      <div className="flex items-center justify-center gap-3 mt-10 mb-5">
        <span className="h-px w-10 bg-[#D4D4DA]" />
        <span className="text-[12px] font-bold tracking-[0.22em] text-[#686B78] uppercase">
          Menu
        </span>
        <span className="h-px w-10 bg-[#D4D4DA]" />
      </div>

      {/* Sticky Search & Dietary Toggles */}
      <div className="sticky top-16 sm:top-20 z-20 bg-white/95 backdrop-blur-sm py-3 -mx-4 px-4 sm:-mx-6 sm:px-6 border-b border-[#E9E9EB]">
        <div className="relative">
          <Search className="w-4 h-4 text-[#686B78] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={dishQuery}
            onChange={(e) => setDishQuery(e.target.value)}
            placeholder={`Search in ${restaurant.name}...`}
            className="w-full pl-11 pr-10 py-3 rounded-xl bg-[#F1F1F6] text-[14px] font-medium text-[#282C3F] placeholder:text-[#686B78] focus:outline-none focus:ring-2 focus:ring-[#FC8019]/50 transition-shadow"
          />
          {dishQuery && (
            <button
              type="button"
              onClick={() => setDishQuery('')}
              aria-label="Clear dish search"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-[#686B78] hover:text-[#282C3F] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2.5 mt-3 overflow-x-auto no-scrollbar pb-0.5">
          <button
            type="button"
            onClick={() => setDietFilter((prev) => (prev === 'veg' ? 'all' : 'veg'))}
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-[13px] font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              dietFilter === 'veg'
                ? 'border-[#1BA672] bg-[#EBF7F2] text-[#1BA672]'
                : 'border-[#E2E2E7] bg-white text-[#282C3F] hover:border-[#1BA672]/50'
            }`}
          >
            <VegBadge isVeg size="sm" />
            <span>Pure Veg</span>
          </button>

          {!restaurant.isPureVeg && (
            <button
              type="button"
              onClick={() => setDietFilter((prev) => (prev === 'nonveg' ? 'all' : 'nonveg'))}
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-[13px] font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                dietFilter === 'nonveg'
                  ? 'border-[#E43B4F] bg-[#FFF0F2] text-[#E43B4F]'
                  : 'border-[#E2E2E7] bg-white text-[#282C3F] hover:border-[#E43B4F]/50'
              }`}
            >
              <VegBadge isVeg={false} size="sm" />
              <span>Non-Veg</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setBestsellerOnly((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-[13px] font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              bestsellerOnly
                ? 'border-[#FC8019] bg-[#FFF3E8] text-[#FC8019]'
                : 'border-[#E2E2E7] bg-white text-[#282C3F] hover:border-[#FC8019]/50'
            }`}
          >
            <Star
              className={`w-3.5 h-3.5 ${
                bestsellerOnly ? 'fill-[#FC8019] text-[#FC8019]' : 'text-[#FC8019]'
              }`}
            />
            <span>Bestseller</span>
          </button>

          {(dietFilter !== 'all' || bestsellerOnly || dishQuery) && (
            <button
              type="button"
              onClick={() => {
                setDietFilter('all');
                setBestsellerOnly(false);
                setDishQuery('');
              }}
              className="text-[12px] font-bold text-[#FC8019] hover:text-[#E06D0D] whitespace-nowrap ml-auto cursor-pointer"
            >
              Reset ({totalMatchingDishes})
            </button>
          )}
        </div>
      </div>

      {/* Collapsible Accordion Menu Categories */}
      {filteredMenu.length === 0 ? (
        <div className="py-16 text-center">
          <div className="w-16 h-16 rounded-full bg-[#F1F1F6] mx-auto flex items-center justify-center text-[#93959F] mb-4">
            <UtensilsCrossed className="w-7 h-7" />
          </div>
          <h3 className="text-[18px] font-bold text-[#282C3F]">No matching dishes found</h3>
          <p className="text-[14px] text-[#686B78] mt-1">
            Try clearing your search or dietary filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setDishQuery('');
              setDietFilter('all');
              setBestsellerOnly(false);
            }}
            className="mt-5 px-5 py-2.5 rounded-lg bg-[#FC8019] text-white text-[14px] font-bold hover:bg-[#E06D0D] transition-colors cursor-pointer"
          >
            Show full menu
          </button>
        </div>
      ) : (
        <div className="divide-y-[12px] divide-[#F1F1F6]">
          {filteredMenu.map((section) => {
            const isCollapsed = Boolean(collapsedSections[section.title]);
            const sectionId = `menu-section-${section.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

            return (
              <section key={section.title} id={sectionId} className="py-6">
                <button
                  type="button"
                  onClick={() => toggleSection(section.title)}
                  className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                >
                  <h2 className="text-[18px] sm:text-[20px] font-extrabold text-[#282C3F] tracking-tight">
                    {section.title} ({section.items.length})
                  </h2>
                  <ChevronDown
                    className={`w-5 h-5 text-[#282C3F] transition-transform duration-200 ${
                      isCollapsed ? '-rotate-90' : ''
                    }`}
                  />
                </button>

                {!isCollapsed && (
                  <div className="mt-2 divide-y divide-[#E9E9EB]">
                    {section.items.map((dish) => {
                      const qty = getItemQuantity(dish.id);
                      return (
                        <article
                          key={dish.id}
                          className="py-6 flex items-start justify-between gap-5 sm:gap-8"
                        >
                          {/* Left: Dish Metadata */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1.5">
                              <VegBadge isVeg={dish.isVeg} size="sm" />
                              {dish.isBestseller && (
                                <span className="inline-flex items-center gap-1 text-[12px] font-bold text-[#FC8019]">
                                  <Star className="w-3 h-3 fill-[#FC8019] text-[#FC8019]" />
                                  <span>Bestseller</span>
                                </span>
                              )}
                            </div>

                            <h3 className="text-[16px] sm:text-[17px] font-bold text-[#282C3F] leading-snug">
                              {dish.name}
                            </h3>

                            <p className="mt-1 text-[15px] font-bold text-[#282C3F] tabular-nums">
                              ₹{dish.price}
                            </p>

                            {dish.rating && (
                              <div className="mt-1.5 flex items-center gap-1 text-[12px] font-bold tabular-nums">
                                <Star className="w-3 h-3 fill-[#1BA672] text-[#1BA672]" />
                                <span className="text-[#1BA672]">{dish.rating.toFixed(1)}</span>
                                <span className="text-[#686B78] font-medium">
                                  ({dish.ratingCount})
                                </span>
                              </div>
                            )}

                            <p className="mt-2 text-[13px] sm:text-[14px] text-[#686B78] leading-relaxed line-clamp-2">
                              {dish.description}
                            </p>
                          </div>

                          {/* Right: Dish Photo + Floating ADD / Stepper */}
                          <div className="relative shrink-0 w-28 sm:w-36 pb-4">
                            <div className="w-28 h-24 sm:w-36 sm:h-28 rounded-xl overflow-hidden bg-[#F1F1F6] shadow-[0_2px_8px_rgba(40,44,63,0.08)]">
                              <FoodImage
                                src={dish.image}
                                alt={dish.name}
                                className="w-full h-full object-cover"
                                fallbackLabel={dish.name}
                              />
                            </div>

                            <div className="absolute left-1/2 -translate-x-1/2 bottom-0 w-24 sm:w-28">
                              {qty === 0 ? (
                                <button
                                  type="button"
                                  onClick={() => addItem(dish, restaurant)}
                                  className="w-full py-2 rounded-lg bg-white border border-[#D4D4DA] shadow-[0_3px_10px_rgba(40,44,63,0.12)] text-[14px] font-extrabold text-[#1BA672] hover:bg-[#F7FCF9] active:scale-95 transition-all cursor-pointer uppercase tracking-wide"
                                >
                                  ADD
                                </button>
                              ) : (
                                <div className="w-full py-1.5 px-2 rounded-lg bg-white border border-[#1BA672] shadow-[0_3px_10px_rgba(40,44,63,0.14)] flex items-center justify-between text-[#1BA672]">
                                  <button
                                    type="button"
                                    onClick={() => decrementItem(dish.id)}
                                    aria-label={`Remove one ${dish.name}`}
                                    className="p-0.5 hover:bg-[#EBF7F2] rounded transition-colors cursor-pointer"
                                  >
                                    <Minus className="w-4 h-4 stroke-[2.5]" />
                                  </button>
                                  <span className="text-[14px] font-extrabold tabular-nums">
                                    {qty}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => addItem(dish, restaurant)}
                                    aria-label={`Add one more ${dish.name}`}
                                    className="p-0.5 hover:bg-[#EBF7F2] rounded transition-colors cursor-pointer"
                                  >
                                    <Plus className="w-4 h-4 stroke-[2.5]" />
                                  </button>
                                </div>
                              )}
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      )}

      {/* Floating Browse Menu Button */}
      <div
        ref={browseRef}
        className={`fixed right-5 sm:right-8 z-30 transition-all ${
          totalItems > 0 ? 'bottom-24 sm:bottom-24' : 'bottom-20 md:bottom-8'
        }`}
      >
        {browseMenuOpen && (
          <div className="mb-3 w-64 bg-[#282C3F] text-white rounded-2xl shadow-[0_16px_40px_rgba(40,44,63,0.35)] py-3 animate-scale-up">
            <p className="px-4 pb-2 text-[11px] font-bold uppercase tracking-wider text-white/60">
              Jump to Category
            </p>
            {restaurant.menu.map((section) => (
              <button
                key={section.title}
                type="button"
                onClick={() => scrollToCategory(section.title)}
                className="w-full px-4 py-2.5 flex items-center justify-between text-[14px] font-medium hover:bg-white/10 transition-colors cursor-pointer text-left"
              >
                <span className="truncate pr-2">{section.title}</span>
                <span className="text-white/70 tabular-nums shrink-0">{section.items.length}</span>
              </button>
            ))}
          </div>
        )}

        <button
          type="button"
          onClick={() => setBrowseMenuOpen((prev) => !prev)}
          className="ml-auto flex items-center gap-2 px-5 py-3 rounded-full bg-[#282C3F] text-white text-[13px] font-bold shadow-[0_10px_28px_rgba(40,44,63,0.32)] hover:bg-[#1D2030] active:scale-95 transition-all cursor-pointer uppercase tracking-wider"
        >
          <UtensilsCrossed className="w-4 h-4" />
          <span>{browseMenuOpen ? 'Close' : 'Browse Menu'}</span>
        </button>
      </div>

      {/* Floating View Cart Bottom Bar */}
      {totalItems > 0 && (
        <div className="fixed bottom-16 md:bottom-4 left-1/2 -translate-x-1/2 w-[calc(100%-24px)] max-w-[820px] z-30 animate-scale-up">
          <button
            type="button"
            onClick={onOpenCart}
            className="w-full px-5 py-3.5 rounded-xl bg-[#1BA672] hover:bg-[#169162] text-white shadow-[0_12px_30px_rgba(27,166,114,0.38)] flex items-center justify-between gap-4 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-2.5 text-[14px] sm:text-[15px] font-extrabold tabular-nums">
              <span>
                {totalItems} {totalItems === 1 ? 'item' : 'items'}
              </span>
              <span aria-hidden="true" className="opacity-70">
                |
              </span>
              <span>₹{bill.itemTotal}</span>
            </div>

            <div className="flex items-center gap-1.5 text-[14px] sm:text-[15px] font-extrabold tracking-wide uppercase">
              <span>View Cart</span>
              <ShoppingBag className="w-4 h-4" />
              <ChevronRight className="w-4 h-4 -ml-1" />
            </div>
          </button>
        </div>
      )}
    </div>
  );
};
