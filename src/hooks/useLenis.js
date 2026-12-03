import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../animations/gsapConfig';

/**
 * Integrates Lenis smooth scrolling cleanly with GSAP's ticker and ScrollTrigger.
 * Tuned for silky wheel/touch inertia and automatically paused during modals.
 */
export function useLenis({ enabled = true, paused = false } = {}) {
  const lenisRef = useRef(null);

  useEffect(() => {
    if (!enabled || prefersReducedMotion() || typeof window === 'undefined') {
      return undefined;
    }

    const lenis = new Lenis({
      lerp: 0.085,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.25,
      smoothWheel: true,
    });

    lenisRef.current = lenis;

    const onScroll = () => ScrollTrigger.update();
    lenis.on('scroll', onScroll);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.off('scroll', onScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [enabled]);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (paused) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [paused]);

  return lenisRef;
}

export default useLenis;
