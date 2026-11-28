export interface Category {
  id: string;
  name: string;
  slug: string;
  parentId: string | null;
  description: string;
  image: string;
  active: boolean;
  displayOrder: number;
  featuredInNav?: boolean;
}
