import type {
  Banner,
  FashionReel,
  FAQItem,
  JournalArticle,
  LookbookEntry,
  OccasionItem,
  SignatureLook,
  Testimonial,
} from '../types';

export const heroBannerData: Banner = {
  id: 'banner-hero-01',
  key: 'homepage_hero',
  eyebrow: 'AUTUMN / WINTER CAPSULE 2026',
  title: 'Style That Speaks Without Words.',
  subtitle:
    'Discover a world of timeless Indian elegance, modern silhouettes and everyday expressions of style.',
  image: '/images/hero-campaign.jpg',
  ctaPrimaryLabel: 'Explore Collections',
  ctaPrimaryHref: '/collections',
  ctaSecondaryLabel: 'Discover the Edit',
  ctaSecondaryHref: '/shop',
  published: true,
};

export const occasionsData: OccasionItem[] = [
  {
    id: 'occ-everyday',
    title: 'Everyday Elegance',
    slug: 'everyday-elegance',
    subtitle: 'Sunlit Mornings',
    description: 'Breathable cotton-linen kurta sets and airy daywear designed with quiet luxury.',
    image: '/images/everyday-kurta-beige.jpg',
    filterOccasion: 'Everyday',
    displayOrder: 1,
  },
  {
    id: 'occ-office',
    title: 'Office to Evening',
    slug: 'office-to-evening',
    subtitle: 'Sharp Tailoring',
    description: 'Double-breasted blazers, sand waistcoat co-ords, and pleated satin transitions.',
    image: '/images/western-blazer-charcoal.jpg',
    filterOccasion: 'Work & Studio',
    displayOrder: 2,
  },
  {
    id: 'occ-wedding',
    title: 'Wedding Celebrations',
    slug: 'wedding-celebrations',
    subtitle: 'Heirloom Grace',
    description: 'Handwoven Katan sarees, dusty-rose silk lehengas, and bespoke ceremonial drapes.',
    image: '/images/ethnic-lehenga-rose.jpg',
    filterOccasion: 'Wedding',
    displayOrder: 3,
  },
  {
    id: 'occ-festive',
    title: 'Festive Moments',
    slug: 'festive-moments',
    subtitle: 'Golden Hour',
    description: 'Champagne Chanderi shararas and luminous ivory Anarkalis crafted for celebration.',
    image: '/images/ethnic-sharara-champagne.jpg',
    filterOccasion: 'Festive',
    displayOrder: 4,
  },
  {
    id: 'occ-party',
    title: 'Party Nights',
    slug: 'party-nights',
    subtitle: 'After Dusk',
    description: 'Pre-draped cocktail saree gowns, wine pleated midis, and sculpted satin columns.',
    image: '/images/fusion-saree-gown-rose.jpg',
    filterOccasion: 'Party & Cocktail',
    displayOrder: 5,
  },
  {
    id: 'occ-weekend',
    title: 'Weekend Stories',
    slug: 'weekend-stories',
    subtitle: 'Effortless Escape',
    description: 'Tiered cotton skirts, coastal wrap dresses, and breezy pleated jumpsuits.',
    image: '/images/western-shirt-skirt.jpg',
    filterOccasion: 'Weekend & Travel',
    displayOrder: 6,
  },
];

