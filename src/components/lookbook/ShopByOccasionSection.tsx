import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { OccasionItem } from '../../types';
import { Reveal } from '../common/Reveal';
import { SectionHeader } from '../common/SectionHeader';

export function ShopByOccasionSection({ occasions }: { occasions: OccasionItem[] }) {
  return (
    <section className="bg-[#FFFFFF] py-16 sm:py-24 border-y border-[#DCCDBB]/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Dressed For Every Chapter"
            title="Shop by Occasion."
            subtitle="From quiet weekday tailoring and sunlit mornings to destination weddings and twilight cocktails."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {occasions.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.04}>
              <Link
                to={`/shop?occasion=${encodeURIComponent(item.filterOccasion)}`}
                className="group relative flex flex-col sm:flex-row lg:flex-col bg-[#F7F3ED] border border-[#DCCDBB]/70 overflow-hidden hover:border-[#54202C] transition-colors h-full"
              >
                <div className="relative aspect-[4/3] sm:w-2/5 lg:w-full lg:aspect-[4/3] overflow-hidden bg-[#DCCDBB]/30 shrink-0">
                  <img
                    src={item.image}
                    alt={`${item.title} — ${item.subtitle}`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-5 sm:p-6 flex flex-1 flex-col justify-between">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.24em] text-[#B18A55] font-medium">
                      {item.subtitle}
                    </span>
                    <h3 className="font-editorial text-2xl text-[#242122] mt-1 group-hover:text-[#54202C] transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-[#242122]/75 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#54202C] font-medium">
                    Explore Edit
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
