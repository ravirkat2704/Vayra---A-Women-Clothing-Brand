import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Layers, ShieldCheck, Sparkles } from 'lucide-react';
import { FashionFilmSection } from '../components/campaigns/FashionFilmSection';
import { FashionReelsSection } from '../components/campaigns/FashionReelsSection';
import { VayraEditSection } from '../components/collections/VayraEditSection';
import { HeroSection } from '../components/hero/HeroSection';
import { JournalSection } from '../components/journal/JournalSection';
import { ShopByOccasionSection } from '../components/lookbook/ShopByOccasionSection';
import { SignatureLooksSection } from '../components/lookbook/SignatureLooksSection';
import { CollectionRackSection } from '../components/products/CollectionRackSection';
import { GoldFiligreeDivider } from '../components/common/LuxuryGraphics';
import { NewArrivalsCarousel } from '../components/products/NewArrivalsCarousel';
import { PickYourStyleDeck } from '../components/products/PickYourStyleDeck';
import { Reveal } from '../components/common/Reveal';
import { siteConfig } from '../config/siteConfig';
import { siteSettingsData } from '../data/siteSettings';
import {
  categoryService,
  collectionService,
  contentService,
  productService,
} from '../services';
import type {
  Category,
  Collection,
  FashionReel,
  JournalArticle,
  OccasionItem,
  Product,
  SignatureLook,
  Testimonial,
} from '../types';
import { useDocumentMeta } from '../utils/seo';