export const signatureLooksData: SignatureLook[] = [
  {
    id: 'look-1',
    title: 'The Kala Ghoda Atelier Look',
    subtitle: 'Sculptural Power & Heritage Drape',
    occasionTag: 'Gallery Opening / Cocktail',
    heroImage: '/images/hero-campaign.jpg',
    stylingNotes:
      'Pair VAYRA’s tailored burgundy wool-silk blazer and pleated trousers with an antique gold-bordered organza stole draped asymmetrically over one shoulder.',
    displayOrder: 1,
    pieces: [
      {
        role: 'Main Tailored Suit',
        productId: 'prod-15',
        fallbackTitle: 'Burgundy Sculpted Blazer & Trouser Ensemble',
        availableInDemo: true,
      },
      {
        role: 'Outer Layer / Stole',
        productId: 'prod-19',
        fallbackTitle: 'Kala Ghoda Gold-Bordered Organza & Silk Stole',
        availableInDemo: true,
      },
      {
        role: 'Evening Clutch',
        productId: 'prod-18',
        fallbackTitle: 'Zardozi Velvet Potli & Filigree Set',
        availableInDemo: true,
      },
      {
        role: 'Footwear Pairing (Styling Note)',
        fallbackTitle: 'Pointed Champagne Satin Slingbacks (Stylist Archive)',
        fallbackPrice: 6400,
        availableInDemo: false,
      },
    ],
  },
  {
    id: 'look-2',
    title: 'The Jaipur Courtyard Soirée',
    subtitle: 'Borderless Indo-Western Craft',
    occasionTag: 'Mehendi / Daytime Celebration',
    heroImage: '/images/fusion-cape-coord.jpg',
    stylingNotes:
      'Layer the hand-embroidered sand waistcoat over fluid ivory pleated palazzos and anchor the silhouette with sheer organza cape sleeves and beaded accent jewellery.',
    displayOrder: 2,
    pieces: [
      {
        role: 'Main Outfit (3-Piece Co-ord)',
        productId: 'prod-13',
        fallbackTitle: 'Zari-Embroidered Waistcoat, Palazzo & Organza Cape',
        availableInDemo: true,
      },
      {
        role: 'Jewellery Accent',
        productId: 'prod-20',
        fallbackTitle: 'Geometric Beaded Clutch & Gold Cuff Pairing',
        availableInDemo: true,
      },
      {
        role: 'Outer Drape Option',
        productId: 'prod-19',
        fallbackTitle: 'Ivory Woven Silk-Cashmere Stole',
        availableInDemo: true,
      },
    ],
  },
  {
    id: 'look-3',
    title: 'The Heritage Courtyard Saree',
    subtitle: 'Timeless Mulberry Silk',
    occasionTag: 'Wedding Reception / Festive',
    heroImage: '/images/ethnic-saree-burgundy.jpg',
    stylingNotes:
      'Let the rich antique gold zari border frame a sleeveless contemporary burgundy silk blouse. Keep accessories focused on heirloom jhumkas and a velvet potli.',
    displayOrder: 3,
    pieces: [
      {
        role: 'Main Saree & Unstitched Blouse',
        productId: 'prod-1',
        fallbackTitle: 'Meher Deep Burgundy Katan Silk Saree',
        availableInDemo: true,
      },
      {
        role: 'Evening Bag',
        productId: 'prod-18',
        fallbackTitle: 'Zardozi Velvet Potli & Filigree Set',
        availableInDemo: true,
      },
      {
        role: 'Bangles & Hair Pin (Styling Note)',
        fallbackTitle: 'Brushed Antique Gold Kada Pair (Stylist Archive)',
        fallbackPrice: 4200,
        availableInDemo: false,
      },
    ],
  },
  {
    id: 'look-4',
    title: 'The Travertine Gallery Column',
    subtitle: 'Minimalist Western Evening',
    occasionTag: 'Black-Tie / Art Gala',
    heroImage: '/images/western-maxi-ivory.jpg',
    stylingNotes:
      'Bias-cut champagne satin needs minimal accompaniment: a sculpted antique-gold cuff and a structured geometric clutch complete the clean architectural line.',
    displayOrder: 4,
    pieces: [
      {
        role: 'Main Dress',
        productId: 'prod-7',
        fallbackTitle: 'Aurelia Champagne Draped Satin Column Maxi',
        availableInDemo: true,
      },
      {
        role: 'Clutch & Bracelet',
        productId: 'prod-20',
        fallbackTitle: 'Geometric Beaded Clutch & Gold Cuff Pairing',
        availableInDemo: true,
      },
      {
        role: 'Evening Wrap',
        productId: 'prod-19',
        fallbackTitle: 'Ivory Woven Silk-Cashmere Stole',
        availableInDemo: true,
      },
    ],
  },
];

