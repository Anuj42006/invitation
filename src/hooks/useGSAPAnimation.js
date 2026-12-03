import { useGSAP, prefersReducedMotion } from '../animations/gsapConfig';

/**
 * Thin wrapper around @gsap/react's useGSAP that skips animation setup when
 * prefers-reduced-motion is active and ensures strict gsap.context() cleanup.
 */
export function useGSAPAnimation(callback, options = {}) {
  const { scope, dependencies = [], revertOnUpdate = false, disabled = false } = options;

  useGSAP(
    (context) => {
      if (disabled || prefersReducedMotion()) return undefined;
      return callback(context);
    },
    { scope, dependencies, revertOnUpdate }
  );
}

export default useGSAPAnimation;
