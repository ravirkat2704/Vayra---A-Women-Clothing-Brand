import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { cartService, productService, wishlistService } from '../services';
import type { CartItem, CartState, Product, StandardSize } from '../types';

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  tone?: 'success' | 'info' | 'error';
}

interface StoreContextValue {
  cart: CartState;
  wishlistIds: string[];
  wishlistProducts: Product[];
  recentSearches: string[];
  isBagOpen: boolean;
  isWishlistOpen: boolean;
  isSearchOpen: boolean;
  isSizeGuideOpen: boolean;
  quickViewProduct: Product | null;
  toasts: ToastMessage[];
  setBagOpen: (open: boolean) => void;
  setWishlistOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setSizeGuideOpen: (open: boolean) => void;
  openQuickView: (product: Product | null) => void;
  addToBag: (
    product: Product,
    options?: { size?: StandardSize; colour?: string; quantity?: number; openDrawer?: boolean }
  ) => Promise<void>;
  addManyToBag: (items: Omit<CartItem, 'id'>[], openDrawer?: boolean) => Promise<void>;
  updateBagQuantity: (cartItemId: string, quantity: number) => Promise<void>;
  removeFromBag: (cartItemId: string) => Promise<void>;
  clearBag: () => Promise<void>;
  toggleWishlist: (product: Product) => Promise<void>;
  isWishlisted: (productId: string) => boolean;
  recordSearch: (term: string) => void;
  clearRecentSearches: () => void;
  pushToast: (toast: Omit<ToastMessage, 'id'>) => void;
  dismissToast: (id: string) => void;
}

const RECENT_SEARCHES_KEY = 'vayra_demo_recent_searches_v1';

