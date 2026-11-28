# VAYRA — The Art of Dressing

> **Multi-Category Women's Fashion E-Commerce Experience**  
> **Stage 1 Frontend Demonstration + Stage 2 Backend-Ready Architecture**  
> Developed by **ShristiCodex**

---

## 1. Project Overview

**VAYRA** is a luxury, editorial-first, multi-category women's fashion e-commerce frontend demonstration built to showcase how an Indian-contemporary fashion house or boutique can present a cohesive digital flagship across **Indian Ethnic Wear, Modern Western Tailoring, Indo-Western Fusion Wear, Occasion Couture, Everyday & Comfort Wear, and Accessories**.

This repository delivers **Stage 1 (Frontend Demonstration)** completely while structuring all types, brand configuration, and async data services so **Stage 2 (Production Backend, Database, Admin CMS & Live Payments)** can be integrated without rewriting UI components.

---

## 2. Brand Identity

- **Brand Name:** VAYRA *(fictional demonstration brand)*
- **Tagline:** *"The Art of Dressing."*
- **House Colour Palette:**
  - Deep Burgundy: `#54202C`
  - Antique Gold: `#B18A55`
  - Warm Ivory: `#F7F3ED`
  - Pure White: `#FFFFFF`
  - Charcoal: `#242122`
  - Muted Rose: `#C8A7A0`
  - Warm Beige: `#DCCDBB`
- **Typography:** `Cormorant Garamond` (editorial serif headings), `Cormorant SC` (refined small-caps labels), and `Plus Jakarta Sans` (clean body copy).

---

## 3. Technology Stack

| Layer | Stage 1 (Current Demo) | Stage 2 (Planned Production) |
|---|---|---|
| Frontend Framework | React 19 + Vite 6 + TypeScript | React + Vite + TypeScript |
| Styling | Tailwind CSS v4 | Tailwind CSS |
| Routing | React Router v7 | React Router |
| Motion & Interactions | GSAP + Framer Motion | GSAP + Framer Motion |
| Icons | Lucide React | Lucide React |
| Data & Persistence | Typed local data + `localStorage` | Node.js + Express REST API |
| Database & ORM | — | PostgreSQL + Prisma |
| Media Storage | Local `public/images/` assets | Cloudinary or S3-compatible storage |
| Payments & Shipping | Demo Checkout Simulation Only | Razorpay + Courier API (Server-verified) |

---

## 4. Installation Instructions

```bash
cd vayra
npm install
```

---

## 5. Development Commands

```bash
# Start local development server
npm run dev

# Run TypeScript typechecking
npm run typecheck
```

---

## 6. Production Build Commands

```bash
# Typecheck and create optimized production bundle in dist/
npm run build

# Preview production build locally
npm run preview
```

---

## 7. Folder Structure

```text
vayra/
├── public/
│   ├── icons/vayra-mark.svg
│   ├── images/                  # Verified local category-accurate fashion photography
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/
│   │   ├── campaigns/           # FashionFilmSection, FashionReelsSection
│   │   ├── cart/                # CartDrawer, WishlistDrawer
│   │   ├── collections/         # VayraEditSection
│   │   ├── common/              # BrandLogo, Button, LuxuryImage, Reveal, SectionHeader, ToastContainer, BackToTop
│   │   ├── hero/                # HeroSection
│   │   ├── journal/             # JournalSection
│   │   ├── layout/              # Navbar, Footer, MainLayout
│   │   ├── lookbook/            # ShopByOccasionSection, SignatureLooksSection
│   │   ├── navigation/          # FullScreenSearch
│   │   └── products/            # ProductCard, QuickViewModal, NewArrivalsCarousel, PickYourStyleDeck, CollectionRackSection, SizeGuideModal
│   ├── config/
│   │   └── siteConfig.ts        # Central brand, contact, social, theme, navigation & Stage 2 config
│   ├── context/
│   │   └── StoreContext.tsx     # Global bag, wishlist, search, modal & toast state
│   ├── data/
│   │   ├── categories.ts        # 6 parent categories + 30+ nested subcategories
│   │   ├── collections.ts       # 6 VAYRA Edits + New Arrivals + Best of VAYRA
│   │   ├── looksAndCampaigns.ts # Occasions, Signature Looks, Reels, Lookbook, Journal, FAQs
│   │   ├── products.ts          # Structured multi-category catalog with variant-level stock
│   │   └── siteSettings.ts      # Ticker, Fashion Film, Size Guide chart, Sample policy notice
│   ├── pages/                   # Home, Shop, ProductDetail, Collections, Lookbook, Journal, Checkout, About, Contact, FAQ/SizeGuide, Policies
│   ├── services/                # Async data-access layer ready for Stage 2 API swap
│   ├── styles/index.css         # Tailwind v4 theme tokens & utilities
│   ├── types/                   # Product, Category, Collection, Content, Order, Customer, Inventory schemas
│   └── utils/                   # formatINR, calculateDiscountPercent, SEO meta hook
├── index.html
├── package.json
├── tsconfig.json
├── vercel.json
└── vite.config.ts
```

