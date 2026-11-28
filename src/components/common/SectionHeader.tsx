interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  light?: boolean;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  light = false,
  className = '',
}: SectionHeaderProps) {
  const alignClass = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';
  const eyebrowColor = light ? 'text-[#B18A55]' : 'text-[#B18A55]';
  const titleColor = light ? 'text-[#F7F3ED]' : 'text-[#242122]';
  const subColor = light ? 'text-[#DCCDBB]' : 'text-[#242122]/70';

  return (
    <div className={`flex flex-col max-w-2xl ${alignClass} ${className}`}>
      <div className="inline-flex items-center gap-3 mb-3">
        <span className="h-[1px] w-6 bg-[#B18A55]" aria-hidden="true" />
        <span className={`text-[11px] font-medium uppercase tracking-[0.26em] ${eyebrowColor}`}>
          {eyebrow}
        </span>
        {align === 'center' && (
          <span className="h-[1px] w-6 bg-[#B18A55]" aria-hidden="true" />
        )}
      </div>
      <h2
        className={`font-editorial text-3xl sm:text-4xl lg:text-[2.75rem] font-normal leading-[1.12] tracking-tight ${titleColor}`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-3.5 text-sm sm:text-base leading-relaxed ${subColor}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
