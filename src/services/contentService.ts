import {
  demoTestimonialsData,
  faqsData,
  fashionReelsData,
  heroBannerData,
  journalArticlesData,
  lookbookEntriesData,
  occasionsData,
  signatureLooksData,
} from '../data/looksAndCampaigns';
import { siteSettingsData } from '../data/siteSettings';
import type {
  Banner,
  FAQItem,
  FashionReel,
  JournalArticle,
  LookbookEntry,
  OccasionItem,
  SignatureLook,
  Testimonial,
} from '../types';

export const contentService = {
  async getBanners(): Promise<Banner[]> {
    return [heroBannerData].filter((b) => b.published);
  },

  async getHeroBanner(): Promise<Banner> {
    return heroBannerData;
  },

  async getOccasions(): Promise<OccasionItem[]> {
    return [...occasionsData].sort((a, b) => a.displayOrder - b.displayOrder);
  },

  async getSignatureLooks(): Promise<SignatureLook[]> {
    return [...signatureLooksData].sort((a, b) => a.displayOrder - b.displayOrder);
  },

  async getCampaigns(): Promise<FashionReel[]> {
    return fashionReelsData
      .filter((r) => r.published)
      .sort((a, b) => a.displayOrder - b.displayOrder);
  },

  async getLookbooks(): Promise<LookbookEntry[]> {
    return lookbookEntriesData
      .filter((l) => l.published)
      .sort((a, b) => a.displayOrder - b.displayOrder);
  },

  async getJournalArticles(): Promise<JournalArticle[]> {
    return journalArticlesData
      .filter((a) => a.published)
      .sort((a, b) => a.displayOrder - b.displayOrder);
  },

  async getJournalArticleBySlug(slug: string): Promise<JournalArticle | null> {
    return journalArticlesData.find((a) => a.published && a.slug === slug) ?? null;
  },

  async getFAQs(): Promise<FAQItem[]> {
    return faqsData;
  },

  async getDemoTestimonials(): Promise<Testimonial[]> {
    return demoTestimonialsData;
  },

  async getSiteSettings() {
    return siteSettingsData;
  },
};
