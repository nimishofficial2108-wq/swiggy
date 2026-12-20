export interface FoodCategory {
  id: string;
  name: string;
  image: string;
  tag: string;
}

export interface DishItem {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  isVeg: boolean;
  isBestseller?: boolean;
  rating?: number;
  ratingCount?: number;
}

export interface MenuCategory {
  title: string;
  items: DishItem[];
}

export interface RestaurantOffer {
  code: string;
  headline: string;
  subtext: string;
  badgeColor?: string;
}

export interface Restaurant {
  id: string;
  name: string;
  image: string;
  rating: number;
  totalRatings: string;
  deliveryTimeMin: number;
  deliveryTimeLabel: string;
  costForTwo: number;
  cuisines: string[];
  categoryTags: string[];
  locality: string;
  city: string;
  distanceKm: number;
  isPureVeg: boolean;
  isTopChain: boolean;
  offerHeader?: string;
  offerSubheader?: string;
  offers: RestaurantOffer[];
  menu: MenuCategory[];
}

export interface DeliveryLocation {
  id: string;
  area: string;
  city: string;
  address: string;
  pincode: string;
}

export interface Coupon {
  code: string;
  title: string;
  description: string;
  minOrder: number;
  type: 'percent' | 'flat' | 'freedel';
  value: number;
  maxDiscount?: number;
}

export interface CartItem {
  dish: DishItem;
  quantity: number;
  restaurantId: string;
  restaurantName: string;
  restaurantLocality: string;
  restaurantImage: string;
  distanceKm: number;
}

export interface UserProfile {
  name: string;
  phone: string;
  initials: string;
}

export interface ActiveOrder {
  orderId: string;
  restaurantName: string;
  restaurantLocality: string;
  items: { name: string; quantity: number; price: number; isVeg: boolean }[];
  totalPaid: number;
  address: string;
  placedAt: string;
  deliveryPartnerName: string;
  deliveryPartnerPhone: string;
  etaMinutes: number;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export type SortOption =
  | 'relevance'
  | 'deliveryTime'
  | 'rating'
  | 'costLowToHigh'
  | 'costHighToLow';

export type FilterKey =
  | 'fastDelivery'
  | 'rating4Plus'
  | 'pureVeg'
  | 'offers'
  | 'cost300to600'
  | 'costLessThan300';