---

## 8. How to Change Brand Details

Edit `src/config/siteConfig.ts`. All brand names, taglines, logo paths, fictional email/phone/WhatsApp, store addresses, social links, currency settings, business hours, and navigation menus flow from this single configuration object without hardcoding them inside UI components.

---

## 9. How to Add Products

Add a new `Product` entry to `src/data/products.ts` following the schema in `src/types/product.ts`:
- Provide unique `id`, `sku`, `slug`, `categoryId`, `subcategoryId`, `collectionIds`, `productType`.
- Include accurate `images[]` (`front`, `back`, `detail`, `editorial` views), `colourVariants[]`, `sizeVariants[]`, and `variants[]` with per-variant stock quantities.
- Only include sizes and colours genuinely available for that item.

---

## 10. How to Add Categories

Add entries to `src/data/categories.ts` (`parentId: null` for top-level categories, or set `parentId` to nest subcategories). Filtering and shop facets update automatically.

---

## 11. How to Add Collections

Add entries to `src/data/collections.ts` with `slug`, `bannerImage`, `cardImage`, and `productIds`. Set `isFeaturedEdit: true` to appear in the homepage **VAYRA Edit** section.

---

## 12. How to Add Product Images

Place optimized `.jpg` or `.webp` images inside `public/images/` (Stage 1) and reference them in `src/data/products.ts` (never inside component code). In Stage 2, image URLs come from Cloudinary/S3 via the Admin CMS.

---

## 13. How Demo Cart Works

`src/services/cartService.ts` persists `CartItem[]` inside `localStorage` under `vayra_demo_bag_v1`. It supports adding items with specific size/colour variants, adding available pieces from Signature Looks, updating quantities, removing items, and clearing the bag.

---

## 14. How Wishlist Works

`src/services/wishlistService.ts` persists saved product IDs in `localStorage` under `vayra_demo_wishlist_v1`. Users can toggle wishlist items from product cards, quick views, the collection rack, or product detail pages, and move items directly into the shopping bag from the Wishlist Drawer.

---

## 15. How Demo Checkout Works

`src/pages/CheckoutPage.tsx` and `src/services/checkoutService.ts` implement a 5-step demonstration flow:
1. Shopping Bag Review
2. Customer Details (validated)
3. Delivery Address & Preference (validated)
4. Order Summary
5. Demo Confirmation — explicitly displays **"Demo Checkout — No real order has been placed."**

No credit card fields, payment gateways, or real order records are created.

---

## 16. Current Frontend Limitations (Stage 1 Demo Scope)

- **Works in Demo Mode:** Full storefront navigation, faceted filtering, sorting, full-screen search, recent searches, quick view, collection rack overlay, fashion film & reels viewer, lookbook shop-the-look, size guide, wishlist, shopping bag, newsletter demo form, enquiry demo form, and 5-step demo checkout.
- **Uses `localStorage`:** Shopping bag (`vayra_demo_bag_v1`), wishlist (`vayra_demo_wishlist_v1`), recent searches (`vayra_demo_recent_searches_v1`), demo enquiries, and newsletter emails.
- **Requires a Backend (Not in Stage 1):** User authentication, persistent server carts, real-time inventory locking, order creation, admin dashboard, dynamic CMS editing, analytics/reporting.
- **Requires Third-Party Services (Stage 2):** Payment gateway (e.g., Razorpay), cloud object storage (Cloudinary/S3), courier/shipping APIs, and transactional email (Resend/Postmark/SES).

