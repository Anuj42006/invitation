import { gsap, prefersReducedMotion } from './gsapConfig';
import { ROYAL_EASE, ROYAL_SETTLE } from './animationPresets';

/**
 * Master GSAP timeline for the 3D royal envelope opening:
 * 0.00s - 0.30s : Cover header & CTA glide smoothly out of the way (zero collision with rising card)
 * 0.00s - 0.42s : Wax seal presses, golden ring bursts, silk belly-band ribbons part outward
 * 0.28s - 0.96s : Hinged 3D flap rotates open (-178deg) revealing diamond-lattice foil liner
 * 0.68s - 1.32s : Ivory Jharokha invitation card slides cleanly up out of the pocket
 * 1.28s - 1.84s : Card promotes above envelope (zIndex: 45), centers & elevates while envelope recedes
 * 2.04s - 2.68s : Card expands gracefully & dissolves cover backdrop straight into the Hero
 */
export function createEnvelopeTimeline({
  envelopeEl,
  sealEl,
  sealBurstEl,
  ribbonLeftEl,
  ribbonRightEl,
  flapEl,
  cardEl,
  ctaEl,
  headerGroupEl,
  mandalaEl,
  backdropEl,
  onMidReveal,
  onComplete,
}) {
  if (prefersReducedMotion()) {
    const tl = gsap.timeline({ paused: true, onComplete });
    tl.call(() => onMidReveal?.())
      .to([ctaEl, envelopeEl, headerGroupEl], {
        opacity: 0,
        duration: 0.28,
        ease: 'power1.out',
      })
      .to(backdropEl, { opacity: 0, duration: 0.25 }, '<');
    return tl;
  }

  const tl = gsap.timeline({
    paused: true,
    defaults: { ease: ROYAL_EASE },
    onComplete,
  });

  // 1. Clear the upper stage cleanly before flap opens & card rises
  if (ctaEl) {
    tl.to(ctaEl, { opacity: 0, y: 14, duration: 0.26, ease: 'power2.in' }, 0);
  }
  if (headerGroupEl) {
    tl.to(headerGroupEl, { opacity: 0, y: -22, duration: 0.34, ease: 'power2.in' }, 0);
  }

  // 2. Wax seal tactile press -> golden burst ring -> vanish
  if (sealEl) {
    tl.to(sealEl, { scale: 0.84, duration: 0.12, ease: 'power2.in' }, 0)
      .to(
        sealEl,
        {
          scale: 1.22,
          rotation: -12,
          y: -10,
          opacity: 0,
          duration: 0.32,
          ease: ROYAL_EASE,
        },
        0.12
      );
  }

  if (sealBurstEl) {
    tl.fromTo(
      sealBurstEl,
      { scale: 0.7, opacity: 0.9 },
      { scale: 2.35, opacity: 0, duration: 0.52, ease: 'power2.out' },
      0.12
    );
  }

  // Belly-band silk ribbons part outward
  if (ribbonLeftEl) {
    tl.to(
      ribbonLeftEl,
      { scaleX: 0, opacity: 0, transformOrigin: 'left center', duration: 0.32, ease: 'power2.inOut' },
      0.14
    );
  }
  if (ribbonRightEl) {
    tl.to(
      ribbonRightEl,
      { scaleX: 0, opacity: 0, transformOrigin: 'right center', duration: 0.32, ease: 'power2.inOut' },
      0.14
    );
  }

  // 3. Top flap rotates open smoothly in 3D; swaps behind card halfway through rotation
  if (flapEl) {
    tl.to(
      flapEl,
      {
        rotateX: -178,
        duration: 0.68,
        ease: 'power2.inOut',
      },
      0.28
    ).set(flapEl, { zIndex: 5 }, 0.58);
  }

  // 4. Card slides cleanly UP out of the pocket without hitting header text
  if (cardEl) {
    tl.to(
      cardEl,
      {
        y: -158,
        scale: 1.02,
        opacity: 1,
        duration: 0.62,
        ease: ROYAL_SETTLE,
      },
      0.66
    )
      // 5. Promote card ABOVE envelope pocket, glide smoothly back to center & elevate
      .set(cardEl, { zIndex: 45 }, 1.24)
      .to(
        cardEl,
        {
          y: -26,
          scale: 1.16,
          duration: 0.56,
          ease: ROYAL_EASE,
        },
        1.26
      );
  }

  // Empty envelope recedes gently downward & fades while Hero pre-mounts underneath
  if (envelopeEl) {
    tl.to(
      envelopeEl,
      {
        y: 52,
        scale: 0.9,
        opacity: 0,
        duration: 0.52,
        ease: 'power2.inOut',
      },
      1.28
    );
  }

  if (mandalaEl) {
    tl.to(
      mandalaEl,
      {
        scale: 1.15,
        opacity: 0,
        duration: 0.85,
        ease: 'power2.out',
      },
      1.35
    );
  }

  tl.call(() => onMidReveal?.(), null, 1.88);

  // 6. Brief beat at center, then card expands into luminous dissolve straight into Hero
  if (cardEl) {
    tl.to(
      cardEl,
      {
        scale: 2.1,
        opacity: 0,
        duration: 0.62,
        ease: 'power2.inOut',
      },
      2.02
    );
  }

  if (backdropEl) {
    tl.to(
      backdropEl,
      {
        opacity: 0,
        duration: 0.62,
        ease: 'power2.inOut',
      },
      2.06
    );
  }

  return tl;
}
