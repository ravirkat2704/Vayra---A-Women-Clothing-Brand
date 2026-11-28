import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { ensureGsapRegistered } from '../../animations/editorialMotion';
import type { Collection } from '../../types';
import { Reveal } from '../common/Reveal';
import { SectionHeader } from '../common/SectionHeader';

export function VayraEditSection({ edits }: { edits: Collection[] }) {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !gridRef.current || edits.length === 0) return;

    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.from('.vayra-edit-card', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: gridRef.current,
          start: 'top 82%',
          once: true,
        },
      });
    }, gridRef);

    return () => ctx.revert();
  }, [edits.length]);

  return (
    <section className="bg-[#FFFFFF] py-16 sm:py-24 border-b border-[#DCCDBB]/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="The VAYRA Edit"
            title="Find Your Expression."
            subtitle="Six curated fashion perspectives uniting Indian textile heritage, modern architectural tailoring, effortless daily comfort, and borderless fusion silhouettes."
          />
        </Reveal>

        <div
          ref={gridRef}
          className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {edits.map((edit, idx) => (
            <Link
              key={edit.id}
              to={`/collections/${edit.slug}`}
              className="vayra-edit-card vayra-gold-sheen group relative block bg-[#F7F3ED] border border-[#DCCDBB]/70 overflow-hidden transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_22px_50px_-14px_rgba(84,32,44,0.26)] hover:border-[#B18A55]"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-[#DCCDBB]/30">
                <img
                  src={edit.cardImage}
                  alt={`${edit.name} — ${edit.subtitle}`}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-106"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#242122]/85 via-[#242122]/15 to-transparent"
                  aria-hidden="true"
                />

                {/* Animated Gold Corner Filigree on Hover */}
                <span
                  className="pointer-events-none absolute top-3 right-3 h-5 w-5 border-t border-r border-[#B18A55] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  aria-hidden="true"
                />
                <span
                  className="pointer-events-none absolute bottom-3 left-3 h-5 w-5 border-b border-l border-[#B18A55] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  aria-hidden="true"
                />

                <div className="absolute top-4 left-4">
                  <span className="bg-[#FFFFFF]/92 backdrop-blur-xs px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-[#54202C] font-medium">
                    0{idx + 1} · {edit.subtitle}
                  </span>
                </div>

                <div className="absolute inset-x-0 bottom-0 p-6 text-[#F7F3ED]">
                  <div className="flex items-end justify-between gap-3">
                    <div>
                      <h3 className="font-editorial text-2xl sm:text-[1.7rem] leading-tight">
                        {edit.name}
                      </h3>
                      <p className="mt-1.5 text-xs text-[#DCCDBB] line-clamp-2 leading-relaxed">
                        {edit.description}
                      </p>
                    </div>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#B18A55]/70 bg-[#54202C]/85 text-[#F7F3ED] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}