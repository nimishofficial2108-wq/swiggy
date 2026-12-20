import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { AVAILABLE_COUPONS, DELIVERY_LOCATIONS } from '../data/mockData';
import {
  ActiveOrder,
  CartItem,
  Coupon,
  DeliveryLocation,
  DishItem,
  Restaurant,
  UserProfile,
} from '../types';

const STORAGE_KEYS = {
  CART: 'swiggy_cart_v1',
  LOCATION: 'swiggy_location_v1',
  USER: 'swiggy_user_v1',
  PREFS: 'swiggy_cart_prefs_v1',
};

interface PendingReplacement {
  dish: DishItem;
  restaurant: Restaurant;
  existingRestaurantName: string;
}

interface BillSummary {
  itemTotal: number;
  baseDeliveryFee: number;
  deliveryFee: number;
  isFreeDeliveryApplied: boolean;
  platformFee: number;
  tip: number;
  couponDiscount: number; // Discount deducted from item total
  totalSavings: number; // Includes waived delivery fee if FREEDEL
  gstCharges: number;
  toPay: number;
}

interface CartContextValue {
  items: CartItem[];
  totalItems: number;
  activeRestaurant: {
    id: string;
    name: string;
    locality: string;
    image: string;
    distanceKm: number;
  } | null;
  deliveryInstructions: string;
  setDeliveryInstructions: (val: string) => void;
  noContactDelivery: boolean;
  setNoContactDelivery: (val: boolean) => void;
  tip: number;
  setTip: (val: number) => void;
  appliedCoupon: Coupon | null;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
  bill: BillSummary;
  addItem: (dish: DishItem, restaurant: Restaurant) => void;
  decrementItem: (dishId: string) => void;
  removeItem: (dishId: string) => void;
  getItemQuantity: (dishId: string) => number;
  clearCart: (silent?: boolean) => void;
  pendingReplacement: PendingReplacement | null;
  confirmReplaceCart: () => void;
  cancelReplaceCart: () => void;
  selectedLocation: DeliveryLocation;
  setSelectedLocation: (loc: DeliveryLocation) => void;
  user: UserProfile | null;
  loginUser: (profile: UserProfile) => void;
  logoutUser: () => void;
  activeOrder: ActiveOrder | null;
  placeOrder: () => ActiveOrder | null;
  clearActiveOrder: () => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const CartContext = createContext<CartContextValue | null>(null);

function safeLoad<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>(() => safeLoad<CartItem[]>(STORAGE_KEYS.CART, []));
  const [selectedLocation, setSelectedLocationState] = useState<DeliveryLocation>(() =>
    safeLoad<DeliveryLocation>(STORAGE_KEYS.LOCATION, DELIVERY_LOCATIONS[0])
  );
  const [user, setUser] = useState<UserProfile | null>(() =>
    safeLoad<UserProfile | null>(STORAGE_KEYS.USER, null)
  );

  const initialPrefs = safeLoad<{
    instructions: string;
    noContact: boolean;
    tip: number;
    couponCode: string | null;
  }>(STORAGE_KEYS.PREFS, {
    instructions: '',
    noContact: false,
    tip: 0,
    couponCode: null,
  });

  const [deliveryInstructions, setDeliveryInstructions] = useState(initialPrefs.instructions);
  const [noContactDelivery, setNoContactDelivery] = useState(initialPrefs.noContact);
  const [tip, setTip] = useState(initialPrefs.tip);
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(() =>
    initialPrefs.couponCode
      ? AVAILABLE_COUPONS.find((c) => c.code === initialPrefs.couponCode) ?? null
      : null
  );