export const fashionReelsData: FashionReel[] = [
  {
    id: 'reel-01',
    campaignNumber: 'CAMPAIGN 01',
    title: 'Draped in Dawn',
    collectionName: 'The Fusion Edit',
    locationLabel: 'Kala Ghoda Studio, Mumbai',
    duration: '00:42',
    posterImage: '/images/hero-campaign.jpg',
    outfitDetails: 'Burgundy Wool-Silk Blazer + Antique Gold Organza Stole',
    linkedCollectionSlug: 'the-fusion-edit',
    published: true,
    displayOrder: 1,
  },
  {
    id: 'reel-02',
    campaignNumber: 'CAMPAIGN 02',
    title: 'Woven Courtyard',
    collectionName: 'The Ethnic Edit',
    locationLabel: 'Amber Sandstone Pavilion',
    duration: '00:55',
    posterImage: '/images/ethnic-saree-burgundy.jpg',
    outfitDetails: 'Meher Katan Silk Saree with Contemporary Sleeveless Blouse',
    linkedCollectionSlug: 'the-ethnic-edit',
    published: true,
    displayOrder: 2,
  },
  {
    id: 'reel-03',
    campaignNumber: 'CAMPAIGN 03',
    title: 'Liquid Column',
    collectionName: 'The Western Edit',
    locationLabel: 'Travertine Gallery',
    duration: '00:38',
    posterImage: '/images/western-maxi-ivory.jpg',
    outfitDetails: 'Aurelia Champagne Pleated Satin Column Maxi',
    linkedCollectionSlug: 'the-western-edit',
    published: true,
    displayOrder: 3,
  },
  {
    id: 'reel-04',
    campaignNumber: 'CAMPAIGN 04',
    title: 'Golden Hour Colonnade',
    collectionName: 'The Occasion Edit',
    locationLabel: 'Heritage Arcade',
    duration: '00:48',
    posterImage: '/images/western-midi-burgundy.jpg',
    outfitDetails: 'Solstice Wine Chiffon Pleated Wrap Midi Dress',
    linkedCollectionSlug: 'the-occasion-edit',
    published: true,
    displayOrder: 4,
  },
  {
    id: 'reel-05',
    campaignNumber: 'CAMPAIGN 05',
    title: 'Sandstone Reverie',
    collectionName: 'The Fusion Edit',
    locationLabel: 'Jaipur Colonnade',
    duration: '00:51',
    posterImage: '/images/fusion-cape-coord.jpg',
    outfitDetails: 'Zari Cropped Waistcoat, Palazzo & Sheer Organza Cape',
    linkedCollectionSlug: 'the-fusion-edit',
    published: true,
    displayOrder: 5,
  },
];

export const lookbookEntriesData: LookbookEntry[] = [
  {
    id: 'lb-01',
    title: 'Chapter I — The Architectural Drape',
    season: 'Autumn / Winter 2026',
    story:
      'Exploring the dialogue between structured Savile-inspired suiting and weightless Indian organza weaves. Silhouettes move effortlessly from gallery openings to intimate soirées.',
    editorialQuote: 'When tailoring meets heritage loomwork, neither compromises its voice.',
    image: '/images/hero-campaign.jpg',
    featuredProductIds: ['prod-15', 'prod-19', 'prod-18'],
    published: true,
    displayOrder: 1,
  },
  {
    id: 'lb-02',
    title: 'Chapter II — Limestone & Loom',
    season: 'Festive Couture 2026',
    story:
      'Photographed in warm afternoon courtyard light, Chapter II celebrates deep burgundy mulberry silks, dusty-rose zari lehengas, and sunlit ivory Chanderi flares.',
    editorialQuote: 'Crafted to be worn softly, remembered vividly.',
    image: '/images/ethnic-lehenga-rose.jpg',
    featuredProductIds: ['prod-1', 'prod-2', 'prod-3', 'prod-4'],
    published: true,
    displayOrder: 2,
  },
  {
    id: 'lb-03',
    title: 'Chapter III — Clean Lines & Quiet Form',
    season: 'Contemporary Studio',
    story:
      'Sculpted champagne satin, charcoal crepe suiting, and sand-beige waistcoat co-ords prove that restraint is the purest expression of modern luxury.',
    editorialQuote: 'Precision in cut creates freedom in movement.',
    image: '/images/western-coord-sand.jpg',
    featuredProductIds: ['prod-7', 'prod-9', 'prod-11', 'prod-10'],
    published: true,
    displayOrder: 3,
  },
  {
    id: 'lb-04',
    title: 'Chapter IV — Dusk in Motion',
    season: 'Evening & Cocktail',
    story:
      'Pre-draped saree gowns and pleated wine chiffon silhouettes catch every breeze after sundown, bridged by antique gold embroidery and sculpted clutches.',
    editorialQuote: 'Dressing for celebration should feel as effortless as exhaling.',
    image: '/images/fusion-saree-gown-rose.jpg',
    featuredProductIds: ['prod-14', 'prod-8', 'prod-13', 'prod-20'],
    published: true,
    displayOrder: 4,
  },
];

