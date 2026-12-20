import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, SlidersHorizontal, X } from 'lucide-react';
import { FilterKey, SortOption } from '../types';

interface FilterBarProps {
  activeFilters: FilterKey[];
  onToggleFilter: (key: FilterKey) => void;
  sortBy: SortOption;
  onChangeSort: (sort: SortOption) => void;
  onClearAll: () => void;
  resultCount: number;
  selectedCategory: string | null;
}

const FILTER_OPTIONS: { key: FilterKey; label: string }[] = [
  { key: 'fastDelivery', label: 'Fast Delivery' },
  { key: 'rating4Plus', label: 'Ratings 4.0+' },
  { key: 'pureVeg', label: 'Pure Veg' },
  { key: 'offers', label: 'Offers' },
  { key: 'cost300to600', label: 'Rs. 300–Rs. 600' },
  { key: 'costLessThan300', label: 'Less than Rs. 300' },
];

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'relevance', label: 'Relevance (Default)' },
  { value: 'deliveryTime', label: 'Delivery Time' },
  { value: 'rating', label: 'Rating' },
  { value: 'costLowToHigh', label: 'Cost: Low to High' },
  { value: 'costHighToLow', label: 'Cost: High to Low' },
];

export const FilterBar: React.FC<FilterBarProps> = ({
  activeFilters,
  onToggleFilter,
  sortBy,
  onChangeSort,
  onClearAll,
  resultCount,
  selectedCategory,
}) => {
  const [sortOpen, setSortOpen] = useState(false);
  const sortRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (sortRef.current && !sortRef.current.contains(e.target as Node)) {
        setSortOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const currentSortLabel =
    SORT_OPTIONS.find((opt) => opt.value === sortBy)?.label ?? 'Relevance';

  const hasAnyFilter = activeFilters.length > 0 || Boolean(selectedCategory);

  return (
    <div className="sticky top-16 sm:top-20 z-30 bg-white/95 backdrop-blur-sm py-3.5 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8 border-b border-[#E9E9EB]/70">
      <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-0.5">
        {/* Filter Count Indicator */}
        <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#E2E2E7] bg-white text-[13px] font-semibold text-[#282C3F] shadow-[0_2px_6px_rgba(40,44,63,0.05)] whitespace-nowrap shrink-0">
          <SlidersHorizontal className="w-3.5 h-3.5 text-[#686B78]" />
          <span>{activeFilters.length > 0 ? `Filters (${activeFilters.length})` : 'Filter'}</span>
        </span>

        {/* Sort By Dropdown */}
        <div className="relative shrink-0" ref={sortRef}>
          <button
            type="button"
            onClick={() => setSortOpen((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border text-[13px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              sortBy !== 'relevance'
                ? 'border-[#282C3F] bg-[#F1F1F6] text-[#282C3F]'
                : 'border-[#E2E2E7] bg-white text-[#282C3F] hover:border-[#282C3F]/50 shadow-[0_2px_6px_rgba(40,44,63,0.05)]'
            }`}
          >
            <span>{sortBy === 'relevance' ? 'Sort By' : currentSortLabel}</span>
            <ChevronDown className={`w-3.5 h-3.5 transition-transform ${sortOpen ? 'rotate-180' : ''}`} />
          </button>

          {sortOpen && (
            <div className="fixed sm:absolute left-4 sm:left-0 mt-2 w-56 bg-white rounded-2xl shadow-[0_14px_34px_rgba(40,44,63,0.18)] border border-[#E9E9EB] py-2 z-50 animate-fade-in">
              {SORT_OPTIONS.map((opt) => {
                const isSelected = sortBy === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => {
                      onChangeSort(opt.value);
                      setSortOpen(false);
                    }}
                    className="w-full flex items-center justify-between px-4 py-2.5 text-left text-[13px] font-medium hover:bg-[#F1F1F6] transition-colors cursor-pointer"
                  >
                    <span className={isSelected ? 'font-bold text-[#282C3F]' : 'text-[#686B78]'}>
                      {opt.label}
                    </span>
                    <span
                      className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                        isSelected ? 'border-[#FC8019]' : 'border-[#C2C4CC]'
                      }`}
                    >
                      {isSelected && <span className="w-2 h-2 rounded-full bg-[#FC8019]" />}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Multi-select Interactive Filter Chips */}
        {FILTER_OPTIONS.map((filter) => {
          const isActive = activeFilters.includes(filter.key);
          return (
            <button
              key={filter.key}
              type="button"
              onClick={() => onToggleFilter(filter.key)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border text-[13px] font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                isActive
                  ? 'bg-[#282C3F] border-[#282C3F] text-white shadow-sm'
                  : 'bg-white border-[#E2E2E7] text-[#282C3F] hover:border-[#282C3F]/50 shadow-[0_2px_6px_rgba(40,44,63,0.05)]'
              }`}
            >
              <span>{filter.label}</span>
              {isActive && <X className="w-3.5 h-3.5" />}
            </button>
          );
        })}

        {hasAnyFilter && (
          <button
            type="button"
            onClick={onClearAll}
            className="px-3 py-2 text-[13px] font-bold text-[#FC8019] hover:text-[#E06D0D] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Clear all
          </button>
        )}

        <span className="ml-auto hidden lg:inline text-[13px] font-medium text-[#686B78] whitespace-nowrap shrink-0 tabular-nums pl-2">
          {resultCount} {resultCount === 1 ? 'restaurant' : 'restaurants'}
        </span>
      </div>
    </div>
  );
};