  const [pendingReplacement, setPendingReplacement] = useState<PendingReplacement | null>(null);
  const [activeOrder, setActiveOrder] = useState<ActiveOrder | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2600);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  // Persist cart & preferences to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(items));
    } catch {
      // ignore quota errors
    }
  }, [items]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.LOCATION, JSON.stringify(selectedLocation));
    } catch {
      // ignore
    }
  }, [selectedLocation]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    } catch {
      // ignore
    }
  }, [user]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEYS.PREFS,
        JSON.stringify({
          instructions: deliveryInstructions,
          noContact: noContactDelivery,
          tip,
          couponCode: appliedCoupon?.code ?? null,
        })
      );
    } catch {
      // ignore
    }
  }, [deliveryInstructions, noContactDelivery, tip, appliedCoupon]);

  const setSelectedLocation = useCallback(
    (loc: DeliveryLocation) => {
      setSelectedLocationState(loc);
      showToast(`Delivery location set to ${loc.area}`);
    },
    [showToast]
  );

  const loginUser = useCallback(
    (profile: UserProfile) => {
      setUser(profile);
      showToast(`Welcome, ${profile.name}!`);
    },
    [showToast]
  );

  const logoutUser = useCallback(() => {
    setUser(null);
    showToast('Signed out successfully');
  }, [showToast]);

  const totalItems = useMemo(
    () => items.reduce((sum, entry) => sum + entry.quantity, 0),
    [items]
  );

  const activeRestaurant = useMemo(() => {
    if (items.length === 0) return null;
    const first = items[0];
    return {
      id: first.restaurantId,
      name: first.restaurantName,
      locality: first.restaurantLocality,
      image: first.restaurantImage,
      distanceKm: first.distanceKm,
    };
  }, [items]);

  const bill = useMemo<BillSummary>(() => {
    const itemTotal = items.reduce((sum, entry) => sum + entry.dish.price * entry.quantity, 0);
    if (itemTotal === 0) {
      return {
        itemTotal: 0,
        baseDeliveryFee: 0,
        deliveryFee: 0,
        isFreeDeliveryApplied: false,
        platformFee: 0,
        tip: 0,
        couponDiscount: 0,
        totalSavings: 0,
        gstCharges: 0,
        toPay: 0,
      };
    }

    const baseDeliveryFee = 40;
    const platformFee = 6;

    let couponDiscount = 0;
    let isFreeDeliveryApplied = false;

    if (appliedCoupon && itemTotal >= appliedCoupon.minOrder) {
      if (appliedCoupon.type === 'percent') {
        const rawDiscount = Math.round((itemTotal * appliedCoupon.value) / 100);
        couponDiscount = appliedCoupon.maxDiscount
          ? Math.min(rawDiscount, appliedCoupon.maxDiscount)
          : rawDiscount;
      } else if (appliedCoupon.type === 'flat') {
        couponDiscount = appliedCoupon.value;
      } else if (appliedCoupon.type === 'freedel') {
        isFreeDeliveryApplied = true;
      }
    }

    const deliveryFee = isFreeDeliveryApplied ? 0 : baseDeliveryFee;
    const discountedItemTotal = Math.max(0, itemTotal - couponDiscount);
    const gstCharges = Math.round(discountedItemTotal * 0.05);
    const totalSavings = couponDiscount + (isFreeDeliveryApplied ? baseDeliveryFee : 0);
    const toPay = Math.round(discountedItemTotal + deliveryFee + platformFee + tip + gstCharges);

    return {
      itemTotal,
      baseDeliveryFee,
      deliveryFee,
      isFreeDeliveryApplied,
      platformFee,
      tip,
      couponDiscount,
      totalSavings,
      gstCharges,
      toPay,
    };
  }, [items, appliedCoupon, tip]);

  // If cart shrinks below minOrder, notify and remove ineligible coupon
  useEffect(() => {
    if (!appliedCoupon) return;
    if (items.length === 0) {
      setAppliedCoupon(null);
      return;
    }
    const subtotal = items.reduce((sum, entry) => sum + entry.dish.price * entry.quantity, 0);
    if (subtotal < appliedCoupon.minOrder) {
      showToast(`${appliedCoupon.code} removed (min order ₹${appliedCoupon.minOrder})`);
      setAppliedCoupon(null);
    }
  }, [items, appliedCoupon, showToast]);

  const addItem = useCallback(
    (dish: DishItem, restaurant: Restaurant) => {
      if (items.length > 0 && items[0].restaurantId !== restaurant.id) {
        setPendingReplacement({
          dish,
          restaurant,
          existingRestaurantName: items[0].restaurantName,
        });
        return;
      }

      setItems((prev) => {
        const existingIndex = prev.findIndex((entry) => entry.dish.id === dish.id);
        if (existingIndex >= 0) {
          const next = [...prev];
          next[existingIndex] = {
            ...next[existingIndex],
            quantity: next[existingIndex].quantity + 1,
          };
          return next;
        }
        return [
          ...prev,
          {
            dish,
            quantity: 1,
            restaurantId: restaurant.id,
            restaurantName: restaurant.name,
            restaurantLocality: restaurant.locality,
            restaurantImage: restaurant.image,
            distanceKm: restaurant.distanceKm,
          },
        ];
      });
      showToast(`Added "${dish.name}" to cart`);
    },
    [items, showToast]
  );

  const confirmReplaceCart = useCallback(() => {
    if (!pendingReplacement) return;
    const { dish, restaurant } = pendingReplacement;
    setAppliedCoupon(null);
    setTip(0);
    setDeliveryInstructions('');
    setItems([
      {
        dish,
        quantity: 1,
        restaurantId: restaurant.id,
        restaurantName: restaurant.name,
        restaurantLocality: restaurant.locality,
        restaurantImage: restaurant.image,
        distanceKm: restaurant.distanceKm,
      },
    ]);
    setPendingReplacement(null);
    showToast(`Cart reset — added "${dish.name}"`);
  }, [pendingReplacement, showToast]);

  const cancelReplaceCart = useCallback(() => {
    setPendingReplacement(null);
  }, []);

  const decrementItem = useCallback(
    (dishId: string) => {
      setItems((prev) => {
        const existing = prev.find((entry) => entry.dish.id === dishId);
        if (!existing) return prev;
        if (existing.quantity <= 1) {
          showToast(`Removed "${existing.dish.name}" from cart`);
          return prev.filter((entry) => entry.dish.id !== dishId);
        }
        return prev.map((entry) =>
          entry.dish.id === dishId ? { ...entry, quantity: entry.quantity - 1 } : entry
        );
      });
    },
    [showToast]
  );

  const removeItem = useCallback(
    (dishId: string) => {
      setItems((prev) => {
        const existing = prev.find((entry) => entry.dish.id === dishId);
        if (existing) showToast(`Removed "${existing.dish.name}"`);
        return prev.filter((entry) => entry.dish.id !== dishId);
      });
    },
    [showToast]
  );

  const getItemQuantity = useCallback(
    (dishId: string) => items.find((entry) => entry.dish.id === dishId)?.quantity ?? 0,
    [items]
  );

  const clearCart = useCallback(
    (silent = false) => {
      setItems([]);
      setAppliedCoupon(null);
      setTip(0);
      setDeliveryInstructions('');
      setNoContactDelivery(false);
      if (!silent) showToast('Cart cleared');
    },
    [showToast]
  );

  const applyCoupon = useCallback(
    (codeInput: string): { success: boolean; message: string } => {
      const normalized = codeInput.trim().toUpperCase();
      if (!normalized) {
        return { success: false, message: 'Please enter a coupon code.' };
      }
      const found = AVAILABLE_COUPONS.find((c) => c.code === normalized);
      if (!found) {
        return { success: false, message: `Invalid coupon "${normalized}". Try SWIGGY50, FREEDEL, or FLAT100.` };
      }
      const itemTotal = items.reduce((sum, entry) => sum + entry.dish.price * entry.quantity, 0);
      if (itemTotal < found.minOrder) {
        const shortfall = found.minOrder - itemTotal;
        return {
          success: false,
          message: `Add items worth ₹${shortfall} more to apply ${found.code} (min order ₹${found.minOrder}).`,
        };
      }
      setAppliedCoupon(found);
      showToast(`Coupon ${found.code} applied!`);
      return { success: true, message: `${found.code} applied — ${found.title}!` };
    },
    [items, showToast]
  );

  const removeCoupon = useCallback(() => {
    setAppliedCoupon(null);
    showToast('Coupon removed');
  }, [showToast]);

  const placeOrder = useCallback((): ActiveOrder | null => {
    if (items.length === 0 || !activeRestaurant) return null;

    const order: ActiveOrder = {
      orderId: `SWG${Math.floor(100000 + Math.random() * 900000)}`,
      restaurantName: activeRestaurant.name,
      restaurantLocality: activeRestaurant.locality,
      items: items.map((entry) => ({
        name: entry.dish.name,
        quantity: entry.quantity,
        price: entry.dish.price,
        isVeg: entry.dish.isVeg,
      })),
      totalPaid: bill.toPay,
      address: `${selectedLocation.area}, ${selectedLocation.city}`,
      placedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      deliveryPartnerName: 'Ramesh Kumar',
      deliveryPartnerPhone: '+91 98112 45890',
      etaMinutes: 26,
    };

    setActiveOrder(order);
    clearCart(true);
    showToast('Order placed successfully!');
    return order;
  }, [items, activeRestaurant, bill.toPay, selectedLocation, clearCart, showToast]);

  const clearActiveOrder = useCallback(() => {
    setActiveOrder(null);
  }, []);

  return (
    <CartContext.Provider
      value={{
        items,
        totalItems,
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
        removeItem,
        getItemQuantity,
        clearCart,
        pendingReplacement,
        confirmReplaceCart,
        cancelReplaceCart,
        selectedLocation,
        setSelectedLocation,
        user,
        loginUser,
        logoutUser,
        activeOrder,
        placeOrder,
        clearActiveOrder,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
