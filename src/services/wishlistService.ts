const WISHLIST_STORAGE_KEY = 'vayra_demo_wishlist_v1';

function readIds(): string[] {
  try {
    const raw = localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeIds(ids: string[]): void {
  try {
    localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // Ignore storage quota issues
  }
}

export const wishlistService = {
  async getWishlist(): Promise<string[]> {
    return readIds();
  },

  async addToWishlist(productId: string): Promise<string[]> {
    const current = readIds();
    if (!current.includes(productId)) {
      const updated = [productId, ...current];
      writeIds(updated);
      return updated;
    }
    return current;
  },

  async removeFromWishlist(productId: string): Promise<string[]> {
    const updated = readIds().filter((id) => id !== productId);
    writeIds(updated);
    return updated;
  },

  async toggleWishlist(productId: string): Promise<{ ids: string[]; added: boolean }> {
    const current = readIds();
    if (current.includes(productId)) {
      const updated = current.filter((id) => id !== productId);
      writeIds(updated);
      return { ids: updated, added: false };
    }
    const updated = [productId, ...current];
    writeIds(updated);
    return { ids: updated, added: true };
  },
};
