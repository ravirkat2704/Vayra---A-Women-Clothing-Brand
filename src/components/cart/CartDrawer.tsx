import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import {
  drawerBackdropVariants,
  drawerPanelVariants,
} from '../../animations/editorialMotion';
import { useStore } from '../../context/StoreContext';
import { formatINR } from '../../utils/formatters';
import { Button } from '../common/Button';

export function CartDrawer() {
  const {
    cart,
    isBagOpen,
    setBagOpen,
    updateBagQuantity,
    removeFromBag,
    clearBag,
  } = useStore();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isBagOpen) setBagOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isBagOpen, setBagOpen]);

  return (
    <AnimatePresence>
      {isBagOpen && (
        <div
          className="fixed inset-0 z-[75]"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping Bag"
        >
          <motion.div
            variants={drawerBackdropVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="fixed inset-0 bg-[#242122]/55 backdrop-blur-xs"
            onClick={() => setBagOpen(false)}
          />
          <motion.aside
            variants={drawerPanelVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="fixed inset-y-0 right-0 w-full max-w-md bg-[#FFFFFF] shadow-2xl flex flex-col border-l border-[#DCCDBB]"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-[#DCCDBB] bg-[#F7F3ED]">
              <div>
                <h2 className="font-editorial text-2xl text-[#242122]">
                  Shopping Bag ({cart.itemCount})
                </h2>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#B18A55]">
                  Demo Local Persistence · INR
                </p>
              </div>
              <button
                type="button"
                onClick={() => setBagOpen(false)}
                aria-label="Close shopping bag"
                className="p-2 text-[#242122] hover:text-[#54202C]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
              {cart.items.length === 0 ? (
                <div className="py-16 text-center space-y-4">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#F7F3ED] text-[#54202C]">
                    <ShoppingBag className="h-6 w-6" />
                  </div>
                  <h3 className="font-editorial text-2xl text-[#242122]">
                    Your bag is empty
                  </h3>
                  <p className="text-sm text-[#242122]/70 max-w-xs mx-auto">
                    Explore VAYRA’s ethnic weaves, western tailoring, fusion capsules, and accessories.
                  </p>
                  <Button to="/shop" onClick={() => setBagOpen(false)}>
                    Explore Collection
                  </Button>
                </div>
              ) : (
                <AnimatePresence initial={false}>
                  {cart.items.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 24 }}
                      transition={{ duration: 0.2 }}
                      className="flex gap-4 pb-5 border-b border-[#DCCDBB]/60"
                    >
                      <Link
                        to={`/product/${item.slug}`}
                        onClick={() => setBagOpen(false)}
                        className="shrink-0"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-28 w-21 object-cover object-top bg-[#F7F3ED]"
                        />
                      </Link>
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              to={`/product/${item.slug}`}
                              onClick={() => setBagOpen(false)}
                              className="font-editorial text-base text-[#242122] hover:text-[#54202C] leading-snug line-clamp-2"
                            >
                              {item.name}
                            </Link>
                            <button
                              type="button"
                              onClick={() => removeFromBag(item.id)}
                              aria-label={`Remove ${item.name}`}
                              className="text-[#242122]/45 hover:text-[#54202C] p-1"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                          <p className="text-xs text-[#242122]/65 mt-1">
                            Size:{' '}
                            <span className="font-medium text-[#242122]">
                              {item.size}
                            </span>{' '}
                            · Colour:{' '}
                            <span className="font-medium text-[#242122]">
                              {item.colour}
                            </span>
                          </p>
                        </div>

                        <div className="flex items-center justify-between mt-3">
                          <div className="inline-flex items-center border border-[#DCCDBB]">
                            <button
                              type="button"
                              onClick={() =>
                                updateBagQuantity(item.id, item.quantity - 1)
                              }
                              aria-label="Decrease quantity"
                              className="p-1.5 hover:bg-[#F7F3ED] text-[#242122]"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="px-3 text-xs font-medium">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateBagQuantity(item.id, item.quantity + 1)
                              }
                              aria-label="Increase quantity"
                              className="p-1.5 hover:bg-[#F7F3ED] text-[#242122]"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <p className="text-sm font-semibold text-[#242122]">
                            {formatINR(item.unitPrice * item.quantity)}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>

            {cart.items.length > 0 && (
              <div className="border-t border-[#DCCDBB] bg-[#F7F3ED] px-6 py-5 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-[0.18em] text-[#242122]/70">
                    Subtotal
                  </span>
                  <span className="font-editorial text-2xl text-[#242122]">
                    {formatINR(cart.subtotal)}
                  </span>
                </div>
                <p className="text-[11px] text-[#242122]/65">
                  Demo Shopping Bag — No real payment or inventory reservation occurs in Stage 1.
                </p>
                <div className="grid grid-cols-1 gap-2.5">
                  <Button
                    to="/checkout"
                    onClick={() => setBagOpen(false)}
                    className="vayra-gold-sheen w-full"
                  >
                    Proceed to Demo Checkout
                  </Button>
                  <div className="flex items-center justify-between pt-1">
                    <button
                      type="button"
                      onClick={() => setBagOpen(false)}
                      className="text-xs uppercase tracking-[0.16em] text-[#242122]/75 hover:text-[#54202C]"
                    >
                      Continue Shopping
                    </button>
                    <button
                      type="button"
                      onClick={() => clearBag()}
                      className="text-xs uppercase tracking-[0.16em] text-[#54202C]/80 hover:text-[#54202C]"
                    >
                      Clear Bag
                    </button>
                  </div>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}