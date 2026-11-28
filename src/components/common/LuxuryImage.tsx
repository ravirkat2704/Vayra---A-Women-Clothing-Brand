import { useState } from 'react';

interface LuxuryImageProps {
  src: string;
  alt: string;
  aspectClass?: string;
  className?: string;
  imgClassName?: string;
  eager?: boolean;
}

export function LuxuryImage({
  src,
  alt,
  aspectClass = 'aspect-[3/4]',
  className = '',
  imgClassName = '',
  eager = false,
}: LuxuryImageProps) {
  const [errored, setErrored] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const fallbackSrc = '/images/hero-campaign.jpg';

  return (
    <div
      className={`relative overflow-hidden bg-[#DCCDBB]/35 ${aspectClass} ${className}`}
    >
      {!loaded && (
        <div
          className="absolute inset-0 bg-gradient-to-br from-[#DCCDBB]/40 via-[#F7F3ED]/60 to-[#C8A7A0]/25 animate-pulse"
          aria-hidden="true"
        />
      )}
      <img
        src={errored ? fallbackSrc : src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => {
          setErrored(true);
          setLoaded(true);
        }}
        className={`h-full w-full object-cover object-top transition-opacity duration-500 ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${imgClassName}`}
      />
    </div>
  );
}
