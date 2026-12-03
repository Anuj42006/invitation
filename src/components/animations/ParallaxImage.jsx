import React, { useRef } from 'react';
import { gsap } from '../../animations/gsapConfig';
import { getResponsiveTiming } from '../../animations/animationPresets';
import useGSAPAnimation from '../../hooks/useGSAPAnimation';

/**
 * Smoothly interpolated ScrollTrigger parallax container (scrub: 0.75, GPU transform only).
 */
export function ParallaxImage({
  children,
  range,
  className = '',
}) {
  const wrapperRef = useRef(null);

  useGSAPAnimation(
    () => {
      const el = wrapperRef.current;
      if (!el) return;
      const timing = getResponsiveTiming();
      const distance = range ?? Math.min(28, timing.parallaxRange);

      gsap.fromTo(
        el,
        { y: -distance * 0.4 },
        {
          y: distance * 0.6,
          ease: 'none',
          force3D: true,
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.75,
          },
        }
      );
    },
    { scope: wrapperRef, dependencies: [range] }
  );

  return (
    <div ref={wrapperRef} className={`royal-parallax-layer ${className}`}>
      {children}
    </div>
  );
}

export default ParallaxImage;
