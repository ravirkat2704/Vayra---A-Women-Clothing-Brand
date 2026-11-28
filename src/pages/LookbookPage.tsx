import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { contentService, productService } from '../services';
import type { LookbookEntry, Product } from '../types';
import { formatINR } from '../utils/formatters';
import { useDocumentMeta } from '../utils/seo';

export function LookbookPage() {
  useDocumentMeta(
    'Editorial Lookbook',
    'Campaign chapters, styling stories, and shop-the-look narratives from VAYRA.'
  );

  const [entries, setEntries] = useState<LookbookEntry[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const { addToBag } = useStore();

  useEffect(() => {
    let active = true;
    (async () => {
      const [lb, prods] = await Promise.all([
        contentService.getLookbooks(),
        productService.getProducts(),
      ]);
      if (!active) return;
      setEntries(lb);
      setProducts(prods);
    })();
    return () => {
      active = false;
    };
  }, []);

  const productMap = new Map(products.map((p) => [p.id, p]));

  return (
    <div className="bg-[#F7F3ED] min-h-screen py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-[11px] uppercase tracking-[0.26em] text-[#B18A55] font-semibold">
            Seasonal Campaigns · 2026
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl text-[#242122] mt-2">
            The VAYRA Lookbook.
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#242122]/75 leading-relaxed">
            Four editorial chapters uniting Indian looms, sculptural western cuts, and effortless dusk silhouettes. Select any garment within a story to shop the look.
          </p>
        </div>

        <div className="space-y-16">
          {entries.map((entry, idx) => {
            const featured = entry.featuredProductIds
              .map((id) => productMap.get(id))
              .filter((p): p is Product => Boolean(p));

            return (
              <section
                key={entry.id}
                className="bg-white border border-[#DCCDBB] grid grid-cols-1 lg:grid-cols-12 overflow-hidden"
              >
                <div
                  className={`lg:col-span-6 aspect-[4/3] lg:aspect-auto overflow-hidden bg-[#242122] ${
                    idx % 2 === 1 ? 'lg:order-2' : ''
                  }`}
                >
                  <img
                    src={entry.image}
                    alt={entry.title}
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                </div>

                <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.24em] text-[#B18A55] font-semibold">
                      {entry.season}
                    </span>
                    <h2 className="font-editorial text-3xl sm:text-4xl text-[#242122] mt-1">
                      {entry.title}
                    </h2>
                    <p className="mt-3 text-sm sm:text-base text-[#242122]/80 leading-relaxed">
                      {entry.story}
                    </p>
                    <blockquote className="mt-5 border-l-2 border-[#54202C] pl-4 font-editorial italic text-xl text-[#54202C]">
                      &ldquo;{entry.editorialQuote}&rdquo;
                    </blockquote>
                  </div>

                  <div className="mt-8 pt-6 border-t border-[#DCCDBB]">
                    <p className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-[#B18A55] font-semibold mb-4">
                      <Sparkles className="h-3.5 w-3.5" /> Shop This Chapter
                    </p>
                    <div className="space-y-3">
                      {featured.map((prod) => (
                        <div
                          key={prod.id}
                          className="flex items-center justify-between gap-3 bg-[#F7F3ED] p-2.5 border border-[#DCCDBB]/70"
                        >
                          <Link
                            to={`/product/${prod.slug}`}
                            className="flex items-center gap-3 min-w-0 flex-1"
                          >
                            <img
                              src={prod.images[0]?.url}
                              alt={prod.name}
                              className="h-14 w-11 object-cover object-top shrink-0"
                            />
                            <div className="min-w-0">
                              <p className="font-editorial text-base text-[#242122] truncate">
                                {prod.name}
                              </p>
                              <p className="text-xs font-semibold text-[#54202C]">
                                {formatINR(prod.price)}
                              </p>
                            </div>
                          </Link>
                          <button
                            type="button"
                            onClick={() => addToBag(prod)}
                            aria-label={`Add ${prod.name} to bag`}
                            className="inline-flex items-center gap-1.5 bg-[#54202C] text-white px-3 py-2 text-[10px] uppercase tracking-[0.16em] shrink-0 hover:bg-[#3C151E]"
                          >
                            <ShoppingBag className="h-3 w-3" /> Add
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
