export type CurrencyCode = 'INR' | 'USD' | 'GBP' | 'AED' | 'SGD';

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  name: string;
  rateAgainstINR: number; // base is INR
}

export type MoodType = 
  | 'romantic' 
  | 'dark-dramatic' 
  | 'cute-af' 
  | 'main-character' 
  | 'chocolate-obsessed' 
  | 'soft-girl' 
  | 'party-mode';

export type OccasionType = 
  | 'birthday' 
  | 'anniversary' 
  | 'friendship' 
  | 'graduation' 
  | 'baby-shower' 
  | 'wedding' 
  | 'corporate' 
  | 'just-because';

export type CategoryType = 
  | 'all' 
  | 'bestsellers' 
  | 'new-drops' 
  | 'bento' 
  | 'birthday' 
  | 'celebration' 
  | 'cupcakes' 
  | 'brownies' 
  | 'gifting' 
  | 'custom';

export type ProductBadge = 'BESTSELLER' | 'NEW' | 'VIRAL' | 'LIMITED DROP';

export interface Product {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  priceINR: number;
  originalPriceINR?: number;
  rating: number;
  reviewsCount: number;
  image: string;
  gallery: string[];
  category: CategoryType;
  moods: MoodType[];
  occasions: OccasionType[];
  badges: ProductBadge[];
  sizes: string[];
  flavours: string[];
  defaultSize: string;
  defaultFlavour: string;
  ingredients: string[];
  allergens: string[];
  dietary: ('100% Eggless' | 'Contains Egg' | 'Gluten-Free Available' | 'Nut-Free' | 'Halal-Friendly')[];
  storage: string;
  shelfLife: string;
  isBento?: boolean;
  isLimitedDrop?: boolean;
  dropEndDate?: string;
  inStock: boolean;
  stockLeft?: number;
  featured?: boolean;
}

export interface CustomCakeConfig {
  size: string;
  flavour: string;
  designStyle: string;
  baseColor: string;
  pipingColor: string;
  customMessage: string;
  topper: string;
  referenceImageName?: string;
  referenceImageUrl?: string;
  pincode: string;
  deliveryDate: string;
  deliveryTime: string;
  calculatedPriceINR: number;
}

export interface ExtraAddon {
  id: string;
  name: string;
  tagline: string;
  priceINR: number;
  emoji: string;
}

export interface CartItem {
  id: string;
  productId: string;
  name: string;
  image: string;
  size: string;
  flavour: string;
  message?: string;
  quantity: number;
  unitPriceINR: number;
  isCustom?: boolean;
  customConfig?: CustomCakeConfig;
  selectedAddons?: ExtraAddon[];
}

export type OrderStatus = 'confirmed' | 'baking' | 'packing' | 'out-for-delivery' | 'delivered';

export interface OrderItemSummary {
  name: string;
  size: string;
  flavour: string;
  quantity: number;
  priceINR: number;
  message?: string;
  image: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  createdAt: string;
  customer: {
    name: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    pincode: string;
    country: string;
    specialNotes?: string;
  };
  delivery: {
    date: string;
    timeSlot: string;
    status: OrderStatus;
    estimatedTime: string;
    courierName: string;
    courierPhone: string;
  };
  items: OrderItemSummary[];
  addOns: ExtraAddon[];
  subtotalINR: number;
  deliveryFeeINR: number;
  discountINR: number;
  totalINR: number;
  currency: CurrencyCode;
  paymentMethod: 'UPI' | 'Apple Pay' | 'Credit / Debit Card' | 'Google Pay';
  paymentStatus: 'paid' | 'pending';
}

export interface CakeDump {
  id: string;
  userName: string;
  userHandle: string;
  avatar: string;
  image: string;
  cakeName: string;
  quote: string;
  rating: number;
  likes: number;
  hasLiked?: boolean;
  verified: boolean;
  date: string;
}

export interface BirthdayReminder {
  id: string;
  name: string;
  relationship: string;
  birthDate: string; // MM-DD
  notes?: string;
  favoriteFlavour?: string;
}

export interface BlogArticleSection {
  heading: string;
  paragraphs: string[];
  callout?: {
    label: string;
    quote: string;
  };
}

export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: 'Craft & Ingredients' | 'Culture & Joy' | 'Tasting Guide';
  author: string;
  authorRole: string;
  publishedAt: string;
  readTime: string;
  coverImage: string;
  coverAlt: string;
  excerpt: string;
  keyTakeaways: string[];
  sections: BlogArticleSection[];
  recommendedProductIds: string[];
}
