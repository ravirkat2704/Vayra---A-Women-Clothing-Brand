import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ChevronRight,
  Heart,
  Ruler,
  ShieldCheck,
  ShoppingBag,
  Truck,
  ZoomIn,
} from 'lucide-react';
import { Button } from '../components/common/Button';
import { ProductCard } from '../components/products/ProductCard';
import { useStore } from '../context/StoreContext';
import { productService } from '../services';
import type { Product, StandardSize } from '../types';
import { calculateDiscountPercent, formatINR } from '../utils/formatters';
import { useDocumentMeta } from '../utils/seo';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { addToBag, isWishlisted, toggleWishlist, setSizeGuideOpen } = useStore();

  const [product, setProduct] = useState<Product | null>(null);
  const [related, setRelated] = useState<Product[]>([]);
  const [completeLook, setCompleteLook] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [zoomActive, setZoomActive] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });
  const [selectedSize, setSelectedSize] = useState<StandardSize | undefined>(undefined);
  const [selectedColour, setSelectedColour] = useState<string>('');
  const [pincode, setPincode] = useState('');
  const [deliveryMessage, setDeliveryMessage] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setActiveImgIdx(0);
    setZoomActive(false);
    setDeliveryMessage(null);

    (async () => {
      if (!slug) {
        setLoading(false);
        return;
      }
      const found = await productService.getProductBySlug(slug);
      if (!active) return;
      setProduct(found);
      if (found) {
        setSelectedSize(
          found.sizeVariants.find((s) => s.available)?.size ?? found.sizeVariants[0]?.size
        );
        setSelectedColour(found.colourVariants[0]?.name ?? 'Signature');

        const [rel, ctl] = await Promise.all([
          found.relatedProductIds?.length
            ? productService.getProductsByIds(found.relatedProductIds)
            : productService.getProducts({ productTypes: [found.productType] }),
          found.completeTheLookIds?.length
            ? productService.getProductsByIds(found.completeTheLookIds)
            : Promise.resolve([]),
        ]);
        if (!active) return;
        setRelated(rel.filter((p) => p.id !== found.id).slice(0, 4));
        setCompleteLook(ctl);
      }
      setLoading(false);
    })();
    return () => {
      active = false;
    };
  }, [slug]);

  useDocumentMeta(
    product ? product.name : 'Product Detail',
    product?.shortDescription
  );

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 aspect-[3/4] bg-[#DCCDBB]/30 animate-pulse" />
          <div className="lg:col-span-6 space-y-4">
            <div className="h-8 w-2/3 bg-[#DCCDBB]/40 animate-pulse" />
            <div className="h-6 w-1/3 bg-[#DCCDBB]/30 animate-pulse" />
            <div className="h-32 w-full bg-[#DCCDBB]/20 animate-pulse" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center space-y-4">
        <h1 className="font-editorial text-4xl text-[#242122]">Piece Not Found</h1>
        <p className="text-sm text-[#242122]/75">
          The silhouette you requested is unavailable in this demonstration catalog.
        </p>
        <Button to="/shop">Return to Catalog</Button>
      </div>
    );
  }

  const wishlisted = isWishlisted(product.id);
  const discount = calculateDiscountPercent(product.price, product.compareAtPrice);
  const activeVariant = product.variants.find(
    (v) => v.size === selectedSize && v.colour === selectedColour
  );
  const currentImg = product.images[activeImgIdx] ?? product.images[0];

  const handleMouseMoveZoom = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!zoomActive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin({ x, y });
  };

  const checkDeliveryPlaceholder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(pincode.trim())) {
      setDeliveryMessage('Enter a valid 6-digit Indian PIN code (Demo Placeholder).');
      return;
    }
    setDeliveryMessage(
      `Demo Delivery Estimate for ${pincode}: Illustrative dispatch in 3–5 business days (Stage 2 Shipping API integration).`
    );
  };

  return (
    <div className="bg-[#FFFFFF] min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-[#F7F3ED] border-b border-[#DCCDBB]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-[#242122]/70 overflow-x-auto whitespace-nowrap">
          <Link to="/" className="hover:text-[#54202C]">Home</Link>
          <ChevronRight className="h-3 w-3 shrink-0" />
          <Link to="/shop" className="hover:text-[#54202C]">Shop</Link>
          <ChevronRight className="h-3 w-3 shrink-0" />
          <span className="text-[#54202C] truncate">{product.name}</span>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Left Gallery */}
          <div className="lg:col-span-6 space-y-4">
            <div
              onMouseMove={handleMouseMoveZoom}
              onMouseLeave={() => setZoomActive(false)}
              onClick={() => setZoomActive((z) => !z)}
              className={`relative aspect-[3/4] overflow-hidden bg-[#F7F3ED] border border-[#DCCDBB] ${
                zoomActive ? 'cursor-zoom-out' : 'cursor-zoom-in'
              }`}
            >
              <img
                src={currentImg?.url}
                alt={currentImg?.alt || product.name}
                style={
                  zoomActive
                    ? { transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`, transform: 'scale(1.85)' }
                    : undefined
                }
                className="h-full w-full object-cover object-top transition-transform duration-200"
              />
              <div className="absolute top-3.5 left-3.5 flex gap-2">
                {currentImg?.view && (
                  <span className="bg-[#242122]/85 text-[#F7F3ED] px-2.5 py-1 text-[9px] uppercase tracking-[0.2em]">
                    {currentImg.view} view
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setZoomActive((z) => !z);
                }}
                aria-label="Toggle image zoom"
                className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 bg-white/90 border border-[#DCCDBB] px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] text-[#242122]"
              >
                <ZoomIn className="h-3.5 w-3.5" />
                {zoomActive ? 'Reset Zoom' : 'Tap to Zoom'}
              </button>
            </div>

            {product.images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-1">
                {product.images.map((img, i) => (
                  <button
                    key={img.id}
                    type="button"
                    onClick={() => {
                      setActiveImgIdx(i);
                      setZoomActive(false);
                    }}
                    className={`relative h-24 w-18 shrink-0 overflow-hidden border transition-colors ${
                      i === activeImgIdx ? 'border-[#54202C] ring-1 ring-[#54202C]' : 'border-[#DCCDBB]'
                    }`}
                  >
                    <img
                      src={img.url}
                      alt={img.alt}
                      className="h-full w-full object-cover object-top"
                    />
                    <span className="absolute inset-x-0 bottom-0 bg-[#242122]/75 text-white text-[8px] uppercase tracking-widest text-center py-0.5">
                      {img.view}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Product Details */}
          <div className="lg:col-span-6 space-y-6">
            <div className="border-b border-[#DCCDBB] pb-5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] uppercase tracking-[0.24em] text-[#B18A55] font-semibold">
                  SKU: {activeVariant?.sku ?? product.sku}
                </span>
                <span className="text-[10px] uppercase tracking-[0.18em] bg-[#F7F3ED] border border-[#DCCDBB] px-2.5 py-1 text-[#54202C]">
                  {activeVariant
                    ? activeVariant.availability === 'out_of_stock'
                      ? 'Out of Stock (Demo)'
                      : activeVariant.availability === 'low_stock'
                        ? `Low Stock · ${activeVariant.stockQuantity} left (Demo)`
                        : 'Available (Demo Catalog)'
                    : 'Available (Demo Catalog)'}
                </span>
              </div>

              <h1 className="font-editorial text-3xl sm:text-4xl text-[#242122] mt-2 leading-tight">
                {product.name}
              </h1>

              <div className="mt-3 flex items-baseline gap-3">
                <span className="text-2xl font-semibold text-[#242122]">
                  {formatINR(product.price)}
                </span>
                {product.compareAtPrice && discount > 0 && (
                  <>
                    <span className="text-base text-[#242122]/45 line-through">
                      {formatINR(product.compareAtPrice)}
                    </span>
                    <span className="bg-[#54202C] text-white px-2.5 py-0.5 text-[10px] uppercase tracking-[0.16em]">
                      Save {discount}%
                    </span>
                  </>
                )}
              </div>
              <p className="text-xs text-[#242122]/60 mt-1">
                Inclusive of illustrative demonstration taxes.
              </p>
            </div>

            <p className="text-sm sm:text-base text-[#242122]/85 leading-relaxed">
              {product.description}
            </p>

            {/* Colour Selector */}
            {product.colourVariants.length > 0 && (
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#242122]/70 mb-2.5">
                  Colour: <span className="font-semibold text-[#242122]">{selectedColour}</span>
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {product.colourVariants.map((c) => (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => {
                        setSelectedColour(c.name);
                        if (typeof c.imageIndex === 'number') setActiveImgIdx(c.imageIndex);
                      }}
                      className={`inline-flex items-center gap-2 border px-3.5 py-2 text-xs transition-colors ${
                        selectedColour === c.name
                          ? 'border-[#54202C] bg-[#F7F3ED] font-medium'
                          : 'border-[#DCCDBB] hover:border-[#242122]'
                      }`}
                    >
                      <span
                        className="h-3.5 w-3.5 rounded-full border border-[#242122]/25"
                        style={{ backgroundColor: c.hex }}
                      />
                      {c.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Size Selector */}
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#242122]/70">
                  Select Size: <span className="font-semibold text-[#242122]">{selectedSize}</span>
                </p>
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(true)}
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#54202C] hover:underline"
                >
                  <Ruler className="h-3.5 w-3.5" />
                  Size Guide
                </button>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {product.sizeVariants.map((sv) => (
                  <button
                    key={sv.size}
                    type="button"
                    disabled={!sv.available}
                    onClick={() => setSelectedSize(sv.size)}
                    className={`min-w-13 px-4 py-2.5 text-xs uppercase tracking-[0.14em] border transition-colors ${
                      !sv.available
                        ? 'border-[#DCCDBB]/50 text-[#242122]/30 line-through cursor-not-allowed'
                        : selectedSize === sv.size
                          ? 'border-[#54202C] bg-[#54202C] text-white'
                          : 'border-[#DCCDBB] text-[#242122] hover:border-[#54202C]'
                    }`}
                  >
                    {sv.size}
                  </button>
                ))}
              </div>
              {product.sizeVariants.find((s) => s.size === selectedSize)?.stockNote && (
                <p className="text-xs text-[#B18A55] mt-2">
                  {product.sizeVariants.find((s) => s.size === selectedSize)?.stockNote}
                </p>
              )}
            </div>

            {/* Primary Actions */}
            <div className="flex gap-3 pt-2">
              <Button
                size="lg"
                className="flex-1"
                disabled={activeVariant?.availability === 'out_of_stock'}
                onClick={() =>
                  addToBag(product, {
                    size: selectedSize,
                    colour: selectedColour,
                    openDrawer: true,
                  })
                }
              >
                <ShoppingBag className="h-4 w-4" />
                {activeVariant?.availability === 'out_of_stock'
                  ? 'Currently Unavailable'
                  : 'Add to Shopping Bag'}
              </Button>
              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                aria-label={wishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                className={`px-5 border transition-colors ${
                  wishlisted
                    ? 'border-[#54202C] bg-[#54202C] text-white'
                    : 'border-[#242122]/25 text-[#242122] hover:border-[#54202C]'
                }`}
              >
                <Heart className={`h-5 w-5 ${wishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>

            {/* Delivery Estimator Placeholder */}
            <div className="bg-[#F7F3ED] border border-[#DCCDBB] p-4">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#54202C] font-semibold mb-2">
                <Truck className="h-4 w-4 text-[#B18A55]" />
                Delivery Check (Demo Placeholder)
              </div>
              <form onSubmit={checkDeliveryPlaceholder} className="flex gap-2">
                <input
                  type="text"
                  maxLength={6}
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="Enter 6-digit PIN (e.g. 400001)"
                  aria-label="Enter PIN code for delivery estimate"
                  className="flex-1 bg-white border border-[#DCCDBB] px-3 py-2 text-xs focus:border-[#54202C] focus:outline-none"
                />
                <button
                  type="submit"
                  className="bg-[#242122] text-white px-4 py-2 text-[11px] uppercase tracking-[0.16em]"
                >
                  Check
                </button>
              </form>
              {deliveryMessage && (
                <p className="mt-2 text-xs text-[#242122]/80">{deliveryMessage}</p>
              )}
            </div>

            {/* Garment Attributes & Specifications */}
            <div className="border-t border-[#DCCDBB] pt-5 space-y-3 text-xs sm:text-sm">
              <h2 className="text-[11px] uppercase tracking-[0.22em] text-[#B18A55] font-semibold">
                Fabric, Craft &amp; Care Specifications
              </h2>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.18em] text-[#242122]/55">Fabric</dt>
                  <dd className="text-[#242122] font-medium">{product.fabric}</dd>
                </div>
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.18em] text-[#242122]/55">Pattern</dt>
                  <dd className="text-[#242122] font-medium">{product.pattern}</dd>
                </div>
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.18em] text-[#242122]/55">Fit</dt>
                  <dd className="text-[#242122] font-medium">{product.fit}</dd>
                </div>
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.18em] text-[#242122]/55">Occasion</dt>
                  <dd className="text-[#242122] font-medium">{product.occasion.join(', ')}</dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-[10px] uppercase tracking-[0.18em] text-[#242122]/55">Care Instructions</dt>
                  <dd className="text-[#242122]">{product.careInstructions}</dd>
                </div>
                {product.specifications?.sareeLength && (
                  <div className="sm:col-span-2">
                    <dt className="text-[10px] uppercase tracking-[0.18em] text-[#242122]/55">Dimensions</dt>
                    <dd className="text-[#242122]">{product.specifications.sareeLength}</dd>
                  </div>
                )}
                {product.specifications?.craftTechnique && (
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.18em] text-[#242122]/55">Craft Technique</dt>
                    <dd className="text-[#242122]">{product.specifications.craftTechnique}</dd>
                  </div>
                )}
                {product.specifications?.lining && (
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.18em] text-[#242122]/55">Lining</dt>
                    <dd className="text-[#242122]">{product.specifications.lining}</dd>
                  </div>
                )}
              </dl>

              <p className="pt-2 text-[11px] text-[#242122]/65 flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#B18A55] shrink-0" />
                Demo Note: Variant inventory &amp; pricing are illustrative; Stage 2 validates stock server-side.
              </p>
            </div>
          </div>
        </div>

        {/* Complete the Look Recommendations */}
        {completeLook.length > 0 && (
          <section className="mt-16 pt-12 border-t border-[#DCCDBB]">
            <h2 className="font-editorial text-3xl text-[#242122] mb-6">
              Complete the Look
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
              {completeLook.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}

        {/* Related Products */}
        {related.length > 0 && (
          <section className="mt-16 pt-12 border-t border-[#DCCDBB]">
            <h2 className="font-editorial text-3xl text-[#242122] mb-6">
              You May Also Admire
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
