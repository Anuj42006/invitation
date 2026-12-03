import React, { useRef } from 'react';
import { gsap, prefersReducedMotion } from '../../animations/gsapConfig';
import { ROYAL_EASE, getResponsiveTiming } from '../../animations/animationPresets';
import useGSAPAnimation from '../../hooks/useGSAPAnimation';

/**
 * GSAP split-text word/line reveal with generous mask padding
 * so decorative script swashes never clip.
 */
export function TextReveal({
  children,
  as: Tag = 'div',
  mode = 'words',
  trigger = 'scroll',
  delay = 0,
  duration,
  stagger,
  className = '',
}) {
  const containerRef = useRef(null);
  const isString = typeof children === 'string';
  const words = isString ? children.trim().split(/\s+/) : null;

  useGSAPAnimation(
    () => {
      const root = containerRef.current;
      if (!root) return;

      const timing = getResponsiveTiming();
      const targets =
        mode === 'words' && isString
          ? root.querySelectorAll('.split-word-inner')
          : root;

      gsap.fromTo(
        targets,
        { yPercent: mode === 'words' && isString ? 95 : 18, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: duration || timing.textDuration,
          stagger: mode === 'words' && isString ? stagger ?? timing.textStagger : 0,
          delay,
          ease: ROYAL_EASE,
          force3D: true,
          clearProps: 'transform,willChange',
          scrollTrigger:
            trigger === 'scroll'
              ? {
                  trigger: root,
                  start: 'top 90%',
                  once: true,
                }
              : undefined,
        }
      );
    },
    { scope: containerRef, dependencies: [delay, trigger, mode] }
  );

  if (prefersReducedMotion() || !isString || mode !== 'words') {
    return (
      <Tag ref={containerRef} className={className}>
        {children}
      </Tag>
    );
  }

  return (
    <Tag ref={containerRef} className={className}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="split-line-mask mr-[0.26em] last:mr-0">
          <span className="split-word-inner">{word}</span>
        </span>
      ))}
    </Tag>
  );
}

export default TextReveal;
