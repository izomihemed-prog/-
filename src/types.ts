export type ConditionType = 'جديد' | 'مستعمل بحالة الممتاز' | 'مستعمل جيد' | 'بحاجة صيانة';

export interface AdSpec {
  label: string;
  value: string;
}

export interface Ad {
  id: string;
  title: string;
  categoryId: string;
  categoryName: string;
  governorate: string; // e.g. 'دمشق'
  cityDistrict: string; // e.g. 'المزة - المظلات'
  priceSYP: number; // e.g. 150000000
  priceUSD?: number; // e.g. 1100
  isNegotiable: boolean;
  condition: ConditionType;
  description: string;
  photos: string[];
  sellerName: string;
  sellerPhone: string;
  sellerWhatsApp: string;
  createdAt: string; // ISO date string
  isFeatured?: boolean;
  status: 'active' | 'sold';
  views: number;
  likesCount: number;
  specs?: AdSpec[];
  isUserOwned?: boolean;
}

export interface Category {
  id: string;
  nameAr: string;
  icon: string; // Lucide icon identifier
  count: number;
  subcategories: string[];
  color: string;
}

export interface Governorate {
  id: string;
  nameAr: string;
  districts: string[];
}

export interface FilterState {
  searchQuery: string;
  categoryId: string; // 'all' or category id
  governorate: string; // 'all' or governorate name
  minPriceSYP: number | null;
  maxPriceSYP: number | null;
  condition: string; // 'all' or ConditionType
  sortBy: 'newest' | 'price_asc' | 'price_desc' | 'popular';
  featuredOnly: boolean;
}

export interface SolarSystemEstimate {
  appliances: string[];
  recommendedKva: number;
  batteryAh: number;
  panelWatts: number;
  estimatedCostUSD: number;
}

export interface UserProfile {
  id: string;
  name: string;
  phone: string;
  governorate: string;
  isPhoneVerified: boolean;
  avatarUrl?: string;
  memberSince: string;
  email?: string;
}

export interface ChatMessage {
  id: string;
  conversationId: string;
  senderName: string;
  senderRole: 'me' | 'seller' | 'system';
  text: string;
  timestamp: string;
}

export interface ChatConversation {
  id: string;
  adId: string;
  adTitle: string;
  adPriceSYP: number;
  adPhoto: string;
  sellerName: string;
  sellerPhone: string;
  sellerWhatsApp: string;
  lastMessage: string;
  lastUpdated: string;
  unreadCount: number;
  messages: ChatMessage[];
}

