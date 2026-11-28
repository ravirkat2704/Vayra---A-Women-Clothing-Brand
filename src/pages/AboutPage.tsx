import { CheckCircle2, Layers, Lock, Server } from 'lucide-react';
import { Button } from '../components/common/Button';
import { siteConfig } from '../config/siteConfig';
import { useDocumentMeta } from '../utils/seo';

export function AboutPage() {
  useDocumentMeta(
    'About VAYRA — Our Story & Architecture',
    'The story, style philosophy, and Stage 2 production-ready commerce architecture behind VAYRA — The Art of Dressing.'
  );

  return (
    <div className="bg-[#FFFFFF] min-h-screen">
      {/* Story Hero */}
      <section className="bg-[#F7F3ED] border-b border-[#DCCDBB] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#B18A55] font-semibold">
              About VAYRA · Developed by {siteConfig.brand.developedBy}
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl text-[#242122] leading-tight">
              The Art of Dressing Across Every Silhouette.
            </h1>
            <p className="text-sm sm:text-base text-[#242122]/80 leading-relaxed">
              VAYRA is a fictional luxury women’s fashion house conceived to demonstrate how a modern Indian fashion retailer can present heritage ethnic weaves, contemporary western tailoring, Indo-Western fusion capsules, everyday linens, and handcrafted accessories inside a unified editorial storefront.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button to="/collections">Explore Collections</Button>
              <Button to="/contact" variant="outline">Book Demonstration</Button>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] overflow-hidden border border-[#DCCDBB]">
              <img
                src="/images/atelier-rack-blazers.jpg"
                alt="VAYRA Atelier brass garment rail"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Style Philosophy */}
      <section className="py-16 sm:py-20 border-b border-[#DCCDBB]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-[#F7F3ED] p-7 border border-[#DCCDBB]">
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#B18A55] font-semibold mb-2">
              01 · Heritage Without Nostalgia
            </p>
            <h2 className="font-editorial text-2xl text-[#242122]">Handloom &amp; Craft</h2>
            <p className="mt-2.5 text-sm text-[#242122]/75 leading-relaxed">
              From pure Katan mulberry silk sarees to hand-guided Chanderi shararas, traditional techniques are framed with clean modern restraint.
            </p>
          </div>
          <div className="bg-[#F7F3ED] p-7 border border-[#DCCDBB]">
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#B18A55] font-semibold mb-2">
              02 · Architectural Western Cuts
            </p>
            <h2 className="font-editorial text-2xl text-[#242122]">Tailored Movement</h2>
            <p className="mt-2.5 text-sm text-[#242122]/75 leading-relaxed">
              Bias-cut champagne satin columns, double-breasted charcoal suiting, and micro-pleated jumpsuits designed for contemporary city calendars.
            </p>
          </div>
          <div className="bg-[#F7F3ED] p-7 border border-[#DCCDBB]">
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#B18A55] font-semibold mb-2">
              03 · Borderless Fusion
            </p>
            <h2 className="font-editorial text-2xl text-[#242122]">Fluid Versatility</h2>
            <p className="mt-2.5 text-sm text-[#242122]/75 leading-relaxed">
              Organza-draped wool-silk blazers and pre-draped saree gowns bridge cultural worlds effortlessly.
            </p>
          </div>
        </div>
      </section>

      {/* Stage 1 vs Stage 2 Architecture Transparency */}
      <section className="py-16 sm:py-20 bg-[#242122] text-[#F7F3ED]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#B18A55]">
              Engineering Transparency
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl mt-2">
              Stage 1 Demo Today. Stage 2 Production Tomorrow.
            </h2>
            <p className="mt-3 text-sm text-[#DCCDBB] leading-relaxed">
              This website is currently operating in Stage 1 (frontend demonstration). Every component consumes typed service interfaces so Stage 2 production systems plug in without rewriting the UI.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#FFFFFF]/5 border border-[#B18A55]/35 p-6 space-y-3">
              <Layers className="h-5 w-5 text-[#B18A55]" />
              <h3 className="font-editorial text-2xl">Frontend Layer (Live Demo)</h3>
              <ul className="text-xs text-[#DCCDBB] space-y-2">
                <li className="flex gap-2"><CheckCircle2 className="h-3.5 w-3.5 text-[#B18A55] shrink-0 mt-0.5" /> React + Vite + TypeScript + Tailwind CSS</li>
                <li className="flex gap-2"><CheckCircle2 className="h-3.5 w-3.5 text-[#B18A55] shrink-0 mt-0.5" /> Central `siteConfig` &amp; typed data models</li>
                <li className="flex gap-2"><CheckCircle2 className="h-3.5 w-3.5 text-[#B18A55] shrink-0 mt-0.5" /> LocalStorage bag, wishlist &amp; demo checkout</li>
              </ul>
            </div>

            <div className="bg-[#FFFFFF]/5 border border-[#B18A55]/35 p-6 space-y-3">
              <Server className="h-5 w-5 text-[#B18A55]" />
              <h3 className="font-editorial text-2xl">Stage 2 Backend &amp; CMS</h3>
              <ul className="text-xs text-[#DCCDBB] space-y-2">
                <li>• {siteConfig.stage2Architecture.plannedStack.backend} REST API</li>
                <li>• {siteConfig.stage2Architecture.plannedStack.database} + {siteConfig.stage2Architecture.plannedStack.orm}</li>
                <li>• {siteConfig.stage2Architecture.plannedStack.mediaStorage}</li>
                <li>• Role-based Admin CMS (Products, Variants, Stock, Orders, Coupons)</li>
              </ul>
            </div>

            <div className="bg-[#FFFFFF]/5 border border-[#B18A55]/35 p-6 space-y-3">
              <Lock className="h-5 w-5 text-[#B18A55]" />
              <h3 className="font-editorial text-2xl">Production Security Plan</h3>
              <ul className="text-xs text-[#DCCDBB] space-y-2">
                <li>• Server-side price, coupon, tax &amp; stock validation</li>
                <li>• {siteConfig.stage2Architecture.plannedStack.payments}</li>
                <li>• RBAC sessions, CSRF protection, rate limiting &amp; audit logs</li>
                <li>• Zero card data stored in frontend or backend</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
