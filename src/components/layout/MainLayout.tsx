import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatINR } from '../../utils/formatters';
import { BackToTop } from '../common/BackToTop';
import {
  AtelierCursorAura,
  AtelierCurtainIntro,
  ScrollProgressHairline,
} from '../common/LuxuryGraphics';
import { ToastContainer } from '../common/ToastContainer';
import { CartDrawer } from '../cart/CartDrawer';
import { WishlistDrawer } from '../cart/WishlistDrawer';
import { FullScreenSearch } from '../navigation/FullScreenSearch';
import { QuickViewModal } from '../products/QuickViewModal';
import { SizeGuideModal } from '../products/SizeGuideModal';
import { Footer } from './Footer';
import { Navbar } from './Navbar';

export function MainLayout({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();
  const { cart, setBagOpen } = useStore();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F3ED] text-[#242122] relative">
      <AtelierCurtainIntro />
      <ScrollProgressHairline />
      <AtelierCursorAura />
      <div
        className="fixed inset-0 pointer-events-none z-20 vayra-film-grain"
        aria-hidden="true"
      />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-[#54202C] focus:text-white focus:px-4 focus:py-2 focus:text-xs"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />

      {cart.itemCount > 0 && (
        <button
          type="button"
          onClick={() => setBagOpen(true)}
          className="lg:hidden fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 bg-[#54202C] text-[#F7F3ED] border border-[#B18A55]/70 px-4 py-2.5 shadow-xl text-xs uppercase tracking-[0.16em]"
        >
          <ShoppingBag className="h-4 w-4 text-[#B18A55]" />
          <span>
            Bag ({cart.itemCount}) · {formatINR(cart.subtotal)}
          </span>
        </button>
      )}

      <FullScreenSearch />
      <CartDrawer />
      <WishlistDrawer />
      <QuickViewModal />
      <SizeGuideModal />
      <ToastContainer />
      <BackToTop />
    </div>
  );
}