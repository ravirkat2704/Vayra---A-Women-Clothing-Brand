import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Clock, Search, Trash2, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { categoryService, collectionService, productService } from '../../services';
import type { Category, Collection, Product } from '../../types';
import { formatINR } from '../../utils/formatters';

const SUGGESTIONS = [
  'Katan Silk Saree',
  'Charcoal Blazer',
  'Saree Gown',
  'Cotton-Linen Kurta',
  'Chanderi Sharara',
  'Pleated Jumpsuit',
];

export function FullScreenSearch() {
  const {
    isSearchOpen,
    setSearchOpen,
    recentSearches,
    recordSearch,
    clearRecentSearches,
  } = useStore();
  const [query, setQuery] = useState('');
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [collections, setCollections] = useState<Collection[]>([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isSearchOpen) {
      const timer = window.setTimeout(() => inputRef.current?.focus(), 60);
      return () => window.clearTimeout(timer);
    }
  }, [isSearchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isSearchOpen) setSearchOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isSearchOpen, setSearchOpen]);

  useEffect(() => {
    if (!isSearchOpen) return;
    let active = true;
    const clean = query.trim();

    if (!clean) {
      setProducts([]);
      setCategories([]);
      setCollections([]);
      return;
    }

    setLoading(true);
    const handle = window.setTimeout(async () => {
      const [prods, cats, cols] = await Promise.all([
        productService.searchProducts(clean),
        categoryService.searchCategories(clean),
        collectionService.searchCollections(clean),
      ]);
      if (!active) return;
      setProducts(prods);
      setCategories(cats.slice(0, 4));
      setCollections(cols.slice(0, 3));
      setLoading(false);
    }, 150);

    return () => {
      active = false;
      window.clearTimeout(handle);
    };
  }, [query, isSearchOpen]);

  if (!isSearchOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    recordSearch(query.trim());
    setSearchOpen(false);
    navigate(`/shop?search=${encodeURIComponent(query.trim())}`);
  };

  const pickTerm = (term: string) => {
    setQuery(term);
    recordSearch(term);
  };

  const hasQuery = query.trim().length > 0;
  const totalResults = products.length + categories.length + collections.length;

  return (
    <div
      className="fixed inset-0 z-[80] bg-[#F7F3ED]/98 backdrop-blur-md overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Search VAYRA catalog"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="flex items-center justify-between mb-8">
          <span className="text-[11px] uppercase tracking-[0.26em] text-[#B18A55] font-medium">
            Search the VAYRA Atelier
          </span>
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            aria-label="Close search"
            className="p-2 border border-[#242122]/20 hover:border-[#54202C] text-[#242122]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="relative border-b-2 border-[#54202C]/40 focus-within:border-[#54202C] pb-3">
          <Search className="absolute left-0 top-1.5 h-6 w-6 text-[#54202C]" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search sarees, blazers, jumpsuits, fusion capes, fabrics..."
            aria-label="Search products, categories, and collections"
            className="w-full bg-transparent pl-10 pr-24 font-editorial text-2xl sm:text-3xl text-[#242122] placeholder:text-[#242122]/40 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="absolute right-16 top-2 text-xs uppercase tracking-[0.16em] text-[#242122]/60 hover:text-[#54202C]"
            >
              Clear
            </button>
          )}
          <button
            type="submit"
            className="absolute right-0 top-1.5 inline-flex items-center gap-1 text-xs uppercase tracking-[0.18em] text-[#54202C] font-semibold"
          >
            Go <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </form>

        {/* Empty Query: Recent Searches & Suggestions */}
        {!hasQuery && (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-10">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[11px] uppercase tracking-[0.22em] text-[#242122]/70 font-semibold flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5 text-[#B18A55]" />
                  Recent Searches (Demo)
                </h3>
                {recentSearches.length > 0 && (
                  <button
                    type="button"
                    onClick={clearRecentSearches}
                    className="inline-flex items-center gap-1 text-[11px] text-[#242122]/60 hover:text-[#54202C]"
                  >
                    <Trash2 className="h-3 w-3" /> Clear
                  </button>
                )}
              </div>
              {recentSearches.length === 0 ? (
                <p className="text-sm text-[#242122]/60">No recent searches yet.</p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {recentSearches.map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => pickTerm(term)}
                      className="border border-[#DCCDBB] bg-white px-3.5 py-2 text-xs text-[#242122] hover:border-[#54202C] hover:text-[#54202C] transition-colors"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div>
              <h3 className="text-[11px] uppercase tracking-[0.22em] text-[#242122]/70 font-semibold mb-4">
                Curated Suggestions
              </h3>
              <div className="flex flex-wrap gap-2">
                {SUGGESTIONS.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => pickTerm(term)}
                    className="border border-[#B18A55]/40 bg-[#F7F3ED] px-3.5 py-2 text-xs text-[#54202C] hover:bg-[#54202C] hover:text-white transition-colors"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Active Search Results */}
        {hasQuery && (
          <div className="mt-8">
            {loading ? (
              <p className="text-sm text-[#242122]/70">Searching VAYRA catalog...</p>
            ) : totalResults === 0 ? (
              <div className="bg-white border border-[#DCCDBB] p-8 text-center">
                <p className="font-editorial text-2xl text-[#242122]">
                  No pieces matched &ldquo;{query}&rdquo;
                </p>
                <p className="text-sm text-[#242122]/70 mt-2">
                  Try searching for &ldquo;Saree&rdquo;, &ldquo;Blazer&rdquo;, &ldquo;Chanderi&rdquo;, &ldquo;Jumpsuit&rdquo;, or explore all categories.
                </p>
                <Link
                  to="/shop"
                  onClick={() => setSearchOpen(false)}
                  className="inline-flex items-center gap-2 mt-5 bg-[#54202C] text-[#F7F3ED] px-6 py-2.5 text-xs uppercase tracking-[0.18em]"
                >
                  Browse Full Collection
                </Link>
              </div>
            ) : (
              <div className="space-y-8">
                {(categories.length > 0 || collections.length > 0) && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {categories.length > 0 && (
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.22em] text-[#B18A55] font-semibold mb-2.5">
                          Matching Categories
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {categories.map((cat) => (
                            <Link
                              key={cat.id}
                              to={
                                cat.parentId === null
                                  ? `/shop?category=${cat.slug}`
                                  : `/shop?subcategory=${cat.slug}`
                              }
                              onClick={() => {
                                recordSearch(query);
                                setSearchOpen(false);
                              }}
                              className="bg-white border border-[#DCCDBB] px-3 py-1.5 text-xs hover:border-[#54202C]"
                            >
                              {cat.name}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                    {collections.length > 0 && (
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.22em] text-[#B18A55] font-semibold mb-2.5">
                          Matching Collections
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {collections.map((col) => (
                            <Link
                              key={col.id}
                              to={`/collections/${col.slug}`}
                              onClick={() => {
                                recordSearch(query);
                                setSearchOpen(false);
                              }}
                              className="bg-[#54202C]/10 border border-[#54202C]/30 px-3 py-1.5 text-xs text-[#54202C] hover:bg-[#54202C] hover:text-white transition-colors"
                            >
                              {col.name}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {products.length > 0 && (
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <p className="text-[10px] uppercase tracking-[0.22em] text-[#B18A55] font-semibold">
                        Pieces ({products.length})
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          recordSearch(query);
                          setSearchOpen(false);
                          navigate(`/shop?search=${encodeURIComponent(query.trim())}`);
                        }}
                        className="text-xs uppercase tracking-[0.16em] text-[#54202C] hover:underline"
                      >
                        View all in Shop →
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                      {products.slice(0, 6).map((p) => (
                        <Link
                          key={p.id}
                          to={`/product/${p.slug}`}
                          onClick={() => {
                            recordSearch(query);
                            setSearchOpen(false);
                          }}
                          className="flex gap-3.5 bg-white border border-[#DCCDBB]/70 p-2.5 hover:border-[#54202C] transition-colors group"
                        >
                          <img
                            src={p.images[0]?.url}
                            alt={p.name}
                            className="h-24 w-18 object-cover object-top shrink-0 bg-[#DCCDBB]/30"
                          />
                          <div className="min-w-0 flex flex-col justify-between py-0.5">
                            <div>
                              <span className="text-[10px] uppercase tracking-[0.16em] text-[#B18A55]">
                                {p.productType}
                              </span>
                              <h4 className="font-editorial text-base leading-snug text-[#242122] group-hover:text-[#54202C] line-clamp-2">
                                {p.name}
                              </h4>
                            </div>
                            <p className="text-xs font-medium text-[#242122]">
                              {formatINR(p.price)}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
