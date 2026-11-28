import { collectionsData } from '../data/collections';
import type { Collection } from '../types';

export const collectionService = {
  async getCollections(): Promise<Collection[]> {
    return collectionsData
      .filter((c) => c.active)
      .sort((a, b) => a.displayOrder - b.displayOrder);
  },

  async getFeaturedEdits(): Promise<Collection[]> {
    return collectionsData
      .filter((c) => c.active && c.isFeaturedEdit)
      .sort((a, b) => a.displayOrder - b.displayOrder);
  },

  async getCollectionBySlug(slug: string): Promise<Collection | null> {
    return collectionsData.find((c) => c.active && c.slug === slug) ?? null;
  },

  async searchCollections(query: string): Promise<Collection[]> {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return collectionsData.filter(
      (c) =>
        c.active &&
        (c.name.toLowerCase().includes(q) ||
          c.subtitle.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q))
    );
  },
};
