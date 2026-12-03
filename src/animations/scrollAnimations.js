import { gsap, prefersReducedMotion } from './gsapConfig';
import { ROYAL_EASE, getResponsiveTiming } from './animationPresets';

/**
 * GPU-composited photograph reveal: smooth vertical glide, opacity fade,
 * and subtle inner scale settle without nested clip-path repaints.
 */
export function createImageMaskReveal(containerEl, imageEl, triggerEl, options = {}) {
  if (!containerEl || prefersReducedMotion()) return null;

  const timing = getResponsiveTiming();
  const yStart = options.direction === 'top' ? -20 : options.direction === 'center' ? 12 : 24;

  const tl = gsap.timeline({
    scrollTrigger: triggerEl
      ? {
          trigger: triggerEl,
          start: options.start || 'top 88%',
          once: true,
        }
      : undefined,
  });

  tl.fromTo(
    containerEl,
    { y: yStart, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: options.duration || timing.imageDuration,
      ease: ROYAL_EASE,
      force3D: true,
      clearProps: 'transform,willChange',
    }
  );

  if (imageEl) {
    tl.fromTo(
      imageEl,
      { scale: options.fromScale || 1.07 },
      {
        scale: 1,
        duration: (options.duration || timing.imageDuration) * 1.15,
        ease: ROYAL_EASE,
        force3D: true,
        clearProps: 'transform',
      },
      0
    );
  }

  return tl;
}

/**
 * Animates SVG path stroke-dashoffset drawing cleanly on scroll or mount.
 */
export function createSvgDrawTween(svgEl, triggerEl, options = {}) {
  if (!svgEl || prefersReducedMotion()) return null;

  const paths = svgEl.querySelectorAll('path, circle, rect, line, polygon');
  if (!paths.length) return null;

  const timing = getResponsiveTiming();

  paths.forEach((node) => {
    if (typeof node.getTotalLength === 'function') {
      const len = node.getTotalLength();
      if (len > 0) {
        gsap.set(node, {
          strokeDasharray: len,
          strokeDashoffset: len,
        });
      }
    }
  });

  return gsap.to(paths, {
    strokeDashoffset: 0,
    duration: options.duration || timing.drawDuration,
    stagger: options.stagger ?? 0.05,
    ease: 'power2.inOut',
    scrollTrigger: triggerEl
      ? {
          trigger: triggerEl,
          start: options.start || 'top 88%',
          once: true,
        }
      : undefined,
  });
}