export const journalArticlesData: JournalArticle[] = [
  {
    id: 'art-1',
    slug: 'how-to-style-a-saree-three-contemporary-ways',
    title: 'How to Style a Saree: Three Contemporary Approaches',
    category: 'Styling Guide',
    readingTime: '4 min read',
    publishedAt: '2026-11-10',
    author: 'Aarohi Sen — VAYRA Editorial Desk (Demo)',
    coverImage: '/images/ethnic-saree-burgundy.jpg',
    excerpt:
      'From pairing pure Katan silk with a structured tailored blazer to cinching an organza drape with a sleek leather belt, discover modern saree styling.',
    content: [
      'A saree has never been a static garment. Across regions and generations, its six yards have adapted to climate, posture, and personal expression. At VAYRA, we treat the saree as an open canvas for contemporary styling.',
      'First, reconsider the blouse. Replacing traditional cap sleeves with a clean high-neck sleeveless silk shell or a crisp tailored poplin shirt immediately shifts the silhouette toward gallery-ready minimalism.',
      'Second, embrace architectural layering. Draping a tonal wool-silk blazer over your left shoulder while letting the zari pallu fall cleanly beneath creates effortless warmth for winter receptions.',
      'Finally, edit your accessories deliberately: choose one sculptural focal point—such as filigree drop earrings or a velvet zardozi potli—and allow the handloom weave itself to speak.',
    ],
    relatedCollectionSlug: 'the-ethnic-edit',
    published: true,
    displayOrder: 1,
  },
  {
    id: 'art-2',
    slug: 'ethnic-meets-contemporary-the-art-of-fusion',
    title: 'Ethnic Meets Contemporary: The Architecture of Fusion Wear',
    category: 'Design Philosophy',
    readingTime: '5 min read',
    publishedAt: '2026-11-04',
    author: 'Meera Kapoor — Creative Direction (Demo)',
    coverImage: '/images/fusion-cape-coord.jpg',
    excerpt:
      'Why modern Indian wardrobes flourish in the space between hand-embroidered heritage craft and clean Western tailoring.',
    content: [
      'True fusion wear is never about pasting traditional motifs onto generic Western patterns. It begins by understanding how both traditions treat proportion, drape, and movement.',
      'In VAYRA’s Fusion Edit, pleated high-waisted trousers provide the crisp vertical line of European tailoring, while sheer scalloped organza capes and fine zari waistcoat embroidery introduce depth and tactility.',
      'The result is a three-piece wardrobe system where every element can be re-styled separately—wear the waistcoat with denim on Sunday, or pair the palazzo with a draped silk tunic for an evening sangeet.',
    ],
    relatedCollectionSlug: 'the-fusion-edit',
    published: true,
    displayOrder: 2,
  },
  {
    id: 'art-3',
    slug: 'building-a-versatile-multi-category-wardrobe',
    title: 'Building a Versatile Multi-Category Capsule Wardrobe',
    category: 'Wardrobe Curation',
    readingTime: '6 min read',
    publishedAt: '2026-10-26',
    author: 'Rhea Deshmukh — Atelier Stylist (Demo)',
    coverImage: '/images/western-coord-sand.jpg',
    excerpt:
      'Twelve intentional pieces spanning cotton-linen kurtas, tailored blazers, satin midis, and woven stoles that cover 90% of your calendar.',
    content: [
      'Modern dressing rarely stays within a single cultural lane. A single week can move from Monday studio presentations to Wednesday airport lounges and Saturday wedding festivities.',
      'Start with a harmonious tonal anchor: warm ivory, sand beige, charcoal, and deep burgundy. When your western blazers and Indian kurtas share a disciplined palette, pieces cross-pollinate naturally.',
      'Invest in breathable fabrics for everyday staples—organic cotton-linen sets and modal blends—while reserving raw silk, Chanderi, and bias-cut satin for milestone moments.',
    ],
    relatedCollectionSlug: 'the-contemporary-edit',
    published: true,
    displayOrder: 3,
  },
  {
    id: 'art-4',
    slug: 'festive-styling-guide-lightweight-luxury',
    title: 'The Festive Styling Guide: Luminous Silhouettes Without Weight',
    category: 'Festive Edit',
    readingTime: '4 min read',
    publishedAt: '2026-10-18',
    author: 'Aarohi Sen — VAYRA Editorial Desk (Demo)',
    coverImage: '/images/ethnic-sharara-champagne.jpg',
    excerpt:
      'How Chanderi silk shararas, muted rose lehengas, and pre-draped saree gowns deliver celebration-ready drama with all-night comfort.',
    content: [
      'Celebrations are meant to be danced through, not endured under ten kilograms of stiff brocade. Today’s festive dressing prioritizes movement, breathability, and intricate yet refined handwork.',
      'Champagne Chanderi shararas catch ambient lantern light with an understated metallic sheen, while muted dusty-rose raw silk lehengas offer a poetic alternative to saturated neons.',
      'Keep hair softly swept back and pair wide-flare silhouettes with a sheer organza dupatta pinned cleanly at one shoulder so your hands remain free.',
    ],
    relatedCollectionSlug: 'the-occasion-edit',
    published: true,
    displayOrder: 4,
  },
  {
    id: 'art-5',
    slug: 'colour-combinations-burgundy-ivory-antique-gold',
    title: 'Colour Studies: Deep Burgundy, Warm Ivory & Antique Gold',
    category: 'Colour & Craft',
    readingTime: '3 min read',
    publishedAt: '2026-10-09',
    author: 'VAYRA Design Studio (Demo)',
    coverImage: '/images/accessories-potli-stole.jpg',
    excerpt:
      'Inside the tonal palette that defines VAYRA’s signature warmth—bridging heritage richness with gallery minimalism.',
    content: [
      'Colour sets emotional temperature before a garment’s silhouette even registers. Our house palette balances deep wine burgundy (#54202C) against sunlit warm ivory (#F7F3ED) and brushed antique gold (#B18A55).',
      'Muted rose and warm beige soften transitions between high-contrast evening charcoal and daytime linens, ensuring every piece feels cohesive across seasons.',
      'Try pairing charcoal tailoring with an ivory silk camisole and antique-gold potli bag—or softening a wine chiffon midi with warm beige accessories.',
    ],
    relatedCollectionSlug: 'best-of-vayra',
    published: true,
    displayOrder: 5,
  },
  {
    id: 'art-6',
    slug: 'occasion-wear-inspiration-from-day-to-dusk',
    title: 'Occasion-Wear Inspiration: Dressing From Daylight to Dusk',
    category: 'Occasion Notes',
    readingTime: '4 min read',
    publishedAt: '2026-09-28',
    author: 'Meera Kapoor — Creative Direction (Demo)',
    coverImage: '/images/western-midi-burgundy.jpg',
    excerpt:
      'Choosing adaptable fabrics—like pleated chiffon, bias satin, and structured crepe—that transition effortlessly as sunlight fades.',
    content: [
      'Destination celebrations and outdoor receptions demand fabrics that flatter both crisp afternoon sun and warm evening lighting.',
      'Deep wine pleated chiffon midis and champagne satin column dresses offer fluid elegance without feeling overly formal before 6 PM—and come alive once candlelit dinners begin.',
      'Carry a woven silk-cashmere stole in your tote or potli for breezy terrace evenings.',
    ],
    relatedCollectionSlug: 'the-western-edit',
    published: true,
    displayOrder: 6,
  },
];

