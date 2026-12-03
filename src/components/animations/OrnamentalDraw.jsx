import React, { useRef } from 'react';
import { createSvgDrawTween } from '../../animations/scrollAnimations';
import useGSAPAnimation from '../../hooks/useGSAPAnimation';

/**
 * Wraps SVG ornamental borders/dividers and traces their strokes with GSAP.
 */
export function OrnamentalDraw({
  children,
  trigger = 'scroll',
  duration,
  stagger = 0.05,
  className = '',
}) {
  const containerRef = useRef(null);

  useGSAPAnimation(
    () => {
      const root = containerRef.current;
      if (!root) return;
      const svg = root.querySelector('svg');
      if (!svg) return;

      createSvgDrawTween(svg, trigger === 'scroll' ? root : null, {
        duration,
        stagger,
      });
    },
    { scope: containerRef, dependencies: [trigger, duration, stagger] }
  );

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}

export default OrnamentalDraw;
