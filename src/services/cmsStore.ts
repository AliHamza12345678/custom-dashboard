import { INITIAL_ROLES, INITIAL_USERS, INITIAL_PAGES, INITIAL_PRODUCTS, INITIAL_ORDERS, INITIAL_BLOG_POSTS, INITIAL_MEDIA, INITIAL_THEME, INITIAL_SETTINGS } from '../constants/initialData';
import { Role, User, Page, Product, Order, BlogPost, MediaItem, ThemeSettings, SystemSettings } from '../types';

const STORAGE_KEYS = {
  ROLES: 'omnicms_roles',
  USERS: 'omnicms_users',
  PAGES: 'omnicms_pages',
  PRODUCTS: 'omnicms_products',
  ORDERS: 'omnicms_orders',
  BLOG: 'omnicms_blog',
  MEDIA: 'omnicms_media',
  THEME: 'omnicms_theme',
  SETTINGS: 'omnicms_settings',
  CURRENT_USER: 'omnicms_current_user',
};

// Helper for localStorage with fallback to initial data
function getStoredData<T>(key: string, fallback: T): T {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch (err) {
    console.error(`Error loading key ${key}`, err);
    return fallback;
  }
}

function setStoredData<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.error(`Error saving key ${key}`, err);
  }
}

export class CMSStore {
  private static instance: CMSStore;

  private roles: Role[] = getStoredData(STORAGE_KEYS.ROLES, INITIAL_ROLES);
  private users: User[] = getStoredData(STORAGE_KEYS.USERS, INITIAL_USERS);
  private pages: Page[] = getStoredData(STORAGE_KEYS.PAGES, INITIAL_PAGES);
  private products: Product[] = getStoredData(STORAGE_KEYS.PRODUCTS, INITIAL_PRODUCTS);
  private orders: Order[] = getStoredData(STORAGE_KEYS.ORDERS, INITIAL_ORDERS);
  private blogPosts: BlogPost[] = getStoredData(STORAGE_KEYS.BLOG, INITIAL_BLOG_POSTS);
  private mediaItems: MediaItem[] = getStoredData(STORAGE_KEYS.MEDIA, INITIAL_MEDIA);
  private theme: ThemeSettings = getStoredData(STORAGE_KEYS.THEME, INITIAL_THEME);
  private settings: SystemSettings = getStoredData(STORAGE_KEYS.SETTINGS, INITIAL_SETTINGS);
  private currentUser: User = getStoredData(STORAGE_KEYS.CURRENT_USER, INITIAL_USERS[0]);

  private listeners: (() => void)[] = [];

  public static getInstance(): CMSStore {
    if (!CMSStore.instance) {
      CMSStore.instance = new CMSStore();
    }
    return CMSStore.instance;
  }

  public subscribe(listener: () => void): () => void {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  }

  private notify(): void {
    this.listeners.forEach((l) => l());
  }

  // --- Auth & User State ---
  public getCurrentUser(): User {
    return this.currentUser;
  }

  public setCurrentUser(user: User): void {
    this.currentUser = user;
    setStoredData(STORAGE_KEYS.CURRENT_USER, user);
    this.notify();
  }

  public switchUserRole(roleCode: string): void {
    const role = this.roles.find((r) => r.code === roleCode);
    if (role) {
      this.currentUser = {
        ...this.currentUser,
        roleId: role.id,
        roleCode: role.code,
      };
      setStoredData(STORAGE_KEYS.CURRENT_USER, this.currentUser);
      this.notify();
    }
  }

  public getUsers(): User[] {
    return this.users;
  }

