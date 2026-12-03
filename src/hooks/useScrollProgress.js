import { useState, useEffect } from 'react';

/**
 * Tracks normalized 0–1 scroll progress using passive scroll listeners.
 */
export function useScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    let rafId = null;

    const update = () => {
      rafId = null;
      const doc = document.documentElement;
      const scrollMax = doc.scrollHeight - window.innerHeight;
      if (scrollMax <= 0) {
        setProgress(0);
        return;
      }
      const next = Math.min(1, Math.max(0, window.scrollY / scrollMax));
      setProgress(next);
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return progress;
}

export default useScrollProgress;
