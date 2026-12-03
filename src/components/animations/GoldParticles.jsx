import React, { useMemo } from 'react';
import { prefersReducedMotion } from '../../animations/gsapConfig';

const DESKTOP_MOTES = [
  { left: '8%', top: '18%', size: 4, duration: '7.5s', delay: '0s' },
  { left: '16%', top: '68%', size: 3, duration: '8.8s', delay: '1.2s' },
  { left: '24%', top: '34%', size: 5, duration: '9.4s', delay: '0.6s' },
  { left: '36%', top: '80%', size: 3, duration: '7.2s', delay: '2.1s' },
  { left: '52%', top: '16%', size: 4, duration: '8.5s', delay: '0.9s' },
  { left: '66%', top: '74%', size: 4, duration: '7.8s', delay: '1.7s' },
  { left: '76%', top: '28%', size: 5, duration: '9.2s', delay: '0.4s' },
  { left: '84%', top: '62%', size: 3, duration: '8.1s', delay: '1.9s' },
  { left: '92%', top: '22%', size: 4, duration: '7.6s', delay: '2.6s' },
  { left: '44%', top: '48%', size: 3, duration: '9.6s', delay: '1.4s' },
];

/**
 * Lightweight ambient antique-gold dust motes using CSS transform/opacity keyframes.
 * Automatically throttled on mobile and disabled under prefers-reduced-motion.
 */
export function GoldParticles({ className = '', maxCount }) {
  const reduced = prefersReducedMotion();

  const motes = useMemo(() => {
    if (reduced) return [];
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
    const cap = maxCount ?? (isMobile ? 5 : DESKTOP_MOTES.length);
    return DESKTOP_MOTES.slice(0, cap);
  }, [reduced, maxCount]);

  if (reduced || motes.length === 0) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {motes.map((mote, index) => (
        <span
          key={index}
          className="royal-mote absolute rounded-full bg-gold-light"
          style={{
            left: mote.left,
            top: mote.top,
            width: `${mote.size}px`,
            height: `${mote.size}px`,
            '--mote-duration': mote.duration,
            '--mote-delay': mote.delay,
          }}
        />
      ))}
    </div>
  );
}

export default GoldParticles;