  public addUser(user: Omit<User, 'id' | 'createdAt'>): User {
    const newUser: User = {
      ...user,
      id: `u-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    this.users.unshift(newUser);
    setStoredData(STORAGE_KEYS.USERS, this.users);
    this.notify();
    return newUser;
  }

  public updateUser(id: string, updates: Partial<User>): void {
    this.users = this.users.map((u) => (u.id === id ? { ...u, ...updates } : u));
    if (this.currentUser.id === id) {
      this.currentUser = { ...this.currentUser, ...updates };
      setStoredData(STORAGE_KEYS.CURRENT_USER, this.currentUser);
    }
    setStoredData(STORAGE_KEYS.USERS, this.users);
    this.notify();
  }

  public deleteUser(id: string): void {
    this.users = this.users.filter((u) => u.id !== id);
    setStoredData(STORAGE_KEYS.USERS, this.users);
    this.notify();
  }

  // --- Roles & Permissions ---
  public getRoles(): Role[] {
    return this.roles;
  }

  public addRole(role: Omit<Role, 'id'>): Role {
    const newRole: Role = {
      ...role,
      id: `role-${Date.now()}`,
    };
    this.roles.push(newRole);
    setStoredData(STORAGE_KEYS.ROLES, this.roles);
    this.notify();
    return newRole;
  }

  public updateRole(id: string, updates: Partial<Role>): void {
    this.roles = this.roles.map((r) => (r.id === id ? { ...r, ...updates } : r));
    setStoredData(STORAGE_KEYS.ROLES, this.roles);
    this.notify();
  }

  public deleteRole(id: string): void {
    this.roles = this.roles.filter((r) => r.id !== id);
    setStoredData(STORAGE_KEYS.ROLES, this.roles);
    this.notify();
  }

  // --- Pages & Blocks ---
  public getPages(): Page[] {
    return this.pages;
  }

  public addPage(page: Omit<Page, 'id' | 'updatedAt'>): Page {
    const newPage: Page = {
      ...page,
      id: `page-${Date.now()}`,
      updatedAt: new Date().toISOString(),
    };
    this.pages.unshift(newPage);
    setStoredData(STORAGE_KEYS.PAGES, this.pages);
    this.notify();
    return newPage;
  }

  public updatePage(id: string, updates: Partial<Page>): void {
    this.pages = this.pages.map((p) =>
      p.id === id ? { ...p, ...updates, updatedAt: new Date().toISOString() } : p
    );
    setStoredData(STORAGE_KEYS.PAGES, this.pages);
    this.notify();
  }

  public deletePage(id: string): void {
    this.pages = this.pages.filter((p) => p.id !== id);
    setStoredData(STORAGE_KEYS.PAGES, this.pages);
    this.notify();
  }

  // --- Products & E-Commerce ---
  public getProducts(): Product[] {
    return this.products;
  }

  public addProduct(product: Omit<Product, 'id' | 'createdAt'>): Product {
    const newProduct: Product = {
      ...product,
      id: `prod-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    this.products.unshift(newProduct);
    setStoredData(STORAGE_KEYS.PRODUCTS, this.products);
    this.notify();
    return newProduct;
  }

  public updateProduct(id: string, updates: Partial<Product>): void {
    this.products = this.products.map((p) => (p.id === id ? { ...p, ...updates } : p));
    setStoredData(STORAGE_KEYS.PRODUCTS, this.products);
    this.notify();
  }

  public deleteProduct(id: string): void {
    this.products = this.products.filter((p) => p.id !== id);
    setStoredData(STORAGE_KEYS.PRODUCTS, this.products);
    this.notify();
  }

  // --- Orders ---
  public getOrders(): Order[] {
    return this.orders;
  }

  public addOrder(order: Omit<Order, 'id' | 'createdAt'>): Order {
    const newOrder: Order = {
      ...order,
      id: `ord-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    this.orders.unshift(newOrder);
    setStoredData(STORAGE_KEYS.ORDERS, this.orders);
    this.notify();
    return newOrder;
  }

  public updateOrderStatus(id: string, status: Order['status'], trackingNumber?: string): void {
    this.orders = this.orders.map((o) =>
      o.id === id
        ? {
            ...o,
            status,
            trackingNumber: trackingNumber || o.trackingNumber,
          }
        : o
    );
    setStoredData(STORAGE_KEYS.ORDERS, this.orders);
    this.notify();
  }

  // --- Blog ---
  public getBlogPosts(): BlogPost[] {
    return this.blogPosts;
  }

  public addBlogPost(post: Omit<BlogPost, 'id' | 'views'>): BlogPost {
    const newPost: BlogPost = {
      ...post,
      id: `post-${Date.now()}`,
      views: 0,
    };
    this.blogPosts.unshift(newPost);
    setStoredData(STORAGE_KEYS.BLOG, this.blogPosts);
    this.notify();
    return newPost;
  }

  public updateBlogPost(id: string, updates: Partial<BlogPost>): void {
    this.blogPosts = this.blogPosts.map((b) => (b.id === id ? { ...b, ...updates } : b));
    setStoredData(STORAGE_KEYS.BLOG, this.blogPosts);
    this.notify();
  }

  public deleteBlogPost(id: string): void {
    this.blogPosts = this.blogPosts.filter((b) => b.id !== id);
    setStoredData(STORAGE_KEYS.BLOG, this.blogPosts);
    this.notify();
  }

  // --- Media ---
  public getMediaItems(): MediaItem[] {
    return this.mediaItems;
  }

  public addMediaItem(item: Omit<MediaItem, 'id' | 'uploadedAt'>): MediaItem {
    const newItem: MediaItem = {
      ...item,
      id: `med-${Date.now()}`,
      uploadedAt: new Date().toISOString(),
    };
    this.mediaItems.unshift(newItem);
    setStoredData(STORAGE_KEYS.MEDIA, this.mediaItems);
    this.notify();
    return newItem;
  }

  public deleteMediaItem(id: string): void {
    this.mediaItems = this.mediaItems.filter((m) => m.id !== id);
    setStoredData(STORAGE_KEYS.MEDIA, this.mediaItems);
    this.notify();
  }

  // --- Theme & System Settings ---
  public getTheme(): ThemeSettings {
    return this.theme;
  }

  public updateTheme(updates: Partial<ThemeSettings>): void {
    this.theme = { ...this.theme, ...updates };
    setStoredData(STORAGE_KEYS.THEME, this.theme);
    this.notify();
  }

  public getSettings(): SystemSettings {
    return this.settings;
  }

  public updateSettings(updates: Partial<SystemSettings>): void {
    this.settings = { ...this.settings, ...updates };
    setStoredData(STORAGE_KEYS.SETTINGS, this.settings);
    this.notify();
  }

  public resetToDefaults(): void {
    localStorage.clear();
    this.roles = INITIAL_ROLES;
    this.users = INITIAL_USERS;
    this.pages = INITIAL_PAGES;
    this.products = INITIAL_PRODUCTS;
    this.orders = INITIAL_ORDERS;
    this.blogPosts = INITIAL_BLOG_POSTS;
    this.mediaItems = INITIAL_MEDIA;
    this.theme = INITIAL_THEME;
    this.settings = INITIAL_SETTINGS;
    this.currentUser = INITIAL_USERS[0];
    this.notify();
  }
}

export const cmsStore = CMSStore.getInstance();
