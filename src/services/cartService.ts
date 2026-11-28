import { siteConfig } from '../config/siteConfig';
import type { CartItem, CartState } from '../types';

const CART_STORAGE_KEY = 'vayra_demo_bag_v1';

function computeCartState(items: CartItem[]): CartState {
  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  return {
    items,
    subtotal,
    itemCount,
    currency: siteConfig.localization.currency,
    updatedAt: new Date().toISOString(),
  };
}

function readStoredItems(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeStoredItems(items: CartItem[]): void {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Gracefully ignore storage quota errors in restricted browsing contexts
  }
}

/**
 * Cart Service (Stage 1: localStorage demonstration; Stage 2: Server-persisted /api/cart)
 */
export const cartService = {
  async getCart(): Promise<CartState> {
    return computeCartState(readStoredItems());
  },

  async addToCart(newItem: Omit<CartItem, 'id'>): Promise<CartState> {
    const items = readStoredItems();
    const existingIndex = items.findIndex(
      (item) =>
        item.productId === newItem.productId &&
        item.size === newItem.size &&
        item.colour === newItem.colour
    );

    if (existingIndex >= 0) {
      items[existingIndex] = {
        ...items[existingIndex],
        quantity: items[existingIndex].quantity + newItem.quantity,
      };
    } else {
      items.push({
        ...newItem,
        id: `${newItem.productId}-${newItem.size}-${newItem.colour}-${Date.now()}`,
      });
    }

    writeStoredItems(items);
    return computeCartState(items);
  },

  async addManyToCart(newItems: Omit<CartItem, 'id'>[]): Promise<CartState> {
    let state = await this.getCart();
    for (const item of newItems) {
      state = await this.addToCart(item);
    }
    return state;
  },

  async updateCartItem(cartItemId: string, quantity: number): Promise<CartState> {
    let items = readStoredItems();
    if (quantity <= 0) {
      items = items.filter((item) => item.id !== cartItemId);
    } else {
      items = items.map((item) =>
        item.id === cartItemId ? { ...item, quantity } : item
      );
    }
    writeStoredItems(items);
    return computeCartState(items);
  },

  async removeFromCart(cartItemId: string): Promise<CartState> {
    const items = readStoredItems().filter((item) => item.id !== cartItemId);
    writeStoredItems(items);
    return computeCartState(items);
  },

  async clearCart(): Promise<CartState> {
    writeStoredItems([]);
    return computeCartState([]);
  },
};
