import React, { useRef } from 'react';
import { gsap } from '../../animations/gsapConfig';
import useGSAPAnimation from '../../hooks/useGSAPAnimation';

/**
 * Fine antique-gold reading progress hairline driven directly by GSAP ScrollTrigger
 * on the GPU (zero React re-renders during scroll).
 */
export function ScrollProgress() {
  const barRef = useRef(null);

  useGSAPAnimation(
    () => {
      const bar = barRef.current;
      if (!bar) return;

      gsap.fromTo(
        bar,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          force3D: true,
          scrollTrigger: {
            start: 0,
            end: 'max',
            scrub: 0.15,
          },
        }
      );
    },
    { scope: barRef }
  );

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 inset-x-0 z-50 h-[2px] pointer-events-none bg-gold/15"
    >
      <div
        ref={barRef}
        className="h-full w-full bg-gold origin-left"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  );
}

export default ScrollProgress;
