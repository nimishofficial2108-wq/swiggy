import React, { useEffect, useMemo, useRef, useState } from 'react';
import { UtensilsCrossed, Bike } from 'lucide-react';
import { CartProvider, useCart } from './context/CartContext';
import { DELIVERY_LOCATIONS, FOOD_CATEGORIES, RESTAURANTS } from './data/mockData';
import { FilterKey, Restaurant, SortOption } from './types';
import { Navbar } from './components/Navbar';
import { CategoryCarousel } from './components/CategoryCarousel';
import { TopChainsCarousel } from './components/TopChainsCarousel';
import { FilterBar } from './components/FilterBar';
import { RestaurantCard } from './components/RestaurantCard';
import { MenuView } from './components/MenuView';
import { CartDrawer } from './components/CartDrawer';
import { OrderTrackerModal } from './components/OrderTrackerModal';
import { LocationDrawer } from './components/LocationDrawer';
import { SearchModal } from './components/SearchModal';
import { AuthModal } from './components/AuthModal';
import { HelpModal } from './components/HelpModal';
import { ReplaceCartModal } from './components/ReplaceCartModal';
import { Footer } from './components/Footer';
import { MobileBottomNav } from './components/MobileBottomNav';
import { Toast } from './components/Toast';

const SwiggyAppContent: React.FC = () => {
  const {
    selectedLocation,
    setSelectedLocation,
    activeOrder,
    clearActiveOrder,
    pendingReplacement,
    cancelReplaceCart,
    showToast,
  } = useCart();

  const [selectedRestaurant, setSelectedRestaurant] = useState<Restaurant | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [activeFilters, setActiveFilters] = useState<FilterKey[]>([]);
  const [sortBy, setSortBy] = useState<SortOption>('relevance');

  const [cartOpen, setCartOpen] = useState(false);
  const [locationOpen, setLocationOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [trackerOpen, setTrackerOpen] = useState(false);

  const gridRef = useRef<HTMLElement>(null);

  // Close active modal/drawer on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (pendingReplacement) {
        cancelReplaceCart();
      } else if (searchOpen) {
        setSearchOpen(false);
      } else if (cartOpen) {
        setCartOpen(false);
      } else if (locationOpen) {
        setLocationOpen(false);
      } else if (authOpen) {
        setAuthOpen(false);
      } else if (helpOpen) {
        setHelpOpen(false);
      } else if (trackerOpen) {
        setTrackerOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    pendingReplacement,
    cancelReplaceCart,
    searchOpen,
    cartOpen,
    locationOpen,
    authOpen,
    helpOpen,
    trackerOpen,
  ]);

  const topChains = useMemo(() => RESTAURANTS.filter((r) => r.isTopChain), []);

  const filteredRestaurants = useMemo(() => {
    let list = [...RESTAURANTS];

    // Category filter
    if (selectedCategory) {
      list = list.filter(
        (r) =>
          r.categoryTags.includes(selectedCategory) ||
          r.cuisines.some((c) => c.toLowerCase().includes(selectedCategory.toLowerCase()))
      );
    }

    // Multi-select AND filters
    if (activeFilters.includes('fastDelivery')) {
      list = list.filter((r) => r.deliveryTimeMin <= 25);
    }
    if (activeFilters.includes('rating4Plus')) {
      list = list.filter((r) => r.rating >= 4.0);
    }
    if (activeFilters.includes('pureVeg')) {
      list = list.filter((r) => r.isPureVeg);
    }
    if (activeFilters.includes('offers')) {
      list = list.filter((r) => Boolean(r.offerHeader) || r.offers.length > 0);
    }
    if (activeFilters.includes('cost300to600')) {
      list = list.filter((r) => r.costForTwo >= 300 && r.costForTwo <= 600);
    }
    if (activeFilters.includes('costLessThan300')) {
      list = list.filter((r) => r.costForTwo < 300);
    }

    // Sort
    switch (sortBy) {
      case 'deliveryTime':
        list.sort((a, b) => a.deliveryTimeMin - b.deliveryTimeMin);
        break;
      case 'rating':
        list.sort((a, b) => b.rating - a.rating);
        break;
      case 'costLowToHigh':
        list.sort((a, b) => a.costForTwo - b.costForTwo);
        break;
      case 'costHighToLow':
        list.sort((a, b) => b.costForTwo - a.costForTwo);
        break;
      default:
        break;
    }

    return list;
  }, [selectedCategory, activeFilters, sortBy]);

  const scrollToGrid = () => {
    window.setTimeout(() => {
      if (gridRef.current) {
        const y = gridRef.current.getBoundingClientRect().top + window.scrollY - 96;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      }
    }, 60);
  };

  const handleGoHome = () => {
    setSelectedRestaurant(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleFilter = (key: FilterKey) => {
    setActiveFilters((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const handleToggleOffers = () => {
    setSelectedRestaurant(null);
    const hasOffers = activeFilters.includes('offers');
    if (hasOffers) {
      setActiveFilters((prev) => prev.filter((k) => k !== 'offers'));
      showToast('Showing all restaurants');
    } else {
      setActiveFilters((prev) => [...prev, 'offers']);
      showToast('Showing restaurants with offers');
      scrollToGrid();
    }
  };

  const handleSelectCategory = (tag: string | null) => {
    setSelectedCategory(tag);
    if (tag) {
      scrollToGrid();
    }
  };

  const handleClearAllFilters = () => {
    setSelectedCategory(null);
    setActiveFilters([]);
    setSortBy('relevance');
  };

  const handleFooterSelectCity = (city: string) => {
    const match = DELIVERY_LOCATIONS.find((l) => l.city.toLowerCase() === city.toLowerCase());
    if (match) {
      setSelectedLocation(match);
    } else {
      setSelectedLocation({
        id: city.toLowerCase(),
        area: city,
        city,
        address: `Central Market, ${city}`,
        pincode: '110001',
      });
    }
    handleGoHome();
  };

  const handleFooterSelectCuisine = (cuisineText: string) => {
    const normalized = cuisineText.toLowerCase();
    const matchedCategory = FOOD_CATEGORIES.find((c) =>
      normalized.includes(c.name.toLowerCase())
    );
    setSelectedRestaurant(null);
    if (matchedCategory) {
      setSelectedCategory(matchedCategory.tag);
    } else if (normalized.includes('punjabi') || normalized.includes('indian')) {
      setSelectedCategory('North Indian');
    } else {
      setSelectedCategory(null);
    }
    scrollToGrid();
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#282C3F] pb-14 md:pb-0">
      <Navbar
        onGoHome={handleGoHome}
        onOpenLocation={() => setLocationOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
        onToggleOffers={handleToggleOffers}
        offersActive={activeFilters.includes('offers')}
        onOpenHelp={() => setHelpOpen(true)}
        onOpenAuth={() => setAuthOpen(true)}
        onOpenCart={() => setCartOpen(true)}
      />

      {/* Active Order Banner (if user closed tracker modal while order is active) */}
      {activeOrder && !trackerOpen && (
        <div className="bg-[#1BA672] text-white">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 text-[13px] font-semibold min-w-0">
              <Bike className="w-4 h-4 shrink-0" />
              <span className="truncate">
                Order #{activeOrder.orderId} from {activeOrder.restaurantName} is on the way!
              </span>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setTrackerOpen(true)}
                className="text-[12px] font-extrabold uppercase tracking-wide underline underline-offset-4 cursor-pointer"
              >
                Track
              </button>
              <button
                type="button"
                onClick={clearActiveOrder}
                className="text-[12px] font-semibold text-white/80 hover:text-white cursor-pointer"
              >
                Dismiss
              </button>
            </div>
          </div>
        </div>
      )}

      <main className="flex-1">
        {selectedRestaurant ? (
          <MenuView
            restaurant={selectedRestaurant}
            onBack={handleGoHome}
            onOpenCart={() => setCartOpen(true)}
          />
        ) : (
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
            {/* 1. What's on your mind? Category Carousel */}
            <CategoryCarousel
              categories={FOOD_CATEGORIES}
              selectedCategory={selectedCategory}
              onSelectCategory={handleSelectCategory}
            />

            {/* 2. Top Restaurant Chains Carousel */}
            <TopChainsCarousel
              restaurants={topChains}
              city={selectedLocation.city}
              onSelectRestaurant={(r) => setSelectedRestaurant(r)}
            />

            {/* 3. Main Restaurant Grid with Sticky Filter & Sort Bar */}
            <section ref={gridRef} className="pt-8 pb-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                <h2 className="text-[20px] sm:text-[24px] font-extrabold tracking-tight text-[#282C3F]">
                  {selectedCategory
                    ? `${selectedCategory} restaurants in ${selectedLocation.city}`
                    : `Restaurants with online food delivery in ${selectedLocation.city}`}
                </h2>
                <span className="lg:hidden text-[13px] font-medium text-[#686B78] tabular-nums">
                  {filteredRestaurants.length} results
                </span>
              </div>

              <FilterBar
                activeFilters={activeFilters}
                onToggleFilter={handleToggleFilter}
                sortBy={sortBy}
                onChangeSort={setSortBy}
                onClearAll={handleClearAllFilters}
                resultCount={filteredRestaurants.length}
                selectedCategory={selectedCategory}
              />

              {filteredRestaurants.length === 0 ? (
                <div className="py-20 text-center">
                  <div className="w-20 h-20 rounded-full bg-[#FFF3E8] text-[#FC8019] mx-auto flex items-center justify-center mb-5">
                    <UtensilsCrossed className="w-9 h-9" />
                  </div>
                  <h3 className="text-[20px] font-extrabold text-[#282C3F]">
                    No restaurants match your filters
                  </h3>
                  <p className="mt-2 text-[14px] text-[#686B78] max-w-sm mx-auto">
                    Try adjusting or clearing one or more active filters to explore all restaurants
                    near {selectedLocation.area}.
                  </p>
                  <button
                    type="button"
                    onClick={handleClearAllFilters}
                    className="mt-6 px-6 py-3 rounded-xl bg-[#FC8019] hover:bg-[#E06D0D] text-white text-[14px] font-extrabold uppercase tracking-wide transition-colors cursor-pointer"
                  >
                    Reset All Filters
                  </button>
                </div>
              ) : (
                <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-7 gap-y-9">
                  {filteredRestaurants.map((restaurant) => (
                    <RestaurantCard
                      key={restaurant.id}
                      restaurant={restaurant}
                      onClick={(r) => setSelectedRestaurant(r)}
                    />
                  ))}
                </div>
              )}
            </section>
          </div>
        )}
      </main>

      {!selectedRestaurant && (
        <Footer
          onSelectCity={handleFooterSelectCity}
          onSelectCuisine={handleFooterSelectCuisine}
          onOpenHelp={() => setHelpOpen(true)}
        />
      )}

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav
        onGoHome={handleGoHome}
        onOpenSearch={() => setSearchOpen(true)}
        onToggleOffers={handleToggleOffers}
        offersActive={activeFilters.includes('offers')}
        onOpenHelp={() => setHelpOpen(true)}
        onOpenCart={() => setCartOpen(true)}
        isHome={!selectedRestaurant}
      />

      {/* Drawers & Modals */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        onBrowseRestaurants={handleGoHome}
        onOrderPlaced={() => setTrackerOpen(true)}
      />

      <LocationDrawer
        isOpen={locationOpen}
        onClose={() => setLocationOpen(false)}
      />

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectRestaurant={(r) => setSelectedRestaurant(r)}
      />

      <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} />

      <HelpModal isOpen={helpOpen} onClose={() => setHelpOpen(false)} />

      <OrderTrackerModal
        order={trackerOpen ? activeOrder : null}
        onClose={() => {
          setTrackerOpen(false);
          handleGoHome();
        }}
      />

      <ReplaceCartModal />

      <Toast />
    </div>
  );
};

export default function App() {
  return (
    <CartProvider>
      <SwiggyAppContent />
    </CartProvider>
  );
}
