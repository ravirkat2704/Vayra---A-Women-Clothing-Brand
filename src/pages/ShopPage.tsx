import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import { ProductCard } from '../components/products/ProductCard';
import { categoryService, productService } from '../services';
import type { FacetMetadata } from '../services/productService';
import type { Category, Product, SortOption, StandardSize } from '../types';
import { formatINR } from '../utils/formatters';
import { useDocumentMeta } from '../utils/seo';

const PAGE_SIZE = 9;

export function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategorySlug = searchParams.get('category') || '';
  const activeSubcategorySlug = searchParams.get('subcategory') || '';
  const activeOccasionParam = searchParams.get('occasion') || '';
  const activeSearchParam = searchParams.get('search') || '';

  const [categories, setCategories] = useState<Category[]>([]);
  const [allInScope, setAllInScope] = useState<Product[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [facets, setFacets] = useState<FacetMetadata | null>(null);
  const [loading, setLoading] = useState(true);

  const [searchInput, setSearchInput] = useState(activeSearchParam);
  const [selectedSizes, setSelectedSizes] = useState<StandardSize[]>([]);
  const [selectedColours, setSelectedColours] = useState<string[]>([]);
  const [selectedFabrics, setSelectedFabrics] = useState<string[]>([]);
  const [selectedOccasions, setSelectedOccasions] = useState<string[]>(
    activeOccasionParam ? [activeOccasionParam] : []
  );
  const [maxPrice, setMaxPrice] = useState<number>(50000);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [discountedOnly, setDiscountedOnly] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Keep occasion & search synced with URL query params
  useEffect(() => {
    setSearchInput(activeSearchParam);
  }, [activeSearchParam]);

  useEffect(() => {
    if (activeOccasionParam) {
      setSelectedOccasions([activeOccasionParam]);
    }
  }, [activeOccasionParam]);

  // Load categories
  useEffect(() => {
    categoryService.getCategories().then(setCategories);
  }, []);

  const currentCategory = useMemo(
    () => categories.find((c) => c.slug === activeCategorySlug) || null,
    [categories, activeCategorySlug]
  );

  const subcategories = useMemo(
    () =>
      currentCategory
        ? categories.filter((c) => c.parentId === currentCategory.id)
        : [],
    [categories, currentCategory]
  );

  const topCategories = useMemo(
    () => categories.filter((c) => c.parentId === null),
    [categories]
  );

  useDocumentMeta(
    currentCategory ? currentCategory.name : 'Shop All Women’s Fashion',
    currentCategory?.description ||
      'Browse VAYRA across Indian ethnic wear, contemporary western silhouettes, fusion capsules, occasion outfits, and accessories.'
  );

  // Load category-scoped facets so irrelevant filters are never displayed
  useEffect(() => {
    let active = true;
    (async () => {
      const scoped = await productService.getProducts({
        categorySlug: activeCategorySlug || undefined,
        subcategorySlug: activeSubcategorySlug || undefined,
      });
      if (!active) return;
      setAllInScope(scoped);
      const f = await productService.getFacetMetadata(scoped);
      if (!active) return;
      setFacets(f);
      setMaxPrice(f.maxPrice);
    })();
    return () => {
      active = false;
    };
  }, [activeCategorySlug, activeSubcategorySlug]);

  // Load filtered & sorted products
  useEffect(() => {
    let active = true;
    setLoading(true);
    (async () => {
      const res = await productService.getProducts({
        categorySlug: activeCategorySlug || undefined,
        subcategorySlug: activeSubcategorySlug || undefined,
        search: searchInput || undefined,
        sizes: selectedSizes.length ? selectedSizes : undefined,
        colours: selectedColours.length ? selectedColours : undefined,
        fabrics: selectedFabrics.length ? selectedFabrics : undefined,
        occasions: selectedOccasions.length ? selectedOccasions : undefined,
        priceRange: facets ? [0, maxPrice] : undefined,
        inStockOnly,
        discountedOnly,
        sortBy,
      });
      if (!active) return;
      setProducts(res);
      setVisibleCount(PAGE_SIZE);
      setLoading(false);
    })();
    return () => {
      active = false;
    };
  }, [
    activeCategorySlug,
    activeSubcategorySlug,
    searchInput,
    selectedSizes,
    selectedColours,
    selectedFabrics,
    selectedOccasions,
    maxPrice,
    inStockOnly,
    discountedOnly,
    sortBy,
    facets,
  ]);

  const toggleItem = <T,>(arr: T[], val: T, setter: (next: T[]) => void) => {
    setter(arr.includes(val) ? arr.filter((i) => i !== val) : [...arr, val]);
  };

  const resetFilters = () => {
    setSearchInput('');
    setSelectedSizes([]);
    setSelectedColours([]);
    setSelectedFabrics([]);
    setSelectedOccasions([]);
    setInStockOnly(false);
    setDiscountedOnly(false);
    if (facets) setMaxPrice(facets.maxPrice);
    setSearchParams(activeCategorySlug ? { category: activeCategorySlug } : {});
  };

  const selectCategory = (slug: string) => {
    setSelectedSizes([]);
    setSelectedColours([]);
    setSelectedFabrics([]);
    setSelectedOccasions([]);
    if (!slug) {
      setSearchParams({});
    } else {
      setSearchParams({ category: slug });
    }
  };

  const selectSubcategory = (slug: string) => {
    const next: Record<string, string> = {};
    if (activeCategorySlug) next.category = activeCategorySlug;
    if (slug && slug !== activeSubcategorySlug) next.subcategory = slug;
    setSearchParams(next);
  };

  const visibleProducts = products.slice(0, visibleCount);
  const hasMore = visibleCount < products.length;

  const filterPanelContent = (
    <div className="space-y-6">
      {/* Category */}
      <div>
        <h3 className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#54202C] mb-3">
          Category
        </h3>
        <div className="space-y-1.5">
          <button
            type="button"
            onClick={() => selectCategory('')}
            className={`block w-full text-left text-sm py-1 transition-colors ${
              !activeCategorySlug
                ? 'font-semibold text-[#54202C]'
                : 'text-[#242122]/80 hover:text-[#54202C]'
            }`}
          >
            All Categories
          </button>
          {topCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => selectCategory(cat.slug)}
              className={`block w-full text-left text-sm py-1 transition-colors ${
                activeCategorySlug === cat.slug
                  ? 'font-semibold text-[#54202C]'
                  : 'text-[#242122]/80 hover:text-[#54202C]'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Subcategories (Contextual) */}
      {subcategories.length > 0 && (
        <div className="pt-4 border-t border-[#DCCDBB]">
          <h3 className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#54202C] mb-3">
            Subcategory
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {subcategories.map((sub) => (
              <button
                key={sub.id}
                type="button"
                onClick={() => selectSubcategory(sub.slug)}
                className={`px-2.5 py-1 text-xs border transition-colors ${
                  activeSubcategorySlug === sub.slug
                    ? 'bg-[#54202C] text-white border-[#54202C]'
                    : 'bg-white text-[#242122] border-[#DCCDBB] hover:border-[#54202C]'
                }`}
              >
                {sub.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Price Range */}
      {facets && facets.maxPrice > facets.minPrice && (
        <div className="pt-4 border-t border-[#DCCDBB]">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#54202C]">
              Max Price
            </h3>
            <span className="text-xs font-semibold text-[#242122]">
              Up to {formatINR(maxPrice)}
            </span>
          </div>
          <input
            type="range"
            min={facets.minPrice}
            max={facets.maxPrice}
            step={500}
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            aria-label="Filter by maximum price"
            className="w-full accent-[#54202C]"
          />
          <div className="flex justify-between text-[10px] text-[#242122]/60 mt-1">
            <span>{formatINR(facets.minPrice)}</span>
            <span>{formatINR(facets.maxPrice)}</span>
          </div>
        </div>
      )}

      {/* Size Filter (Only sizes present in current scope) */}
      {facets && facets.availableSizes.length > 0 && (
        <div className="pt-4 border-t border-[#DCCDBB]">
          <h3 className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#54202C] mb-3">
            Size
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {facets.availableSizes.map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => toggleItem(selectedSizes, size, setSelectedSizes)}
                className={`px-2.5 py-1 text-xs border transition-colors ${
                  selectedSizes.includes(size)
                    ? 'bg-[#54202C] text-white border-[#54202C]'
                    : 'bg-white text-[#242122] border-[#DCCDBB] hover:border-[#54202C]'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Colour Filter */}
      {facets && facets.availableColours.length > 0 && (
        <div className="pt-4 border-t border-[#DCCDBB]">
          <h3 className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#54202C] mb-3">
            Colour
          </h3>
          <div className="space-y-1.5">
            {facets.availableColours.map((col) => (
              <label
                key={col.name}
                className="flex items-center gap-2.5 text-xs text-[#242122]/85 cursor-pointer py-0.5"
              >
                <input
                  type="checkbox"
                  checked={selectedColours.includes(col.name)}
                  onChange={() =>
                    toggleItem(selectedColours, col.name, setSelectedColours)
                  }
                  className="accent-[#54202C]"
                />
                <span
                  className="h-3 w-3 rounded-full border border-[#242122]/25"
                  style={{ backgroundColor: col.hex }}
                />
                <span>{col.name}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Occasion Filter */}
      {facets && facets.availableOccasions.length > 0 && (
        <div className="pt-4 border-t border-[#DCCDBB]">
          <h3 className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#54202C] mb-3">
            Occasion
          </h3>
          <div className="space-y-1.5">
            {facets.availableOccasions.map((occ) => (
              <label
                key={occ}
                className="flex items-center gap-2.5 text-xs text-[#242122]/85 cursor-pointer py-0.5"
              >
                <input
                  type="checkbox"
                  checked={selectedOccasions.includes(occ)}
                  onChange={() =>
                    toggleItem(selectedOccasions, occ, setSelectedOccasions)
                  }
                  className="accent-[#54202C]"
                />
                <span>{occ}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Fabric Filter */}
      {facets && facets.availableFabrics.length > 1 && (
        <div className="pt-4 border-t border-[#DCCDBB]">
          <h3 className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#54202C] mb-3">
            Fabric
          </h3>
          <div className="space-y-1.5 max-h-44 overflow-y-auto pr-1">
            {facets.availableFabrics.map((fab) => (
              <label
                key={fab}
                className="flex items-start gap-2.5 text-xs text-[#242122]/85 cursor-pointer py-0.5"
              >
                <input
                  type="checkbox"
                  checked={selectedFabrics.includes(fab)}
                  onChange={() => toggleItem(selectedFabrics, fab, setSelectedFabrics)}
                  className="accent-[#54202C] mt-0.5"
                />
                <span className="leading-snug">{fab}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Availability & Demo Discount */}
      <div className="pt-4 border-t border-[#DCCDBB] space-y-2">
        <label className="flex items-center gap-2.5 text-xs text-[#242122] cursor-pointer">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
            className="accent-[#54202C]"
          />
          <span>In Stock Only</span>
        </label>
        {facets?.hasDiscountedItems && (
          <label className="flex items-center gap-2.5 text-xs text-[#242122] cursor-pointer">
            <input
              type="checkbox"
              checked={discountedOnly}
              onChange={(e) => setDiscountedOnly(e.target.checked)}
              className="accent-[#54202C]"
            />
            <span>Demo Offer Price Only</span>
          </label>
        )}
      </div>

      <button
        type="button"
        onClick={resetFilters}
        className="w-full inline-flex items-center justify-center gap-2 border border-[#242122]/25 py-2.5 text-[11px] uppercase tracking-[0.18em] text-[#242122] hover:border-[#54202C] hover:text-[#54202C]"
      >
        <RotateCcw className="h-3.5 w-3.5" /> Reset All Filters
      </button>
    </div>
  );

  return (
    <div className="bg-[#FFFFFF] min-h-screen">
      {/* Category / Collection Banner */}
      <section className="relative bg-[#F7F3ED] border-b border-[#DCCDBB] overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#B18A55] font-medium">
              VAYRA Catalog · {allInScope.length} Curated Pieces
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl text-[#242122] mt-2">
              {currentCategory ? currentCategory.name : 'All Women’s Fashion'}
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#242122]/75 max-w-2xl leading-relaxed">
              {currentCategory
                ? currentCategory.description
                : 'Discover handcrafted Indian ethnic weaves, architectural western suiting, borderless fusion capsules, occasion silhouettes, everyday linens, and artisanal accessories.'}
            </p>
          </div>
          <div className="lg:col-span-4 hidden lg:block">
            <div className="aspect-[16/10] overflow-hidden border border-[#DCCDBB]">
              <img
                src={currentCategory?.image || '/images/hero-campaign.jpg'}
                alt={currentCategory?.name || 'VAYRA Multi-Category Fashion'}
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Toolbar: Search, Mobile Filter Trigger, Count, Sort */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#DCCDBB]">
          <div className="flex items-center gap-3 flex-1">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden inline-flex items-center gap-2 border border-[#242122]/30 px-4 py-2 text-xs uppercase tracking-[0.16em]"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Filters
            </button>

            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-[#242122]/45" />
              <input
                type="search"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Filter by piece, fabric, SKU..."
                aria-label="Filter products by keyword"
                className="w-full border border-[#DCCDBB] bg-[#F7F3ED]/60 pl-9 pr-3 py-2 text-xs text-[#242122] focus:border-[#54202C] focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-center justify-between md:justify-end gap-4">
            <p className="text-xs text-[#242122]/70">
              Showing <span className="font-semibold text-[#242122]">{visibleProducts.length}</span> of{' '}
              <span className="font-semibold text-[#242122]">{products.length}</span> pieces
            </p>

            <div className="flex items-center gap-2">
              <label htmlFor="vayra-sort" className="text-[11px] uppercase tracking-[0.16em] text-[#242122]/65">
                Sort
              </label>
              <select
                id="vayra-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="border border-[#DCCDBB] bg-white px-3 py-2 text-xs text-[#242122] focus:border-[#54202C] focus:outline-none"
              >
                <option value="featured">Featured</option>
                <option value="newest">New Arrivals</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="demo_popular">House Icons (Demo)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Main Grid + Sidebar */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <aside className="hidden lg:block lg:col-span-3">
            <div className="sticky top-24 bg-[#F7F3ED]/70 border border-[#DCCDBB] p-5">
              {filterPanelContent}
            </div>
          </aside>

          <div className="lg:col-span-9">
            {loading ? (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div
                    key={i}
                    className="aspect-[3/4] bg-[#F7F3ED] animate-pulse border border-[#DCCDBB]/40"
                  />
                ))}
              </div>
            ) : visibleProducts.length === 0 ? (
              <div className="bg-[#F7F3ED] border border-[#DCCDBB] p-10 text-center space-y-4">
                <h2 className="font-editorial text-2xl text-[#242122]">
                  No pieces matched your selected filters
                </h2>
                <p className="text-sm text-[#242122]/75 max-w-md mx-auto">
                  Try widening your price range, clearing colour or size filters, or browsing all VAYRA categories.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="bg-[#54202C] text-[#F7F3ED] px-6 py-2.5 text-xs uppercase tracking-[0.18em]"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
                  {visibleProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>

                {hasMore && (
                  <div className="mt-10 text-center">
                    <button
                      type="button"
                      onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                      className="border border-[#54202C] text-[#54202C] hover:bg-[#54202C] hover:text-white px-8 py-3 text-xs uppercase tracking-[0.2em] transition-colors"
                    >
                      Load More Pieces ({products.length - visibleCount} remaining)
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-[75] lg:hidden" role="dialog" aria-modal="true" aria-label="Product Filters">
          <div
            className="fixed inset-0 bg-[#242122]/60 backdrop-blur-xs"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <aside className="fixed inset-y-0 left-0 w-full max-w-xs bg-[#F7F3ED] p-5 overflow-y-auto shadow-2xl border-r border-[#DCCDBB]">
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#DCCDBB]">
              <span className="font-editorial text-2xl text-[#242122]">Filter Catalog</span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="p-2"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {filterPanelContent}
          </aside>
        </div>
      )}
    </div>
  );
}
