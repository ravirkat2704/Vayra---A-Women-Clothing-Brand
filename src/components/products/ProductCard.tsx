import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Eye, Heart } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import type { Product } from '../../types';
import { calculateDiscountPercent, formatINR } from '../../utils/formatters';
import { getImageObjectClass } from '../../utils/imageFocal';

interface ProductCardProps {
  product: Product;
  className?: string;
}

export function ProductCard({ product, className = '' }: ProductCardProps) {
  const { isWishlisted, toggleWishlist, openQuickView } = useStore();
  const [previewIdx, setPreviewIdx] = useState(0);

  const wishlisted = isWishlisted(product.id);
  const discount = calculateDiscountPercent(product.price, product.compareAtPrice);
  const primaryImage =
    product.images[previewIdx]?.url ??
    product.images[0]?.url ??
    '/images/hero-campaign.jpg';
  const secondaryImage =
    product.images.length > 1 ? product.images[1]?.url : undefined;

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className={`group flex flex-col bg-[#FFFFFF] border border-[#DCCDBB]/60 hover:border-[#B18A55] hover:shadow-[0_14px_34px_-12px_rgba(36,33,34,0.16)] transition-colors duration-300 ${className}`}
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-[#F7F3ED]">
        <Link to={`/product/${product.slug}`} className="block h-full w-full">
          <img
            src={primaryImage}
            alt={product.images[previewIdx]?.alt || product.name}
            loading="lazy"
            decoding="async"
            className={`h-full w-full object-cover ${getImageObjectClass(primaryImage)} transition-transform duration-700 group-hover:scale-[1.04] ${
              secondaryImage && previewIdx === 0 ? 'group-hover:opacity-0' : ''
            }`}
          />
          {secondaryImage && previewIdx === 0 && (
            <img
              src={secondaryImage}
              alt={product.images[1]?.alt || `${product.name} alternate view`}
              loading="lazy"
              decoding="async"
              className={`absolute inset-0 h-full w-full object-cover ${getImageObjectClass(secondaryImage)} opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
            />
          )}
        </Link>

        {/* Top Left Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 pointer-events-none">
          {product.newArrival && (
            <span className="bg-[#242122]/90 text-[#F7F3ED] px-2.5 py-1 text-[9px] uppercase tracking-[0.2em]">
              New
            </span>
          )}
          {discount > 0 && (
            <span className="bg-[#54202C] text-[#F7F3ED] px-2.5 py-1 text-[9px] uppercase tracking-[0.2em]">
              -{discount}% Demo
            </span>
          )}
          {!product.newArrival && product.featured && (
            <span className="bg-[#F7F3ED]/95 text-[#54202C] border border-[#B18A55]/50 px-2.5 py-1 text-[9px] uppercase tracking-[0.2em]">
              Featured
            </span>
          )}
        </div>

        {/* Wishlist & Quick View Buttons */}
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          <motion.button
            type="button"
            whileTap={{ scale: 0.84 }}
            animate={wishlisted ? { scale: [1, 1.2, 1] } : { scale: 1 }}
            transition={{ duration: 0.28 }}
            onClick={() => toggleWishlist(product)}
            aria-label={
              wishlisted
                ? `Remove ${product.name} from wishlist`
                : `Add ${product.name} to wishlist`
            }
            className={`flex h-9 w-9 items-center justify-center rounded-full shadow-sm transition-colors ${
              wishlisted
                ? 'bg-[#54202C] text-white'
                : 'bg-[#FFFFFF]/92 text-[#242122] hover:bg-[#54202C] hover:text-white'
            }`}
          >
            <Heart className={`h-4 w-4 ${wishlisted ? 'fill-current' : ''}`} />
          </motion.button>

          <button
            type="button"
            onClick={() => openQuickView(product)}
            aria-label={`Quick view ${product.name}`}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FFFFFF]/92 text-[#242122] shadow-sm hover:bg-[#242122] hover:text-white transition-colors lg:opacity-0 lg:group-hover:opacity-100 lg:focus:opacity-100"
          >
            <Eye className="h-4 w-4" />
          </button>
        </div>

        {/* Desktop Quick View Bar */}
        <div className="hidden lg:block absolute inset-x-3 bottom-3 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          <button
            type="button"
            onClick={() => openQuickView(product)}
            className="vayra-gold-sheen w-full bg-[#FFFFFF]/95 backdrop-blur-xs text-[#242122] hover:bg-[#54202C] hover:text-[#F7F3ED] py-2.5 text-[10px] font-medium uppercase tracking-[0.2em] border border-[#DCCDBB] transition-colors"
          >
            Quick View
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="text-[10px] uppercase tracking-[0.18em] text-[#B18A55] font-medium">
              {product.productType}
            </span>
            {product.colourVariants.length > 0 && (
              <div className="flex items-center gap-1.5" aria-label="Available colours">
                {product.colourVariants.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    title={c.name}
                    aria-label={`Preview ${c.name}`}
                    onClick={() => {
                      if (
                        typeof c.imageIndex === 'number' &&
                        product.images[c.imageIndex]
                      ) {
                        setPreviewIdx(c.imageIndex);
                      }
                    }}
                    className={`h-3 w-3 rounded-full border transition-transform hover:scale-125 ${
                      previewIdx === c.imageIndex
                        ? 'border-[#54202C] ring-1 ring-[#B18A55]'
                        : 'border-[#242122]/25'
                    }`}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
            )}
          </div>

          <Link
            to={`/product/${product.slug}`}
            className="block font-editorial text-lg leading-snug text-[#242122] hover:text-[#54202C] transition-colors line-clamp-2"
          >
            {product.name}
          </Link>
        </div>

        <div className="mt-3 pt-2.5 border-t border-[#F7F3ED] flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-2">
            <span className="text-sm font-semibold text-[#242122]">
              {formatINR(product.price)}
            </span>
            {product.compareAtPrice && product.compareAtPrice > product.price && (
              <span className="text-xs text-[#242122]/45 line-through">
                {formatINR(product.compareAtPrice)}
              </span>
            )}
          </div>

          <span className="text-[10px] text-[#242122]/60 uppercase tracking-[0.12em]">
            {product.sizeVariants.filter((s) => s.available).length}{' '}
            {product.sizeVariants.length === 1 ? 'Fit' : 'Sizes'}
          </span>
        </div>
      </div>
    </motion.article>
  );
}