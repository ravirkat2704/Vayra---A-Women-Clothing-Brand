export type CurrencyCode = 'INR';

export type ProductType =
  | 'ethnic'
  | 'western'
  | 'fusion'
  | 'occasion'
  | 'everyday'
  | 'accessories';

export type AvailabilityStatus = 'in_stock' | 'low_stock' | 'out_of_stock' | 'made_to_order';

export type StandardSize = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL' | 'Free Size';

export interface ProductImage {
  id: string;
  url: string;
  alt: string;
  view: 'front' | 'back' | 'detail' | 'editorial';
  displayOrder: number;
}

export interface ColourOption {
  name: string;
  hex: string;
  imageIndex?: number;
}

export interface SizeOption {
  size: StandardSize;
  available: boolean;
  stockNote?: string;
}

export interface ProductVariant {
  id: string;
  productId: string;
  sku: string;
  size: StandardSize;
  colour: string;
  priceAdjustment: number;
  stockQuantity: number;
  availability: AvailabilityStatus;
  image?: string;
}

export interface ProductSpecifications {
  blouseIncluded?: boolean;
  sareeLength?: string;
  dupattaIncluded?: boolean;
  sleeveType?: string;
  neckline?: string;
  closure?: string;
  lining?: string;
  dimensions?: string;
  craftTechnique?: string;
  weight?: string;
}

export interface Product {
  id: string;
  sku: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  categoryId: string;
  subcategoryId: string;
  collectionIds: string[];
  productType: ProductType;
  images: ProductImage[];
  colourVariants: ColourOption[];
  sizeVariants: SizeOption[];
  variants: ProductVariant[];
  fabric: string;
  pattern: string;
  fit: string;
  occasion: string[];
  careInstructions: string;
  price: number;
  compareAtPrice?: number;
  currency: CurrencyCode;
  featured: boolean;
  newArrival: boolean;
  bestOfVayra?: boolean;
  published: boolean;
  availability: AvailabilityStatus;
  inventoryTracking: boolean;
  displayOrder: number;
  specifications?: ProductSpecifications;
  relatedProductIds?: string[];
  completeTheLookIds?: string[];
  createdAt: string;
  updatedAt: string;
}

export type SortOption =
  | 'featured'
  | 'newest'
  | 'price_asc'
  | 'price_desc'
  | 'demo_popular';

export interface ProductFilterParams {
  categorySlug?: string;
  subcategorySlug?: string;
  collectionSlug?: string;
  search?: string;
  sizes?: StandardSize[];
  colours?: string[];
  fabrics?: string[];
  occasions?: string[];
  productTypes?: ProductType[];
  priceRange?: [number, number];
  inStockOnly?: boolean;
  discountedOnly?: boolean;
  sortBy?: SortOption;
}
