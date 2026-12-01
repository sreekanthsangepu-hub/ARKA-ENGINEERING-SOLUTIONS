import React from 'react';

export interface ArkaLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
  className?: string;
}

/**
 * Bespoke geometric precision SVG monogram `A` (Graphite #0B192C, Steel Indigo #0F2942,
 * and Precision Copper #1D5BD6 vertex) paired with `ARKA` (`Sora` bold) and sub-label.
 */
export function ArkaLogo({
  variant = 'light',
  compact = false,
  className = '',
}: ArkaLogoProps) {
  const isLight = variant === 'light';
  const wordmarkColor = isLight ? 'text-white' : 'text-[#0B192C]';
  const subLabelColor = isLight ? 'text-[#94A3B8]' : 'text-[#475569]';
  const frameStroke = isLight ? '#E2E8F0' : '#0B192C';
  const trussStroke = isLight ? '#6488EA' : '#0F2942';

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width="38"
        height="38"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Outer precision machined chamfered hex */}
        <polygon
          points="20,2 36,11 36,29 20,38 4,29 4,11"
          fill={isLight ? '#11223A' : '#F6F8FB'}
          stroke={frameStroke}
          strokeWidth="1.5"
        />
        {/* Engineering datum triangle / A-truss */}
        <path
          d="M20 8L30.5 29H25.2L20 18.2L14.8 29H9.5L20 8Z"
          stroke={trussStroke}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Cross-bar & dimension datum tick */}
        <line
          x1="13.5"
          y1="24.5"
          x2="26.5"
          y2="24.5"
          stroke={frameStroke}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        {/* Precision Copper vertex */}
        <circle cx="20" cy="8.5" r="2.5" fill="#1D5BD6" />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-[family-name:var(--font-display)] text-lg font-extrabold tracking-[0.14em] ${wordmarkColor}`}
        >
          ARKA
        </span>
        {!compact && (
          <span
            className={`mt-1 font-[family-name:var(--font-mono)] text-[9.5px] font-medium tracking-[0.2em] uppercase ${subLabelColor}`}
          >
            ENGINEERING SOLUTIONS
          </span>
        )}
      </span>
    </span>
  );
}
