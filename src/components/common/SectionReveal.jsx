import React, { useRef } from 'react';
import { gsap } from '../../animations/gsapConfig';
import { ROYAL_EASE, getResponsiveTiming } from '../../animations/animationPresets';
import useGSAPAnimation from '../../hooks/useGSAPAnimation';

const DIRECTION_OFFSETS = {
  up: { x: 0, y: 26 },
  down: { x: 0, y: -26 },
  left: { x: 28, y: 0 },
  right: { x: -28, y: 0 },
  none: { x: 0, y: 0 },
};

/**
 * GSAP ScrollTrigger editorial reveal wrapper.
 * Automatically honors prefers-reduced-motion and cleans up ScrollTriggers on unmount.
 */
export function SectionReveal({
  children,
  className = '',
  delay = 0,
  duration,
  direction = 'up',
  as: Tag = 'div',
}) {
  const elRef = useRef(null);

  useGSAPAnimation(
    () => {
      const el = elRef.current;
      if (!el) return;

      const offset = DIRECTION_OFFSETS[direction] || DIRECTION_OFFSETS.up;
      const timing = getResponsiveTiming();

      gsap.fromTo(
        el,
        { opacity: 0, x: offset.x, y: offset.y },
        {
          opacity: 1,
          x: 0,
          y: 0,
          duration: duration || timing.textDuration,
          delay,
          ease: ROYAL_EASE,
          force3D: true,
          clearProps: 'transform,willChange',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
        }
      );
    },
    { scope: elRef, dependencies: [delay, direction, duration] }
  );

  return (
    <Tag ref={elRef} className={className}>
      {children}
    </Tag>
  );
}

export default SectionReveal;
