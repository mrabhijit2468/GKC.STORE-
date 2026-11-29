import { CartItem, DemoOrder } from "../types/store";

const CART_STORAGE_KEY = "gkc_store_cart_v1";
const DEMO_ORDERS_STORAGE_KEY = "gkc_store_demo_orders_v1";
const NEWSLETTER_STORAGE_KEY = "gkc_store_newsletter_v1";

/**
 * Frontend storage adapter.
 * Structured with async-friendly helpers so these methods can be swapped
 * cleanly to Supabase / REST API endpoints in a future backend phase.
 */
export const storageService = {
  loadCart(): CartItem[] {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  },

  saveCart(items: CartItem[]): void {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors cleanly
    }
  },

  clearCart(): void {
    try {
      localStorage.removeItem(CART_STORAGE_KEY);
    } catch {
      // Ignore
    }
  },

  saveDemoOrder(order: DemoOrder): void {
    try {
      const existing = storageService.loadDemoOrders();
      const updated = [order, ...existing].slice(0, 20);
      localStorage.setItem(DEMO_ORDERS_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore
    }
  },

  loadDemoOrders(): DemoOrder[] {
    try {
      const raw = localStorage.getItem(DEMO_ORDERS_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  },

  getDemoOrderByRef(orderReference: string): DemoOrder | null {
    const orders = storageService.loadDemoOrders();
    return (
      orders.find(
        (o) => o.orderReference.toLowerCase() === orderReference.toLowerCase()
      ) ?? null
    );
  },

  saveNewsletterEmail(email: string): { alreadySubscribed: boolean } {
    try {
      const raw = localStorage.getItem(NEWSLETTER_STORAGE_KEY);
      const list: string[] = raw ? JSON.parse(raw) : [];
      const normalized = email.trim().toLowerCase();
      if (list.includes(normalized)) {
        return { alreadySubscribed: true };
      }
      localStorage.setItem(
        NEWSLETTER_STORAGE_KEY,
        JSON.stringify([...list, normalized])
      );
      return { alreadySubscribed: false };
    } catch {
      return { alreadySubscribed: false };
    }
  },
};
