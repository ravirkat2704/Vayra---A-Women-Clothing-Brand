import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Clock } from 'lucide-react';
import { contentService } from '../services';
import type { JournalArticle } from '../types';
import { useDocumentMeta } from '../utils/seo';

export function JournalPage() {
  const { slug } = useParams<{ slug?: string }>();
  const [articles, setArticles] = useState<JournalArticle[]>([]);
  const [activeArticle, setActiveArticle] = useState<JournalArticle | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    (async () => {
      const all = await contentService.getJournalArticles();
      if (!active) return;
      setArticles(all);
      if (slug) {
        const found = await contentService.getJournalArticleBySlug(slug);
        if (active) setActiveArticle(found);
      } else {
        setActiveArticle(null);
      }
      if (active) setLoading(false);
    })();
    return () => {
      active = false;
    };
  }, [slug]);

  useDocumentMeta(
    activeArticle ? activeArticle.title : 'The VAYRA Journal',
    activeArticle?.excerpt ||
      'Styling guides, textile stories, and wardrobe essays from VAYRA.'
  );

  if (slug) {
    if (!loading && !activeArticle) {
      return (
        <div className="mx-auto max-w-3xl px-4 py-24 text-center space-y-4">
          <h1 className="font-editorial text-4xl">Essay Not Found</h1>
          <Link to="/journal" className="inline-block bg-[#54202C] text-white px-6 py-3 text-xs uppercase tracking-[0.2em]">
            Back to Journal
          </Link>
        </div>
      );
    }

    if (!activeArticle) {
      return <div className="py-24 text-center text-sm">Loading essay...</div>;
    }

    return (
      <article className="bg-[#FFFFFF] min-h-screen py-12 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <Link
            to="/journal"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#54202C] hover:underline mb-6"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Journal
          </Link>

          <div className="flex items-center gap-4 text-[11px] uppercase tracking-[0.2em] text-[#B18A55]">
            <span>{activeArticle.category}</span>
            <span>·</span>
            <span className="inline-flex items-center gap-1 text-[#242122]/65">
              <Clock className="h-3.5 w-3.5" /> {activeArticle.readingTime}
            </span>
          </div>

          <h1 className="font-editorial text-3xl sm:text-5xl text-[#242122] mt-3 leading-tight">
            {activeArticle.title}
          </h1>
          <p className="mt-3 text-xs text-[#242122]/65">
            By {activeArticle.author} · {activeArticle.publishedAt}
          </p>

          <div className="mt-8 aspect-[16/10] overflow-hidden bg-[#F7F3ED] border border-[#DCCDBB]">
            <img
              src={activeArticle.coverImage}
              alt={activeArticle.title}
              className="h-full w-full object-cover object-top"
            />
          </div>

          <div className="mt-8 space-y-5 text-base sm:text-lg text-[#242122]/85 leading-relaxed">
            <p className="font-editorial italic text-xl sm:text-2xl text-[#54202C] border-l-2 border-[#B18A55] pl-4">
              {activeArticle.excerpt}
            </p>
            {activeArticle.content.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          {activeArticle.relatedCollectionSlug && (
            <div className="mt-12 bg-[#F7F3ED] border border-[#DCCDBB] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#B18A55] font-semibold">
                  Featured in This Story
                </p>
                <p className="font-editorial text-2xl text-[#242122] mt-0.5">
                  Explore the Related Collection
                </p>
              </div>
              <Link
                to={`/collections/${activeArticle.relatedCollectionSlug}`}
                className="inline-flex items-center gap-2 bg-[#54202C] text-white px-5 py-2.5 text-xs uppercase tracking-[0.18em]"
              >
                View Collection <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          )}
        </div>
      </article>
    );
  }

  return (
    <div className="bg-[#F7F3ED] min-h-screen py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-[11px] uppercase tracking-[0.26em] text-[#B18A55] font-semibold">
            Editorial &amp; Styling Essays
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl text-[#242122] mt-2">
            The VAYRA Journal.
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#242122]/75 leading-relaxed">
            Guides on saree draping, Indo-Western proportions, capsule dressing, and artisanal craft — structured for future Admin CMS publishing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {articles.map((art) => (
            <article
              key={art.id}
              className="group bg-white border border-[#DCCDBB] overflow-hidden flex flex-col hover:border-[#54202C] transition-colors"
            >
              <Link to={`/journal/${art.slug}`} className="aspect-[4/3] overflow-hidden bg-[#DCCDBB]/30">
                <img
                  src={art.coverImage}
                  alt={art.title}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
              </Link>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-[#B18A55] mb-2">
                    <span>{art.category}</span>
                    <span className="text-[#242122]/60">{art.readingTime}</span>
                  </div>
                  <Link to={`/journal/${art.slug}`}>
                    <h2 className="font-editorial text-2xl text-[#242122] group-hover:text-[#54202C] leading-snug">
                      {art.title}
                    </h2>
                  </Link>
                  <p className="mt-2.5 text-sm text-[#242122]/75 leading-relaxed">
                    {art.excerpt}
                  </p>
                </div>
                <Link
                  to={`/journal/${art.slug}`}
                  className="mt-5 inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#54202C] font-medium"
                >
                  Read Story <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
