import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatINR } from '../../utils/formatters';
import { Button } from '../common/Button';

export function WishlistDrawer() {
  const {
    wishlistProducts,
    isWishlistOpen,
    setWishlistOpen,
    toggleWishlist,
    addToBag,
  } = useStore();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isWishlistOpen) setWishlistOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isWishlistOpen, setWishlistOpen]);

  if (!isWishlistOpen) return null;

  return (
    <div className="fixed inset-0 z-[75]" role="dialog" aria-modal="true" aria-label="Wishlist">
      <div
        className="fixed inset-0 bg-[#242122]/55 backdrop-blur-xs"
        onClick={() => setWishlistOpen(false)}
      />
      <aside className="fixed inset-y-0 right-0 w-full max-w-md bg-[#FFFFFF] shadow-2xl flex flex-col border-l border-[#DCCDBB]">
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#DCCDBB] bg-[#F7F3ED]">
          <div>
            <h2 className="font-editorial text-2xl text-[#242122]">
              Saved Wishlist ({wishlistProducts.length})
            </h2>
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#B18A55]">
              Curated Personal Edit (Demo)
            </p>
          </div>
          <button
            type="button"
            onClick={() => setWishlistOpen(false)}
            aria-label="Close wishlist"
            className="p-2 text-[#242122] hover:text-[#54202C]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {wishlistProducts.length === 0 ? (
            <div className="py-16 text-center space-y-4">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#F7F3ED] text-[#54202C]">
                <Heart className="h-6 w-6" />
              </div>
              <h3 className="font-editorial text-2xl text-[#242122]">No saved pieces yet</h3>
              <p className="text-sm text-[#242122]/70 max-w-xs mx-auto">
                Tap the heart icon on any silhouette to save it to your VAYRA wishlist.
              </p>
              <Button to="/shop" onClick={() => setWishlistOpen(false)}>
                Discover Pieces
              </Button>
            </div>
          ) : (
            wishlistProducts.map((product) => (
              <div
                key={product.id}
                className="flex gap-4 pb-5 border-b border-[#DCCDBB]/60"
              >
                <Link
                  to={`/product/${product.slug}`}
                  onClick={() => setWishlistOpen(false)}
                  className="shrink-0"
                >
                  <img
                    src={product.images[0]?.url}
                    alt={product.name}
                    className="h-28 w-21 object-cover object-top bg-[#F7F3ED]"
                  />
                </Link>
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        to={`/product/${product.slug}`}
                        onClick={() => setWishlistOpen(false)}
                        className="font-editorial text-base text-[#242122] hover:text-[#54202C] leading-snug line-clamp-2"
                      >
                        {product.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => toggleWishlist(product)}
                        aria-label={`Remove ${product.name} from wishlist`}
                        className="text-[#242122]/45 hover:text-[#54202C] p-1"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="text-xs font-semibold text-[#242122] mt-1">
                      {formatINR(product.price)}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 mt-3">
                    <button
                      type="button"
                      onClick={async () => {
                        await addToBag(product, { openDrawer: true });
                        setWishlistOpen(false);
                      }}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#54202C] text-[#F7F3ED] py-2 px-3 text-[10px] uppercase tracking-[0.18em] hover:bg-[#3C151E] transition-colors"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      Move to Bag
                    </button>
                    <Link
                      to={`/product/${product.slug}`}
                      onClick={() => setWishlistOpen(false)}
                      className="border border-[#DCCDBB] px-3 py-2 text-[10px] uppercase tracking-[0.16em] text-[#242122] hover:border-[#54202C]"
                    >
                      View
                    </Link>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </aside>
    </div>
  );
}
