import React from 'react';

const THEME_STROKES = {
  gold: '#C5A46D',
  maroon: '#641D2D',
  ivory: '#FFF9EF',
};

/**
 * Fine SVG filigree divider inspired by classic royal Indian stationery.
 * Variants: 'mandala' | 'crest' | 'minimal' | 'diamond'
 */
export function OrnamentalDivider({
  variant = 'mandala',
  theme = 'gold',
  className = '',
  maxWidth = '280px',
}) {
  const stroke = THEME_STROKES[theme] || THEME_STROKES.gold;

  return (
    <div
      className={`flex items-center justify-center w-full select-none ${className}`}
      aria-hidden="true"
    >
      <div className="flex items-center w-full" style={{ maxWidth }}>
        <span
          className="h-px flex-1 opacity-60"
          style={{ backgroundColor: stroke }}
        />

        {variant === 'mandala' && (
          <svg
            viewBox="0 0 84 36"
            className="w-16 h-7 mx-3 shrink-0"
            fill="none"
          >
            <circle cx="42" cy="18" r="10" stroke={stroke} strokeWidth="0.9" />
            <circle cx="42" cy="18" r="5" stroke={stroke} strokeWidth="0.9" />
            <circle cx="42" cy="18" r="1.8" fill={stroke} />
            <path
              d="M42 4 L44.5 11 L42 13 L39.5 11 Z M42 32 L44.5 25 L42 23 L39.5 25 Z"
              stroke={stroke}
              strokeWidth="0.8"
            />
            <path
              d="M28 18 L34 15.5 L36 18 L34 20.5 Z M56 18 L50 15.5 L48 18 L50 20.5 Z"
              stroke={stroke}
              strokeWidth="0.8"
            />
            <path
              d="M12 18 C18 12, 24 12, 28 18 C24 24, 18 24, 12 18 Z"
              stroke={stroke}
              strokeWidth="0.8"
            />
            <path
              d="M72 18 C66 12, 60 12, 56 18 C60 24, 66 24, 72 18 Z"
              stroke={stroke}
              strokeWidth="0.8"
            />
            <circle cx="6" cy="18" r="1.5" fill={stroke} />
            <circle cx="78" cy="18" r="1.5" fill={stroke} />
          </svg>
        )}

        {variant === 'crest' && (
          <svg
            viewBox="0 0 64 28"
            className="w-12 h-6 mx-3 shrink-0"
            fill="none"
          >
            <path
              d="M32 3 L37 14 L32 25 L27 14 Z"
              stroke={stroke}
              strokeWidth="0.9"
            />
            <path
              d="M14 14 C20 8, 25 8, 27 14 C25 20, 20 20, 14 14 Z"
              stroke={stroke}
              strokeWidth="0.85"
            />
            <path
              d="M50 14 C44 8, 39 8, 37 14 C39 20, 44 20, 50 14 Z"
              stroke={stroke}
              strokeWidth="0.85"
            />
            <circle cx="32" cy="14" r="2" fill={stroke} />
          </svg>
        )}

        {variant === 'diamond' && (
          <svg
            viewBox="0 0 40 20"
            className="w-8 h-4 mx-3 shrink-0"
            fill="none"
          >
            <path
              d="M20 2 L28 10 L20 18 L12 10 Z"
              stroke={stroke}
              strokeWidth="1"
            />
            <circle cx="20" cy="10" r="2" fill={stroke} />
            <circle cx="6" cy="10" r="1.2" fill={stroke} />
            <circle cx="34" cy="10" r="1.2" fill={stroke} />
          </svg>
        )}

        {variant === 'minimal' && (
          <span
            className="mx-3 inline-block h-2 w-2 rotate-45 border"
            style={{ borderColor: stroke }}
          />
        )}

        <span
          className="h-px flex-1 opacity-60"
          style={{ backgroundColor: stroke }}
        />
      </div>
    </div>
  );
}

export default OrnamentalDivider;
