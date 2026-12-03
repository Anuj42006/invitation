import React, { useId } from 'react';

/**
 * Continuous woven Rajasthani floral-and-beaded border ribbon
 * separating illuminated scroll bands.
 */
export function TapestryBorderBand({ className = '' }) {
  const uid = useId().replace(/:/g, '');
  const patternId = `tapestry-ribbon-${uid}`;

  return (
    <div
      aria-hidden="true"
      className={`w-full overflow-hidden border-y border-maroon/80 bg-ivory select-none ${className}`}
    >
      <svg
        className="w-full h-5 sm:h-6 block"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id={patternId}
            width="56"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <rect width="56" height="24" fill="#F2E1C2" />
            <line x1="0" y1="2" x2="56" y2="2" stroke="#6E161E" strokeWidth="1.2" />
            <line x1="0" y1="22" x2="56" y2="22" stroke="#6E161E" strokeWidth="1.2" />
            <line x1="0" y1="4.5" x2="56" y2="4.5" stroke="#C89D54" strokeWidth="0.7" strokeDasharray="2 3" />
            <line x1="0" y1="19.5" x2="56" y2="19.5" stroke="#C89D54" strokeWidth="0.7" strokeDasharray="2 3" />
            {/* Crimson rosette */}
            <circle cx="14" cy="12" r="5.2" fill="#B93A2E" stroke="#4E0D13" strokeWidth="0.8" />
            <circle cx="14" cy="12" r="2" fill="#E8D2A6" />
            {/* Leaf flourishes */}
            <path d="M22 12 C25 7, 31 7, 34 12 C31 17, 25 17, 22 12 Z" fill="#4A663B" stroke="#361617" strokeWidth="0.7" />
            <circle cx="28" cy="12" r="1.4" fill="#F8EDDA" />
            {/* Gold medallion */}
            <path d="M42 6 L47 12 L42 18 L37 12 Z" fill="#C89D54" stroke="#6E161E" strokeWidth="0.75" />
            <circle cx="42" cy="12" r="1.6" fill="#6E161E" />
            {/* Connecting vine dots */}
            <circle cx="4" cy="12" r="1.4" fill="#4A663B" />
            <circle cx="52" cy="12" r="1.4" fill="#4A663B" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
}

/**
 * Heritage Rajasthani cartouche button with notched royal shoulders,
 * antique-gold inner hairline, and diamond finials.
 */
export function RoyalScallopButton({
  children,
  onClick,
  href,
  target,
  rel,
  variant = 'maroon',
  type = 'button',
  className = '',
  ariaLabel,
  disabled = false,
}) {
  const isMaroon = variant === 'maroon';
  const baseClasses = `group relative inline-flex items-center justify-center gap-3 px-7 py-2.5 border transition-all duration-300 cursor-pointer disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
    isMaroon
      ? 'bg-maroon text-ivory border-gold hover:bg-maroon-deep shadow-[0_6px_18px_-6px_rgba(78,13,19,0.5)]'
      : 'bg-ivory text-maroon border-gold-dark hover:bg-beige shadow-[0_6px_18px_-6px_rgba(78,13,19,0.3)]'
  } ${className}`;

  const content = (
    <>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-[3px] border ${
          isMaroon ? 'border-gold/45' : 'border-maroon/25'
        }`}
      />
      <svg
        viewBox="0 0 14 14"
        className="w-2.5 h-2.5 shrink-0 relative z-10"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M7 1 L13 7 L7 13 L1 7 Z"
          fill={isMaroon ? '#E8D2A6' : '#6E161E'}
        />
      </svg>
      <span className="relative z-10 font-serif font-semibold tracking-wide text-sm sm:text-base">
        {children}
      </span>
      <svg
        viewBox="0 0 14 14"
        className="w-2.5 h-2.5 shrink-0 relative z-10"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M7 1 L13 7 L7 13 L1 7 Z"
          fill={isMaroon ? '#E8D2A6' : '#6E161E'}
        />
      </svg>
    </>
  );

  if (href) {
    return (
      <a href={href} target={target} rel={rel} aria-label={ariaLabel} className={baseClasses}>
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={baseClasses}
    >
      {content}
    </button>
  );
}

/**
 * Authentic multi-cusped Mughal / Rajasthani Jharokha arch frame
 * using an SVG clipPath + ornate crimson & antique-gold scalloped border overlay.
 */
export function JharokhaArchFrame({ children, className = '', innerClassName = '' }) {
  const uid = useId().replace(/:/g, '');
  const clipId = `jharokha-clip-${uid}`;

  // Multi-cusped pointed arch path normalized to 0..1 objectBoundingBox
  return (
    <div className={`relative p-1.5 bg-ivory border border-maroon/70 shadow-[var(--shadow-editorial)] ${className}`}>
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path d="M0.02,1 L0.02,0.28 C0.02,0.21, 0.08,0.17, 0.14,0.17 C0.16,0.11, 0.24,0.09, 0.30,0.10 C0.34,0.04, 0.43,0.03, 0.50,0.005 C0.57,0.03, 0.66,0.04, 0.70,0.10 C0.76,0.09, 0.84,0.11, 0.86,0.17 C0.92,0.17, 0.98,0.21, 0.98,0.28 L0.98,1 Z" />
          </clipPath>
        </defs>
      </svg>

      <div className="relative bg-beige/70">
        <div
          className={`relative overflow-hidden ${innerClassName}`}
          style={{ clipPath: `url(#${clipId})` }}
        >
          {children}
        </div>

        {/* Crisp cusped crimson & antique-gold arch outline overlay */}
        <svg
          viewBox="0 0 200 250"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full"
        >
          <path
            d="M4 248 L4 70 C4 52, 16 42, 28 42 C32 27, 48 22, 60 25 C68 10, 86 7, 100 1.5 C114 7, 132 10, 140 25 C152 22, 168 27, 172 42 C184 42, 196 52, 196 70 L196 248 Z"
            fill="none"
            stroke="#6E161E"
            strokeWidth="2.4"
          />
          <path
            d="M8 245 L8 72 C8 56, 19 47, 30 47 C34 33, 49 28, 61 30 C69 16, 86 13, 100 7 C114 13, 131 16, 139 30 C151 28, 166 33, 170 47 C181 47, 192 56, 192 72 L192 245 Z"
            fill="none"
            stroke="#C89D54"
            strokeWidth="1.3"
          />
          <circle cx="100" cy="4" r="2.5" fill="#C89D54" />
        </svg>
      </div>
    </div>
  );
}

/**
 * Ornate 8-lobed Mughal scalloped medallion SVG for Countdown digits.
 */
export function ScallopedMedallionFrame({ className = '' }) {
  return (
    <svg
      viewBox="0 0 120 120"
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 w-full h-full ${className}`}
    >
      <path
        d="M60 5 C69 5, 75 11, 83 13 C91 15, 99 20, 103 28 C107 36, 113 43, 113 52 C113 61, 113 69, 109 77 C105 85, 101 94, 93 99 C85 104, 77 109, 68 111 C60 113, 52 113, 44 110 C35 107, 27 103, 20 96 C13 89, 10 80, 8 71 C6 62, 6 53, 9 44 C12 35, 16 26, 23 20 C30 14, 39 11, 47 8 C52 6, 56 5, 60 5 Z"
        fill="#4E0D13"
        fillOpacity="0.65"
        stroke="#C89D54"
        strokeWidth="1.6"
      />
      <circle
        cx="60"
        cy="60"
        r="44"
        fill="none"
        stroke="#E8D2A6"
        strokeOpacity="0.45"
        strokeWidth="0.9"
        strokeDasharray="3 2"
      />
      <circle cx="60" cy="7" r="2" fill="#E8D2A6" />
      <circle cx="60" cy="113" r="2" fill="#E8D2A6" />
    </svg>
  );
}

/**
 * Auspicious miniature Ganesha crest emblem.
 */
export function GaneshaCrestSVG({ className = 'w-12 h-12' }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="28" stroke="#C89D54" strokeWidth="1.2" strokeDasharray="3 2" />
      <path d="M24 20 L32 10 L40 20 Z" fill="#C89D54" stroke="#6E161E" strokeWidth="1.1" />
      <circle cx="32" cy="9" r="2" fill="#B93A2E" />
      <path d="M21 24 C13 22, 11 32, 18 36" fill="#EFE0C4" stroke="#6E161E" strokeWidth="1.2" />
      <path d="M43 24 C51 22, 53 32, 46 36" fill="#EFE0C4" stroke="#6E161E" strokeWidth="1.2" />
      <circle cx="32" cy="29" r="9.5" fill="#F8EDDA" stroke="#6E161E" strokeWidth="1.3" />
      <path
        d="M32 30 C32 37, 30 43, 25 45 C23 45.5, 22 43.5, 24 42"
        stroke="#6E161E"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path d="M32 22 V26" stroke="#B93A2E" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="28.5" cy="28" r="1.1" fill="#361617" />
      <circle cx="35.5" cy="28" r="1.1" fill="#361617" />
      <path
        d="M20 50 C26 46, 38 46, 44 50 C38 54, 26 54, 20 50 Z"
        fill="#B93A2E"
        fillOpacity="0.85"
        stroke="#6E161E"
        strokeWidth="0.9"
      />
    </svg>
  );
}

/**
 * Climbing Rajasthani floral vine border accent for arches & panels.
 */
export function FloralVineSVG({ flipped = false, className = '' }) {
  return (
    <svg
      viewBox="0 0 120 260"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${flipped ? '-scale-x-100' : ''} ${className}`}
    >
      <path
        d="M20 250 C42 205, 18 165, 48 122 C74 84, 52 44, 88 14"
        stroke="#4A663B"
        strokeWidth="1.7"
      />
      <path d="M34 195 C62 186, 82 172, 92 152" stroke="#4A663B" strokeWidth="1.2" />
      <path d="M44 126 C18 112, 12 92, 22 72" stroke="#4A663B" strokeWidth="1.2" />
      <path d="M62 66 C86 58, 98 44, 106 28" stroke="#4A663B" strokeWidth="1.2" />
      {/* Leaves */}
      <path d="M36 218 C22 208, 28 194, 42 206 Z" fill="#4A663B" />
      <path d="M62 178 C72 166, 84 174, 72 186 Z" fill="#4A663B" />
      <path d="M28 102 C14 96, 18 82, 32 90 Z" fill="#4A663B" />
      <path d="M74 44 C64 32, 76 22, 84 36 Z" fill="#4A663B" />
      {/* Crimson & Gold Blossoms */}
      {[
        [92, 152, 8],
        [22, 72, 7.5],
        [88, 16, 8.5],
        [48, 122, 6.5],
        [106, 28, 6],
      ].map(([cx, cy, r], i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r={r} fill="#B93A2E" stroke="#6E161E" strokeWidth="1" />
          <circle cx={cx} cy={cy} r={r * 0.36} fill="#E8D2A6" />
        </g>
      ))}
    </svg>
  );
}

/**
 * Heritage Rajasthani Peacock & Floral Sprig illustration.
 */
export function PeacockFloralSVG({ flipped = false, className = '' }) {
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${flipped ? '-scale-x-100' : ''} ${className}`}
    >
      <path d="M18 164 C32 115, 58 88, 92 48" stroke="#4A663B" strokeWidth="1.6" />
      <path d="M42 126 C72 114, 102 104, 134 78" stroke="#4A663B" strokeWidth="1.3" />
      <path d="M24 102 C36 74, 52 54, 62 24" stroke="#4A663B" strokeWidth="1.2" />
      {[
        [94, 46],
        [136, 76],
        [62, 24],
        [72, 92],
        [36, 72],
      ].map(([cx, cy], i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r="7" fill="#B93A2E" stroke="#6E161E" strokeWidth="0.9" />
          <circle cx={cx} cy={cy} r="2.6" fill="#E8D2A6" />
        </g>
      ))}
      <path d="M52 102 C44 92, 54 84, 62 94 Z" fill="#4A663B" />
      <path d="M84 68 C78 56, 90 52, 96 64 Z" fill="#4A663B" />
      <path d="M108 98 C114 86, 126 90, 120 102 Z" fill="#4A663B" />
      <path
        d="M52 162 C68 152, 78 138, 76 122 C74 110, 82 102, 89 104 C93 105, 92 112, 86 114 C86 126, 96 144, 118 158 C94 164, 70 164, 52 162 Z"
        fill="#224A56"
        stroke="#361617"
        strokeWidth="1.1"
      />
      <path
        d="M56 158 C34 156, 18 144, 14 128 C28 134, 44 142, 62 152 Z"
        fill="#4A663B"
        stroke="#C89D54"
        strokeWidth="1"
      />
      <circle cx="28" cy="140" r="3" fill="#C89D54" />
      <circle cx="40" cy="148" r="2.5" fill="#B93A2E" />
      <path d="M86 102 L83 95 M88 102 L88 94 M90 103 L93 96" stroke="#C89D54" strokeWidth="1" />
    </svg>
  );
}

/**
 * Heritage Botanical Tree & Songbirds corner illustration for Our Story.
 */
export function BotanicalTreeSVG({ className = '' }) {
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Tree trunk & branches */}
      <path
        d="M36 168 C40 132, 34 106, 46 78 C54 58, 74 42, 98 30 M44 104 C68 94, 94 86, 116 68 M40 86 C26 70, 22 50, 28 32"
        stroke="#5D3335"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Lush foliage clusters */}
      <circle cx="56" cy="54" r="24" fill="#4A663B" fillOpacity="0.88" stroke="#361617" strokeWidth="1" />
      <circle cx="88" cy="42" r="22" fill="#5A7748" fillOpacity="0.88" stroke="#361617" strokeWidth="1" />
      <circle cx="30" cy="48" r="18" fill="#4A663B" fillOpacity="0.85" stroke="#361617" strokeWidth="1" />
      <circle cx="108" cy="68" r="16" fill="#5A7748" fillOpacity="0.85" stroke="#361617" strokeWidth="1" />
      {/* Blossoms in canopy */}
      {[
        [48, 44],
        [76, 36],
        [98, 52],
        [28, 44],
        [106, 72],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="3.5" fill="#B93A2E" stroke="#F8EDDA" strokeWidth="0.7" />
      ))}
      {/* Two songbirds */}
      <path d="M126 36 C132 32, 138 34, 140 38 C134 40, 128 39, 126 36 Z" fill="#9A702F" />
      <path d="M148 54 C153 50, 159 52, 161 56 C155 58, 150 57, 148 54 Z" fill="#6E161E" />
      {/* Ground grass */}
      <path d="M14 168 H134" stroke="#4A663B" strokeWidth="1.5" />
    </svg>
  );
}

/**
 * Fine gold Rajasthani Palace skyline silhouette for the dark maroon Countdown band.
 */
export function PalaceSkylineSVG({ className = '' }) {
  return (
    <svg
      viewBox="0 0 600 96"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M12 92 H588 M48 92 V64 L62 48 L76 64 V92 M96 92 V56 H144 V92 M104 56 C104 42, 120 34, 120 26 C120 34, 136 42, 136 56 M164 92 V46 H228 V92 M180 46 C180 30, 196 22, 196 14 C196 22, 212 30, 212 46 M244 92 V36 H356 V92 M270 36 C270 18, 300 10, 300 4 C300 10, 330 18, 330 36 M372 92 V46 H436 V92 M388 46 C388 30, 404 22, 404 14 C404 22, 420 30, 420 46 M456 92 V56 H504 V92 M464 56 C464 42, 480 34, 480 26 C480 34, 496 42, 496 56 M524 92 V64 L538 48 L552 64 V92"
        stroke="#E8D2A6"
        strokeOpacity="0.6"
        strokeWidth="1.25"
      />
      {[120, 196, 272, 300, 328, 404, 480].map((x) => (
        <path
          key={x}
          d={`M${x - 7} 92 V74 C${x - 7} 67, ${x} 64, ${x} 64 C${x} 64, ${x + 7} 67, ${x + 7} 74 V92`}
          stroke="#C89D54"
          strokeOpacity="0.7"
          strokeWidth="1"
        />
      ))}
    </svg>
  );
}

/**
 * Ceremonial Royal Elephant miniature motif for the Best Compliments band.
 */
export function RoyalElephantSVG({ className = '' }) {
  return (
    <svg
      viewBox="0 0 180 140"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M52 114 V82 C52 58, 72 44, 102 44 C126 44, 144 58, 146 78 C152 84, 158 92, 152 102 C148 108, 142 102, 140 94 C138 100, 134 108, 134 114 H118 V92 H96 V114 H80 V92 H68 V114 H52 Z"
        fill="#D6C2A1"
        stroke="#361617"
        strokeWidth="1.4"
      />
      <path
        d="M72 47 C90 43, 114 44, 128 54 L124 84 C104 88, 84 88, 70 82 Z"
        fill="#6E161E"
        stroke="#C89D54"
        strokeWidth="1.3"
      />
      <circle cx="98" cy="65" r="7" fill="#C89D54" stroke="#F8EDDA" strokeWidth="0.9" />
      <path d="M126 44 L132 34 L138 44 Z" fill="#C89D54" stroke="#6E161E" strokeWidth="1" />
      <path d="M118 54 C112 56, 112 72, 120 74" stroke="#C89D54" strokeWidth="1.3" />
      <path d="M144 82 C152 86, 156 84, 158 78" stroke="#F8EDDA" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="136" cy="56" r="1.5" fill="#361617" />
      <path d="M36 115 H160" stroke="#4A663B" strokeWidth="1.2" />
    </svg>
  );
}
