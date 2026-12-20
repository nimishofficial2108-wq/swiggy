import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { FoodCategory } from '../types';
import { FoodImage } from './FoodImage';

interface CategoryCarouselProps {
  categories: FoodCategory[];
  selectedCategory: string | null;
  onSelectCategory: (tag: string | null) => void;
}

export const CategoryCarousel: React.FC<CategoryCarouselProps> = ({
  categories,
  selectedCategory,
  onSelectCategory,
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
  }, []);

  const scrollByAmount = (dir: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    const distance = Math.max(el.clientWidth * 0.65, 320);
    el.scrollBy({ left: dir === 'left' ? -distance : distance, behavior: 'smooth' });
  };

  return (
    <section className="pt-8 pb-6 sm:pt-10 sm:pb-8 border-b border-[#E9E9EB]">
      <div className="flex items-center justify-between gap-4 mb-5">
        <div className="flex items-center gap-3 min-w-0">
          <h2 className="text-[20px] sm:text-[24px] font-extrabold tracking-tight text-[#282C3F]">
            What&apos;s on your mind?
          </h2>
          {selectedCategory && (
            <button
              type="button"
              onClick={() => onSelectCategory(null)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FFF3E8] text-[#FC8019] text-xs font-bold hover:bg-[#FFE6D1] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{selectedCategory}</span>
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => scrollByAmount('left')}
            disabled={!canScrollLeft}
            aria-label="Scroll categories left"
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
            aria-label="Scroll categories right"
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
        className="flex gap-5 sm:gap-8 overflow-x-auto no-scrollbar scroll-smooth pb-2 px-1"
      >
        {categories.map((cat) => {
          const isActive = selectedCategory === cat.tag;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(isActive ? null : cat.tag)}
              className="group flex flex-col items-center shrink-0 focus-visible:outline-none cursor-pointer"
            >
              <div
                className={`w-[88px] h-[88px] sm:w-[116px] sm:h-[116px] rounded-full overflow-hidden transition-all duration-200 ${
                  isActive
                    ? 'ring-[3px] ring-[#FC8019] ring-offset-2 scale-[1.03]'
                    : 'shadow-[0_6px_16px_rgba(40,44,63,0.08)] group-hover:scale-[1.04]'
                }`}
              >
                <FoodImage
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover"
                  fallbackLabel={cat.name}
                />
              </div>
              <span
                className={`mt-2.5 text-[13px] sm:text-[15px] whitespace-nowrap transition-colors ${
                  isActive
                    ? 'font-bold text-[#FC8019]'
                    : 'font-semibold text-[#282C3F]/80 group-hover:text-[#282C3F]'
                }`}
              >
                {cat.name}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
};
