import { siteConfig } from '../config/siteConfig';

export function formatINR(amount: number): string {
  return new Intl.NumberFormat(siteConfig.localization.locale, {
    style: 'currency',
    currency: siteConfig.localization.currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function calculateDiscountPercent(price: number, compareAtPrice?: number): number {
  if (!compareAtPrice || compareAtPrice <= price) return 0;
  return Math.round(((compareAtPrice - price) / compareAtPrice) * 100);
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
