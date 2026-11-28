import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Product } from '../../types';
import { Reveal } from '../common/Reveal';
import { SectionHeader } from '../common/SectionHeader';
import { ProductCard } from './ProductCard';

export function NewArrivalsCarousel({ products }: { products: Product[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragState = useRef({ startX: 0, scrollLeft: 0, moved: false });

  const scrollByCard = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.min(el.clientWidth * 0.8, 360);
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const onMouseDown = (e: React.MouseEvent) => {
    const el = trackRef.current;
    if (!el) return;
    setIsDragging(true);
    dragState.current = {
      startX: e.pageX - el.offsetLeft,
      scrollLeft: el.scrollLeft,
      moved: false,
    };
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !trackRef.current) return;
    const x = e.pageX - trackRef.current.offsetLeft;
    const walk = (x - dragState.current.startX) * 1.15;
    if (Math.abs(walk) > 6) dragState.current.moved = true;
    trackRef.current.scrollLeft = dragState.current.scrollLeft - walk;
  };

  const endDrag = () => setIsDragging(false);

  return (
    <section className="bg-[#F7F3ED] py-16 sm:py-24 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <SectionHeader
              eyebrow="Fresh From the Atelier"
              title="New Arrivals."
              subtitle="Limited-batch ethnic weaves, tailored western silhouettes, and statement accessories."
              align="left"
            />
            <div className="flex items-center gap-3 self-start md:self-end">
              <button
                type="button"
                onClick={() => scrollByCard(-1)}
                aria-label="Scroll new arrivals left"
                className="flex h-10 w-10 items-center justify-center border border-[#242122]/25 bg-white text-[#242122] hover:border-[#54202C] hover:text-[#54202C] transition-colors"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard(1)}
                aria-label="Scroll new arrivals right"
                className="flex h-10 w-10 items-center justify-center border border-[#242122]/25 bg-white text-[#242122] hover:border-[#54202C] hover:text-[#54202C] transition-colors"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
              <Link
                to="/collections/new-arrivals"
                className="ml-2 text-xs uppercase tracking-[0.18em] text-[#54202C] font-medium hover:underline"
              >
                View All →
              </Link>
            </div>
          </div>
        </Reveal>

        <div
          ref={trackRef}
          onMouseDown={onMouseDown}
          onMouseMove={onMouseMove}
          onMouseUp={endDrag}
          onMouseLeave={endDrag}
          onClickCapture={(e) => {
            if (dragState.current.moved) {
              e.preventDefault();
              dragState.current.moved = false;
            }
          }}
          className={`mt-10 flex gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-3 ${
            isDragging ? 'cursor-grabbing select-none' : 'cursor-grab'
          }`}
          role="region"
          aria-label="New arrivals product carousel"
        >
          {products.map((product) => (
            <div
              key={product.id}
              className="snap-start shrink-0 w-[74vw] sm:w-[46vw] md:w-[31vw] lg:w-[270px] xl:w-[290px]"
            >
              <ProductCard product={product} className="h-full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
