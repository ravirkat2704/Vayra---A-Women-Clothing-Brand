import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Eye, Heart, Pause, Play, ShoppingBag } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import type { Product } from '../../types';
import { formatINR } from '../../utils/formatters';
import { getImageObjectClass } from '../../utils/imageFocal';
import { Reveal } from '../common/Reveal';
import { SectionHeader } from '../common/SectionHeader';

export function PickYourStyleDeck({ products }: { products: Product[] }) {
  const { isWishlisted, toggleWishlist, openQuickView, addToBag } = useStore();
  const [manualPaused, setManualPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const mobileTrackRef = useRef<HTMLDivElement>(null);

  if (products.length === 0) return null;

  // Duplicate list once for seamless 50% loop on desktop train
  const trainItems = [...products, ...products];
  const paused = manualPaused || isHovered;

  const scrollMobile = (dir: -1 | 1) => {
    const el = mobileTrackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.min(el.clientWidth * 0.78, 300), behavior: 'smooth' });
  };

  return (
    <section className="bg-[#FFFFFF] py-16 sm:py-24 border-y border-[#DCCDBB]/50 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <SectionHeader
              eyebrow="Curated Runway Train"
              title="Pick Your Style."
              subtitle="Every VAYRA silhouette in continuous motion — hover to pause, tap any piece to inspect details or add straight to your bag."
              align="left"
            />

            {/* Desktop Train Status & Pause Toggle */}
            <div className="hidden lg:flex items-center gap-3 self-end">
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#242122]/65 border border-[#DCCDBB] px-3 py-2 bg-[#F7F3ED]">
                {paused ? 'Train Paused' : 'Hover Card to Pause'}
              </span>
              <button
                type="button"
                onClick={() => setManualPaused((p) => !p)}
                aria-label={manualPaused ? 'Resume style train' : 'Pause style train'}
                className="inline-flex items-center gap-1.5 border border-[#54202C] bg-[#54202C] text-[#F7F3ED] px-4 py-2 text-[10px] uppercase tracking-[0.18em] hover:bg-[#3C151E] transition-colors"
              >
                {manualPaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
                {manualPaused ? 'Resume' : 'Pause'}
              </button>
            </div>

            {/* Mobile Carousel Arrows */}
            <div className="flex lg:hidden items-center gap-2 self-start">
              <button
                type="button"
                onClick={() => scrollMobile(-1)}
                aria-label="Previous style"
                className="flex h-9 w-9 items-center justify-center border border-[#242122]/25 bg-white text-[#242122]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollMobile(1)}
                aria-label="Next style"
                className="flex h-9 w-9 items-center justify-center border border-[#242122]/25 bg-white text-[#242122]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Desktop Continuous Train Carousel */}
      <div
        className="hidden lg:block mt-12 vayra-train-wrapper overflow-hidden py-4"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div
          className="animate-vayra-train gap-6 px-3"
          style={{ animationPlayState: paused ? 'paused' : 'running' }}
        >
          {trainItems.map((product, idx) => {
            const wishlisted = isWishlisted(product.id);
            const primaryImg = product.images[0]?.url;

            return (
              <article
                key={`${product.id}-${idx}`}
                onClick={() => openQuickView(product)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openQuickView(product);
                  }
                }}
                aria-label={`Inspect ${product.name}`}
                className="group relative shrink-0 w-64 xl:w-72 bg-[#FFFFFF] border border-[#DCCDBB] shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[#B18A55] hover:shadow-[0_22px_45px_-14px_rgba(84,32,44,0.24)] cursor-pointer focus:outline-none"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-[#F7F3ED]">
                  <img
                    src={primaryImg}
                    alt={product.name}
                    loading="lazy"
                    decoding="async"
                    className={`h-full w-full object-cover ${getImageObjectClass(primaryImg)} transition-transform duration-700 group-hover:scale-105`}
                  />

                  <span className="absolute top-3 left-3 bg-[#FFFFFF]/92 backdrop-blur-xs px-2.5 py-1 text-[9px] uppercase tracking-[0.2em] text-[#54202C] font-medium">
                    {product.productType}
                  </span>

                  {/* Action Buttons (stopPropagation so clicking them doesn't conflict) */}
                  <div
                    className="absolute top-3 right-3 flex flex-col gap-1.5"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      type="button"
                      onClick={() => toggleWishlist(product)}
                      aria-label={`Wishlist ${product.name}`}
                      className={`flex h-8 w-8 items-center justify-center rounded-full shadow-sm transition-colors ${
                        wishlisted
                          ? 'bg-[#54202C] text-white'
                          : 'bg-white/92 text-[#242122] hover:bg-[#54202C] hover:text-white'
                      }`}
                    >
                      <Heart className={`h-3.5 w-3.5 ${wishlisted ? 'fill-current' : ''}`} />
                    </button>
                    <button
                      type="button"
                      onClick={() => openQuickView(product)}
                      aria-label={`Quick view ${product.name}`}
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-white/92 text-[#242122] shadow-sm hover:bg-[#242122] hover:text-white transition-colors"
                    >
                      <Eye className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  {/* Quick Hover Bar */}
                  <div
                    className="absolute inset-x-3 bottom-3 flex gap-2 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      type="button"
                      onClick={() => addToBag(product, { openDrawer: true })}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#54202C] text-[#F7F3ED] py-2 text-[10px] uppercase tracking-[0.16em] hover:bg-[#3C151E]"
                    >
                      <ShoppingBag className="h-3 w-3" /> Add to Bag
                    </button>
                    <Link
                      to={`/product/${product.slug}`}
                      className="bg-white/95 text-[#242122] px-3 py-2 text-[10px] uppercase tracking-[0.16em] border border-[#DCCDBB] hover:border-[#54202C]"
                    >
                      Page
                    </Link>
                  </div>
                </div>

                <div className="p-4 bg-white">
                  <h3 className="font-editorial text-lg text-[#242122] truncate group-hover:text-[#54202C] transition-colors">
                    {product.name}
                  </h3>
                  <div className="mt-1.5 flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#54202C]">
                      {formatINR(product.price)}
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.14em] text-[#242122]/60">
                      Click to Inspect →
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Mobile / Tablet Touch-Snap Carousel */}
      <div
        ref={mobileTrackRef}
        className="lg:hidden mt-8 px-4 sm:px-6 flex gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2"
      >
        {products.map((product) => {
          const wishlisted = isWishlisted(product.id);
          const primaryImg = product.images[0]?.url;
          return (
            <div
              key={product.id}
              onClick={() => openQuickView(product)}
              className="snap-start shrink-0 w-[72vw] sm:w-[44vw] bg-white border border-[#DCCDBB] cursor-pointer"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-[#F7F3ED]">
                <img
                  src={primaryImg}
                  alt={product.name}
                  loading="lazy"
                  className={`h-full w-full object-cover ${getImageObjectClass(primaryImg)}`}
                />
                <div
                  className="absolute top-2.5 right-2.5 flex flex-col gap-1.5"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    onClick={() => toggleWishlist(product)}
                    aria-label={`Save ${product.name} to wishlist`}
                    className={`flex h-8 w-8 items-center justify-center rounded-full shadow-sm ${
                      wishlisted ? 'bg-[#54202C] text-white' : 'bg-white/90 text-[#242122]'
                    }`}
                  >
                    <Heart className={`h-3.5 w-3.5 ${wishlisted ? 'fill-current' : ''}`} />
                  </button>
                  <button
                    type="button"
                    onClick={() => addToBag(product, { openDrawer: true })}
                    aria-label={`Add ${product.name} to bag`}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-[#54202C] text-white shadow-sm"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
              <div className="p-3.5">
                <p className="text-[9px] uppercase tracking-[0.2em] text-[#B18A55]">
                  {product.productType}
                </p>
                <h3 className="font-editorial text-base text-[#242122] truncate mt-0.5">
                  {product.name}
                </h3>
                <div className="mt-1 flex items-center justify-between">
                  <p className="text-xs font-semibold text-[#54202C]">
                    {formatINR(product.price)}
                  </p>
                  <Link
                    to={`/product/${product.slug}`}
                    onClick={(e) => e.stopPropagation()}
                    className="text-[10px] uppercase tracking-[0.14em] text-[#54202C] underline"
                  >
                    Details
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}