export function HomePage() {
  useDocumentMeta(siteConfig.seo.defaultTitle, siteConfig.seo.defaultDescription);

  const [edits, setEdits] = useState<Collection[]>([]);
  const [newArrivals, setNewArrivals] = useState<Product[]>([]);
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [occasions, setOccasions] = useState<OccasionItem[]>([]);
  const [looks, setLooks] = useState<SignatureLook[]>([]);
  const [reels, setReels] = useState<FashionReel[]>([]);
  const [articles, setArticles] = useState<JournalArticle[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);

  useEffect(() => {
    let active = true;
    (async () => {
      const [ed, na, all, cats, occ, sig, rl, art, test] = await Promise.all([
        collectionService.getFeaturedEdits(),
        productService.getNewArrivals(),
        productService.getProducts(),
        categoryService.getTopLevelCategories(),
        contentService.getOccasions(),
        contentService.getSignatureLooks(),
        contentService.getCampaigns(),
        contentService.getJournalArticles(),
        contentService.getDemoTestimonials(),
      ]);
      if (!active) return;
      setEdits(ed);
      setNewArrivals(na);
      setAllProducts(all);
      setCategories(cats);
      setOccasions(occ);
      setLooks(sig);
      setReels(rl);
      setArticles(art);
      setTestimonials(test);
    })();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div>
      {/* SECTION 1: Hero */}
      <HeroSection />

      {/* Category Quick-Explore Strip (Multi-Category Identity) */}
      <section className="bg-[#FFFFFF] border-b border-[#DCCDBB]/70 py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] uppercase tracking-[0.24em] text-[#B18A55] font-semibold">
              Explore All 6 Women’s Pillars
            </span>
            <Link
              to="/shop"
              className="text-[11px] uppercase tracking-[0.18em] text-[#54202C] hover:underline"
            >
              View Full Catalog →
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                to={`/shop?category=${cat.slug}`}
                className="group flex items-center gap-3 bg-[#F7F3ED] border border-[#DCCDBB]/70 p-2.5 hover:border-[#54202C] transition-colors"
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  loading="lazy"
                  className="h-12 w-10 object-cover object-top shrink-0"
                />
                <span className="text-xs font-medium text-[#242122] group-hover:text-[#54202C] leading-tight">
                  {cat.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: The VAYRA Edit */}
      <VayraEditSection edits={edits} />

      {/* SECTION 3: New Arrivals Carousel */}
      <NewArrivalsCarousel products={newArrivals} />

          <div className="bg-[#FFFFFF]">
        <GoldFiligreeDivider />
      </div>
      {/* SECTION 4: Shop By Occasion */}
      <ShopByOccasionSection occasions={occasions} />

      {/* SECTION 5: Signature Looks */}
      {looks.length > 0 && allProducts.length > 0 && (
        <SignatureLooksSection looks={looks} products={allProducts} />
      )}

      {/* SECTION 6: Pick Your Style */}
{allProducts.length > 0 && <PickYourStyleDeck products={allProducts} />}

      {/* SECTION 7: Interactive Collection Rack */}
      {allProducts.length > 0 && <CollectionRackSection products={allProducts} />}

           {/* SECTION 8: The Fashion Film */}
      <div className="bg-[#242122]">
        <GoldFiligreeDivider dark />
      </div>
      <FashionFilmSection />
      {/* SECTION 8: The Fashion Film */}
      <FashionFilmSection />

      {/* Campaign Reels (Section 10 Requirement) */}
      {reels.length > 0 && <FashionReelsSection reels={reels} />}

      {/* Atelier Philosophy & Stage 2 Architecture Band */}
      <section className="bg-[#54202C] text-[#F7F3ED] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5">
                <p className="text-[11px] uppercase tracking-[0.26em] text-[#B18A55] mb-2">
                  The House &amp; Architecture
                </p>
                <h2 className="font-editorial text-3xl sm:text-4xl leading-tight">
                  Crafted for Boutiques. Built for Production Scale.
                </h2>
                <p className="mt-4 text-sm text-[#DCCDBB] leading-relaxed">
                  Presented by {siteConfig.brand.developedBy}, VAYRA combines luxury multi-category editorial storytelling with a cleanly decoupled TypeScript service layer ready for Stage 2 Node.js, PostgreSQL, and Admin CMS integration.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-2 bg-[#B18A55] text-white px-5 py-2.5 text-xs uppercase tracking-[0.18em] hover:bg-[#9C7745] transition-colors"
                  >
                    Explore Architecture <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 border border-[#DCCDBB]/40 text-[#F7F3ED] px-5 py-2.5 text-xs uppercase tracking-[0.18em] hover:border-[#B18A55]"
                  >
                    Book Demo Walkthrough
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {siteSettingsData.atelierValues.map((val, i) => (
                  <div
                    key={val.number}
                    className="bg-[#3C151E] border border-[#B18A55]/30 p-5 space-y-2.5"
                  >
                    <div className="flex items-center justify-between text-[#B18A55]">
                      <span className="font-editorial text-xl">{val.number}</span>
                      {i === 0 ? (
                        <Sparkles className="h-4 w-4" />
                      ) : i === 1 ? (
                        <Layers className="h-4 w-4" />
                      ) : (
                        <ShieldCheck className="h-4 w-4" />
                      )}
                    </div>
                    <h3 className="font-editorial text-xl text-[#F7F3ED]">{val.title}</h3>
                    <p className="text-xs text-[#DCCDBB]/85 leading-relaxed">{val.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Illustrative Client Voices (Clearly marked Demo) */}
          {testimonials.length > 0 && (
            <div className="mt-14 pt-10 border-t border-[#B18A55]/25">
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#B18A55] mb-5">
                Illustrative Patron Notes (Fictional Demonstration Samples)
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {testimonials.map((t) => (
                  <blockquote
                    key={t.id}
                    className="bg-[#FFFFFF]/5 border border-[#DCCDBB]/15 p-5 flex flex-col justify-between"
                  >
                    <p className="font-editorial italic text-lg text-[#F7F3ED] leading-relaxed">
                      {t.quote}
                    </p>
                    <footer className="mt-4 text-xs text-[#DCCDBB]/80">
                      <span className="font-semibold text-white">{t.authorName}</span> · {t.city}{' '}
                      <span className="block text-[10px] text-[#B18A55] mt-0.5">
                        {t.contextLabel}
                      </span>
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 9: The VAYRA Journal */}
      <JournalSection articles={articles} />
    </div>
  );
}
