import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Heart, ShoppingBag, Sparkles } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import type { Product, SignatureLook } from '../../types';
import { formatINR } from '../../utils/formatters';
import { getImageObjectClass } from '../../utils/imageFocal';
import { Button } from '../common/Button';
import { Reveal } from '../common/Reveal';
import { SectionHeader } from '../common/SectionHeader';

interface SignatureLooksSectionProps {
  looks: SignatureLook[];
  products: Product[];
}

export function SignatureLooksSection({ looks, products }: SignatureLooksSectionProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const { addManyToBag, toggleWishlist, isWishlisted } = useStore();

  const productMap = useMemo(
    () => new Map(products.map((p) => [p.id, p])),
    [products]
  );

  const activeLook = looks[selectedIdx] ?? looks[0];
  if (!activeLook) return null;

  const resolvedPieces = activeLook.pieces.map((piece) => {
    const prod = piece.productId ? productMap.get(piece.productId) : undefined;
    return { piece, prod };
  });

  const availableProducts = resolvedPieces
    .filter((entry): entry is { piece: typeof entry.piece; prod: Product } =>
      Boolean(entry.piece.availableInDemo && entry.prod)
    )
    .map((e) => e.prod);

  const combinedValue = resolvedPieces.reduce((sum, { piece, prod }) => {
    if (prod) return sum + prod.price;
    return sum + (piece.fallbackPrice ?? 0);
  }, 0);

  const handleAddCompleteLook = async () => {
    const itemsToAdd = availableProducts.map((prod) => {
      const defaultSize =
        prod.sizeVariants.find((s) => s.available)?.size ??
        prod.sizeVariants[0]?.size ??
        'Free Size';
      const defaultColour = prod.colourVariants[0]?.name ?? 'Signature';
      const matched = prod.variants.find(
        (v) => v.size === defaultSize && v.colour === defaultColour
      );
      return {
        productId: prod.id,
        variantId: matched?.id ?? `${prod.id}-look`,
        sku: matched?.sku ?? prod.sku,
        name: prod.name,
        slug: prod.slug,
        image: prod.images[0]?.url ?? '/images/hero-campaign.jpg',
        size: defaultSize,
        colour: defaultColour,
        unitPrice: prod.price,
        quantity: 1,
      };
    });
    await addManyToBag(itemsToAdd, true);
  };

  return (
    <section className="bg-[#F7F3ED] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Signature Styling"
            title="One Look. Every Detail."
            subtitle="Select a full-length editorial look to inspect every garment, drape, and accessory inside the ensemble."
          />
        </Reveal>

        {/* Look Selector Tabs (Scrollable on Mobile, Centered on Desktop) */}
        <div className="mt-10 flex items-center justify-start lg:justify-center gap-2.5 overflow-x-auto no-scrollbar pb-2">
          {looks.map((look, idx) => (
            <button
              key={look.id}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`shrink-0 px-4 py-2 text-xs uppercase tracking-[0.16em] border transition-colors ${
                idx === selectedIdx
                  ? 'bg-[#54202C] text-[#F7F3ED] border-[#54202C]'
                  : 'bg-white text-[#242122] border-[#DCCDBB] hover:border-[#54202C]'
              }`}
            >
              Look 0{idx + 1}: {look.title.replace(/^The\s+/i, '')}
            </button>
          ))}
        </div>

        {/* Look Showcase */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeLook.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 bg-[#FFFFFF] border border-[#DCCDBB] p-4 sm:p-8 shadow-sm"
          >
            {/* Full-Length Portrait with Fixed Focal Positioning */}
            <div className="lg:col-span-5">
              <div className="relative aspect-[3/4] overflow-hidden bg-[#F7F3ED]">
                <img
                  src={activeLook.heroImage}
                  alt={activeLook.title}
                  className={`h-full w-full object-cover ${getImageObjectClass(activeLook.heroImage)} transition-transform duration-700 hover:scale-[1.03]`}
                />
                <div className="absolute bottom-4 left-4 right-4 bg-[#242122]/85 backdrop-blur-xs text-[#F7F3ED] p-4">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#B18A55]">
                    {activeLook.occasionTag}
                  </p>
                  <h3 className="font-editorial text-xl sm:text-2xl mt-0.5">
                    {activeLook.title}
                  </h3>
                </div>
              </div>
            </div>

            {/* In This Look Breakdown */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#DCCDBB]">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.24em] text-[#B18A55] font-semibold">
                      In This Look
                    </span>
                    <p className="text-sm text-[#242122]/75 mt-1">{activeLook.subtitle}</p>
                  </div>
                  <span className="text-xs uppercase tracking-[0.16em] text-[#54202C] bg-[#F7F3ED] px-3 py-1 border border-[#DCCDBB]">
                    {availableProducts.length} Shoppable Pieces
                  </span>
                </div>

                <div className="mt-4 bg-[#F7F3ED] border-l-2 border-[#B18A55] p-4 text-xs sm:text-sm text-[#242122]/85 leading-relaxed">
                  <span className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-[0.14em] text-[10px] text-[#54202C] mr-2">
                    <Sparkles className="h-3.5 w-3.5 text-[#B18A55]" />
                    Atelier Styling Note:
                  </span>
                  {activeLook.stylingNotes}
                </div>

                <div className="mt-5 divide-y divide-[#DCCDBB]/70">
                  {resolvedPieces.map(({ piece, prod }, i) => {
                    const wishlisted = prod ? isWishlisted(prod.id) : false;
                    const thumbUrl = prod?.images[0]?.url;
                    return (
                      <div
                        key={`${piece.role}-${i}`}
                        className="py-3.5 px-2 -mx-2 rounded-xs flex items-center gap-4 hover:bg-[#F7F3ED]/60 transition-colors"
                      >
                        <div className="h-16 w-12 shrink-0 bg-[#F7F3ED] overflow-hidden border border-[#DCCDBB]/60 flex items-center justify-center">
                          {prod ? (
                            <img
                              src={thumbUrl}
                              alt={prod.name}
                              className={`h-full w-full object-cover ${getImageObjectClass(thumbUrl)}`}
                            />
                          ) : (
                            <span className="text-[9px] uppercase tracking-widest text-[#242122]/45 text-center px-1">
                              Archive
                            </span>
                          )}
                        </div>

                        <div className="flex-1 min-w-0">
                          <p className="text-[10px] uppercase tracking-[0.18em] text-[#B18A55]">
                            {piece.role}
                          </p>
                          <p className="font-editorial text-base sm:text-lg text-[#242122] truncate">
                            {prod ? prod.name : piece.fallbackTitle}
                          </p>
                          <p className="text-xs font-medium text-[#242122]/80">
                            {prod
                              ? formatINR(prod.price)
                              : piece.fallbackPrice
                                ? `${formatINR(piece.fallbackPrice)} (Styling Reference Only)`
                                : 'Stylist Archive'}
                          </p>
                        </div>

                        {prod ? (
                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => toggleWishlist(prod)}
                              aria-label={`Wishlist ${prod.name}`}
                              className={`p-2 border transition-colors ${
                                wishlisted
                                  ? 'border-[#54202C] bg-[#54202C] text-white'
                                  : 'border-[#DCCDBB] text-[#242122] hover:border-[#54202C]'
                              }`}
                            >
                              <Heart className={`h-3.5 w-3.5 ${wishlisted ? 'fill-current' : ''}`} />
                            </button>
                            <Link
                              to={`/product/${prod.slug}`}
                              className="border border-[#242122]/25 px-3 py-2 text-[10px] uppercase tracking-[0.16em] hover:border-[#54202C] hover:text-[#54202C]"
                            >
                              View
                            </Link>
                          </div>
                        ) : (
                          <span className="text-[10px] uppercase tracking-[0.14em] text-[#242122]/45 shrink-0">
                            Not in Bag
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-[#DCCDBB] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#242122]/60">
                    Combined Outfit Reference Value
                  </p>
                  <p className="font-editorial text-2xl sm:text-3xl text-[#242122]">
                    {formatINR(combinedValue)}
                  </p>
                </div>
                <Button onClick={handleAddCompleteLook} size="lg" className="vayra-gold-sheen">
                  <ShoppingBag className="h-4 w-4" />
                  Add Available Pieces ({availableProducts.length})
                </Button>
              </div>
              <p className="mt-2 text-[11px] text-[#242122]/60 flex items-center gap-1.5">
                <Check className="h-3 w-3 text-[#B18A55]" />
                Only pieces currently available in this demonstration catalog are added to your bag.
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}