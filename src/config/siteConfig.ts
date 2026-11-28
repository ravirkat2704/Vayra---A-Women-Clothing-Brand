export interface NavLinkConfig {
  label: string;
  href: string;
  featured?: boolean;
}

export interface SiteConfig {
  brand: {
    name: string;
    tagline: string;
    developedBy: string;
    logoMarkPath: string;
    shortDescription: string;
    foundedYear: string;
    isDemo: true;
    demoBannerText: string;
  };
  contact: {
    email: string;
    conciergeEmail: string;
    phone: string;
    whatsappDisplay: string;
    whatsappNumber: string;
    addressLine1: string;
    addressLine2: string;
    city: string;
    country: string;
    businessHours: string;
  };
  social: {
    instagram: string;
    pinterest: string;
    youtube: string;
  };
  localization: {
    currency: 'INR';
    currencySymbol: '₹';
    locale: 'en-IN';
    language: 'en';
  };
  theme: {
    burgundy: '#54202C';
    gold: '#B18A55';
    ivory: '#F7F3ED';
    white: '#FFFFFF';
    charcoal: '#242122';
    mutedRose: '#C8A7A0';
    warmBeige: '#DCCDBB';
  };
  navigation: {
    primary: NavLinkConfig[];
    footerCustomerService: NavLinkConfig[];
    footerCategories: NavLinkConfig[];
    footerBrand: NavLinkConfig[];
    footerLegal: NavLinkConfig[];
  };
  seo: {
    defaultTitle: string;
    titleTemplate: string;
    defaultDescription: string;
    siteUrl: string;
  };
  stage2Architecture: {
    apiBaseUrlEnvKey: string;
    plannedStack: {
      frontend: string;
      styling: string;
      backend: string;
      database: string;
      orm: string;
      mediaStorage: string;
      payments: string;
    };
  };
}

/**
 * Central Brand & Business Configuration (Fictional Demonstration Data).
 * Designed to be replaced cleanly by client settings or fetched from Stage 2 CMS.
 */
export const siteConfig: SiteConfig = {
  brand: {
    name: 'VAYRA',
    tagline: 'The Art of Dressing.',
    developedBy: 'ShristiCodex',
    logoMarkPath: '/icons/vayra-mark.svg',
    shortDescription:
      'A contemporary Indian luxury fashion destination curating timeless ethnic weaves, sculptural western tailoring, fluid fusion silhouettes, and everyday elegance.',
    foundedYear: '2026',
    isDemo: true,
    demoBannerText:
      'Frontend Demonstration Storefront by ShristiCodex — Fictional brand data & local demo checkout only.',
  },
  contact: {
    email: 'atelier@vayrafashion.demo',
    conciergeEmail: 'concierge@vayrafashion.demo',
    phone: '+91 22 4890 7120 (Demo)',
    whatsappDisplay: '+91 98200 00140 (Demo)',
    whatsappNumber: '919820000140',
    addressLine1: '14, Heritage Courtyard, Kala Ghoda',
    addressLine2: 'Fort, Mumbai 400001 (Fictional Demo Atelier)',
    city: 'Mumbai',
    country: 'India',
    businessHours: 'Tuesday – Sunday, 11:00 AM – 8:00 PM IST',
  },
  social: {
    instagram: 'https://instagram.com/vayra.fashion.demo',
    pinterest: 'https://pinterest.com/vayrafashiondemo',
    youtube: 'https://youtube.com/@vayrafashiondemo',
  },
  localization: {
    currency: 'INR',
    currencySymbol: '₹',
    locale: 'en-IN',
    language: 'en',
  },
  theme: {
    burgundy: '#54202C',
    gold: '#B18A55',
    ivory: '#F7F3ED',
    white: '#FFFFFF',
    charcoal: '#242122',
    mutedRose: '#C8A7A0',
    warmBeige: '#DCCDBB',
  },
  navigation: {
    primary: [
      { label: 'New Arrivals', href: '/collections/new-arrivals', featured: true },
      { label: 'Ethnic Wear', href: '/shop?category=indian-ethnic-wear' },
      { label: 'Western Wear', href: '/shop?category=western-wear' },
      { label: 'Collections', href: '/collections' },
      { label: 'Lookbook', href: '/lookbook' },
    ],
    footerCustomerService: [
      { label: 'Contact Atelier', href: '/contact' },
      { label: 'Size & Fit Guide', href: '/size-guide' },
      { label: 'Frequently Asked Questions', href: '/faq' },
      { label: 'Demo Checkout Experience', href: '/checkout' },
    ],
    footerCategories: [
      { label: 'Indian Ethnic Wear', href: '/shop?category=indian-ethnic-wear' },
      { label: 'Western Wear', href: '/shop?category=western-wear' },
      { label: 'Fusion Wear', href: '/shop?category=fusion-wear' },
      { label: 'Occasion Wear', href: '/shop?category=occasion-wear' },
      { label: 'Everyday & Comfort', href: '/shop?category=everyday-comfort-wear' },
      { label: 'Accessories', href: '/shop?category=accessories' },
    ],
    footerBrand: [
      { label: 'About VAYRA', href: '/about' },
      { label: 'The VAYRA Journal', href: '/journal' },
      { label: 'Lookbook Stories', href: '/lookbook' },
      { label: 'Curated Collections', href: '/collections' },
    ],
    footerLegal: [
      { label: 'Shipping Policy (Sample)', href: '/policies/shipping' },
      { label: 'Return & Exchange (Sample)', href: '/policies/returns' },
      { label: 'Privacy Policy (Sample)', href: '/policies/privacy' },
      { label: 'Terms & Conditions (Sample)', href: '/policies/terms' },
    ],
  },
  seo: {
    defaultTitle: 'VAYRA — The Art of Dressing | Multi-Category Women’s Fashion',
    titleTemplate: '%s | VAYRA — The Art of Dressing',
    defaultDescription:
      'Explore VAYRA: Indian ethnic couture, contemporary western tailoring, Indo-Western fusion, occasion ensembles, everyday wear, and curated accessories.',
    siteUrl: 'https://vayrafashion.demo',
  },
  stage2Architecture: {
    apiBaseUrlEnvKey: 'VITE_API_BASE_URL',
    plannedStack: {
      frontend: 'React + Vite + TypeScript',
      styling: 'Tailwind CSS',
      backend: 'Node.js + Express',
      database: 'PostgreSQL',
      orm: 'Prisma',
      mediaStorage: 'Cloudinary / S3-compatible Object Storage',
      payments: 'Razorpay (Server-Verified Webhooks)',
    },
  },
};
