import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 520);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className="fixed bottom-5 left-5 z-40 flex h-10 w-10 items-center justify-center bg-[#54202C] text-[#F7F3ED] border border-[#B18A55]/60 shadow-lg hover:bg-[#3C151E] transition-colors"
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  );
}
