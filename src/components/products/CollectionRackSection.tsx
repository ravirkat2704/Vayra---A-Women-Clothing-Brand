import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Heart, ShoppingBag, Sparkles, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import type { Product, StandardSize } from '../../types';
import { formatINR } from '../../utils/formatters';
import { getImageObjectClass } from '../../utils/imageFocal';
import { Button } from '../common/Button';
import { Reveal } from '../common/Reveal';
import { SectionHeader } from '../common/SectionHeader';

const RACK_FILTERS = [
  { id: 'all', label: 'All Pieces' },
  { id: 'sarees', label: 'Sarees' },
  { id: 'dresses', label: 'Dresses' },
  { id: 'kurtas', label: 'Kurtas' },
  { id: 'lehengas', label: 'Lehengas' },
  { id: 'coords', label: 'Co-ord Sets' },
  { id: 'tops', label: 'Tops' },
  { id: 'western', label: 'Western Wear' },
  { id: 'fusion', label: 'Fusion Wear' },
] as const;

type RackFilterId = (typeof RACK_FILTERS)[number]['id'];

export function CollectionRackSection({ products }: { products: Product[] }) {
  const [activeFilter, setActiveFilter] = useState<RackFilterId>('all');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [overlayImgIdx, setOverlayImgIdx] = useState(0);
  const [overlaySize, setOverlaySize] = useState<StandardSize | undefined>(undefined);
  const [overlayColour, setOverlayColour] = useState<string>('');

  const desktopRailRef = useRef<HTMLDivElement>(null);
  const mobileRailRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const [isDragging, setIsDragging] = useState(false);
  const dragState = useRef({ startX: 0, scrollLeft: 0, moved: false });

  const { addToBag, toggleWishlist, isWishlisted } = useStore();

  const filtered = useMemo(() => {
    switch (activeFilter) {
      case 'sarees':
        return products.filter((p) => p.subcategoryId.includes('saree'));
      case 'dresses':
        return products.filter(
          (p) =>
            p.subcategoryId.includes('dress') ||
            p.subcategoryId.includes('anarkali') ||
            p.subcategoryId.includes('contemporary-sarees')
        );
      case 'kurtas':
        return products.filter(
          (p) =>
            p.subcategoryId.includes('cotton-sets') ||
            p.subcategoryId.includes('anarkali') ||
            p.subcategoryId.includes('sharara')
        );
      case 'lehengas':
        return products.filter(
          (p) => p.subcategoryId.includes('lehenga') || p.subcategoryId.includes('sharara')
        );
      case 'coords':
        return products.filter(
          (p) => p.subcategoryId.includes('coord') || p.subcategoryId.includes('jumpsuits')
        );
      case 'tops':
        return products.filter(
          (p) =>
            p.subcategoryId.includes('skirts') ||
            p.subcategoryId.includes('tops') ||
            p.subcategoryId.includes('designer-tunics')
        );
      case 'western':
        return products.filter((p) => p.productType === 'western');
      case 'fusion':
        return products.filter((p) => p.productType === 'fusion');
      case 'all':
      default:
        return products;
    }
  }, [activeFilter, products]);

  const updateScrollBounds = () => {
    const el = desktopRailRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  useEffect(() => {
    const el = desktopRailRef.current;
    const mEl = mobileRailRef.current;
    if (el) el.scrollTo({ left: 0, behavior: 'auto' });
    if (mEl) mEl.scrollTo({ left: 0, behavior: 'auto' });
    const t = window.setTimeout(updateScrollBounds, 60);
    return () => window.clearTimeout(t);
  }, [activeFilter, filtered.length]);

  useEffect(() => {
    window.addEventListener('resize', updateScrollBounds);
    return () => window.removeEventListener('resize', updateScrollBounds);
  }, []);

  const slideRail = (dir: -1 | 1, isMobile = false) => {
    const el = isMobile ? mobileRailRef.current : desktopRailRef.current;
    if (!el) return;
    const step = Math.min(el.clientWidth * 0.75, 480);
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const onMouseDown = (e: React.MouseEvent) => {
    const el = desktopRailRef.current;
    if (!el) return;
    setIsDragging(true);
    dragState.current = {
      startX: e.pageX - el.offsetLeft,
      scrollLeft: el.scrollLeft,
      moved: false,
    };
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !desktopRailRef.current) return;
    const x = e.pageX - desktopRailRef.current.offsetLeft;
    const walk = (x - dragState.current.startX) * 1.15;
    if (Math.abs(walk) > 6) dragState.current.moved = true;
    desktopRailRef.current.scrollLeft = dragState.current.scrollLeft - walk;
  };

  const endDrag = () => setIsDragging(false);

  useEffect(() => {
    if (!selectedProduct) return;
    setOverlayImgIdx(0);
    setOverlaySize(
      selectedProduct.sizeVariants.find((s) => s.available)?.size ??
        selectedProduct.sizeVariants[0]?.size
    );
    setOverlayColour(selectedProduct.colourVariants[0]?.name ?? 'Signature');
  }, [selectedProduct]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedProduct) setSelectedProduct(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedProduct]);

  return (
    <section className="bg-[#F7F3ED] py-16 sm:py-24 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Atelier Boutique Rail"
            title="The Collection Rack."
            subtitle="Filter by silhouette and slide along our brass garment rail. Select any hanging piece to inspect fabric, drape, and sizes."
          />
        </Reveal>

        {/* Filter Chips */}
        <div
          className="mt-8 flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 justify-start lg:justify-center"
          role="tablist"
          aria-label="Filter collection rack"
        >
          {RACK_FILTERS.map((chip) => (
            <button
              key={chip.id}
              type="button"
              role="tab"
              aria-selected={activeFilter === chip.id}
              onClick={() => setActiveFilter(chip.id)}
              className={`shrink-0 px-4 py-2 text-[11px] uppercase tracking-[0.16em] border transition-colors ${
                activeFilter === chip.id
                  ? 'bg-[#54202C] text-[#F7F3ED] border-[#54202C]'
                  : 'bg-white text-[#242122] border-[#DCCDBB] hover:border-[#54202C]'
              }`}
            >
              {chip.label}
            </button>
          ))}
        </div>

        {/* Rail Controls Bar (Desktop & Mobile) */}
        <div className="mt-6 flex items-center justify-between gap-4">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#242122]/65">
            Showing <span className="font-semibold text-[#54202C]">{filtered.length}</span>{' '}
            {filtered.length === 1 ? 'Piece' : 'Pieces'} on Rail
          </p>

          {/* Desktop Prev / Next */}
          <div className="hidden lg:flex items-center gap-2">
            <button
              type="button"
              onClick={() => slideRail(-1, false)}
              disabled={!canScrollLeft}
              aria-label="Previous items on rail"
              className="flex h-10 w-10 items-center justify-center border border-[#242122]/25 bg-white text-[#242122] hover:border-[#54202C] hover:text-[#54202C] disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => slideRail(1, false)}
              disabled={!canScrollRight}
              aria-label="Next items on rail"
              className="flex h-10 w-10 items-center justify-center border border-[#242122]/25 bg-white text-[#242122] hover:border-[#54202C] hover:text-[#54202C] disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {/* Mobile Prev / Next */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => slideRail(-1, true)}
              aria-label="Previous rack piece"
              className="flex h-9 w-9 items-center justify-center border border-[#242122]/25 bg-white text-[#242122]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => slideRail(1, true)}
              aria-label="Next rack piece"
              className="flex h-9 w-9 items-center justify-center border border-[#242122]/25 bg-white text-[#242122]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Desktop Interactive Clothes Rail */}
        <div className="hidden lg:block mt-6 relative">
          {/* Brass Horizontal Rail Bar */}
          <div className="relative h-3 bg-gradient-to-b from-[#CCA978] via-[#B18A55] to-[#836235] rounded-full shadow-md mx-4">
            <div className="absolute -left-2 -top-1.5 h-6 w-3 rounded-sm bg-[#242122]" />
            <div className="absolute -right-2 -top-1.5 h-6 w-3 rounded-sm bg-[#242122]" />
          </div>

          {/* Side Floating Prev/Next Buttons when overflow exists */}
          {canScrollLeft && (
            <button
              type="button"
              onClick={() => slideRail(-1, false)}
              aria-label="Slide rail left"
              className="absolute left-0 top-1/2 -translate-y-1/2 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/95 border border-[#B18A55] text-[#54202C] shadow-lg hover:bg-[#54202C] hover:text-white transition-colors"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
          )}
          {canScrollRight && (
            <button
              type="button"
              onClick={() => slideRail(1, false)}
              aria-label="Slide rail right"
              className="absolute right-0 top-1/2 -translate-y-1/2 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/95 border border-[#B18A55] text-[#54202C] shadow-lg hover:bg-[#54202C] hover:text-white transition-colors"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          )}

          <div
            ref={desktopRailRef}
            onScroll={updateScrollBounds}
            onMouseDown={onMouseDown}
            onMouseMove={onMouseMove}
            onMouseUp={endDrag}
            onMouseLeave={endDrag}
            onClickCapture={(e) => {
              if (dragState.current.moved) {
                e.preventDefault();
                dragState.current.moved = false;
              }
            }}
            className={`flex gap-5 overflow-x-auto no-scrollbar px-6 pt-0 pb-8 snap-x ${
              isDragging ? 'cursor-grabbing select-none' : 'cursor-grab'
            }`}
          >
            {filtered.map((product) => {
              const isHovered = hoveredId === product.id;
              const imgUrl = product.images[0]?.url;
              return (
                <button
                  key={product.id}
                  type="button"
                  onMouseEnter={() => setHoveredId(product.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onClick={() => setSelectedProduct(product)}
                  className="group relative shrink-0 w-52 flex flex-col items-center text-left focus:outline-none snap-start"
                >
                  {/* Hanger Hook & Neck */}
                  <div
                    className={`flex flex-col items-center transition-transform duration-300 ${
                      isHovered ? 'translate-y-1 scale-105' : ''
                    }`}
                  >
                    <svg viewBox="0 0 120 44" className="w-28 h-11 -mt-1" fill="none" aria-hidden="true">
                      <path
                        d="M60 2 C64 2, 66 7, 60 11 L60 16"
                        stroke="#B18A55"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                      <path
                        d="M12 40 L60 16 L108 40"
                        stroke="#242122"
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>

                  {/* Hanging Garment Card */}
                  <div
                    className={`w-full bg-white border transition-all duration-300 -mt-1 ${
                      isHovered
                        ? 'border-[#54202C] shadow-[0_24px_45px_-12px_rgba(36,33,34,0.3)] -translate-y-1 scale-[1.04]'
                        : 'border-[#DCCDBB] shadow-md'
                    }`}
                  >
                    <div className="aspect-[3/4] overflow-hidden bg-[#F7F3ED] relative">
                      <img
                        src={imgUrl}
                        alt={product.name}
                        loading="lazy"
                        className={`h-full w-full object-cover ${getImageObjectClass(imgUrl)}`}
                      />
                      <span className="absolute top-2.5 left-2.5 bg-white/90 px-2 py-0.5 text-[9px] uppercase tracking-[0.18em] text-[#54202C]">
                        {product.sku}
                      </span>
                    </div>

                    <div className="p-3.5 border-t border-[#DCCDBB]/50">
                      <p className="text-[9px] uppercase tracking-[0.18em] text-[#B18A55]">
                        {product.productType}
                      </p>
                      <p className="font-editorial text-base text-[#242122] truncate mt-0.5">
                        {product.name}
                      </p>
                      <div className="mt-1.5 flex items-center justify-between">
                        <span className="text-xs font-semibold text-[#54202C]">
                          {formatINR(product.price)}
                        </span>
                        <span
                          className={`text-[10px] uppercase tracking-[0.14em] transition-opacity ${
                            isHovered ? 'opacity-100 text-[#54202C]' : 'opacity-60 text-[#242122]'
                          }`}
                        >
                          Inspect →
                        </span>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile / Tablet Touch Carousel */}
        <div
          ref={mobileRailRef}
          className="lg:hidden mt-6 flex gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-3"
        >
          {filtered.map((product) => {
            const imgUrl = product.images[0]?.url;
            return (
              <button
                key={product.id}
                type="button"
                onClick={() => setSelectedProduct(product)}
                className="snap-start shrink-0 w-[68vw] sm:w-[44vw] bg-white border border-[#DCCDBB] text-left"
              >
                <div className="aspect-[3/4] overflow-hidden bg-[#F7F3ED]">
                  <img
                    src={imgUrl}
                    alt={product.name}
                    loading="lazy"
                    className={`h-full w-full object-cover ${getImageObjectClass(imgUrl)}`}
                  />
                </div>
                <div className="p-3.5">
                  <p className="text-[9px] uppercase tracking-[0.2em] text-[#B18A55]">
                    {product.productType}
                  </p>
                  <p className="font-editorial text-base text-[#242122] truncate mt-0.5">
                    {product.name}
                  </p>
                  <p className="text-xs font-semibold text-[#54202C] mt-1">
                    {formatINR(product.price)}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Large Rack Product Detail Overlay */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-[85] flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`Inspect ${selectedProduct.name}`}
        >
          <div
            className="fixed inset-0 bg-[#242122]/60 backdrop-blur-md"
            onClick={() => setSelectedProduct(null)}
          />
          <div className="relative z-10 w-full max-w-5xl bg-white border border-[#B18A55]/60 shadow-2xl max-h-[92vh] overflow-y-auto grid grid-cols-1 md:grid-cols-12">
            <button
              type="button"
              onClick={() => setSelectedProduct(null)}
              aria-label="Close garment overlay"
              className="absolute top-3.5 right-3.5 z-20 flex h-9 w-9 items-center justify-center bg-white border border-[#DCCDBB] text-[#242122] hover:text-[#54202C]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="md:col-span-6 bg-[#F7F3ED] p-5 flex flex-col gap-3">
              <div className="relative aspect-[3/4] overflow-hidden bg-white">
                {(() => {
                  const activeUrl =
                    selectedProduct.images[overlayImgIdx]?.url ?? selectedProduct.images[0]?.url;
                  return (
                    <img
                      src={activeUrl}
                      alt={selectedProduct.name}
                      className={`h-full w-full object-cover ${getImageObjectClass(activeUrl)}`}
                    />
                  );
                })()}
                {selectedProduct.images[overlayImgIdx]?.view && (
                  <span className="absolute bottom-3 left-3 bg-[#242122]/85 text-[#F7F3ED] px-2.5 py-1 text-[9px] uppercase tracking-[0.2em]">
                    {selectedProduct.images[overlayImgIdx].view} view
                  </span>
                )}
              </div>
              {selectedProduct.images.length > 1 && (
                <div className="flex gap-2.5">
                  {selectedProduct.images.map((img, i) => (
                    <button
                      key={img.id}
                      type="button"
                      onClick={() => setOverlayImgIdx(i)}
                      className={`flex items-center gap-2 border px-2.5 py-1.5 text-[10px] uppercase tracking-[0.16em] ${
                        i === overlayImgIdx
                          ? 'border-[#54202C] bg-white text-[#54202C]'
                          : 'border-[#DCCDBB] bg-white/70 text-[#242122]'
                      }`}
                    >
                      <img
                        src={img.url}
                        alt=""
                        className={`h-8 w-6 object-cover ${getImageObjectClass(img.url)}`}
                      />
                      {img.view}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
              <div className="space-y-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-[#B18A55] font-semibold">
                    <Sparkles className="h-3 w-3" /> Selected From Rack · {selectedProduct.sku}
                  </span>
                  <h3 className="font-editorial text-3xl text-[#242122] mt-1">
                    {selectedProduct.name}
                  </h3>
                  <p className="text-xl font-semibold text-[#54202C] mt-2">
                    {formatINR(selectedProduct.price)}
                  </p>
                </div>

                <p className="text-sm text-[#242122]/80 leading-relaxed">
                  {selectedProduct.description}
                </p>

                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#242122]/70 mb-2">
                    Colour: <span className="font-semibold text-[#242122]">{overlayColour}</span>
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selectedProduct.colourVariants.map((c) => (
                      <button
                        key={c.name}
                        type="button"
                        onClick={() => setOverlayColour(c.name)}
                        className={`inline-flex items-center gap-2 border px-3 py-1.5 text-xs ${
                          overlayColour === c.name
                            ? 'border-[#54202C] bg-[#F7F3ED]'
                            : 'border-[#DCCDBB]'
                        }`}
                      >
                        <span
                          className="h-3 w-3 rounded-full border border-[#242122]/20"
                          style={{ backgroundColor: c.hex }}
                        />
                        {c.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#242122]/70 mb-2">
                    Size: <span className="font-semibold text-[#242122]">{overlaySize}</span>
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selectedProduct.sizeVariants.map((sv) => (
                      <button
                        key={sv.size}
                        type="button"
                        disabled={!sv.available}
                        onClick={() => setOverlaySize(sv.size)}
                        className={`min-w-11 px-3 py-1.5 text-xs uppercase border ${
                          !sv.available
                            ? 'border-[#DCCDBB]/50 text-[#242122]/30 line-through cursor-not-allowed'
                            : overlaySize === sv.size
                              ? 'border-[#54202C] bg-[#54202C] text-white'
                              : 'border-[#DCCDBB] hover:border-[#54202C]'
                        }`}
                      >
                        {sv.size}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-[#DCCDBB] space-y-3">
                <div className="flex gap-3">
                  <Button
                    className="flex-1"
                    onClick={async () => {
                      await addToBag(selectedProduct, {
                        size: overlaySize,
                        colour: overlayColour,
                        openDrawer: true,
                      });
                      setSelectedProduct(null);
                    }}
                  >
                    <ShoppingBag className="h-4 w-4" />
                    Add to Bag
                  </Button>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(selectedProduct)}
                    aria-label="Toggle wishlist"
                    className={`px-4 border transition-colors ${
                      isWishlisted(selectedProduct.id)
                        ? 'border-[#54202C] bg-[#54202C] text-white'
                        : 'border-[#DCCDBB] text-[#242122] hover:border-[#54202C]'
                    }`}
                  >
                    <Heart
                      className={`h-4 w-4 ${
                        isWishlisted(selectedProduct.id) ? 'fill-current' : ''
                      }`}
                    />
                  </button>
                </div>
                <Link
                  to={`/product/${selectedProduct.slug}`}
                  onClick={() => setSelectedProduct(null)}
                  className="block text-center text-xs uppercase tracking-[0.18em] text-[#54202C] hover:underline"
                >
                  Open Full Product Page →
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}