---

## 17. Future Admin CMS Architecture (Stage 2)

The future Admin Panel (separate authenticated React app or protected route backed by Node.js/Express) will manage:
- **Admin Auth & RBAC:** Super Admin, Store Manager, Product Manager, Inventory Manager, Order Manager, Content Editor.
- **Dashboard:** Real database counts (published/draft products, low/out-of-stock SKUs, pending orders, enquiries) — never fabricated metrics.
- **Catalog & Inventory:** CRUD for products, nested categories, collections, variants, size/colour stock, stock adjustments, and movement audit logs.
- **Content & Campaigns:** Homepage banners, lookbooks, fashion reels, journal articles, FAQs, policies, and central `SiteSettings`.
- **Commerce Operations:** Order fulfilment, cancellations/refunds, coupon rules, customer profiles, and enquiry tracking.

---

## 18. Future Database Entities (PostgreSQL + Prisma)

Typed TypeScript foundations already exist under `src/types/`:
- `Product`, `ProductVariant`, `ProductImage`, `ProductSpecifications`
- `Category` (self-referencing hierarchy via `parentId`)
- `Collection` & `CollectionProduct`
- `InventoryRecord`, `StockAdjustment`, `InventoryMovement`
- `Customer`, `CustomerAddress`
- `FutureOrder`, `FutureOrderItem`
- `Banner`, `LookbookEntry`, `FashionReel`, `JournalArticle`, `FAQItem`
- Plus Stage 2 tables: `AdminUser`, `RolePermission`, `Coupon`, `Enquiry`, `AuditLog`.

---

## 19. Future API Integration Points

Every UI component reads exclusively from `src/services/`:
- `productService` → `GET /api/products`, `GET /api/products/:slug`
- `categoryService` → `GET /api/categories`
- `collectionService` → `GET /api/collections/:slug`
- `cartService` → `GET/POST/PATCH/DELETE /api/cart`
- `wishlistService` → `GET/POST/DELETE /api/wishlist`
- `contentService` → `GET /api/content/{banners,campaigns,lookbooks,journal}`
- `enquiryService` → `POST /api/enquiries`, `POST /api/newsletter`
- `checkoutService` → `POST /api/checkout/validate`, `POST /api/orders`

Swapping these service implementations to HTTP calls against `VITE_API_BASE_URL` requires **zero UI component rewrites**.

---

## 20. Future Security Requirements (Stage 2)

- **Server-Side Authority:** Never trust frontend prices, discounts, tax, shipping, or stock. Recompute and validate all totals server-side before creating payment intents.
- **Auth & Sessions:** Argon2/bcrypt password hashing, `HttpOnly` + `Secure` + `SameSite` session cookies, CSRF protection, login rate limiting, optional MFA, and RBAC middleware.
- **Payment & Webhook Security:** No raw card storage (PCI scope delegated to Razorpay/gateway); verify webhook HMAC signatures; enforce idempotent order creation.
- **App & Infra Hardening:** Parameterized Prisma queries, strict CORS, Zod/Valibot input validation, MIME/size upload checks, HTTPS, automated DB backups, and admin audit trails.

---

## 21. Hosting & Deployment Instructions

### Stage 1 Static Demo Deployment
- **Vercel:** Connect repository, framework preset `Vite`, build command `npm run build`, output directory `dist`. `vercel.json` is preconfigured for SPA routing.
- **Netlify:** Build command `npm run build`, publish directory `dist`, add `_redirects` (`/* /index.html 200`).

### Stage 2 Production Topology
- **Frontend:** Vercel or Cloudflare Pages (`VITE_API_BASE_URL` pointing to backend).
- **Backend API:** Node.js + Express on Hostinger VPS, MilesWeb VPS, Render, or Railway.
- **Database:** Managed PostgreSQL with automated backups.
- **Media:** Cloudinary or S3-compatible bucket (never local server disk).
