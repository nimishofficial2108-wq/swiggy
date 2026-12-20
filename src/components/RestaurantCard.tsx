import React from 'react';
import { Star } from 'lucide-react';
import { Restaurant } from '../types';
import { FoodImage } from './FoodImage';

interface RestaurantCardProps {
  restaurant: Restaurant;
  onClick: (restaurant: Restaurant) => void;
  variant?: 'grid' | 'carousel';
}

export const RestaurantCard: React.FC<RestaurantCardProps> = ({
  restaurant,
  onClick,
  variant = 'grid',
}) => {
  const offerText = [restaurant.offerHeader, restaurant.offerSubheader]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type="button"
      onClick={() => onClick(restaurant)}
      className={`group text-left w-full flex flex-col transition-transform duration-150 ease-out hover:scale-[0.98] active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FC8019] rounded-2xl cursor-pointer ${
        variant === 'carousel' ? 'shrink-0 w-[256px] sm:w-[274px]' : ''
      }`}
    >
      {/* Image Container with Gradient Scrim & Offer Overlay */}
      <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-[#F1F1F6] shadow-[0_2px_10px_rgba(40,44,63,0.06)]">
        <FoodImage
          src={restaurant.image}
          alt={restaurant.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          fallbackLabel={restaurant.name}
        />

        {/* Bottom dark scrim for crisp offer text contrast */}
        <div
          className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/85 via-black/40 to-transparent"
          aria-hidden="true"
        />

        {offerText && (
          <div className="absolute bottom-2.5 left-3 right-3">
            <span className="text-white font-extrabold text-[17px] sm:text-[18px] tracking-tight uppercase drop-shadow-sm line-clamp-1">
              {offerText}
            </span>
          </div>
        )}
      </div>

      {/* Text Metadata */}
      <div className="pt-3 px-1.5 flex flex-col gap-0.5 min-w-0">
        <h3 className="text-[17px] font-bold text-[#282C3F] tracking-tight truncate">
          {restaurant.name}
        </h3>

        <div className="flex items-center gap-1.5 text-[14px] font-semibold text-[#282C3F] tabular-nums">
          <span
            className={`w-[18px] h-[18px] rounded-full inline-flex items-center justify-center text-white shrink-0 ${
              restaurant.rating >= 4.0 ? 'bg-[#1BA672]' : 'bg-[#60B246]'
            }`}
          >
            <Star className="w-2.5 h-2.5 fill-white stroke-white" />
          </span>
          <span>{restaurant.rating.toFixed(1)}</span>
          <span aria-hidden="true" className="text-[#93959F]">
            •
          </span>
          <span className="font-bold">{restaurant.deliveryTimeLabel}</span>
        </div>

        <p className="text-[14px] text-[#686B78] truncate mt-0.5">
          {restaurant.cuisines.join(', ')}
        </p>

        <div className="flex items-center justify-between gap-2 text-[13px] text-[#686B78]">
          <span className="truncate">{restaurant.locality}</span>
          {restaurant.isPureVeg && (
            <span className="text-[11px] font-semibold text-[#1BA672] shrink-0">
              Pure Veg
            </span>
          )}
        </div>
      </div>
    </button>
  );
};
