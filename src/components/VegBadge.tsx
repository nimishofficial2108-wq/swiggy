import React from 'react';

interface VegBadgeProps {
  isVeg: boolean;
  size?: 'sm' | 'md';
}

export const VegBadge: React.FC<VegBadgeProps> = ({ isVeg, size = 'md' }) => {
  const boxClass = size === 'sm' ? 'w-3.5 h-3.5 rounded-[3px]' : 'w-4 h-4 rounded-[4px]';

  if (isVeg) {
    return (
      <span
        className={`inline-flex items-center justify-center border-[1.5px] border-[#1BA672] bg-white shrink-0 ${boxClass}`}
        title="Vegetarian"
        aria-label="Vegetarian"
      >
        <span className="w-2 h-2 rounded-full bg-[#1BA672]" />
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center justify-center border-[1.5px] border-[#E43B4F] bg-white shrink-0 ${boxClass}`}
      title="Non-Vegetarian"
      aria-label="Non-Vegetarian"
    >
      <svg viewBox="0 0 10 10" className="w-2.5 h-2.5 fill-[#E43B4F]" aria-hidden="true">
        <polygon points="5,1.2 9,8.4 1,8.4" />
      </svg>
    </span>
  );
};
