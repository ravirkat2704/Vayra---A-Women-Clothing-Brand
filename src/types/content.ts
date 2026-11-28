export interface Banner {
  id: string;
  key: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  ctaPrimaryLabel: string;
  ctaPrimaryHref: string;
  ctaSecondaryLabel?: string;
  ctaSecondaryHref?: string;
  published: boolean;
}

export interface OccasionItem {
  id: string;
  title: string;
  slug: string;
  subtitle: string;
  description: string;
  image: string;
  filterOccasion: string;
  displayOrder: number;
}

export interface LookPiece {
  role: string;
  productId?: string;
  fallbackTitle: string;
  fallbackPrice?: number;
  image?: string;
  availableInDemo: boolean;
}

export interface SignatureLook {
  id: string;
  title: string;
  subtitle: string;
  occasionTag: string;
  heroImage: string;
  stylingNotes: string;
  pieces: LookPiece[];
  displayOrder: number;
}

export interface FashionReel {
  id: string;
  campaignNumber: string;
  title: string;
  collectionName: string;
  locationLabel: string;
  duration: string;
  posterImage: string;
  outfitDetails: string;
  linkedCollectionSlug: string;
  published: boolean;
  displayOrder: number;
}

export interface LookbookEntry {
  id: string;
  title: string;
  season: string;
  story: string;
  editorialQuote: string;
  image: string;
  featuredProductIds: string[];
  published: boolean;
  displayOrder: number;
}

export interface JournalArticle {
  id: string;
  slug: string;
  title: string;
  category: string;
  readingTime: string;
  publishedAt: string;
  author: string;
  coverImage: string;
  excerpt: string;
  content: string[];
  relatedCollectionSlug?: string;
  published: boolean;
  displayOrder: number;
}

export interface FAQItem {
  id: string;
  category: 'Orders & Demo' | 'Sizing & Fit' | 'Fabrics & Care' | 'Future Production';
  question: string;
  answer: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  authorName: string;
  city: string;
  contextLabel: string;
  isDemoSample: true;
}
