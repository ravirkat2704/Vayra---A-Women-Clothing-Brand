import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight, Sparkles } from 'lucide-react';
import { ensureGsapRegistered } from '../../animations/editorialMotion';
import { heroBannerData } from '../../data/looksAndCampaigns';
import { siteSettingsData } from '../../data/siteSettings';
import { Button } from '../common/Button';

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    ensureGsapRegistered();
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        '.hero-image-mask',
        { clipPath: 'inset(6% 0% 6% 0%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.25, clearProps: 'clipPath' }
      )
        .from(
          '.hero-image-reveal',
          { scale: 1.09, duration: 1.5, ease: 'power2.out', clearProps: 'transform' },
          0
        )
        .from(
          '.hero-stagger',
          {
            y: 28,
            opacity: 0,
            duration: 0.85,
            stagger: 0.11,
            clearProps: 'transform,opacity',
          },
          0.18
        )
        .from(
          '.hero-gold-frame',
          { opacity: 0, scale: 0.98, duration: 1.0, clearProps: 'transform,opacity' },
          0.35
        );

      // Gentle desktop-only scrubbed parallax (disabled on mobile for zero jitter)
      if (isDesktop) {
        gsap.to('.hero-parallax-layer', {
          yPercent: 7,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F7F3ED]"
      aria-label="VAYRA Seasonal Campaign Hero"
    >
      <div className="relative min-h-[78vh] sm:min-h-[84vh] lg:min-h-[88vh] flex items-center">
        {/* Background Campaign Image with Clip-Mask & Parallax */}
        <div className="hero-image-mask absolute inset-0 overflow-hidden">
          <img
            src={heroBannerData.image}
            alt="VAYRA contemporary Indian luxury fashion — burgundy tailored blazer paired with antique gold-bordered ivory organza stole"
            loading="eager"
            decoding="sync"
            className="hero-image-reveal hero-parallax-layer h-[108%] w-full object-cover object-[72%_20%] sm:object-[68%_18%] lg:object-center will-change-transform"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#F7F3ED]/95 via-[#F7F3ED]/75 to-transparent sm:from-[#F7F3ED]/90 sm:via-[#F7F3ED]/50 sm:to-transparent"
            aria-hidden="true"
          />
          <div
            className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#242122]/35 to-transparent lg:hidden"
            aria-hidden="true"
          />
        </div>

        {/* Architectural Gold Corner Accent Frame (Desktop) */}
        <div
          className="hero-gold-frame hidden lg:block absolute inset-6 border border-[#B18A55]/30 pointer-events-none z-10"
          aria-hidden="true"
        >
          <span className="absolute -top-[1px] -left-[1px] h-5 w-5 border-t-2 border-l-2 border-[#B18A55]" />
          <span className="absolute -bottom-[1px] -right-[1px] h-5 w-5 border-b-2 border-r-2 border-[#B18A55]" />
        </div>

        {/* Left Editorial Typography */}
        <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-10 py-16 sm:py-24">
          <div className="max-w-xl">
            <div className="hero-stagger inline-flex items-center gap-2.5 border border-[#B18A55]/60 bg-[#FFFFFF]/85 backdrop-blur-xs px-3.5 py-1.5 mb-6 shadow-xs">
              <Sparkles className="h-3.5 w-3.5 text-[#B18A55]" />
              <span className="text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.26em] text-[#54202C]">
                {heroBannerData.eyebrow}
              </span>
            </div>

            <h1 className="hero-stagger font-editorial text-4xl sm:text-5xl lg:text-6xl xl:text-[4.25rem] font-normal leading-[1.06] tracking-tight text-[#242122]">
              {heroBannerData.title}
            </h1>

            <p className="hero-stagger mt-5 text-sm sm:text-base lg:text-lg text-[#242122]/85 leading-relaxed max-w-lg">
              {heroBannerData.subtitle}
            </p>

            <div className="hero-stagger mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <Button to={heroBannerData.ctaPrimaryHref} size="lg" className="vayra-gold-sheen">
                {heroBannerData.ctaPrimaryLabel}
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                to={heroBannerData.ctaSecondaryHref || '/shop'}
                variant="outline"
                size="lg"
                className="bg-[#FFFFFF]/80 backdrop-blur-xs"
              >
                {heroBannerData.ctaSecondaryLabel}
              </Button>
            </div>

            <div className="hero-stagger mt-10 pt-6 border-t border-[#242122]/15 flex flex-wrap gap-x-6 gap-y-2 text-[11px] uppercase tracking-[0.2em] text-[#242122]/70">
              <span>Indian Ethnic</span>
              <span className="text-[#B18A55]">•</span>
              <span>Modern Western</span>
              <span className="text-[#B18A55]">•</span>
              <span>Fusion Couture</span>
              <span className="text-[#B18A55]">•</span>
              <span>Everyday Comfort</span>
            </div>
          </div>
        </div>
      </div>

      {/* Gold Marquee Ticker */}
      <div className="bg-[#54202C] border-y border-[#B18A55]/45 py-2.5 overflow-hidden">
        <div className="animate-vayra-marquee text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-[#F7F3ED]">
          {[...siteSettingsData.tickerItems, ...siteSettingsData.tickerItems].map(
            (text, idx) => (
              <span key={`${text}-${idx}`} className="inline-flex items-center mx-6 whitespace-nowrap">
                <span className="h-1.5 w-1.5 rotate-45 bg-[#B18A55] mr-4" aria-hidden="true" />
                {text}
              </span>
            )
          )}
        </div>
      </div>
    </section>
  );
}