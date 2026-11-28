import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, Heart, Pause, Play, ShoppingBag } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import type { Product } from '../../types';
import { formatINR } from '../../utils/formatters';
import { getImageObjectClass } from '../../utils/imageFocal';
import { Reveal } from '../common/Reveal';
import { SectionHeader } from '../common/SectionHeader';

export function PickYourStyleDeck({ products }: { products: Product[] }) {
  const { isWishlisted, toggleWishlist, openQuickView, addToBag } = useStore();
  const [manualPaused, setManualPaused] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);

  if (products.length === 0) return null;

  // Duplicate list once for seamless 50% horizontal train loop
  const trainItems = [...products, ...products];
  const paused = manualPaused || isInteracting;

  return (
    <section className="bg-[#FFFFFF] py-16 sm:py-24 border-y border-[#DCCDBB]/50 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
            <SectionHeader
              eyebrow="Curated Runway Train"
              title="Pick Your Style."
              subtitle="Every VAYRA silhouette in continuous motion — hover or press to pause, tap any piece to inspect details or add straight to your bag."
              align="left"
            />

            {/* Pause / Resume Controls (Visible on Mobile & Desktop) */}
            <div className="flex items-center gap-2.5 self-start md:self-end">
              <span className="text-[10px] uppercase tracking-[0.18em] text-[#242122]/65 border border-[#DCCDBB] px-3 py-2 bg-[#F7F3ED]">
                {paused ? 'Paused' : 'Live Train'}
              </span>
              <button
                type="button"
                onClick={() => setManualPaused((p) => !p)}
                aria-label={manualPaused ? 'Resume style train' : 'Pause style train'}
                className="inline-flex items-center gap-1.5 border border-[#54202C] bg-[#54202C] text-[#F7F3ED] px-4 py-2 text-[10px] uppercase tracking-[0.18em] hover:bg-[#3C151E] transition-colors"
              >
                {manualPaused ? (
                  <Play className="h-3.5 w-3.5" />
                ) : (
                  <Pause className="h-3.5 w-3.5" />
                )}
                {manualPaused ? 'Resume' : 'Pause'}
              </button>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Unified Continuous Train Carousel (Mobile + Tablet + Desktop) */}
      <div
        className="mt-10 sm:mt-12 vayra-train-wrapper overflow-hidden py-3"
        onMouseEnter={() => setIsInteracting(true)}
        onMouseLeave={() => setIsInteracting(false)}
        onTouchStart={() => setIsInteracting(true)}
        onTouchEnd={() => setIsInteracting(false)}
      >
        <div
          className="animate-vayra-train gap-4 sm:gap-6 px-3"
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
                className="group relative shrink-0 w-52 sm:w-60 lg:w-64 xl:w-72 bg-[#FFFFFF] border border-[#DCCDBB] shadow-sm transition-all duration-300 lg:hover:-translate-y-2 hover:border-[#B18A55] hover:shadow-[0_22px_45px_-14px_rgba(84,32,44,0.24)] cursor-pointer focus:outline-none"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-[#F7F3ED]">
                  <img
                    src={primaryImg}
                    alt={product.name}
                    loading="lazy"
                    decoding="async"
                    className={`h-full w-full object-cover ${getImageObjectClass(primaryImg)} transition-transform duration-700 group-hover:scale-105`}
                  />

                  <span className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 bg-[#FFFFFF]/92 backdrop-blur-xs px-2 py-0.5 sm:px-2.5 sm:py-1 text-[8px] sm:text-[9px] uppercase tracking-[0.2em] text-[#54202C] font-medium">
                    {product.productType}
                  </span>

                  {/* Quick Actions */}
                  <div
                    className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 flex flex-col gap-1.5"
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

                  {/* Always-visible compact bar on mobile, hover-reveal on desktop */}
                  <div
                    className="absolute inset-x-2.5 bottom-2.5 sm:inset-x-3 sm:bottom-3 flex gap-1.5 sm:gap-2 lg:opacity-0 lg:translate-y-2 lg:group-hover:opacity-100 lg:group-hover:translate-y-0 transition-all duration-300"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      type="button"
                      onClick={() => addToBag(product, { openDrawer: true })}
                      className="flex-1 inline-flex items-center justify-center gap-1 bg-[#54202C] text-[#F7F3ED] py-1.5 sm:py-2 text-[9px] sm:text-[10px] uppercase tracking-[0.15em] hover:bg-[#3C151E]"
                    >
                      <ShoppingBag className="h-3 w-3" /> Add
                    </button>
                    <Link
                      to={`/product/${product.slug}`}
                      className="bg-white/95 text-[#242122] px-2.5 sm:px-3 py-1.5 sm:py-2 text-[9px] sm:text-[10px] uppercase tracking-[0.15em] border border-[#DCCDBB] hover:border-[#54202C]"
                    >
                      Page
                    </Link>
                  </div>
                </div>

                <div className="p-3 sm:p-4 bg-white">
                  <h3 className="font-editorial text-base sm:text-lg text-[#242122] truncate group-hover:text-[#54202C] transition-colors">
                    {product.name}
                  </h3>
                  <div className="mt-1 sm:mt-1.5 flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#54202C]">
                      {formatINR(product.price)}
                    </span>
                    <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.14em] text-[#242122]/60">
                      Inspect →
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}