import { categoriesData } from '../data/categories';
import { collectionsData } from '../data/collections';
import { productsData } from '../data/products';
import type { Product, ProductFilterParams, ProductType, StandardSize } from '../types';

export interface FacetMetadata {
  availableSizes: StandardSize[];
  availableColours: { name: string; hex: string }[];
  availableFabrics: string[];
  availableOccasions: string[];
  availableTypes: ProductType[];
  minPrice: number;
  maxPrice: number;
  hasDiscountedItems: boolean;
}

const publishedProducts = (): Product[] =>
  productsData
    .filter((p) => p.published)
    .sort((a, b) => a.displayOrder - b.displayOrder);

/**
 * Product Service (Stage 1: Local structured catalog; Stage 2: REST API /api/products)
 */
export const productService = {
  async getProducts(filters?: ProductFilterParams): Promise<Product[]> {
    let list = [...publishedProducts()];

    if (filters?.categorySlug) {
      const cat = categoriesData.find((c) => c.slug === filters.categorySlug);
      if (cat) {
        if (cat.parentId === null) {
          // Include products matching parent categoryId or any child subcategoryId or occasion tag
          const childIds = categoriesData
            .filter((c) => c.parentId === cat.id)
            .map((c) => c.id);
          list = list.filter(
            (p) =>
              p.categoryId === cat.id ||
              childIds.includes(p.subcategoryId) ||
              (cat.slug === 'indian-ethnic-wear' && p.productType === 'ethnic') ||
              (cat.slug === 'western-wear' && p.productType === 'western') ||
              (cat.slug === 'fusion-wear' && p.productType === 'fusion') ||
              (cat.slug === 'occasion-wear' &&
                (p.productType === 'occasion' ||
                  p.occasion.some((o) =>
                    ['Wedding', 'Festive', 'Reception', 'Engagement', 'Party & Cocktail'].includes(o)
                  ))) ||
              (cat.slug === 'everyday-comfort-wear' && p.productType === 'everyday') ||
              (cat.slug === 'accessories' && p.productType === 'accessories')
          );
        } else {
          list = list.filter((p) => p.subcategoryId === cat.id);
        }
      }
    }

    if (filters?.subcategorySlug) {
      const sub = categoriesData.find((c) => c.slug === filters.subcategorySlug);
      if (sub) {
        list = list.filter((p) => p.subcategoryId === sub.id);
      }
    }

    if (filters?.collectionSlug) {
      const col = collectionsData.find((c) => c.slug === filters.collectionSlug);
      if (col) {
        list = list.filter(
          (p) => p.collectionIds.includes(col.id) || col.productIds.includes(p.id)
        );
      }
    }

    if (filters?.search && filters.search.trim().length > 0) {
      const q = filters.search.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.fabric.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.productType.toLowerCase().includes(q) ||
          p.occasion.some((o) => o.toLowerCase().includes(q))
      );
    }

    if (filters?.sizes && filters.sizes.length > 0) {
      list = list.filter((p) =>
        p.sizeVariants.some((sv) => sv.available && filters.sizes!.includes(sv.size))
      );
    }

    if (filters?.colours && filters.colours.length > 0) {
      list = list.filter((p) =>
        p.colourVariants.some((cv) => filters.colours!.includes(cv.name))
      );
    }

    if (filters?.fabrics && filters.fabrics.length > 0) {
      list = list.filter((p) => filters.fabrics!.includes(p.fabric));
    }

    if (filters?.occasions && filters.occasions.length > 0) {
      list = list.filter((p) =>
        p.occasion.some((occ) => filters.occasions!.includes(occ))
      );
    }

    if (filters?.productTypes && filters.productTypes.length > 0) {
      list = list.filter((p) => filters.productTypes!.includes(p.productType));
    }

    if (filters?.priceRange) {
      const [min, max] = filters.priceRange;
      list = list.filter((p) => p.price >= min && p.price <= max);
    }

    if (filters?.inStockOnly) {
      list = list.filter((p) => p.availability !== 'out_of_stock');
    }

    if (filters?.discountedOnly) {
      list = list.filter((p) => Boolean(p.compareAtPrice && p.compareAtPrice > p.price));
    }

    // Sorting
    switch (filters?.sortBy) {
      case 'newest':
        list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
      case 'price_asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price_desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'demo_popular':
        list.sort((a, b) => Number(Boolean(b.bestOfVayra)) - Number(Boolean(a.bestOfVayra)));
        break;
      case 'featured':
      default:
        list.sort((a, b) => Number(b.featured) - Number(a.featured) || a.displayOrder - b.displayOrder);
        break;
    }

    return list;
  },

  async getProductBySlug(slug: string): Promise<Product | null> {
    return publishedProducts().find((p) => p.slug === slug) ?? null;
  },

  async getProductById(id: string): Promise<Product | null> {
    return publishedProducts().find((p) => p.id === id) ?? null;
  },

  async getProductsByIds(ids: string[]): Promise<Product[]> {
    const map = new Map(publishedProducts().map((p) => [p.id, p]));
    return ids.map((id) => map.get(id)).filter((p): p is Product => Boolean(p));
  },

  async getProductsByCategory(categorySlug: string): Promise<Product[]> {
    return this.getProducts({ categorySlug });
  },

  async searchProducts(query: string): Promise<Product[]> {
    return this.getProducts({ search: query });
  },

  async getFeaturedProducts(): Promise<Product[]> {
    return publishedProducts().filter((p) => p.featured);
  },

  async getNewArrivals(): Promise<Product[]> {
    return publishedProducts().filter((p) => p.newArrival);
  },

  /**
   * Computes data-driven filter options relevant to the currently scoped product pool,
   * ensuring irrelevant filters are never shown for a category.
   */
  async getFacetMetadata(scopedProducts?: Product[]): Promise<FacetMetadata> {
    const pool = scopedProducts && scopedProducts.length > 0 ? scopedProducts : publishedProducts();

    const sizeOrder: StandardSize[] = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Free Size'];
    const sizeSet = new Set<StandardSize>();
    const colourMap = new Map<string, string>();
    const fabricSet = new Set<string>();
    const occasionSet = new Set<string>();
    const typeSet = new Set<ProductType>();

    let minPrice = Infinity;
    let maxPrice = 0;
    let hasDiscountedItems = false;

    for (const p of pool) {
      p.sizeVariants.forEach((sv) => {
        if (sv.available) sizeSet.add(sv.size);
      });
      p.colourVariants.forEach((cv) => colourMap.set(cv.name, cv.hex));
      fabricSet.add(p.fabric);
      p.occasion.forEach((o) => occasionSet.add(o));
      typeSet.add(p.productType);
      if (p.price < minPrice) minPrice = p.price;
      if (p.price > maxPrice) maxPrice = p.price;
      if (p.compareAtPrice && p.compareAtPrice > p.price) hasDiscountedItems = true;
    }

    return {
      availableSizes: sizeOrder.filter((s) => sizeSet.has(s)),
      availableColours: Array.from(colourMap.entries()).map(([name, hex]) => ({ name, hex })),
      availableFabrics: Array.from(fabricSet).sort(),
      availableOccasions: Array.from(occasionSet).sort(),
      availableTypes: Array.from(typeSet),
      minPrice: minPrice === Infinity ? 0 : minPrice,
      maxPrice: maxPrice === 0 ? 50000 : maxPrice,
      hasDiscountedItems,
    };
  },
};
