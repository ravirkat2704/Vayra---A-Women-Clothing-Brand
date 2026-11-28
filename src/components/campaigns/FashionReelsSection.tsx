import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Maximize2, Pause, Play, X } from 'lucide-react';
import type { FashionReel } from '../../types';
import { Reveal } from '../common/Reveal';
import { SectionHeader } from '../common/SectionHeader';
import { getImageObjectClass } from '../../utils/imageFocal'
export function FashionReelsSection({ reels }: { reels: FashionReel[] }) {
  const [activeIdx, setActiveIdx] = useState(Math.min(2, Math.max(0, Math.floor(reels.length / 2))));
  const [isPlaying, setIsPlaying] = useState(false);
  const [fullscreenReel, setFullscreenReel] = useState<FashionReel | null>(null);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % reels.length);
    }, 3500);
    return () => window.clearInterval(timer);
  }, [isPlaying, reels.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFullscreenReel(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  if (reels.length === 0) return null;

  const prev = () => setActiveIdx((i) => (i - 1 + reels.length) % reels.length);
  const next = () => setActiveIdx((i) => (i + 1) % reels.length);

  return (
    <section className="bg-[#F7F3ED] py-16 sm:py-24 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <SectionHeader
              eyebrow="Campaign Stories & Reels"
              title="Silhouettes in Motion."
              subtitle="Vertical campaign vignettes spotlighting fabric drape, location mood, and curated styling."
              align="left"
            />
            <div className="hidden lg:flex items-center gap-2.5">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous campaign reel"
                className="flex h-10 w-10 items-center justify-center border border-[#242122]/25 bg-white hover:border-[#54202C]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                aria-label={isPlaying ? 'Pause campaign reel rotation' : 'Play campaign reel rotation'}
                className="inline-flex items-center gap-1.5 h-10 px-4 border border-[#54202C] bg-[#54202C] text-[#F7F3ED] text-xs uppercase tracking-[0.16em]"
              >
                {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                {isPlaying ? 'Pause' : 'Play'}
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next campaign reel"
                className="flex h-10 w-10 items-center justify-center border border-[#242122]/25 bg-white hover:border-[#54202C]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </Reveal>

        {/* Desktop Curved Reel Layout */}
        <div className="hidden lg:flex items-center justify-center gap-4 xl:gap-6 mt-12 py-4">
          {reels.map((reel, idx) => {
            const offset = idx - activeIdx;
            const absOffset = Math.abs(offset);
            const isCenter = idx === activeIdx;

            return (
              <div
                key={reel.id}
                onClick={() => setActiveIdx(idx)}
                style={{
                  transform: `translateY(${absOffset * 16}px) scale(${
                    isCenter ? 1.06 : Math.max(0.86, 1 - absOffset * 0.08)
                  })`,
                  opacity: absOffset > 2 ? 0.45 : isCenter ? 1 : 0.78,
                  zIndex: 20 - absOffset,
                }}
                className={`relative w-56 xl:w-64 aspect-[9/14] overflow-hidden border transition-all duration-500 cursor-pointer shrink-0 ${
                  isCenter
                    ? 'border-[#B18A55] shadow-[0_24px_50px_-12px_rgba(84,32,44,0.35)]'
                    : 'border-[#DCCDBB]'
                }`}
              >
                <img
                  src={reel.posterImage}
                  alt={reel.title}
                  loading="lazy"
                  className={`h-full w-full object-cover ${getImageObjectClass(reel.posterImage)} transition-transform duration-[3200ms] ${
                  isCenter && isPlaying ? 'scale-110' : 'scale-100'
                  }`}
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#242122]/90 via-[#242122]/20 to-[#242122]/30"
                  aria-hidden="true"
                />

                <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between text-[9px] uppercase tracking-[0.2em] text-[#F7F3ED]">
                  <span className="bg-[#54202C]/90 px-2 py-0.5">{reel.campaignNumber}</span>
                  <span className="bg-[#242122]/75 px-2 py-0.5">{reel.duration}</span>
                </div>

                {isCenter && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setFullscreenReel(reel);
                    }}
                    aria-label={`Open ${reel.title} in full view`}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full bg-[#FFFFFF]/90 text-[#54202C] shadow-lg hover:scale-110 transition-transform"
                  >
                    <Maximize2 className="h-4 w-4" />
                  </button>
                )}

                <div className="absolute inset-x-0 bottom-0 p-4 text-[#F7F3ED]">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#B18A55]">
                    {reel.collectionName}
                  </p>
                  <h3 className="font-editorial text-xl mt-0.5">{reel.title}</h3>
                  <p className="text-[11px] text-[#DCCDBB] mt-1 line-clamp-2">
                    {reel.outfitDetails}
                  </p>
                  <p className="text-[10px] text-[#DCCDBB]/75 mt-1.5">{reel.locationLabel}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile Touch Horizontal Carousel */}
        <div className="lg:hidden mt-8 flex gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2">
          {reels.map((reel) => (
            <div
              key={reel.id}
              className="snap-start shrink-0 w-[72vw] sm:w-[44vw] relative aspect-[9/14] overflow-hidden border border-[#DCCDBB] bg-[#242122]"
            >
              <img
                src={reel.posterImage}
                alt={reel.title}
                loading="lazy"
                className={`h-full w-full object-cover ${getImageObjectClass(reel.posterImage)}`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#242122]/90 via-transparent to-[#242122]/30" />
              <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-[9px] uppercase tracking-[0.18em] text-white">
                <span className="bg-[#54202C] px-2 py-0.5">{reel.campaignNumber}</span>
                <button
                  type="button"
                  onClick={() => setFullscreenReel(reel)}
                  aria-label={`Inspect ${reel.title}`}
                  className="bg-white/90 text-[#242122] p-1.5 rounded-full"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                <p className="text-[10px] uppercase tracking-[0.18em] text-[#B18A55]">
                  {reel.collectionName} · {reel.duration}
                </p>
                <h3 className="font-editorial text-xl">{reel.title}</h3>
                <p className="text-xs text-[#DCCDBB] mt-1 line-clamp-2">{reel.outfitDetails}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Fullscreen Campaign Reel Viewer */}
      {fullscreenReel && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-[#242122]/90 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={fullscreenReel.title}
        >
          <button
            type="button"
            onClick={() => setFullscreenReel(null)}
            aria-label="Close campaign viewer"
            className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center border border-[#DCCDBB]/40 text-white hover:border-[#B18A55]"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="max-w-lg w-full bg-[#191718] border border-[#B18A55]/60 overflow-hidden shadow-2xl">
            <div className="relative aspect-[3/4]">
              <img
                src={fullscreenReel.posterImage}
                alt={fullscreenReel.title}
                className={`h-full w-full object-cover ${getImageObjectClass(fullscreenReel.posterImage)}`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#191718] via-transparent to-transparent" />
              <div className="absolute top-4 left-4 flex gap-2 text-[10px] uppercase tracking-[0.2em] text-white">
                <span className="bg-[#54202C] px-2.5 py-1">{fullscreenReel.campaignNumber}</span>
                <span className="bg-black/60 px-2.5 py-1">{fullscreenReel.duration}</span>
              </div>
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#B18A55]">
                  {fullscreenReel.collectionName} · {fullscreenReel.locationLabel}
                </p>
                <h3 className="font-editorial text-3xl mt-1">{fullscreenReel.title}</h3>
                <p className="text-sm text-[#DCCDBB] mt-2">{fullscreenReel.outfitDetails}</p>
                <Link
                  to={`/collections/${fullscreenReel.linkedCollectionSlug}`}
                  onClick={() => setFullscreenReel(null)}
                  className="inline-block mt-4 bg-[#B18A55] text-white px-5 py-2.5 text-[11px] uppercase tracking-[0.2em]"
                >
                  Shop This Collection →
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
