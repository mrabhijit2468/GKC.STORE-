export type ProductCategory =
  | "Men's Wear"
  | "Women's Wear"
  | "Footwear"
  | "Accessories";

export type FilterCategory =
  | "All"
  | ProductCategory
  | "New Arrivals"
  | "Sale";

export interface ProductColor {
  name: string;
  hex: string;
}

export interface ProductImage {
  url: string;
  alt: string;
  focalClass?: string;
  caption?: string;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  category: ProductCategory;
  priceNPR: number;
  originalPriceNPR?: number;
  description: string;
  materialCare: string;
  fitNotes: string;
  sizes: string[];
  colors: ProductColor[];
  stock: number;
  images: ProductImage[];
  isNewArrival?: boolean;
  isBestSeller?: boolean;
  isSale?: boolean;
  isSample: boolean;
}

export interface CartItem {
  cartItemId: string;
  productId: string;
  slug: string;
  name: string;
  category: ProductCategory;
  priceNPR: number;
  originalPriceNPR?: number;
  imageUrl: string;
  imageFocalClass?: string;
  selectedSize: string;
  selectedColor: string;
  selectedColorHex: string;
  quantity: number;
  maxStock: number;
}

export type DeliveryZone = "kathmandu-valley" | "outside-valley";

export type PaymentMethod =
  | "cod"
  | "bank-transfer"
  | "qr-payment"
  | "esewa";

export interface CheckoutFormData {
  fullName: string;
  phone: string;
  email: string;
  city: string;
  address: string;
  deliveryZone: DeliveryZone;
  orderNotes: string;
  paymentMethod: PaymentMethod;
  paymentReference: string;
}

export interface DemoOrder {
  orderReference: string;
  createdAt: string;
  isDemoPrototype: true;
  customer: {
    fullName: string;
    phone: string;
    email?: string;
    city: string;
    address: string;
    deliveryZone: DeliveryZone;
    orderNotes?: string;
  };
  items: CartItem[];
  pricing: {
    subtotalNPR: number;
    deliveryNPR: number;
    totalNPR: number;
  };
  paymentMethod: PaymentMethod;
  paymentReference?: string;
  statusLabel: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  purchasedItem: string;
  quote: string;
}
