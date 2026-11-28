import { Link } from 'react-router-dom';
import { siteConfig } from '../../config/siteConfig';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  showTagline?: boolean;
  className?: string;
}

export function BrandLogo({
  variant = 'dark',
  showTagline = false,
  className = '',
}: BrandLogoProps) {
  const textColor = variant === 'light' ? 'text-[#F7F3ED]' : 'text-[#242122]';
  const subColor = variant === 'light' ? 'text-[#DCCDBB]' : 'text-[#54202C]';

  const handleLogoClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <Link
      to="/"
      onClick={handleLogoClick}
      className={`inline-flex items-center gap-2.5 group focus-visible:outline-none ${className}`}
      aria-label={`${siteConfig.brand.name} — ${siteConfig.brand.tagline}`}
    >
      <span className="relative flex h-8 w-8 items-center justify-center rounded-sm bg-[#54202C] border border-[#B18A55]/60 transition-transform duration-300 group-hover:scale-105">
        <svg viewBox="0 0 32 32" className="h-5 w-5" fill="none" aria-hidden="true">
          <path d="M7 8L16 24L25 8" stroke="#F7F3ED" strokeWidth="1.9" strokeLinecap="square" />
          <path d="M11.5 8L16 16.5L20.5 8" stroke="#B18A55" strokeWidth="1.2" strokeLinecap="square" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-editorial-sc text-xl sm:text-2xl tracking-[0.26em] font-semibold ${textColor}`}
        >
          {siteConfig.brand.name}
        </span>
        {showTagline && (
          <span className={`text-[9px] tracking-[0.22em] uppercase mt-1 ${subColor}`}>
            {siteConfig.brand.tagline}
          </span>
        )}
      </span>
    </Link>
  );
}