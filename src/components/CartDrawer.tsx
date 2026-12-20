import React, { useState } from 'react';
import {
  X,
  Plus,
  Minus,
  Trash2,
  Tag,
  CheckCircle2,
  AlertCircle,
  MessageSquare,
  ShieldCheck,
  ShoppingBag,
  Heart,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { AVAILABLE_COUPONS } from '../data/mockData';
import { FoodImage } from './FoodImage';
import { VegBadge } from './VegBadge';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onBrowseRestaurants: () => void;
  onOrderPlaced: () => void;
}

const TIP_AMOUNTS = [20, 30, 50];

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  onBrowseRestaurants,
  onOrderPlaced,
}) => {
  const {
    items,
    activeRestaurant,
    deliveryInstructions,
    setDeliveryInstructions,
    noContactDelivery,
    setNoContactDelivery,
    tip,
    setTip,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    bill,
    addItem,
    decrementItem,
    clearCart,
    placeOrder,
    selectedLocation,
  } = useCart();

  const [couponInput, setCouponInput] = useState('');
  const [couponFeedback, setCouponFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);
  const [showInstructions, setShowInstructions] = useState(Boolean(deliveryInstructions));

  if (!isOpen) return null;

  const handleApplyCoupon = (code: string) => {
    const res = applyCoupon(code);
    setCouponFeedback({
      type: res.success ? 'success' : 'error',
      message: res.message,
    });
    if (res.success) {
      setCouponInput('');
    }
  };

  const handleProceedToPay = () => {
    const order = placeOrder();
    if (order) {
      setCouponFeedback(null);
      onClose();
      onOrderPlaced();
    }
  };

  // Reconstruct minimal Restaurant object when adding quantity from cart
  const handleIncrementFromCart = (entry: (typeof items)[number]) => {
    addItem(entry.dish, {
      id: entry.restaurantId,
      name: entry.restaurantName,
      locality: entry.restaurantLocality,
      image: entry.restaurantImage,
      distanceKm: entry.distanceKm,
      rating: 4.3,
      totalRatings: '',
      deliveryTimeMin: 25,
      deliveryTimeLabel: '25 mins',
      costForTwo: 400,
      cuisines: [],
      categoryTags: [],
      city: selectedLocation.city,
      isPureVeg: false,
      isTopChain: false,
      offers: [],
      menu: [],
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-[1px] animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        className="relative z-10 w-full max-w-[440px] h-full bg-[#F1F1F6] flex flex-col shadow-2xl animate-slide-in-right"
      >
        {/* Top Bar */}
        <div className="bg-white px-5 py-4 border-b border-[#E9E9EB] flex items-center justify-between shrink-0">
          <h2 className="text-[18px] font-extrabold text-[#282C3F] tracking-tight">
            {items.length > 0 ? 'Your Cart' : 'Cart'}
          </h2>
          <div className="flex items-center gap-3">
            {items.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  clearCart();
                  setCouponFeedback(null);
                }}
                className="inline-flex items-center gap-1 text-[12px] font-bold text-[#E43B4F] hover:text-[#c72f42] transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close cart"
              className="p-2 rounded-full hover:bg-[#F1F1F6] text-[#282C3F] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Empty State */}
        {items.length === 0 ? (
          <div className="flex-1 bg-white flex flex-col items-center justify-center px-8 text-center">
            <div className="w-28 h-28 rounded-full bg-[#FFF3E8] flex items-center justify-center text-[#FC8019] mb-6">
              <ShoppingBag className="w-12 h-12" strokeWidth={1.6} />
            </div>
            <h3 className="text-[20px] font-extrabold text-[#282C3F]">Your cart is empty</h3>
            <p className="mt-2 text-[14px] text-[#686B78] max-w-xs">
              You can go to home page to view more restaurants and add your favourite dishes.
            </p>
            <button
              type="button"
              onClick={() => {
                onClose();
                onBrowseRestaurants();
              }}
              className="mt-6 px-6 py-3 rounded-lg bg-[#FC8019] hover:bg-[#E06D0D] text-white text-[14px] font-extrabold uppercase tracking-wide transition-colors cursor-pointer"
            >
              See restaurants near you
            </button>
          </div>
        ) : (
          <>
            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3.5">
              {/* Restaurant Header + Items */}
              <div className="bg-white rounded-2xl p-4 shadow-[0_2px_10px_rgba(40,44,63,0.04)]">
                {activeRestaurant && (
                  <div className="flex items-center gap-3 pb-3.5 mb-3 border-b border-[#E9E9EB]">
                    <div className="w-12 h-12 rounded-xl overflow-hidden bg-[#F1F1F6] shrink-0">
                      <FoodImage
                        src={activeRestaurant.image}
                        alt={activeRestaurant.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-[15px] font-extrabold text-[#282C3F] truncate">
                        {activeRestaurant.name}
                      </h3>
                      <p className="text-[12px] text-[#686B78] truncate">
                        {activeRestaurant.locality}
                      </p>
                    </div>
                  </div>
                )}

                <ul className="divide-y divide-[#F1F1F6]">
                  {items.map((entry) => (
                    <li
                      key={entry.dish.id}
                      className="py-3 flex items-center justify-between gap-3"
                    >
                      <div className="flex items-start gap-2.5 min-w-0 flex-1">
                        <div className="mt-1 shrink-0">
                          <VegBadge isVeg={entry.dish.isVeg} size="sm" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[13.5px] font-semibold text-[#282C3F] leading-snug">
                            {entry.dish.name}
                          </p>
                          <p className="text-[12px] text-[#686B78] tabular-nums">
                            ₹{entry.dish.price} each
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <div className="flex items-center justify-between w-[76px] px-1.5 py-1 rounded-lg border border-[#D4D4DA] bg-white text-[#1BA672]">
                          <button
                            type="button"
                            onClick={() => decrementItem(entry.dish.id)}
                            aria-label={`Decrease quantity of ${entry.dish.name}`}
                            className="p-0.5 hover:bg-[#EBF7F2] rounded cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5 stroke-[2.5]" />
                          </button>
                          <span className="text-[13px] font-extrabold tabular-nums">
                            {entry.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleIncrementFromCart(entry)}
                            aria-label={`Increase quantity of ${entry.dish.name}`}
                            className="p-0.5 hover:bg-[#EBF7F2] rounded cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                          </button>
                        </div>

                        <span className="w-12 text-right text-[13.5px] font-bold text-[#282C3F] tabular-nums">
                          ₹{entry.dish.price * entry.quantity}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>

                {/* Cooking Instructions */}
                <div className="mt-3 pt-3 border-t border-[#F1F1F6]">
                  {!showInstructions ? (
                    <button
                      type="button"
                      onClick={() => setShowInstructions(true)}
                      className="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl bg-[#F9F9FB] border border-dashed border-[#D4D4DA] text-[13px] text-[#686B78] hover:text-[#282C3F] hover:border-[#93959F] transition-colors cursor-pointer"
                    >
                      <MessageSquare className="w-4 h-4 shrink-0" />
                      <span>Any suggestions? We will pass it on...</span>
                    </button>
                  ) : (
                    <div className="space-y-1.5">
                      <label className="text-[12px] font-bold text-[#686B78] flex items-center gap-1.5">
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>Cooking instructions</span>
                      </label>
                      <textarea
                        rows={2}
                        value={deliveryInstructions}
                        onChange={(e) => setDeliveryInstructions(e.target.value)}
                        placeholder="e.g. Make it less spicy, include extra chutney..."
                        className="w-full px-3 py-2 rounded-xl bg-[#F9F9FB] border border-[#E2E2E7] text-[13px] text-[#282C3F] placeholder:text-[#93959F] focus:outline-none focus:ring-2 focus:ring-[#FC8019]/40 resize-none"
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* No-Contact Delivery */}
              <label className="flex items-start gap-3 bg-white rounded-2xl p-4 shadow-[0_2px_10px_rgba(40,44,63,0.04)] cursor-pointer border border-transparent hover:border-[#E2E2E7] transition-colors">
                <input
                  type="checkbox"
                  checked={noContactDelivery}
                  onChange={(e) => setNoContactDelivery(e.target.checked)}
                  className="mt-0.5 w-4 h-4 accent-[#1BA672] rounded cursor-pointer"
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-[#1BA672] shrink-0" />
                    <span className="text-[13.5px] font-bold text-[#282C3F]">
                      Opt in for No-contact Delivery
                    </span>
                  </div>
                  <p className="text-[12px] text-[#686B78] mt-1 leading-relaxed">
                    Unwell or avoiding contact? Partner will safely place the order outside your
                    door.
                  </p>
                </div>
              </label>

              {/* Delivery Partner Tip Selector */}
              <div className="bg-white rounded-2xl p-4 shadow-[0_2px_10px_rgba(40,44,63,0.04)]">
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <div className="flex items-center gap-1.5">
                    <Heart className="w-4 h-4 text-[#FC8019]" />
                    <h4 className="text-[14px] font-bold text-[#282C3F]">
                      Tip your delivery partner
                    </h4>
                  </div>
                  {tip > 0 && (
                    <button
                      type="button"
                      onClick={() => setTip(0)}
                      className="text-[12px] font-bold text-[#FC8019] hover:text-[#E06D0D] cursor-pointer"
                    >
                      Clear
                    </button>
                  )}
                </div>
                <p className="text-[12px] text-[#686B78] mb-3">
                  100% of your tip goes directly to your delivery partner.
                </p>
                <div className="flex items-center gap-2">
                  {TIP_AMOUNTS.map((amt) => {
                    const active = tip === amt;
                    return (
                      <button
                        key={amt}
                        type="button"
                        onClick={() => setTip(active ? 0 : amt)}
                        className={`flex-1 py-2 rounded-xl border text-[13px] font-bold tabular-nums transition-all cursor-pointer ${
                          active
                            ? 'border-[#1BA672] bg-[#EBF7F2] text-[#1BA672]'
                            : 'border-[#E2E2E7] bg-white text-[#282C3F] hover:border-[#1BA672]/50'
                        }`}
                      >
                        ₹{amt}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Coupon Section */}
              <div className="bg-white rounded-2xl p-4 shadow-[0_2px_10px_rgba(40,44,63,0.04)]">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-[14px] font-bold text-[#282C3F] flex items-center gap-1.5">
                    <Tag className="w-4 h-4 text-[#FC8019]" />
                    <span>Apply Coupon</span>
                  </h4>
                  {appliedCoupon && (
                    <button
                      type="button"
                      onClick={() => {
                        removeCoupon();
                        setCouponFeedback(null);
                      }}
                      className="text-[12px] font-bold text-[#E43B4F] cursor-pointer"
                    >
                      Remove
                    </button>
                  )}
                </div>

                {/* Coupon Input */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleApplyCoupon(couponInput);
                  }}
                  className="flex gap-2"
                >
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                    placeholder="Enter code (e.g. SWIGGY50)"
                    className="flex-1 min-w-0 px-3 py-2.5 rounded-xl border border-[#E2E2E7] text-[13px] font-semibold uppercase tracking-wide text-[#282C3F] placeholder:normal-case placeholder:font-normal placeholder:text-[#93959F] focus:outline-none focus:ring-2 focus:ring-[#FC8019]/40"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 rounded-xl bg-[#282C3F] hover:bg-[#1a1d2b] text-white text-[12px] font-extrabold tracking-wider uppercase cursor-pointer transition-colors shrink-0"
                  >
                    Apply
                  </button>
                </form>

                {/* Inline feedback */}
                {couponFeedback && (
                  <p
                    className={`mt-2 flex items-start gap-1.5 text-[12px] font-semibold ${
                      couponFeedback.type === 'success' ? 'text-[#1BA672]' : 'text-[#E43B4F]'
                    }`}
                  >
                    {couponFeedback.type === 'success' ? (
                      <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                    ) : (
                      <AlertCircle className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                    )}
                    <span>{couponFeedback.message}</span>
                  </p>
                )}

                {/* Quick-tap coupon cards */}
                <div className="mt-3 space-y-2">
                  {AVAILABLE_COUPONS.map((coupon) => {
                    const isApplied = appliedCoupon?.code === coupon.code;
                    const isEligible = bill.itemTotal >= coupon.minOrder;
                    return (
                      <button
                        key={coupon.code}
                        type="button"
                        onClick={() => handleApplyCoupon(coupon.code)}
                        className={`w-full text-left px-3 py-2.5 rounded-xl border transition-all flex items-center justify-between gap-2 cursor-pointer ${
                          isApplied
                            ? 'border-[#1BA672] bg-[#EBF7F2]'
                            : 'border-[#E9E9EB] hover:border-[#FC8019]/60 bg-[#F9F9FB]'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="px-2 py-0.5 rounded bg-white border border-dashed border-[#FC8019] text-[11px] font-extrabold text-[#FC8019] tracking-wide">
                              {coupon.code}
                            </span>
                            <span className="text-[12.5px] font-bold text-[#282C3F] truncate">
                              {coupon.title}
                            </span>
                          </div>
                          <p className="text-[11px] text-[#686B78] mt-1">
                            {coupon.description}
                            {!isEligible && (
                              <span className="text-[#E43B4F] font-semibold">
                                {' '}
                                • Add ₹{coupon.minOrder - bill.itemTotal} more
                              </span>
                            )}
                          </p>
                        </div>

                        <span
                          className={`text-[11px] font-extrabold uppercase shrink-0 ${
                            isApplied ? 'text-[#1BA672]' : 'text-[#FC8019]'
                          }`}
                        >
                          {isApplied ? 'Applied' : 'Tap'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Bill Summary */}
              <div className="bg-white rounded-2xl p-4 shadow-[0_2px_10px_rgba(40,44,63,0.04)]">
                <h4 className="text-[14px] font-extrabold text-[#282C3F] mb-3">Bill Details</h4>

                <div className="space-y-2 text-[13px] tabular-nums">
                  <div className="flex justify-between text-[#686B78]">
                    <span>Item Total</span>
                    <span className="font-semibold text-[#282C3F]">₹{bill.itemTotal}</span>
                  </div>

                  <div className="flex justify-between text-[#686B78]">
                    <span>
                      Delivery Fee ({activeRestaurant?.distanceKm.toFixed(1) ?? '2.5'} km)
                    </span>
                    {bill.isFreeDeliveryApplied ? (
                      <span className="flex items-center gap-1.5">
                        <span className="line-through text-[#93959F]">
                          ₹{bill.baseDeliveryFee}
                        </span>
                        <span className="font-bold text-[#1BA672]">FREE</span>
                      </span>
                    ) : (
                      <span className="font-semibold text-[#282C3F]">₹{bill.deliveryFee}</span>
                    )}
                  </div>

                  <div className="flex justify-between text-[#686B78]">
                    <span>Platform Fee</span>
                    <span className="font-semibold text-[#282C3F]">₹{bill.platformFee}</span>
                  </div>

                  {bill.tip > 0 && (
                    <div className="flex justify-between text-[#686B78]">
                      <span>Delivery Partner Tip</span>
                      <span className="font-semibold text-[#282C3F]">₹{bill.tip}</span>
                    </div>
                  )}

                  {bill.couponDiscount > 0 && (
                    <div className="flex justify-between text-[#1BA672] font-semibold">
                      <span>Coupon Discount ({appliedCoupon?.code})</span>
                      <span>−₹{bill.couponDiscount}</span>
                    </div>
                  )}

                  <div className="flex justify-between text-[#686B78]">
                    <span>GST &amp; Restaurant Charges (5%)</span>
                    <span className="font-semibold text-[#282C3F]">₹{bill.gstCharges}</span>
                  </div>
                </div>

                <div className="mt-3 pt-3 border-t-2 border-[#282C3F] flex justify-between items-center text-[15px] font-extrabold text-[#282C3F] tabular-nums">
                  <span>TO PAY</span>
                  <span>₹{bill.toPay}</span>
                </div>

                {bill.totalSavings > 0 && (
                  <div className="mt-3 px-3 py-2 rounded-lg bg-[#EBF7F2] border border-[#1BA672]/20 text-[12px] font-bold text-[#1BA672] text-center">
                    You saved ₹{bill.totalSavings} on this order!
                  </div>
                )}
              </div>
            </div>

            {/* Sticky Footer Checkout CTA */}
            <div className="bg-white border-t border-[#E9E9EB] p-4 shrink-0">
              <div className="flex items-center justify-between text-[12px] text-[#686B78] mb-2">
                <span className="truncate pr-2">
                  Delivering to <strong className="text-[#282C3F]">{selectedLocation.area}</strong>
                </span>
                <span className="font-semibold text-[#1BA672] shrink-0">Cash / UPI</span>
              </div>
              <button
                type="button"
                onClick={handleProceedToPay}
                className="w-full py-3.5 rounded-xl bg-[#1BA672] hover:bg-[#169162] active:scale-[0.99] text-white text-[15px] font-extrabold tracking-wide uppercase shadow-[0_8px_20px_rgba(27,166,114,0.3)] transition-all cursor-pointer tabular-nums"
              >
                Proceed to Pay • ₹{bill.toPay}
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
};
