export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  subcategory?: string;
  description: string;
  longDescription: string;
  images: string[];
  features: string[];
  sizes: string[];
  colors: { name: string; hex: string }[];
  rating: number;
  reviewCount: number;
  inStock: boolean;
  isNew?: boolean;
  isBestSeller?: boolean;
  sizePrices?: Record<string, number>; // Specific prices for each size
}

export interface CartItem {
  product: Product;
  selectedSize: string;
  selectedColor: { name: string; hex: string };
  quantity: number;
  priceAtSelection?: number; // Stores price at the time of size selection
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  date: string;
  comment: string;
  verified: boolean;
}

export type ActiveSection = 'home' | 'shop' | 'casual-wear' | 'festive' | 'wedding' | 'about' | 'contact' | 'cart' | 'woocommerce' | 'admin' | 'tracker';
