import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const POSITION_CLASSES = {
  'top-left': 'top-0 left-0',
  'top-right': 'top-0 right-0 -scale-x-100',
  'bottom-left': 'bottom-0 left-0 -scale-y-100',
  'bottom-right': 'bottom-0 right-0 -scale-x-100 -scale-y-100',
};

const PALETTES = {
  gold: {
    primary: '#C5A46D',
    secondary: '#DFC89E',
    accent: '#9D7D47',
  },
  maroon: {
    primary: '#641D2D',
    secondary: '#C5A46D',
    accent: '#7A263A',
  },
  ivory: {
    primary: '#FFF9EF',
    secondary: '#DFC89E',
    accent: '#C5A46D',
  },
};

/**
 * Bespoke SVG Indian botanical and architectural arch ornaments.
 * Variants: 'corner' | 'lotus' | 'sprig' | 'arch'
 */
export function FloralDecoration({
  variant = 'corner',
  position = 'top-left',
  theme = 'gold',
  opacity = 0.55,
  animate = false,
  className = '',
}) {
  const prefersReducedMotion = useReducedMotion();
  const colors = PALETTES[theme] || PALETTES.gold;
  const posClass = POSITION_CLASSES[position] || '';

  const motionProps =
    animate && !prefersReducedMotion
      ? {
          animate: { y: [0, -4, 0], rotate: [0, 0.8, 0] },
          transition: { duration: 7, repeat: Infinity, ease: 'easeInOut' },
        }
      : {};

  if (variant === 'lotus') {
    return (
      <motion.svg
        viewBox="0 0 120 64"
        fill="none"
        aria-hidden="true"
        style={{ opacity }}
        className={`pointer-events-none select-none ${className}`}
        {...motionProps}
      >
        {/* Central lotus petals */}
        <path
          d="M60 10 C67 24, 67 38, 60 48 C53 38, 53 24, 60 10 Z"
          stroke={colors.primary}
          strokeWidth="1"
          fill={colors.secondary}
          fillOpacity="0.14"
        />
        <path
          d="M60 48 C48 40, 42 26, 46 15 C53 22, 57 34, 60 48 Z"
          stroke={colors.primary}
          strokeWidth="0.95"
        />
        <path
          d="M60 48 C72 40, 78 26, 74 15 C67 22, 63 34, 60 48 Z"
          stroke={colors.primary}
          strokeWidth="0.95"
        />
        <path
          d="M60 48 C41 44, 30 34, 28 23 C38 25, 49 34, 60 48 Z"
          stroke={colors.primary}
          strokeWidth="0.9"
        />
        <path
          d="M60 48 C79 44, 90 34, 92 23 C82 25, 71 34, 60 48 Z"
          stroke={colors.primary}
          strokeWidth="0.9"
        />
        {/* Vine tendrils */}
        <path
          d="M12 52 C28 52, 44 52, 60 52 C76 52, 92 52, 108 52"
          stroke={colors.primary}
          strokeWidth="0.8"
          strokeOpacity="0.65"
        />
        <circle cx="60" cy="54" r="2" fill={colors.primary} />
        <circle cx="20" cy="52" r="1.4" fill={colors.accent} />
        <circle cx="100" cy="52" r="1.4" fill={colors.accent} />
      </motion.svg>
    );
  }

  if (variant === 'sprig') {
    return (
      <motion.svg
        viewBox="0 0 160 44"
        fill="none"
        aria-hidden="true"
        style={{ opacity }}
        className={`pointer-events-none select-none ${className}`}
        {...motionProps}
      >
        <path
          d="M8 22 C42 20, 118 24, 152 22"
          stroke={colors.primary}
          strokeWidth="0.9"
        />
        <path
          d="M36 21 C44 10, 56 10, 62 21 C54 24, 42 24, 36 21 Z"
          stroke={colors.primary}
          strokeWidth="0.85"
          fill={colors.secondary}
          fillOpacity="0.12"
        />
        <path
          d="M98 22 C104 11, 116 11, 124 22 C116 25, 104 25, 98 22 Z"
          stroke={colors.primary}
          strokeWidth="0.85"
          fill={colors.secondary}
          fillOpacity="0.12"
        />
        <path
          d="M66 22 C72 33, 86 33, 94 22"
          stroke={colors.primary}
          strokeWidth="0.85"
        />
        <circle cx="80" cy="22" r="3.5" stroke={colors.primary} strokeWidth="0.9" />
        <circle cx="80" cy="22" r="1.3" fill={colors.primary} />
      </motion.svg>
    );
  }

  if (variant === 'arch') {
    return (
      <svg
        viewBox="0 0 320 90"
        fill="none"
        aria-hidden="true"
        style={{ opacity }}
        className={`pointer-events-none select-none ${className}`}
      >
        <path
          d="M12 86 L12 52 C12 36, 36 28, 68 26 C112 24, 140 16, 160 6 C180 16, 208 24, 252 26 C284 28, 308 36, 308 52 L308 86"
          stroke={colors.primary}
          strokeWidth="1"
        />
        <path
          d="M22 86 L22 54 C22 42, 44 35, 74 33 C114 31, 142 24, 160 15 C178 24, 206 31, 246 33 C276 35, 298 42, 298 54 L298 86"
          stroke={colors.primary}
          strokeWidth="0.65"
          strokeOpacity="0.65"
        />
        <circle cx="160" cy="6" r="2.5" fill={colors.primary} />
      </svg>
    );
  }

  // Default: intricate corner botanical filigree
  return (
    <motion.svg
      viewBox="0 0 180 180"
      fill="none"
      aria-hidden="true"
      style={{ opacity }}
      className={`pointer-events-none select-none ${posClass} ${className}`}
      {...motionProps}
    >
      {/* Architectural corner frame lines */}
      <path
        d="M14 164 L14 14 L164 14"
        stroke={colors.primary}
        strokeWidth="1"
      />
      <path
        d="M22 148 L22 22 L148 22"
        stroke={colors.primary}
        strokeWidth="0.65"
        strokeOpacity="0.65"
      />
      {/* Corner rosette */}
      <circle cx="28" cy="28" r="7" stroke={colors.primary} strokeWidth="0.9" />
      <circle cx="28" cy="28" r="2.5" fill={colors.primary} />
      {/* Botanical vine along horizontal edge */}
      <path
        d="M36 26 C58 18, 86 30, 114 22 C128 18, 140 20, 150 24"
        stroke={colors.primary}
        strokeWidth="0.9"
      />
      <path
        d="M64 23 C70 11, 82 11, 86 22 C79 25, 70 25, 64 23 Z"
        stroke={colors.primary}
        strokeWidth="0.8"
        fill={colors.secondary}
        fillOpacity="0.16"
      />
      <path
        d="M104 23 C112 33, 124 31, 128 21 C120 19, 110 20, 104 23 Z"
        stroke={colors.primary}
        strokeWidth="0.8"
        fill={colors.secondary}
        fillOpacity="0.14"
      />
      {/* Botanical vine along vertical edge */}
      <path
        d="M26 36 C18 58, 30 86, 22 114 C18 128, 20 140, 24 150"
        stroke={colors.primary}
        strokeWidth="0.9"
      />
      <path
        d="M23 64 C11 70, 11 82, 22 86 C25 79, 25 70, 23 64 Z"
        stroke={colors.primary}
        strokeWidth="0.8"
        fill={colors.secondary}
        fillOpacity="0.16"
      />
      <path
        d="M23 104 C33 112, 31 124, 21 128 C19 120, 20 110, 23 104 Z"
        stroke={colors.primary}
        strokeWidth="0.8"
        fill={colors.secondary}
        fillOpacity="0.14"
      />
      {/* Diagonal blossom bud */}
      <path
        d="M34 34 C48 40, 56 48, 62 62 C48 56, 40 48, 34 34 Z"
        stroke={colors.primary}
        strokeWidth="0.85"
        fill={colors.secondary}
        fillOpacity="0.18"
      />
      <circle cx="66" cy="66" r="1.8" fill={colors.accent} />
      <circle cx="154" cy="24" r="1.6" fill={colors.accent} />
      <circle cx="24" cy="154" r="1.6" fill={colors.accent} />
    </motion.svg>
  );
}

export default FloralDecoration;
