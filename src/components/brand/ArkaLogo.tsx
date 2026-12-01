import React from 'react';

export interface ArkaLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
  className?: string;
}

/**
 * Upscaled vector brand mark for Arka Engineering Solutions.
 * Faithfully renders the precision metallic gear wheel, stepped industrial
 * tower silhouette, sweeping dynamic `A` monogram, and `Arka / ENGINEERING SOLUTIONS`
 * wordmark in crisp infinite-resolution SVG.
 */
export function ArkaLogo({
  variant = 'light',
  compact = false,
  className = '',
}: ArkaLogoProps) {
  const isLight = variant === 'light';
  const wordmarkColor = isLight ? 'text-white' : 'text-[#072654]';
  const subLabelColor = isLight ? 'text-[#93C5FD]' : 'text-[#5A789A]';
  const swooshFill = isLight ? '#FFFFFF' : '#072654';
  const gearStroke = isLight ? '#93C5FD' : '#6F8CAB';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width="48"
        height="44"
        viewBox="0 0 64 58"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="arkaGearGrad" x1="6" y1="4" x2="46" y2="46" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={isLight ? '#BFDBFE' : '#94AFCB'} />
            <stop offset="55%" stopColor={isLight ? '#60A5FA' : '#6A89A7'} />
            <stop offset="100%" stopColor={isLight ? '#3B82F6' : '#4A6785'} />
          </linearGradient>
          <linearGradient id="arkaTowerGrad" x1="18" y1="12" x2="29" y2="42" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={isLight ? '#E2E8F0' : '#CBD5E1'} />
            <stop offset="100%" stopColor={isLight ? '#94A3B8' : '#7B93AD'} />
          </linearGradient>
        </defs>

        {/* Precision partial gear arc (open on lower-right for dynamic A sweep) */}
        <path
          d="M12.2 41.2 L8.2 43.8 L6.2 40.4 L9.8 37.5 A19.5 19.5 0 0 1 7.6 31.8 L3.2 32.0 L2.7 28.0 L7.1 27.2 A19.5 19.5 0 0 1 8.4 20.9 L4.4 18.7 L6.3 15.1 L10.5 16.9 A19.5 19.5 0 0 1 15.1 12.1 L12.9 8.2 L16.3 6.0 L18.9 9.7 A19.5 19.5 0 0 1 25.0 7.7 L25.0 3.2 L29.0 3.0 L29.6 7.5 A19.5 19.5 0 0 1 35.8 9.2 L38.2 5.4 L41.6 7.5 L39.6 11.6 A19.5 19.5 0 0 1 44.1 16.4 L48.1 14.4 L49.9 18.0 L46.0 20.4 A19.5 19.5 0 0 1 47.0 26.6 L51.4 27.2 L50.9 31.2 L46.5 31.1 A19.5 19.5 0 0 1 44.6 36.2 L38.7 32.6 A12.8 12.8 0 1 0 15.4 36.8 Z"
          fill="url(#arkaGearGrad)"
          stroke={gearStroke}
          strokeWidth="0.6"
          strokeLinejoin="round"
        />

        {/* Inner stepped industrial / architectural tower silhouette */}
        <path
          d="M17.5 40.5 V20.5 L20.8 18.2 V14.6 L24.5 11.4 L28.2 14.6 V18.5 L31.2 20.8 V40.5 H17.5 Z"
          fill="url(#arkaTowerGrad)"
        />
        {/* Subtle vertical tower rib highlight */}
        <path
          d="M24.5 11.4 V38.5 M20.8 18.2 V38.5"
          stroke={isLight ? '#0B192C' : '#FFFFFF'}
          strokeOpacity="0.28"
          strokeWidth="0.9"
        />

        {/* Sweeping dynamic `A` monogram cutting across the gear */}
        <path
          d="M4.5 54.5 C12.0 46.8 22.8 31.8 34.8 12.2 L40.2 12.2 L49.8 45.2 H42.6 L36.6 22.6 C29.0 34.4 20.5 45.8 11.2 54.5 H4.5 Z"
          fill={swooshFill}
        />
        {/* Sweeping tapered crossbar */}
        <path
          d="M23.8 33.8 H56.2 L53.6 38.4 H20.8 L23.8 33.8 Z"
          fill={isLight ? '#38BDF8' : '#072654'}
        />
      </svg>

      {!compact && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-[family-name:var(--font-display)] text-[22px] font-extrabold tracking-tight ${wordmarkColor}`}
          >
            Arka
          </span>
          <span
            className={`mt-0.5 text-[8.5px] font-bold tracking-[0.2em] uppercase ${subLabelColor}`}
          >
            Engineering Solutions
          </span>
        </span>
      )}
    </span>
  );
}
