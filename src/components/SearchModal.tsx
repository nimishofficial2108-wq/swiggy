import React, { useMemo, useState } from 'react';
import { Search, X, Star, Plus, Minus, ArrowRight } from 'lucide-react';
import { FOOD_CATEGORIES, RESTAURANTS } from '../data/mockData';
import { DishItem, Restaurant } from '../types';
import { useCart } from '../context/CartContext';
import { FoodImage } from './FoodImage';
import { VegBadge } from './VegBadge';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectRestaurant: (restaurant: Restaurant) => void;
}

interface DishMatch {
  dish: DishItem;
  restaurant: Restaurant;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onSelectRestaurant,
}) => {
  const { addItem, decrementItem, getItemQuantity } = useCart();
  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'restaurants' | 'dishes'>('all');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return { restaurants: [] as Restaurant[], dishes: [] as DishMatch[] };

    const restaurants = RESTAURANTS.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        r.cuisines.some((c) => c.toLowerCase().includes(q)) ||
        r.locality.toLowerCase().includes(q) ||
        r.categoryTags.some((t) => t.toLowerCase().includes(q))
    );

    const dishes: DishMatch[] = [];
    for (const r of RESTAURANTS) {
      for (const sec of r.menu) {
        for (const dish of sec.items) {
          if (
            dish.name.toLowerCase().includes(q) ||
            dish.description.toLowerCase().includes(q)
          ) {
            dishes.push({ dish, restaurant: r });
          }
        }
      }
    }

    return { restaurants, dishes };
  }, [query]);

  if (!isOpen) return null;

  const totalMatches = results.restaurants.length + results.dishes.length;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-0 sm:p-6 sm:pt-14">
      <div
        className="fixed inset-0 bg-black/55 backdrop-blur-[2px] animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Global search"
        className="relative z-10 w-full sm:max-w-[720px] h-full sm:h-auto sm:max-h-[82vh] bg-white sm:rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-scale-up"
      >
        {/* Search Input Header */}
        <div className="p-4 sm:p-5 border-b border-[#E9E9EB] shrink-0">
          <div className="flex items-center gap-3">
            <div className="relative flex-1">
              <Search className="w-5 h-5 text-[#686B78] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search for restaurants and food..."
                autoFocus
                className="w-full pl-12 pr-10 py-3 rounded-xl border border-[#D4D4DA] text-[15px] font-medium text-[#282C3F] placeholder:text-[#93959F] focus:outline-none focus:ring-2 focus:ring-[#FC8019]/40 focus:border-[#FC8019]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-[#686B78] hover:text-[#282C3F] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close search"
              className="p-2.5 rounded-full hover:bg-[#F1F1F6] text-[#282C3F] cursor-pointer shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {query.trim() && (
            <div className="flex items-center gap-2 mt-3.5">
              {(
                [
                  { id: 'all', label: `All (${totalMatches})` },
                  { id: 'restaurants', label: `Restaurants (${results.restaurants.length})` },
                  { id: 'dishes', label: `Dishes (${results.dishes.length})` },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 py-1.5 rounded-full text-[13px] font-bold transition-colors cursor-pointer ${
                    activeTab === tab.id
                      ? 'bg-[#282C3F] text-white'
                      : 'bg-[#F1F1F6] text-[#686B78] hover:text-[#282C3F]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-5">
          {!query.trim() ? (
            <div>
              <h3 className="text-[16px] font-extrabold text-[#282C3F] mb-4">
                Popular Cuisines
              </h3>
              <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
                {FOOD_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setQuery(cat.name)}
                    className="flex flex-col items-center shrink-0 group cursor-pointer"
                  >
                    <div className="w-16 h-16 rounded-full overflow-hidden shadow-sm group-hover:scale-105 transition-transform">
                      <FoodImage
                        src={cat.image}
                        alt={cat.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="mt-1.5 text-[12px] font-semibold text-[#686B78] group-hover:text-[#FC8019]">
                      {cat.name}
                    </span>
                  </button>
                ))}
              </div>

              <div className="mt-6">
                <h3 className="text-[14px] font-bold text-[#686B78] mb-3">Quick searches</h3>
                <div className="flex flex-wrap gap-2">
                  {['Biryani', 'Butter Chicken', 'Dosa', 'Momos', 'Margherita', 'Brownie'].map(
                    (term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => setQuery(term)}
                        className="px-3.5 py-1.5 rounded-full border border-[#E2E2E7] text-[13px] font-semibold text-[#282C3F] hover:border-[#FC8019] hover:text-[#FC8019] transition-colors cursor-pointer"
                      >
                        {term}
                      </button>
                    )
                  )}
                </div>
              </div>
            </div>
          ) : totalMatches === 0 ? (
            <div className="py-14 text-center">
              <div className="w-16 h-16 rounded-full bg-[#F1F1F6] mx-auto flex items-center justify-center text-[#93959F] mb-3">
                <Search className="w-7 h-7" />
              </div>
              <h3 className="text-[18px] font-bold text-[#282C3F]">
                No results found for &ldquo;{query}&rdquo;
              </h3>
              <p className="text-[13px] text-[#686B78] mt-1">
                Try searching for Biryani, Pizza, Dosa, or a restaurant name.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Restaurants Matches */}
              {(activeTab === 'all' || activeTab === 'restaurants') &&
                results.restaurants.length > 0 && (
                  <section>
                    <h4 className="text-[12px] font-bold uppercase tracking-wider text-[#93959F] mb-3">
                      Restaurants
                    </h4>
                    <div className="space-y-2.5">
                      {results.restaurants.map((r) => (
                        <button
                          key={r.id}
                          type="button"
                          onClick={() => {
                            onClose();
                            onSelectRestaurant(r);
                          }}
                          className="w-full flex items-center gap-3.5 p-2.5 rounded-2xl hover:bg-[#F9F9FB] border border-transparent hover:border-[#E9E9EB] transition-all text-left cursor-pointer"
                        >
                          <div className="w-16 h-16 rounded-xl overflow-hidden bg-[#F1F1F6] shrink-0">
                            <FoodImage
                              src={r.image}
                              alt={r.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-[15px] font-bold text-[#282C3F] truncate">
                              {r.name}
                            </p>
                            <div className="flex items-center gap-1.5 text-[12px] font-semibold text-[#686B78] mt-0.5 tabular-nums">
                              <Star className="w-3.5 h-3.5 fill-[#1BA672] text-[#1BA672]" />
                              <span className="text-[#282C3F]">{r.rating.toFixed(1)}</span>
                              <span aria-hidden="true">•</span>
                              <span>{r.deliveryTimeLabel}</span>
                              <span aria-hidden="true">•</span>
                              <span>₹{r.costForTwo} for two</span>
                            </div>
                            <p className="text-[12px] text-[#93959F] truncate mt-0.5">
                              {r.cuisines.join(', ')}
                            </p>
                          </div>
                          <ArrowRight className="w-4 h-4 text-[#93959F] shrink-0 mr-1" />
                        </button>
                      ))}
                    </div>
                  </section>
                )}

              {/* Dishes Matches */}
              {(activeTab === 'all' || activeTab === 'dishes') &&
                results.dishes.length > 0 && (
                  <section>
                    <h4 className="text-[12px] font-bold uppercase tracking-wider text-[#93959F] mb-3">
                      Dishes
                    </h4>
                    <div className="divide-y divide-[#E9E9EB]">
                      {results.dishes.slice(0, 14).map(({ dish, restaurant }) => {
                        const qty = getItemQuantity(dish.id);
                        return (
                          <div
                            key={dish.id}
                            className="py-3.5 flex items-center justify-between gap-4"
                          >
                            <button
                              type="button"
                              onClick={() => {
                                onClose();
                                onSelectRestaurant(restaurant);
                              }}
                              className="flex-1 min-w-0 text-left cursor-pointer group"
                            >
                              <div className="flex items-center gap-2">
                                <VegBadge isVeg={dish.isVeg} size="sm" />
                                <span className="text-[12px] font-semibold text-[#686B78] truncate group-hover:text-[#FC8019]">
                                  By {restaurant.name}
                                </span>
                              </div>
                              <p className="text-[14.5px] font-bold text-[#282C3F] mt-1 truncate">
                                {dish.name}
                              </p>
                              <p className="text-[13px] font-bold text-[#282C3F] tabular-nums">
                                ₹{dish.price}
                              </p>
                            </button>

                            <div className="flex items-center gap-3 shrink-0">
                              <div className="w-16 h-14 rounded-xl overflow-hidden bg-[#F1F1F6] hidden sm:block">
                                <FoodImage
                                  src={dish.image}
                                  alt={dish.name}
                                  className="w-full h-full object-cover"
                                />
                              </div>

                              {qty === 0 ? (
                                <button
                                  type="button"
                                  onClick={() => addItem(dish, restaurant)}
                                  className="w-20 py-2 rounded-lg border border-[#D4D4DA] bg-white text-[13px] font-extrabold text-[#1BA672] hover:bg-[#EBF7F2] transition-colors cursor-pointer uppercase"
                                >
                                  Add
                                </button>
                              ) : (
                                <div className="w-20 py-1.5 px-1.5 rounded-lg border border-[#1BA672] bg-white flex items-center justify-between text-[#1BA672]">
                                  <button
                                    type="button"
                                    onClick={() => decrementItem(dish.id)}
                                    className="p-0.5 cursor-pointer"
                                    aria-label={`Remove ${dish.name}`}
                                  >
                                    <Minus className="w-3.5 h-3.5 stroke-[2.5]" />
                                  </button>
                                  <span className="text-[13px] font-extrabold tabular-nums">
                                    {qty}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => addItem(dish, restaurant)}
                                    className="p-0.5 cursor-pointer"
                                    aria-label={`Add ${dish.name}`}
                                  >
                                    <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                                  </button>
                                </div>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </section>
                )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
