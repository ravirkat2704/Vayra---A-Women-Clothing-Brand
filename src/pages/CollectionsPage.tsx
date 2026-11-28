import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ProductCard } from '../components/products/ProductCard';
import { collectionService, productService } from '../services';
import type { Collection, Product } from '../types';
import { useDocumentMeta } from '../utils/seo';

export function CollectionsPage() {
  const { slug } = useParams<{ slug?: string }>();
  const [collections, setCollections] = useState<Collection[]>([]);
  const [activeCollection, setActiveCollection] = useState<Collection | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    (async () => {
      const allCols = await collectionService.getCollections();
      if (!active) return;
      setCollections(allCols);

      if (slug) {
        const col = await collectionService.getCollectionBySlug(slug);
        if (!active) return;
        setActiveCollection(col);
        if (col) {
          const prods = await productService.getProducts({ collectionSlug: col.slug });
          if (active) setProducts(prods);
        } else {
          setProducts([]);
        }
      } else {
        setActiveCollection(null);
        setProducts([]);
      }
      if (active) setLoading(false);
    })();
    return () => {
      active = false;
    };
  }, [slug]);

  useDocumentMeta(
    activeCollection ? activeCollection.name : 'Curated Fashion Collections',
    activeCollection?.description ||
      'Explore all VAYRA seasonal edits across ethnic weaves, western tailoring, fusion capsules, and everyday luxury.'
  );

  // Individual Collection View
  if (slug) {
    if (!loading && !activeCollection) {
      return (
        <div className="mx-auto max-w-3xl px-4 py-24 text-center space-y-4">
          <h1 className="font-editorial text-4xl">Collection Not Found</h1>
          <Link to="/collections" className="inline-block bg-[#54202C] text-white px-6 py-3 text-xs uppercase tracking-[0.2em]">
            View All Collections
          </Link>
        </div>
      );
    }

    return (
      <div className="bg-[#FFFFFF] min-h-screen">
        {activeCollection && (
          <section className="relative bg-[#242122] text-[#F7F3ED] overflow-hidden">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <p className="text-[11px] uppercase tracking-[0.26em] text-[#B18A55]">
                  {activeCollection.season || 'VAYRA Capsule'} · {activeCollection.subtitle}
                </p>
                <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl">
                  {activeCollection.name}
                </h1>
                <p className="text-sm sm:text-base text-[#DCCDBB] leading-relaxed max-w-xl">
                  {activeCollection.description}
                </p>
                <p className="text-xs italic text-[#B18A55] border-l-2 border-[#B18A55] pl-3">
                  {activeCollection.editorialNote}
                </p>
              </div>
              <div className="lg:col-span-5">
                <div className="aspect-[4/3] overflow-hidden border border-[#B18A55]/40">
                  <img
                    src={activeCollection.bannerImage}
                    alt={activeCollection.name}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </section>
        )}

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="flex items-center justify-between mb-8">
            <p className="text-xs uppercase tracking-[0.2em] text-[#242122]/70">
              {products.length} Curated Pieces
            </p>
            <Link
              to="/collections"
              className="text-xs uppercase tracking-[0.18em] text-[#54202C] hover:underline"
            >
              ← All Collections
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Collections Index Page
  return (
    <div className="bg-[#F7F3ED] min-h-screen py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-[11px] uppercase tracking-[0.26em] text-[#B18A55] font-semibold">
            Seasonal &amp; Core Capsules
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl text-[#242122] mt-2">
            Curated Collections.
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#242122]/75 leading-relaxed">
            Browse every VAYRA edit — spanning Indian ethnic couture, contemporary western tailoring, everyday linens, and borderless fusion wear.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {collections.map((col) => (
            <Link
              key={col.id}
              to={`/collections/${col.slug}`}
              className="group grid grid-cols-1 sm:grid-cols-12 bg-white border border-[#DCCDBB] overflow-hidden hover:border-[#54202C] transition-colors"
            >
              <div className="sm:col-span-5 aspect-[3/4] sm:aspect-auto overflow-hidden bg-[#DCCDBB]/30">
                <img
                  src={col.cardImage}
                  alt={col.name}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.22em] text-[#B18A55] font-semibold">
                    {col.season || 'Capsule'} · {col.subtitle}
                  </span>
                  <h2 className="font-editorial text-2xl sm:text-3xl text-[#242122] mt-1 group-hover:text-[#54202C]">
                    {col.name}
                  </h2>
                  <p className="mt-2.5 text-sm text-[#242122]/75 leading-relaxed">
                    {col.description}
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#54202C] font-medium">
                  Explore Edit ({col.productIds.length} Pieces)
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
