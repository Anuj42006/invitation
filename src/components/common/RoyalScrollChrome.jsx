import React, { useId, useRef } from 'react';
import { gsap } from '../../animations/gsapConfig';
import { ROYAL_EASE } from '../../animations/animationPresets';
import useGSAPAnimation from '../../hooks/useGSAPAnimation';

/**
 * 3D cylindrical maroon-velvet scroll roller with turned antique-gold finials
 * and animated gold sheen sweep on scroll/reveal.
 */
export function ScrollRollerBar({ className = '', position = 'top', animate = true }) {
  const uid = useId().replace(/:/g, '');
  const rodGradId = `scroll-rod-${uid}`;
  const goldGradId = `scroll-gold-${uid}`;
  const rollerRef = useRef(null);
  const glintRef = useRef(null);

  useGSAPAnimation(
    () => {
      if (!animate || !rollerRef.current) return;

      gsap.fromTo(
        rollerRef.current,
        { scaleX: 0.94, opacity: 0.4, y: position === 'bottom' ? 14 : -14 },
        {
          scaleX: 1,
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: ROYAL_EASE,
          force3D: true,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: rollerRef.current,
            start: 'top 95%',
            once: true,
          },
        }
      );

      if (glintRef.current) {
        gsap.fromTo(
          glintRef.current,
          { x: -160, opacity: 0 },
          {
            x: 820,
            opacity: 0.55,
            duration: 2.4,
            repeat: -1,
            repeatDelay: 3.5,
            ease: 'power2.inOut',
          }
        );
      }
    },
    { scope: rollerRef, dependencies: [animate, position] }
  );

  return (
    <div
      ref={rollerRef}
      aria-hidden="true"
      className={`relative w-[calc(100%+20px)] sm:w-[calc(100%+44px)] -mx-[10px] sm:-mx-[22px] z-20 select-none ${
        position === 'bottom'
          ? 'drop-shadow-[0_-6px_14px_rgba(54,22,23,0.28)]'
          : 'drop-shadow-[0_10px_18px_rgba(54,22,23,0.34)]'
      } ${className}`}
    >
      <svg
        viewBox="0 0 1000 58"
        preserveAspectRatio="none"
        className="w-full h-9 sm:h-12 block"
      >
        <defs>
          <linearGradient id={rodGradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8E2233" />
            <stop offset="28%" stopColor="#6D1321" />
            <stop offset="68%" stopColor="#4A0912" />
            <stop offset="100%" stopColor="#35050C" />
          </linearGradient>
          <linearGradient id={goldGradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F5E2B8" />
            <stop offset="35%" stopColor="#D6A95C" />
            <stop offset="72%" stopColor="#A57731" />
            <stop offset="100%" stopColor="#724F1B" />
          </linearGradient>
          <clipPath id={`rod-clip-${uid}`}>
            <rect x="64" y="10" width="872" height="38" rx="3" />
          </clipPath>
        </defs>

        {/* Left Turned Gold Finial */}
        <ellipse cx="14" cy="29" rx="10" ry="9" fill={`url(#${goldGradId})`} stroke="#5E3E11" strokeWidth="1" />
        <rect x="20" y="13" width="12" height="32" rx="5" fill={`url(#${goldGradId})`} stroke="#5E3E11" strokeWidth="1" />
        <rect x="32" y="9" width="14" height="40" rx="6" fill={`url(#${goldGradId})`} stroke="#5E3E11" strokeWidth="1" />
        <rect x="46" y="5" width="16" height="48" rx="7" fill={`url(#${goldGradId})`} stroke="#5E3E11" strokeWidth="1.2" />

        {/* Right Turned Gold Finial */}
        <ellipse cx="986" cy="29" rx="10" ry="9" fill={`url(#${goldGradId})`} stroke="#5E3E11" strokeWidth="1" />
        <rect x="968" y="13" width="12" height="32" rx="5" fill={`url(#${goldGradId})`} stroke="#5E3E11" strokeWidth="1" />
        <rect x="954" y="9" width="14" height="40" rx="6" fill={`url(#${goldGradId})`} stroke="#5E3E11" strokeWidth="1" />
        <rect x="938" y="5" width="16" height="48" rx="7" fill={`url(#${goldGradId})`} stroke="#5E3E11" strokeWidth="1.2" />

        {/* Central Velvet-Maroon Cylindrical Scroll Rod */}
        <rect
          x="60"
          y="8"
          width="880"
          height="42"
          rx="4"
          fill={`url(#${rodGradId})`}
          stroke="#C89D54"
          strokeOpacity="0.65"
          strokeWidth="1.2"
        />
        {/* Animated metallic glint across rod */}
        <g clipPath={`url(#rod-clip-${uid})`}>
          <rect
            ref={glintRef}
            x="60"
            y="8"
            width="110"
            height="42"
            fill="#F5E2B8"
            fillOpacity="0.16"
            transform="skewX(-20)"
          />
        </g>
        <line
          x1="64"
          y1="15"
          x2="936"
          y2="15"
          stroke="#F5E2B8"
          strokeOpacity="0.35"
          strokeWidth="1.4"
        />
        <rect x="60" y="7" width="6" height="44" rx="2" fill={`url(#${goldGradId})`} />
        <rect x="934" y="7" width="6" height="44" rx="2" fill={`url(#${goldGradId})`} />
      </svg>
    </div>
  );
}

/**
 * Vertical repeating antique-gold floret border strip running down
 * both edges of a royal scroll panel.
 */
export function ScrollVerticalBorder({ side = 'left', className = '' }) {
  const uid = useId().replace(/:/g, '');
  const patternId = `scroll-side-${uid}`;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute top-0 bottom-0 ${
        side === 'left' ? 'left-0' : 'right-0'
      } w-3.5 sm:w-5 z-10 overflow-hidden select-none ${className}`}
    >
      <svg className="w-full h-full block" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id={patternId} width="20" height="20" patternUnits="userSpaceOnUse">
            <rect width="20" height="20" fill="#4A0912" />
            <line x1="2" y1="0" x2="2" y2="20" stroke="#C89D54" strokeOpacity="0.7" strokeWidth="1" />
            <line x1="18" y1="0" x2="18" y2="20" stroke="#C89D54" strokeOpacity="0.7" strokeWidth="1" />
            <path d="M10 4 L12.5 10 L10 16 L7.5 10 Z" fill="#E8D2A6" />
            <path d="M4 10 L10 7.5 L16 10 L10 12.5 Z" fill="#C89D54" />
            <circle cx="10" cy="10" r="1.4" fill="#4A0912" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
}

/**
 * Animated pink-and-gold lotus with swirling antique-gold vines & emerald leaves.
 */
export function LotusVineOrnament({ className = 'w-64 sm:w-80 h-auto' }) {
  const ref = useRef(null);

  useGSAPAnimation(
    () => {
      if (!ref.current) return;
      gsap.fromTo(
        ref.current,
        { scale: 0.88, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.9,
          ease: ROYAL_EASE,
          force3D: true,
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 92%',
            once: true,
          },
        }
      );
    },
    { scope: ref }
  );

  return (
    <svg
      ref={ref}
      viewBox="0 0 360 72"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M164 46 C140 50, 122 36, 98 42 C78 48, 62 34, 42 44 C30 50, 18 44, 12 36"
        stroke="#D8AD60"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path d="M132 42 C126 28, 110 26, 108 38" stroke="#D8AD60" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M84 42 C78 56, 62 56, 60 44" stroke="#D8AD60" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M142 46 C134 56, 122 52, 128 42 Z" fill="#5F7E48" stroke="#E8D2A6" strokeWidth="0.7" />
      <path d="M96 40 C90 28, 78 30, 84 40 Z" fill="#5F7E48" stroke="#E8D2A6" strokeWidth="0.7" />
      <path d="M46 43 C38 30, 26 34, 34 44 Z" fill="#5F7E48" stroke="#E8D2A6" strokeWidth="0.7" />
      <path d="M8 38 L16 32 L22 38 L16 44 Z" fill="#E8D2A6" />

      <path
        d="M196 46 C220 50, 238 36, 262 42 C282 48, 298 34, 318 44 C330 50, 342 44, 348 36"
        stroke="#D8AD60"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path d="M228 42 C234 28, 250 26, 252 38" stroke="#D8AD60" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M276 42 C282 56, 298 56, 300 44" stroke="#D8AD60" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M218 46 C226 56, 238 52, 232 42 Z" fill="#5F7E48" stroke="#E8D2A6" strokeWidth="0.7" />
      <path d="M264 40 C270 28, 282 30, 276 40 Z" fill="#5F7E48" stroke="#E8D2A6" strokeWidth="0.7" />
      <path d="M314 43 C322 30, 334 34, 326 44 Z" fill="#5F7E48" stroke="#E8D2A6" strokeWidth="0.7" />
      <path d="M352 38 L344 32 L338 38 L344 44 Z" fill="#E8D2A6" />

      <path d="M180 54 C162 50, 152 36, 154 24 C166 28, 174 40, 180 54 Z" fill="#D9787E" stroke="#F5E2B8" strokeWidth="1" />
      <path d="M180 54 C198 50, 208 36, 206 24 C194 28, 186 40, 180 54 Z" fill="#D9787E" stroke="#F5E2B8" strokeWidth="1" />
      <path d="M180 54 C168 42, 166 24, 170 14 C176 22, 179 36, 180 54 Z" fill="#EBA0A2" stroke="#F5E2B8" strokeWidth="1" />
      <path d="M180 54 C192 42, 194 24, 190 14 C184 22, 181 36, 180 54 Z" fill="#EBA0A2" stroke="#F5E2B8" strokeWidth="1" />
      <path d="M180 8 C186 22, 186 40, 180 54 C174 40, 174 22, 180 8 Z" fill="#F6C3BF" stroke="#F5E2B8" strokeWidth="1.1" />
      <path d="M170 54 L180 62 L190 54 Z" fill="#5F7E48" stroke="#E8D2A6" strokeWidth="0.8" />
    </svg>
  );
}
