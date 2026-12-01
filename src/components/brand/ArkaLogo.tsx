import React from 'react';
import Image from 'next/image';

export interface ArkaLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
  className?: string;
}

/**
 * Upscaled official brand logo for Arka Engineering Solutions.
 * Uses the high-resolution transparent PNG restoration of the official
 * gear, stepped tower, sweeping `A` monogram, and `Arka / ENGINEERING SOLUTIONS` mark.
 */
export function ArkaLogo({
  variant = 'light',
  compact = false,
  className = '',
}: ArkaLogoProps) {
  const isLight = variant === 'light';

  return (
    <span
      className={`inline-flex items-center select-none ${
        isLight ? 'rounded-xl bg-white px-3 py-1.5 shadow-sm' : ''
      } ${className}`}
    >
      <Image
        src="/images/arka-logo.png"
        alt="Arka Engineering Solutions"
        width={1342}
        height={569}
        priority
        className={compact ? 'h-9 w-auto object-contain' : 'h-11 w-auto object-contain sm:h-12'}
      />
    </span>
  );
}
