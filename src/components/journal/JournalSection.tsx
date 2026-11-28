import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import type { JournalArticle } from '../../types';
import { Reveal } from '../common/Reveal';
import { SectionHeader } from '../common/SectionHeader';

export function JournalSection({ articles }: { articles: JournalArticle[] }) {
  return (
    <section className="bg-[#FFFFFF] py-16 sm:py-24 border-t border-[#DCCDBB]/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <SectionHeader
              eyebrow="Editorial Notes"
              title="The VAYRA Journal."
              subtitle="Styling essays, textile narratives, and seasonal wardrobe studies — structured for Stage 2 Admin CMS publishing."
              align="left"
            />
            <Link
              to="/journal"
              className="text-xs uppercase tracking-[0.18em] text-[#54202C] font-medium hover:underline self-start md:self-end"
            >
              Read All Stories →
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {articles.map((article, idx) => (
            <Reveal key={article.id} delay={idx * 0.04}>
              <article className="group flex flex-col bg-[#F7F3ED] border border-[#DCCDBB]/70 overflow-hidden h-full hover:border-[#54202C] transition-colors">
                <Link to={`/journal/${article.slug}`} className="block aspect-[4/3] overflow-hidden bg-[#DCCDBB]/30">
                  <img
                    src={article.coverImage}
                    alt={article.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                </Link>
                <div className="p-6 flex flex-1 flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-[#B18A55] mb-2">
                      <span>{article.category}</span>
                      <span className="inline-flex items-center gap-1 text-[#242122]/60">
                        <Clock className="h-3 w-3" /> {article.readingTime}
                      </span>
                    </div>
                    <Link to={`/journal/${article.slug}`}>
                      <h3 className="font-editorial text-2xl leading-snug text-[#242122] group-hover:text-[#54202C] transition-colors">
                        {article.title}
                      </h3>
                    </Link>
                    <p className="mt-2.5 text-xs sm:text-sm text-[#242122]/75 leading-relaxed line-clamp-3">
                      {article.excerpt}
                    </p>
                  </div>
                  <Link
                    to={`/journal/${article.slug}`}
                    className="mt-5 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#54202C] font-medium"
                  >
                    Read More
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
