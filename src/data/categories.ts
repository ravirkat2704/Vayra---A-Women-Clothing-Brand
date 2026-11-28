import type { Category } from '../types';

/**
 * Central Category & Subcategory Tree (Stage 1 Demo Data -> Stage 2 Admin Managed).
 * Covers all 6 major women's fashion pillars requested for VAYRA.
 */
export const categoriesData: Category[] = [
  // Top-level Categories
  {
    id: 'cat-ethnic',
    name: 'Indian Ethnic Wear',
    slug: 'indian-ethnic-wear',
    parentId: null,
    description:
      'Handloom silk sarees, architectural lehengas, heirloom Anarkalis, and festive sharara ensembles crafted with contemporary restraint.',
    image: '/images/ethnic-saree-burgundy.jpg',
    active: true,
    displayOrder: 1,
    featuredInNav: true,
  },
  {
    id: 'cat-western',
    name: 'Western Wear',
    slug: 'western-wear',
    parentId: null,
    description:
      'Sculptural satin column dresses, razor-sharp tailored blazers, pleated jumpsuits, and effortless linen co-ord sets.',
    image: '/images/western-maxi-ivory.jpg',
    active: true,
    displayOrder: 2,
    featuredInNav: true,
  },
  {
    id: 'cat-fusion',
    name: 'Fusion Wear',
    slug: 'fusion-wear',
    parentId: null,
    description:
      'Where Indian drape and artisanal embroidery meet modern global tailoring — pre-draped saree gowns, cape sets, and asymmetric tunics.',
    image: '/images/fusion-cape-coord.jpg',
    active: true,
    displayOrder: 3,
    featuredInNav: true,
  },
  {
    id: 'cat-occasion',
    name: 'Occasion Wear',
    slug: 'occasion-wear',
    parentId: null,
    description:
      'Curated silhouettes for weddings, receptions, sangeet evenings, festive gatherings, and black-tie celebrations.',
    image: '/images/ethnic-lehenga-rose.jpg',
    active: true,
    displayOrder: 4,
  },
  {
    id: 'cat-everyday',
    name: 'Everyday & Comfort Wear',
    slug: 'everyday-comfort-wear',
    parentId: null,
    description:
      'Breathable cotton-linen kurta sets, relaxed wrap dresses, and soft-drape essentials designed for sunlit mornings and studio days.',
    image: '/images/everyday-kurta-beige.jpg',
    active: true,
    displayOrder: 5,
  },
  {
    id: 'cat-accessories',
    name: 'Accessories',
    slug: 'accessories',
    parentId: null,
    description:
      'Hand-embroidered velvet potlis, beaded evening clutches, woven silk-cashmere stoles, belts, and sculptural gold-plated accents.',
    image: '/images/accessories-potli-stole.jpg',
    active: true,
    displayOrder: 6,
  },

  // Subcategories — Indian Ethnic Wear
  { id: 'sub-sarees', name: 'Sarees', slug: 'sarees', parentId: 'cat-ethnic', description: 'Handloom, silk, cotton, and designer drapes.', image: '/images/ethnic-saree-burgundy.jpg', active: true, displayOrder: 1 },
  { id: 'sub-silk-sarees', name: 'Silk Sarees', slug: 'silk-sarees', parentId: 'cat-ethnic', description: 'Katan, Banarasi, and pure mulberry weaves.', image: '/images/ethnic-saree-burgundy.jpg', active: true, displayOrder: 2 },
  { id: 'sub-cotton-sarees', name: 'Cotton Sarees', slug: 'cotton-sarees', parentId: 'cat-ethnic', description: 'Breathable handloom cotton and jamdani weaves.', image: '/images/ethnic-saree-barefoot.jpg', active: true, displayOrder: 3 },
  { id: 'sub-designer-sarees', name: 'Designer Sarees', slug: 'designer-sarees', parentId: 'cat-ethnic', description: 'Contemporary statement drapes.', image: '/images/fusion-saree-gown-rose.jpg', active: true, displayOrder: 4 },
  { id: 'sub-lehengas', name: 'Lehengas', slug: 'lehengas', parentId: 'cat-ethnic', description: 'Zari-embroidered raw silk and organza lehengas.', image: '/images/ethnic-lehenga-rose.jpg', active: true, displayOrder: 5 },
  { id: 'sub-anarkali', name: 'Anarkali Suits', slug: 'anarkali-suits', parentId: 'cat-ethnic', description: 'Floor-length chanderi and silk Anarkalis.', image: '/images/ethnic-anarkali-ivory.jpg', active: true, displayOrder: 6 },
  { id: 'sub-salwar', name: 'Salwar Suits', slug: 'salwar-suits', parentId: 'cat-ethnic', description: 'Classic embroidered salwar ensembles.', image: '/images/ethnic-anarkali-ivory.jpg', active: true, displayOrder: 7 },
  { id: 'sub-sharara', name: 'Sharara & Gharara Sets', slug: 'sharara-sets', parentId: 'cat-ethnic', description: 'Flared festive shararas and ghararas.', image: '/images/ethnic-sharara-champagne.jpg', active: true, displayOrder: 8 },
  { id: 'sub-kurta-sets', name: 'Kurta Sets', slug: 'kurta-sets', parentId: 'cat-ethnic', description: 'Tailored kurtas paired with trousers or palazzos.', image: '/images/everyday-kurta-beige.jpg', active: true, displayOrder: 9 },
  { id: 'sub-kurtis', name: 'Kurtis', slug: 'kurtis', parentId: 'cat-ethnic', description: 'Versatile standalone tunics and kurtis.', image: '/images/everyday-kurta-beige.jpg', active: true, displayOrder: 10 },
  { id: 'sub-ethnic-skirts', name: 'Ethnic Skirts', slug: 'ethnic-skirts', parentId: 'cat-ethnic', description: 'Flared festive and handloom skirts.', image: '/images/western-shirt-skirt.jpg', active: true, displayOrder: 11 },
  { id: 'sub-blouses-dupattas', name: 'Blouses & Dupattas', slug: 'blouses-dupattas', parentId: 'cat-ethnic', description: 'Structured blouses and sheer organza dupattas.', image: '/images/accessories-potli-stole.jpg', active: true, displayOrder: 12 },

  // Subcategories — Western Wear
  { id: 'sub-maxi-dresses', name: 'Maxi Dresses', slug: 'maxi-dresses', parentId: 'cat-western', description: 'Fluid floor-sweeping satin and chiffon maxis.', image: '/images/western-maxi-ivory.jpg', active: true, displayOrder: 1 },
  { id: 'sub-midi-dresses', name: 'Midi Dresses', slug: 'midi-dresses', parentId: 'cat-western', description: 'Tailored and pleated mid-length silhouettes.', image: '/images/western-midi-burgundy.jpg', active: true, displayOrder: 2 },
  { id: 'sub-blazers-jackets', name: 'Blazers & Jackets', slug: 'blazers-jackets', parentId: 'cat-western', description: 'Architectural double-breasted blazers and coats.', image: '/images/western-blazer-charcoal.jpg', active: true, displayOrder: 3 },
  { id: 'sub-coords', name: 'Co-ord Sets', slug: 'co-ord-sets', parentId: 'cat-western', description: 'Matched waistcoat, trouser, and blazer pairings.', image: '/images/western-coord-sand.jpg', active: true, displayOrder: 4 },
  { id: 'sub-jumpsuits', name: 'Jumpsuits & Playsuits', slug: 'jumpsuits', parentId: 'cat-western', description: 'Pleated wide-leg jumpsuits and fluid one-pieces.', image: '/images/western-jumpsuit-front.jpg', active: true, displayOrder: 5 },
  { id: 'sub-tops-shirts', name: 'Tops, Shirts & Tees', slug: 'tops-shirts', parentId: 'cat-western', description: 'Poplin wrap shirts, silk camisoles, and jersey essentials.', image: '/images/western-shirt-skirt.jpg', active: true, displayOrder: 6 },
  { id: 'sub-skirts', name: 'Skirts', slug: 'skirts', parentId: 'cat-western', description: 'Lace-trimmed satin and tiered editorial skirts.', image: '/images/western-skirt-editorial.jpg', active: true, displayOrder: 7 },
  { id: 'sub-trousers-jeans', name: 'Trousers, Pants & Jeans', slug: 'trousers-pants', parentId: 'cat-western', description: 'High-waisted pleated trousers and relaxed denim.', image: '/images/western-blazer-charcoal.jpg', active: true, displayOrder: 8 },

  // Subcategories — Fusion Wear
  { id: 'sub-indo-western-dresses', name: 'Indo-Western Dresses', slug: 'indo-western-dresses', parentId: 'cat-fusion', description: 'Sculptural draped dresses with heritage motifs.', image: '/images/fusion-saree-gown-rose.jpg', active: true, displayOrder: 1 },
  { id: 'sub-fusion-coords', name: 'Indo-Western Co-ords', slug: 'indo-western-coords', parentId: 'cat-fusion', description: 'Embroidered waistcoats, capes, and palazzos.', image: '/images/fusion-cape-coord.jpg', active: true, displayOrder: 2 },
  { id: 'sub-contemporary-sarees', name: 'Contemporary Saree Styles', slug: 'contemporary-sarees', parentId: 'cat-fusion', description: 'Pre-draped saree gowns and belted silhouettes.', image: '/images/fusion-saree-gown-rose.jpg', active: true, displayOrder: 3 },
  { id: 'sub-designer-tunics', name: 'Designer Tunics & Fusion Kurtas', slug: 'designer-tunics', parentId: 'cat-fusion', description: 'Architectural tunics layered over tailored trousers.', image: '/images/hero-campaign.jpg', active: true, displayOrder: 4 },

  // Subcategories — Occasion Wear
  { id: 'sub-wedding-guest', name: 'Wedding Guest & Bridal', slug: 'wedding-guest', parentId: 'cat-occasion', description: 'Heirloom silhouettes for ceremonies and receptions.', image: '/images/ethnic-lehenga-rose.jpg', active: true, displayOrder: 1 },
  { id: 'sub-festive', name: 'Festive & Celebration', slug: 'festive-wear', parentId: 'cat-occasion', description: 'Luminous Chanderi, zari, and organza ensembles.', image: '/images/ethnic-sharara-champagne.jpg', active: true, displayOrder: 2 },
  { id: 'sub-party-reception', name: 'Party, Engagement & Reception', slug: 'party-reception', parentId: 'cat-occasion', description: 'Statement gowns, pleated midis, and cocktail drapes.', image: '/images/western-midi-burgundy.jpg', active: true, displayOrder: 3 },

  // Subcategories — Everyday & Comfort Wear
  { id: 'sub-cotton-sets', name: 'Cotton Sets & Casual Kurtis', slug: 'cotton-sets', parentId: 'cat-everyday', description: 'Featherlight daily cotton-linen sets.', image: '/images/everyday-kurta-beige.jpg', active: true, displayOrder: 1 },
  { id: 'sub-everyday-dresses', name: 'Everyday Dresses & Lounge', slug: 'everyday-dresses', parentId: 'cat-everyday', description: 'Relaxed wrap dresses and soft lounge separates.', image: '/images/everyday-skirt-flow.jpg', active: true, displayOrder: 2 },

  // Subcategories — Accessories
  { id: 'sub-bags', name: 'Potlis & Bags', slug: 'bags', parentId: 'cat-accessories', description: 'Handcrafted velvet potlis and beaded clutches.', image: '/images/accessories-potli-stole.jpg', active: true, displayOrder: 1 },
  { id: 'sub-stoles-scarves', name: 'Dupattas, Stoles & Scarves', slug: 'stoles-scarves', parentId: 'cat-accessories', description: 'Woven silk-cashmere wraps and organza stoles.', image: '/images/accessories-potli-stole.jpg', active: true, displayOrder: 2 },
  { id: 'sub-jewellery-belts', name: 'Fashion Jewellery & Belts', slug: 'jewellery-belts', parentId: 'cat-accessories', description: 'Antique gold-tone filigree earrings, cuffs, and waist belts.', image: '/images/accessories-style-look.jpg', active: true, displayOrder: 3 },
];
