import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Restaurant } from '../types';
import { RestaurantCard } from './RestaurantCard';

interface TopChainsCarouselProps {
  restaurants: Restaurant[];
  city: string;
  onSelectRestaurant: (restaurant: Restaurant) => void;
}

export const TopChainsCarousel: React.FC<TopChainsCarouselProps> = ({
  restaurants,
  city,
  onSelectRestaurant,
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollButtons = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  useEffect(() => {
    updateScrollButtons();
    window.addEventListener('resize', updateScrollButtons);
    return () => window.removeEventListener('resize', updateScrollButtons);
  }, [restaurants]);

  const scrollByAmount = (dir: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    const distance = Math.max(el.clientWidth * 0.72, 340);
    el.scrollBy({ left: dir === 'left' ? -distance : distance, behavior: 'smooth' });
  };

  return (
    <section className="py-8 sm:py-10 border-b border-[#E9E9EB]">
      <div className="flex items-center justify-between gap-4 mb-5">
        <h2 className="text-[20px] sm:text-[24px] font-extrabold tracking-tight text-[#282C3F]">
          Top restaurant chains in {city}
        </h2>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => scrollByAmount('left')}
            disabled={!canScrollLeft}
            aria-label="Scroll top chains left"
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors ${
              canScrollLeft
                ? 'bg-[#E2E2E7] hover:bg-[#D4D4DA] text-[#282C3F] cursor-pointer'
                : 'bg-[#F1F1F6] text-[#B8BAC2] cursor-not-allowed'
            }`}
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByAmount('right')}
            disabled={!canScrollRight}
            aria-label="Scroll top chains right"
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors ${
              canScrollRight
                ? 'bg-[#E2E2E7] hover:bg-[#D4D4DA] text-[#282C3F] cursor-pointer'
                : 'bg-[#F1F1F6] text-[#B8BAC2] cursor-not-allowed'
            }`}
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        onScroll={updateScrollButtons}
        className="flex gap-6 sm:gap-7 overflow-x-auto no-scrollbar scroll-smooth pb-2 px-0.5"
      >
        {restaurants.map((restaurant) => (
          <RestaurantCard
            key={restaurant.id}
            restaurant={restaurant}
            onClick={onSelectRestaurant}
            variant="carousel"
          />
        ))}
      </div>
    </section>
  );
};
