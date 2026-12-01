import React from 'react';

export interface ArkaLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
  className?: string;
}

/**
 * Executive industrial precision monogram for Arka Engineering Solutions.
 * Features a solid chamfered aerospace-grade `A` emblem paired with balanced
 * `ARKA` / `ENGINEERING SOLUTIONS` typography.
 */
export function ArkaLogo({
  variant = 'light',
  compact = false,
  className = '',
}: ArkaLogoProps) {
  const isLight = variant === 'light';
  const wordmarkColor = isLight ? 'text-white' : 'text-[#0B192C]';
  const subLabelColor = isLight ? 'text-[#94A3B8]' : 'text-[#475569]';
  const badgeBg = isLight ? '#11223A' : '#0B192C';
  const badgeBorder = isLight ? 'rgba(255,255,255,0.16)' : '#0B192C';

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width="40"
        height="40"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Precision machined rounded square housing */}
        <rect
          x="1.5"
          y="1.5"
          width="37"
          height="37"
          rx="8.5"
          fill={badgeBg}
          stroke={badgeBorder}
          strokeWidth="1.5"
        />
        {/* Left structural A-pillar (chamfered aerospace wing) */}
        <path
          d="M18.6 9.5L9.8 30.5H14.8L20.4 16.4L18.6 9.5Z"
          fill="#FFFFFF"
        />
        {/* Right structural A-pillar */}
        <path
          d="M21.4 9.5L19.6 16.4L25.2 30.5H30.2L21.4 9.5Z"
          fill="#CBD5E1"
        />
        {/* Precision Cobalt machined crossbar wedge */}
        <path
          d="M15.2 22.8H26.4L24.9 26.3H13.7L15.2 22.8Z"
          fill="#1D5BD6"
        />
        {/* Top precision apex datum */}
        <rect x="18.8" y="7.5" width="2.4" height="2.4" rx="0.6" fill="#1D5BD6" />
      </svg>

      {!compact && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-[family-name:var(--font-display)] text-[19px] font-extrabold tracking-[0.22em] ${wordmarkColor}`}
          >
            ARKA
          </span>
          <span
            className={`mt-1 text-[9.5px] font-semibold tracking-[0.21em] uppercase ${subLabelColor}`}
          >
            Engineering Solutions
          </span>
        </span>
      )}
    </span>
  );
}
