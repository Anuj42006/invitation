import React, { useRef, lazy, Suspense } from 'react';
import { gsap } from '../../animations/gsapConfig';
import { createSvgDrawTween } from '../../animations/scrollAnimations';
import useGSAPAnimation from '../../hooks/useGSAPAnimation';
import FloralDecoration from '../common/FloralDecoration';

// Lazy-load lottie-react only when a Lottie JSON asset is supplied
const LazyLottie = lazy(() =>
  import('lottie-react').then((mod) => ({ default: mod.Lottie }))
);

/**
 * Animated floral ornament supporting either a supplied Lottie JSON asset
 * or GSAP-drawn bespoke royal Indian SVG botanicals.
 */
export function FloralAnimation({
  lottieData = null,
  variant = 'lotus',
  position = 'top-left',
  theme = 'gold',
  opacity = 0.85,
  trigger = 'scroll',
  className = '',
}) {
  const containerRef = useRef(null);

  useGSAPAnimation(
    () => {
      if (lottieData) return;
      const root = containerRef.current;
      if (!root) return;

      const svg = root.querySelector('svg');
      if (svg) {
        createSvgDrawTween(svg, trigger === 'scroll' ? root : null, {
          duration: 1.2,
          stagger: 0.07,
        });
      }

      gsap.fromTo(
        root,
        { scale: 0.94, opacity: 0.3 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.9,
          ease: 'power2.out',
          scrollTrigger:
            trigger === 'scroll'
              ? { trigger: root, start: 'top 88%', once: true }
              : undefined,
        }
      );
    },
    { scope: containerRef, dependencies: [lottieData, trigger] }
  );

  if (lottieData) {
    return (
      <div ref={containerRef} aria-hidden="true" className={className}>
        <Suspense fallback={null}>
          <LazyLottie animationData={lottieData} loop={false} />
        </Suspense>
      </div>
    );
  }

  return (
    <div ref={containerRef} className={className}>
      <FloralDecoration
        variant={variant}
        position={position}
        theme={theme}
        opacity={opacity}
        className="w-full h-full"
      />
    </div>
  );
}

export default FloralAnimation;
