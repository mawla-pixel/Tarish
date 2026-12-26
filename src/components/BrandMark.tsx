import { useState } from 'react';
import { COMPANY_INFO } from '../data/tarishData';

interface BrandMarkProps {
  variant?: 'header' | 'hero' | 'footer';
  className?: string;
}

export function BrandMark({ variant = 'header', className = '' }: BrandMarkProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <span className={`font-display font-extrabold tracking-tight text-ink whitespace-nowrap ${className}`}>
        <span className="text-brand-gold-dark">AT</span> {COMPANY_INFO.nameAr}
      </span>
    );
  }

  const sizeStyles =
    variant === 'hero'
      ? 'h-28 w-full max-w-[360px] sm:h-32'
      : variant === 'footer'
        ? 'h-12 w-36'
        : 'h-11 w-32 sm:h-12 sm:w-36';

  const cropStyles =
    variant === 'hero'
      ? 'scale-[1.22]'
      : 'scale-[1.32]';

  return (
    <span
      className={`relative flex shrink-0 items-center justify-center overflow-hidden bg-surface ${sizeStyles} ${className}`}
    >
      <img
        src={COMPANY_INFO.logoPath}
        alt={`${COMPANY_INFO.nameAr} — ${COMPANY_INFO.nameEn}`}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`h-full w-full object-contain object-center ${cropStyles}`}
      />
    </span>
  );
}
