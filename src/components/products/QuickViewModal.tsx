import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Ruler, ShoppingBag, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import type { StandardSize } from '../../types';
import { calculateDiscountPercent, formatINR } from '../../utils/formatters';
import { getImageObjectClass } from '../../utils/imageFocal';
import { Button } from '../common/Button';

export function QuickViewModal() {
  const {
    quickViewProduct,
    openQuickView,
    addToBag,
    isWishlisted,
    toggleWishlist,
    setSizeGuideOpen,
  } = useStore();

  const [selectedSize, setSelectedSize] = useState<StandardSize | undefined>(undefined);
  const [selectedColour, setSelectedColour] = useState<string>('');
  const [activeImgIdx, setActiveImgIdx] = useState(0);

  useEffect(() => {
    if (!quickViewProduct) return;
    const firstAvailSize =
      quickViewProduct.sizeVariants.find((s) => s.available)?.size ??
      quickViewProduct.sizeVariants[0]?.size;
    setSelectedSize(firstAvailSize);
    setSelectedColour(quickViewProduct.colourVariants[0]?.name ?? 'Signature');
    setActiveImgIdx(0);
  }, [quickViewProduct]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && quickViewProduct) openQuickView(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [quickViewProduct, openQuickView]);

  const wishlisted = quickViewProduct ? isWishlisted(quickViewProduct.id) : false;
  const discount = quickViewProduct
    ? calculateDiscountPercent(quickViewProduct.price, quickViewProduct.compareAtPrice)
    : 0;
  const currentImg = quickViewProduct
    ? quickViewProduct.images[activeImgIdx]?.url ?? quickViewProduct.images[0]?.url
    : '';

  return (
    <AnimatePresence>
      {quickViewProduct && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`Quick view ${quickViewProduct.name}`}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 bg-[#242122]/60 backdrop-blur-sm"
            onClick={() => openQuickView(null)}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-4xl bg-[#FFFFFF] border border-[#DCCDBB] shadow-2xl max-h-[92vh] overflow-y-auto grid grid-cols-1 md:grid-cols-12"
          >
            <button
              type="button"
              onClick={() => openQuickView(null)}
              aria-label="Close quick view"
              className="absolute top-3 right-3 z-20 flex h-9 w-9 items-center justify-center bg-white/90 border border-[#DCCDBB] text-[#242122] hover:text-[#54202C]"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Image Column */}
            <div className="md:col-span-6 bg-[#F7F3ED] p-4 sm:p-5 flex flex-col gap-3">
              <div className="aspect-[3/4] overflow-hidden bg-white">
                <img
                  src={currentImg}
                  alt={quickViewProduct.name}
                  className={`h-full w-full object-cover ${getImageObjectClass(currentImg)}`}
                />
              </div>
              {quickViewProduct.images.length > 1 && (
                <div className="flex gap-2">
                  {quickViewProduct.images.map((img, idx) => (
                    <button
                      key={img.id}
                      type="button"
                      onClick={() => setActiveImgIdx(idx)}
                      className={`h-16 w-12 overflow-hidden border ${
                        idx === activeImgIdx ? 'border-[#54202C]' : 'border-[#DCCDBB]'
                      }`}
                    >
                      <img
                        src={img.url}
                        alt={img.alt}
                        className={`h-full w-full object-cover ${getImageObjectClass(img.url)}`}
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Details Column */}
            <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
              <div className="space-y-4">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#B18A55] font-semibold">
                    {quickViewProduct.sku} · {quickViewProduct.productType}
                  </p>
                  <h2 className="font-editorial text-2xl sm:text-3xl text-[#242122] mt-1">
                    {quickViewProduct.name}
                  </h2>
                  <div className="mt-2.5 flex items-baseline gap-3">
                    <span className="text-xl font-semibold text-[#242122]">
                      {formatINR(quickViewProduct.price)}
                    </span>
                    {quickViewProduct.compareAtPrice && discount > 0 && (
                      <>
                        <span className="text-sm text-[#242122]/45 line-through">
                          {formatINR(quickViewProduct.compareAtPrice)}
                        </span>
                        <span className="text-xs font-medium text-[#54202C]">
                          Save {discount}%
                        </span>
                      </>
                    )}
                  </div>
                </div>

                <p className="text-sm text-[#242122]/80 leading-relaxed">
                  {quickViewProduct.shortDescription}
                </p>

                {/* Colour Selector */}
                {quickViewProduct.colourVariants.length > 0 && (
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#242122]/70 mb-2">
                      Colour:{' '}
                      <span className="font-semibold text-[#242122]">{selectedColour}</span>
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {quickViewProduct.colourVariants.map((c) => (
                        <button
                          key={c.name}
                          type="button"
                          onClick={() => {
                            setSelectedColour(c.name);
                            if (typeof c.imageIndex === 'number') setActiveImgIdx(c.imageIndex);
                          }}
                          className={`inline-flex items-center gap-2 border px-3 py-1.5 text-xs transition-colors ${
                            selectedColour === c.name
                              ? 'border-[#54202C] bg-[#F7F3ED]'
                              : 'border-[#DCCDBB] hover:border-[#242122]'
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
                )}

                {/* Size Selector */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#242122]/70">
                      Size:{' '}
                      <span className="font-semibold text-[#242122]">{selectedSize}</span>
                    </p>
                    <button
                      type="button"
                      onClick={() => setSizeGuideOpen(true)}
                      className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.14em] text-[#54202C] hover:underline"
                    >
                      <Ruler className="h-3 w-3" /> Size Guide
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {quickViewProduct.sizeVariants.map((sv) => (
                      <button
                        key={sv.size}
                        type="button"
                        disabled={!sv.available}
                        onClick={() => setSelectedSize(sv.size)}
                        className={`min-w-11 px-3 py-2 text-xs uppercase tracking-[0.12em] border transition-colors ${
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
                </div>

                <div className="bg-[#F7F3ED] p-3 text-xs text-[#242122]/80 space-y-1">
                  <p>
                    <span className="font-semibold">Fabric:</span> {quickViewProduct.fabric}
                  </p>
                  <p>
                    <span className="font-semibold">Fit:</span> {quickViewProduct.fit}
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-[#DCCDBB] space-y-3">
                <div className="flex gap-2.5">
                  <Button
                    className="vayra-gold-sheen flex-1"
                    onClick={async () => {
                      await addToBag(quickViewProduct, {
                        size: selectedSize,
                        colour: selectedColour,
                        openDrawer: true,
                      });
                      openQuickView(null);
                    }}
                  >
                    <ShoppingBag className="h-4 w-4" />
                    Add to Bag
                  </Button>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(quickViewProduct)}
                    aria-label="Toggle wishlist"
                    className={`px-4 border transition-colors ${
                      wishlisted
                        ? 'border-[#54202C] bg-[#54202C] text-white'
                        : 'border-[#DCCDBB] text-[#242122] hover:border-[#54202C]'
                    }`}
                  >
                    <Heart className={`h-4 w-4 ${wishlisted ? 'fill-current' : ''}`} />
                  </button>
                </div>

                <Link
                  to={`/product/${quickViewProduct.slug}`}
                  onClick={() => openQuickView(null)}
                  className="block text-center text-xs uppercase tracking-[0.18em] text-[#54202C] hover:underline pt-1"
                >
                  View Full Product Details →
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}