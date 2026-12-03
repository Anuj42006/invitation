import React, { useRef } from 'react';
import { createImageMaskReveal } from '../../animations/scrollAnimations';
import useGSAPAnimation from '../../hooks/useGSAPAnimation';

/**
 * Mask-based (clip-path) photograph reveal paired with a subtle inner scale settle.
 */
export function ImageReveal({
  children,
  trigger = 'scroll',
  direction = 'bottom',
  delay = 0,
  duration,
  className = '',
}) {
  const maskRef = useRef(null);

  useGSAPAnimation(
    () => {
      const el = maskRef.current;
      if (!el) return;
      const img = el.querySelector('img');
      const tl = createImageMaskReveal(
        el,
        img,
        trigger === 'scroll' ? el : null,
        { direction, duration }
      );
      if (tl && delay > 0 && trigger === 'mount') {
        tl.delay(delay);
      }
    },
    { scope: maskRef, dependencies: [trigger, direction, delay] }
  );

  return (
    <div ref={maskRef} className={`royal-reveal-mask ${className}`}>
      {children}
    </div>
  );
}

export default ImageReveal;
