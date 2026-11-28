import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { useStore } from '../../context/StoreContext';
import { BrandLogo } from '../common/BrandLogo';

export function Navbar() {
  const {
    cart,
    wishlistIds,
    setBagOpen,
    setWishlistOpen,
    setSearchOpen,
  } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const navBg =
    isHome && !scrolled
      ? 'bg-[#F7F3ED]/75 backdrop-blur-md border-b border-[#242122]/10'
      : 'bg-[#FFFFFF]/92 backdrop-blur-md border-b border-[#DCCDBB] shadow-xs';

  return (
    <>
      {/* Top Demo Notice Strip */}
      <div className="bg-[#54202C] text-[#F7F3ED] text-[10px] sm:text-[11px] tracking-[0.16em] uppercase py-1.5 px-4 text-center">
        <span className="text-[#B18A55] font-semibold mr-2">Stage 1 Demo</span>
        <span className="hidden sm:inline">{siteConfig.brand.demoBannerText}</span>
        <span className="sm:hidden">VAYRA Demo by {siteConfig.brand.developedBy}</span>
      </div>

      <header className={`sticky top-0 z-50 transition-all duration-300 ${navBg}`}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 sm:h-18 items-center justify-between gap-4">
            {/* Mobile Menu Trigger + Logo */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                className="lg:hidden p-2 -ml-2 text-[#242122] hover:text-[#54202C] transition-colors"
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
              >
                <Menu className="h-5 w-5" />
              </button>
              <BrandLogo variant="dark" />
            </div>

            {/* Desktop Primary Navigation (Uncluttered) */}
            <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
              {siteConfig.navigation.primary.map((item) => (
                <NavLink
                  key={item.href}
                  to={item.href}
                  className={({ isActive }) =>
                    `text-[11px] uppercase tracking-[0.18em] font-medium transition-colors relative py-1.5 ${
                      isActive
                        ? 'text-[#54202C]'
                        : 'text-[#242122]/85 hover:text-[#54202C]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {item.label}
                      {isActive && (
                        <motion.span
                          layoutId="vayra-nav-underline"
                          className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#B18A55]"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            {/* Utility Actions + Atelier CTA */}
            <div className="flex items-center gap-1 sm:gap-2">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="p-2 text-[#242122] hover:text-[#54202C] transition-colors"
                aria-label="Search VAYRA"
              >
                <Search className="h-[18px] w-[18px]" />
              </button>

              <button
                type="button"
                onClick={() => setWishlistOpen(true)}
                className="relative p-2 text-[#242122] hover:text-[#54202C] transition-colors"
                aria-label={`Open wishlist (${wishlistIds.length} items)`}
              >
                <Heart className="h-[18px] w-[18px]" />
                {wishlistIds.length > 0 && (
                  <span className="absolute top-1 right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#B18A55] px-1 text-[9px] font-semibold text-white">
                    {wishlistIds.length}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => setBagOpen(true)}
                className="relative p-2 text-[#242122] hover:text-[#54202C] transition-colors"
                aria-label={`Open shopping bag (${cart.itemCount} items)`}
              >
                <ShoppingBag className="h-[18px] w-[18px]" />
                {cart.itemCount > 0 && (
                  <span className="absolute top-1 right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#54202C] px-1 text-[9px] font-semibold text-[#F7F3ED]">
                    {cart.itemCount}
                  </span>
                )}
              </button>

              <Link
                to="/contact"
                className="hidden md:inline-flex items-center ml-2 border border-[#54202C] bg-[#54202C] px-4 py-2 text-[10px] font-medium uppercase tracking-[0.2em] text-[#F7F3ED] hover:bg-[#3C151E] transition-colors"
              >
                Book Atelier
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div
            className="fixed inset-0 z-[70] lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 bg-[#242122]/55 backdrop-blur-xs"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 34 }}
              className="fixed inset-y-0 left-0 w-full max-w-xs bg-[#F7F3ED] shadow-2xl flex flex-col justify-between overflow-y-auto border-r border-[#DCCDBB]"
            >
              <div>
                <div className="flex items-center justify-between px-5 py-4 border-b border-[#DCCDBB]">
                  <BrandLogo variant="dark" showTagline />
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="p-2 text-[#242122] hover:text-[#54202C]"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div className="px-5 py-5 space-y-6">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.22em] text-[#B18A55] font-semibold mb-3">
                      Curated Navigation
                    </p>
                    <ul className="space-y-2.5">
                      {siteConfig.navigation.primary.map((item) => (
                        <li key={item.href}>
                          <Link
                            to={item.href}
                            className="block font-editorial text-xl text-[#242122] hover:text-[#54202C] py-0.5"
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-t border-[#DCCDBB] pt-5">
                    <p className="text-[10px] uppercase tracking-[0.22em] text-[#B18A55] font-semibold mb-3">
                      All Fashion Categories
                    </p>
                    <ul className="space-y-2 text-sm">
                      {siteConfig.navigation.footerCategories.map((cat) => (
                        <li key={cat.href}>
                          <Link
                            to={cat.href}
                            className="block text-[#242122]/85 hover:text-[#54202C] py-1"
                          >
                            {cat.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-t border-[#DCCDBB] pt-5">
                    <p className="text-[10px] uppercase tracking-[0.22em] text-[#B18A55] font-semibold mb-3">
                      House &amp; Concierge
                    </p>
                    <ul className="space-y-2 text-sm">
                      <li>
                        <Link to="/journal" className="block py-1 text-[#242122]/85 hover:text-[#54202C]">
                          The VAYRA Journal
                        </Link>
                      </li>
                      <li>
                        <Link to="/about" className="block py-1 text-[#242122]/85 hover:text-[#54202C]">
                          About VAYRA
                        </Link>
                      </li>
                      <li>
                        <Link to="/size-guide" className="block py-1 text-[#242122]/85 hover:text-[#54202C]">
                          Size &amp; Fit Guide
                        </Link>
                      </li>
                      <li>
                        <Link to="/faq" className="block py-1 text-[#242122]/85 hover:text-[#54202C]">
                          FAQ
                        </Link>
                      </li>
                      <li>
                        <Link to="/contact" className="block py-1 text-[#54202C] font-medium">
                          Atelier &amp; Contact
                        </Link>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="p-5 border-t border-[#DCCDBB] bg-[#FFFFFF]/60">
                <p className="text-[11px] text-[#242122]/70 leading-relaxed">
                  {siteConfig.contact.addressLine1} · {siteConfig.contact.city}
                </p>
                <Link
                  to="/checkout"
                  className="mt-3 block w-full bg-[#54202C] text-[#F7F3ED] text-center py-2.5 text-[11px] uppercase tracking-[0.2em]"
                >
                  View Bag ({cart.itemCount})
                </Link>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}