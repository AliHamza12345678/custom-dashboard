export type RoleType = 'SUPER_ADMIN' | 'ADMIN' | 'EDITOR' | 'AUTHOR' | 'MANAGER' | 'CUSTOMER' | string;

export type PermissionAction = 'create' | 'read' | 'update' | 'delete' | 'manage';
export type PermissionResource = 
  | 'users' 
  | 'roles' 
  | 'orders' 
  | 'products' 
  | 'pages' 
  | 'settings' 
  | 'media' 
  | 'blog'
  | 'analytics';

export interface Permission {
  id: string;
  resource: PermissionResource;
  actions: PermissionAction[];
}

export interface Role {
  id: string;
  name: string;
  code: RoleType;
  description: string;
  isCustom?: boolean;
  permissions: Permission[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  roleId: string;
  roleCode: RoleType;
  emailVerified: boolean;
  createdAt: string;
  lastLogin?: string;
  status: 'ACTIVE' | 'INACTIVE' | 'SUSPENDED';
}

export interface Session {
  user: User;
  token: string;
  expiresAt: string;
}

// Page Builder & CMS Types
export type PageStatus = 'DRAFT' | 'PUBLISHED' | 'SCHEDULED' | 'ARCHIVED';

export type BlockType = 
  | 'hero' 
  | 'features' 
  | 'text' 
  | 'gallery' 
  | 'cta' 
  | 'testimonials' 
  | 'faq' 
  | 'products' 
  | 'contact';

export interface PageBlock {
  id: string;
  type: BlockType;
  title?: string;
  subtitle?: string;
  content?: string;
  config?: Record<string, any>;
  order: number;
}

export interface Page {
  id: string;
  title: string;
  slug: string;
  status: PageStatus;
  blocks: PageBlock[];
  seoTitle?: string;
  metaDescription?: string;
  ogImage?: string;
  schemaType?: string;
  canonicalUrl?: string;
  robots?: string;
  publishedAt?: string;
  updatedAt: string;
  authorId: string;
}

// E-commerce Product & Order Types
export interface ProductAttribute {
  name: string; // e.g., Color, Size
  values: string[];
}

export interface ProductVariant {
  id: string;
  sku: string;
  barcode?: string;
  attributes: Record<string, string>; // { Color: 'Red', Size: 'XL' }
  price: number;
  discountPrice?: number;
  stock: number;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: string;
  brand: string;
  sku: string;
  barcode?: string;
  price: number;
  discountPrice?: number;
  stock: number;
  images: string[];
  attributes: ProductAttribute[];
  variants: ProductVariant[];
  rating: number;
  reviewsCount: number;
  featured: boolean;
  createdAt: string;
}

export type OrderStatus = 'PENDING' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED' | 'REFUNDED';

export interface OrderItem {
  id: string;
  productId: string;
  productName: string;
  variantId?: string;
  sku: string;
  price: number;
  quantity: number;
  image?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  totalAmount: number;
  discountAmount: number;
  shippingAmount: number;
  status: OrderStatus;
  items: OrderItem[];
  shippingAddress: string;
  trackingNumber?: string;
  createdAt: string;
}

// Blog Types
export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage?: string;
  category: string;
  tags: string[];
  authorName: string;
  authorAvatar?: string;
  status: 'DRAFT' | 'PUBLISHED';
  publishedAt?: string;
  views: number;
}

// Media Library Types
export interface MediaItem {
  id: string;
  name: string;
  url: string;
  type: 'image' | 'video' | 'pdf' | 'doc';
  size: string;
  folder: string;
  uploadedAt: string;
}

// System Theme & Settings Types
export interface ThemeSettings {
  primaryColor: string;
  secondaryColor: string;
  fontFamily: string;
  logoUrl: string;
  faviconUrl: string;
  headerLayout: 'standard' | 'centered' | 'minimal';
  footerLayout: 'multi-column' | 'simple' | 'compact';
  darkMode: boolean;
  animationsEnabled: boolean;
  borderRadius?: string;
}

export interface SystemSettings {
  siteName: string;
  siteDescription: string;
  currency: string;
  currencySymbol: string;
  timezone: string;
  maintenanceMode: boolean;
  smtpHost: string;
  smtpPort: number;
  smtpUser: string;
  socialLinks: {
    facebook?: string;
    twitter?: string;
    github?: string;
    linkedin?: string;
  };
  seoGlobalTitle: string;
  seoMetaDescription: string;
}
