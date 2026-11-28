export interface Collection {
  id: string;
  name: string;
  subtitle: string;
  slug: string;
  description: string;
  editorialNote: string;
  bannerImage: string;
  cardImage: string;
  productIds: string[];
  active: boolean;
  isFeaturedEdit?: boolean;
  season?: string;
  displayOrder: number;
}