export const faqsData: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'Orders & Demo',
    question: 'Is VAYRA a live store where I can place a real order right now?',
    answer:
      'No. This is Stage 1 — a complete frontend demonstration built by ShristiCodex to showcase luxury multi-category fashion e-commerce UX and backend-ready architecture. Your shopping bag, wishlist, and recent searches persist locally in your browser, and the multi-step checkout ends with a clear demonstration confirmation without processing real payments or orders.',
  },
  {
    id: 'faq-2',
    category: 'Orders & Demo',
    question: 'Does VAYRA only sell sarees and bridal ethnic wear?',
    answer:
      'Not at all. VAYRA is designed as a multi-category women’s fashion house spanning Indian Ethnic Wear (sarees, lehengas, Anarkalis, shararas, kurta sets), Western Wear (maxi & midi dresses, blazers, trousers, co-ords, jumpsuits, skirts), Fusion Wear, Occasion Wear, Everyday & Comfort Wear, and Accessories.',
  },
  {
    id: 'faq-3',
    category: 'Sizing & Fit',
    question: 'Are all sizes always available for every product?',
    answer:
      'No. Every product uses variant-level availability data (size + colour + stock quantity). If a specific size or colour is out of stock or offered as Free Size (like sarees and stoles), the UI reflects only the genuine available options for that item.',
  },
  {
    id: 'faq-4',
    category: 'Sizing & Fit',
    question: 'Are the size guide measurements final for production?',
    answer:
      'The measurements shown in the Size Guide modal and page are illustrative sample charts for demonstration purposes. In Stage 2 production, each brand or boutique configures exact garment-specific charts via the Admin CMS.',
  },
  {
    id: 'faq-5',
    category: 'Fabrics & Care',
    question: 'How should delicate silk, Chanderi, and zari garments be cared for?',
    answer:
      'Each product detail page lists specific care instructions—such as professional dry-clean only for pure Katan silk and zardozi work, or gentle cold wash for organic cotton-linen everyday sets.',
  },
  {
    id: 'faq-6',
    category: 'Future Production',
    question: 'How does Stage 2 production architecture connect to this frontend?',
    answer:
      'All UI components read from a typed service layer (productService, categoryService, collectionService, cartService, wishlistService, contentService, checkoutService). For Stage 2, these services swap seamlessly to REST API endpoints backed by Node.js + Express, PostgreSQL + Prisma, Cloudinary/S3 media storage, and Razorpay server-verified checkout—with zero UI rewrite.',
  },
];

export const demoTestimonialsData: Testimonial[] = [
  {
    id: 'test-1',
    quote:
      '“The tailored burgundy blazer over an organza drape felt like a revelation—effortless for our gallery opening and deeply personal.”',
    authorName: 'Ananya V.',
    city: 'Mumbai',
    contextLabel: 'Illustrative Client Voice (Demo)',
    isDemoSample: true,
  },
  {
    id: 'test-2',
    quote:
      '“Finally a fashion house where I can curate my workweek co-ords and my sister’s sangeet sharara within the same cohesive aesthetic.”',
    authorName: 'Nandini R.',
    city: 'Bengaluru',
    contextLabel: 'Illustrative Client Voice (Demo)',
    isDemoSample: true,
  },
  {
    id: 'test-3',
    quote:
      '“The Chanderi Anarkali and cotton-linen kurta sets travel beautifully—breathable, understated, and impeccably finished.”',
    authorName: 'Kavya M.',
    city: 'New Delhi',
    contextLabel: 'Illustrative Client Voice (Demo)',
    isDemoSample: true,
  },
];
