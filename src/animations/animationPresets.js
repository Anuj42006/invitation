/**
 * Shared Royal Indian Wedding motion presets.
 * Separates desktop and mobile timing so animations feel cinematic on desktop
 * and crisp/lightweight on mobile viewports.
 */

export const ROYAL_EASE = 'power3.out';
export const ROYAL_IN_OUT = 'power2.inOut';
export const ROYAL_SETTLE = 'expo.out';

export const ANIMATION_TIMING = {
  desktop: {
    textDuration: 0.9,
    textStagger: 0.045,
    imageDuration: 1.1,
    drawDuration: 1.25,
    parallaxRange: 56,
  },
  mobile: {
    textDuration: 0.65,
    textStagger: 0.03,
    imageDuration: 0.8,
    drawDuration: 0.9,
    parallaxRange: 24,
  },
};

export function getResponsiveTiming() {
  if (typeof window === 'undefined') return ANIMATION_TIMING.desktop;
  return window.innerWidth < 768 ? ANIMATION_TIMING.mobile : ANIMATION_TIMING.desktop;
}
