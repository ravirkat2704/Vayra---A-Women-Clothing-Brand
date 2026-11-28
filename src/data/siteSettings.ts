import { siteConfig } from '../config/siteConfig';

export const siteSettingsData = {
  tickerItems: [
    'VAYRA — THE ART OF DRESSING',
    'INDIAN ETHNIC COUTURE',
    'ARCHITECTURAL WESTERN TAILORING',
    'BORDERLESS FUSION CAPSULES',
    'EVERYDAY ORGANIC LINENS',
    'STAGE 1 FRONTEND DEMONSTRATION BY SHRISTICODEX',
  ],
  atelierValues: [
    {
      number: '01',
      title: 'Multi-Category Cohesion',
      description:
        'A singular editorial eye spanning handloom sarees, tailored blazers, pre-draped saree gowns, and relaxed cotton-linen everyday sets.',
    },
    {
      number: '02',
      title: 'Considered Craft & Drape',
      description:
        'Natural mulberry silks, Chanderi weaves, cupro-satin, and breathable European-Indian linen blends engineered for climate and posture.',
    },
    {
      number: '03',
      title: 'Stage 2 Commerce-Ready',
      description:
        'Architected with clean data models, variant inventory schemas, and async service boundaries ready for production Node.js + PostgreSQL integration.',
    },
  ],
  fashionFilm: {
    title: 'Fashion in Every Frame.',
    subtitle: 'Autumn / Winter 2026 — A Visual Study in Movement & Silhouette',
    caption:
      'An editorial showcase crafted with synchronized canvas film motion & ambient Web Audio resonance (Demo Interactive Viewer — no unauthorized external campaign footage).',
    leftLifestyleImage: '/images/western-maxi-ivory.jpg',
    rightLifestyleImage: '/images/ethnic-saree-burgundy.jpg',
    posterImage: '/images/hero-campaign.jpg',
    frames: [
      {
        image: '/images/hero-campaign.jpg',
        chapter: 'ACT I — KALA GHODA ATELIER',
        caption: 'Tailored burgundy silk-wool meets antique gold organza',
      },
      {
        image: '/images/ethnic-saree-burgundy.jpg',
        chapter: 'ACT II — WOVEN HERITAGE',
        caption: 'Pure Katan mulberry silk in sunlit sandstone arches',
      },
      {
        image: '/images/western-maxi-ivory.jpg',
        chapter: 'ACT III — GALLERY COLUMN',
        caption: 'Bias-cut champagne satin tailored for effortless poise',
      },
      {
        image: '/images/fusion-cape-coord.jpg',
        chapter: 'ACT IV — BORDERLESS CRAFT',
        caption: 'Embroidered waistcoats & sheer organza capes at dusk',
      },
    ],
  },
  sizeGuideChart: {
    disclaimer:
      'Illustrative Sample Size Chart (Demonstration Only). In Stage 2 production, garment-specific charts are managed per category in the Admin CMS.',
    units: ['INCHES', 'CM'] as const,
    rows: [
      { size: 'XS', uk: '6', bustIn: '32"', waistIn: '25"', hipIn: '35"', bustCm: '81 cm', waistCm: '64 cm', hipCm: '89 cm' },
      { size: 'S', uk: '8', bustIn: '34"', waistIn: '27"', hipIn: '37"', bustCm: '86 cm', waistCm: '69 cm', hipCm: '94 cm' },
      { size: 'M', uk: '10', bustIn: '36"', waistIn: '29"', hipIn: '39"', bustCm: '91 cm', waistCm: '74 cm', hipCm: '99 cm' },
      { size: 'L', uk: '12', bustIn: '38"', waistIn: '31"', hipIn: '41"', bustCm: '97 cm', waistCm: '79 cm', hipCm: '104 cm' },
      { size: 'XL', uk: '14', bustIn: '40.5"', waistIn: '33.5"', hipIn: '43.5"', bustCm: '103 cm', waistCm: '85 cm', hipCm: '110 cm' },
      { size: 'XXL', uk: '16', bustIn: '43"', waistIn: '36"', hipIn: '46"', bustCm: '109 cm', waistCm: '91 cm', hipCm: '117 cm' },
    ],
  },
  samplePolicies: {
    notice: `Sample Policy Content (Demonstration Only) — Prepared by ${siteConfig.brand.developedBy} for ${siteConfig.brand.name}. Requires client legal review and approval prior to Stage 2 production launch.`,
  },
};