const initialCart: CartState = {
  items: [],
  subtotal: 0,
  itemCount: 0,
  currency: 'INR',
  updatedAt: new Date().toISOString(),
};

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartState>(initialCart);
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [wishlistProducts, setWishlistProducts] = useState<Product[]>([]);
  const [recentSearches, setRecentSearches] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(RECENT_SEARCHES_KEY);
      return raw ? JSON.parse(raw) : ['Katan Silk Saree', 'Charcoal Blazer', 'Fusion Cape'];
    } catch {
      return [];
    }
  });

  const [isBagOpen, setBagOpen] = useState(false);
  const [isWishlistOpen, setWishlistOpen] = useState(false);
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [isSizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback(
    (toast: Omit<ToastMessage, 'id'>) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev, { ...toast, id }]);
      window.setTimeout(() => {
        dismissToast(id);
      }, 3600);
    },
    [dismissToast]
  );

  // Hydrate bag and wishlist from service layer on mount
  useEffect(() => {
    let active = true;
    (async () => {
      const [loadedCart, loadedWishIds] = await Promise.all([
        cartService.getCart(),
        wishlistService.getWishlist(),
      ]);
      if (!active) return;
      setCart(loadedCart);
      setWishlistIds(loadedWishIds);
      if (loadedWishIds.length > 0) {
        const prods = await productService.getProductsByIds(loadedWishIds);
        if (active) setWishlistProducts(prods);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  // Sync wishlist products whenever IDs change
  useEffect(() => {
    let active = true;
    (async () => {
      if (wishlistIds.length === 0) {
        setWishlistProducts([]);
        return;
      }
      const prods = await productService.getProductsByIds(wishlistIds);
      if (active) setWishlistProducts(prods);
    })();
    return () => {
      active = false;
    };
  }, [wishlistIds]);

  const addToBag = useCallback(
    async (
      product: Product,
      options?: { size?: StandardSize; colour?: string; quantity?: number; openDrawer?: boolean }
    ) => {
      const defaultSize =
        options?.size ??
        product.sizeVariants.find((s) => s.available)?.size ??
        product.sizeVariants[0]?.size ??
        'Free Size';
      const defaultColour =
        options?.colour ?? product.colourVariants[0]?.name ?? 'Signature';

      const matchedVariant = product.variants.find(
        (v) => v.size === defaultSize && v.colour === defaultColour
      );

      if (matchedVariant && matchedVariant.availability === 'out_of_stock') {
        pushToast({
          title: 'Size currently unavailable',
          description: `${product.name} (${defaultSize}) is out of stock in this demo catalog.`,
          tone: 'error',
        });
        return;
      }

      const unitPrice = product.price + (matchedVariant?.priceAdjustment ?? 0);

      const updated = await cartService.addToCart({
        productId: product.id,
        variantId: matchedVariant?.id ?? `${product.id}-default`,
        sku: matchedVariant?.sku ?? product.sku,
        name: product.name,
        slug: product.slug,
        image: product.images[0]?.url ?? '/images/hero-campaign.jpg',
        size: defaultSize,
        colour: defaultColour,
        unitPrice,
        quantity: options?.quantity ?? 1,
      });

      setCart(updated);
      if (options?.openDrawer !== false) {
        setBagOpen(true);
      }
      pushToast({
        title: 'Added to Shopping Bag',
        description: `${product.name} · ${defaultSize} (${defaultColour})`,
        tone: 'success',
      });
    },
    [pushToast]
  );

  const addManyToBag = useCallback(
    async (items: Omit<CartItem, 'id'>[], openDrawer = true) => {
      if (items.length === 0) return;
      const updated = await cartService.addManyToCart(items);
      setCart(updated);
      if (openDrawer) setBagOpen(true);
      pushToast({
        title: 'Complete Look Added',
        description: `${items.length} curated pieces added to your demo shopping bag.`,
        tone: 'success',
      });
    },
    [pushToast]
  );

  const updateBagQuantity = useCallback(async (cartItemId: string, quantity: number) => {
    const updated = await cartService.updateCartItem(cartItemId, quantity);
    setCart(updated);
  }, []);

  const removeFromBag = useCallback(
    async (cartItemId: string) => {
      const updated = await cartService.removeFromCart(cartItemId);
      setCart(updated);
      pushToast({ title: 'Removed from Shopping Bag', tone: 'info' });
    },
    [pushToast]
  );

  const clearBag = useCallback(async () => {
    const updated = await cartService.clearCart();
    setCart(updated);
  }, []);

  const toggleWishlist = useCallback(
    async (product: Product) => {
      const res = await wishlistService.toggleWishlist(product.id);
      setWishlistIds(res.ids);
      pushToast({
        title: res.added ? 'Saved to Wishlist' : 'Removed from Wishlist',
        description: product.name,
        tone: res.added ? 'success' : 'info',
      });
    },
    [pushToast]
  );

  const isWishlisted = useCallback(
    (productId: string) => wishlistIds.includes(productId),
    [wishlistIds]
  );

  const recordSearch = useCallback((term: string) => {
    const clean = term.trim();
    if (!clean) return;
    setRecentSearches((prev) => {
      const next = [clean, ...prev.filter((t) => t.toLowerCase() !== clean.toLowerCase())].slice(0, 6);
      try {
        localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(next));
      } catch {
        // Ignore
      }
      return next;
    });
  }, []);

  const clearRecentSearches = useCallback(() => {
    setRecentSearches([]);
    try {
      localStorage.removeItem(RECENT_SEARCHES_KEY);
    } catch {
      // Ignore
    }
  }, []);

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlistIds,
        wishlistProducts,
        recentSearches,
        isBagOpen,
        isWishlistOpen,
        isSearchOpen,
        isSizeGuideOpen,
        quickViewProduct,
        toasts,
        setBagOpen,
        setWishlistOpen,
        setSearchOpen,
        setSizeGuideOpen,
        openQuickView: setQuickViewProduct,
        addToBag,
        addManyToBag,
        updateBagQuantity,
        removeFromBag,
        clearBag,
        toggleWishlist,
        isWishlisted,
        recordSearch,
        clearRecentSearches,
        pushToast,
        dismissToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
