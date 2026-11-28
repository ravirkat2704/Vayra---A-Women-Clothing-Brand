import { categoriesData } from '../data/categories';
import type { Category } from '../types';

export const categoryService = {
  async getCategories(): Promise<Category[]> {
    return categoriesData
      .filter((c) => c.active)
      .sort((a, b) => a.displayOrder - b.displayOrder);
  },

  async getTopLevelCategories(): Promise<Category[]> {
    return categoriesData
      .filter((c) => c.active && c.parentId === null)
      .sort((a, b) => a.displayOrder - b.displayOrder);
  },

  async getSubcategories(parentId: string): Promise<Category[]> {
    return categoriesData
      .filter((c) => c.active && c.parentId === parentId)
      .sort((a, b) => a.displayOrder - b.displayOrder);
  },

  async getCategoryBySlug(slug: string): Promise<Category | null> {
    return categoriesData.find((c) => c.active && c.slug === slug) ?? null;
  },

  async searchCategories(query: string): Promise<Category[]> {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return categoriesData.filter(
      (c) =>
        c.active &&
        (c.name.toLowerCase().includes(q) || c.description.toLowerCase().includes(q))
    );
  },
};
