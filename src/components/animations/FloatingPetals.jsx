import React, { useMemo, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../../animations/gsapConfig';
import useGSAPAnimation from '../../hooks/useGSAPAnimation';

const PETAL_PRESETS = [
  { left: '6%', top: '-8%', size: 14, color: '#D9787E', duration: 11, delay: 0, driftX: 48 },
  { left: '16%', top: '-12%', size: 11, color: '#C89D54', duration: 13, delay: 1.5, driftX: -36 },
  { left: '28%', top: '-6%', size: 15, color: '#B93A2E', duration: 10.5, delay: 3.1, driftX: 54 },
  { left: '42%', top: '-10%', size: 12, color: '#E8D2A6', duration: 12.5, delay: 0.8, driftX: -42 },
  { left: '56%', top: '-14%', size: 14, color: '#D9787E', duration: 11.5, delay: 2.4, driftX: 38 },
  { left: '68%', top: '-7%', size: 11, color: '#C89D54', duration: 13.5, delay: 4.0, driftX: -48 },
  { left: '79%', top: '-11%', size: 15, color: '#B93A2E', duration: 10.8, delay: 1.9, driftX: 32 },
  { left: '91%', top: '-9%', size: 12, color: '#E8D2A6', duration: 12.2, delay: 3.6, driftX: -40 },
];

/**
 * Lightweight GPU-accelerated floating rose & marigold petals powered by GSAP.
 * Automatically throttled on mobile and disabled under prefers-reduced-motion.
 */
export function FloatingPetals({ className = '', maxCount }) {
  const containerRef = useRef(null);
  const reduced = prefersReducedMotion();

  const petals = useMemo(() => {
    if (reduced) return [];
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
    const cap = maxCount ?? (isMobile ? 4 : PETAL_PRESETS.length);
    return PETAL_PRESETS.slice(0, cap);
  }, [reduced, maxCount]);

  useGSAPAnimation(
    () => {
      if (!containerRef.current || petals.length === 0) return;
      const nodes = containerRef.current.querySelectorAll('.petal-item');

      nodes.forEach((node, idx) => {
        const cfg = petals[idx];
        gsap.fromTo(
          node,
          { y: -30, x: 0, rotation: -18, opacity: 0 },
          {
            y: '115vh',
            x: cfg.driftX,
            rotation: idx % 2 === 0 ? 190 : -190,
            keyframes: [
              { opacity: 0.72, duration: cfg.duration * 0.18 },
              { opacity: 0.65, duration: cfg.duration * 0.62 },
              { opacity: 0, duration: cfg.duration * 0.2 },
            ],
            duration: cfg.duration,
            delay: cfg.delay,
            repeat: -1,
            ease: 'none',
            force3D: true,
          }
        );
      });
    },
    { scope: containerRef, dependencies: [petals.length] }
  );

  if (reduced || petals.length === 0) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {petals.map((petal, idx) => (
        <svg
          key={idx}
          viewBox="0 0 24 24"
          className="petal-item absolute will-change-transform"
          style={{
            left: petal.left,
            top: petal.top,
            width: `${petal.size}px`,
            height: `${petal.size}px`,
          }}
          fill="none"
        >
          <path
            d="M12 2 C17 6, 20 12, 16 18 C13 21, 9 21, 6 18 C3 12, 7 6, 12 2 Z"
            fill={petal.color}
            fillOpacity="0.82"
          />
        </svg>
      ))}
    </div>
  );
}

export default FloatingPetals;
