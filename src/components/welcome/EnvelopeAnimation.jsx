import React, { useRef, useState } from 'react';
import { gsap, prefersReducedMotion } from '../../animations/gsapConfig';
import { ROYAL_EASE } from '../../animations/animationPresets';
import { createEnvelopeTimeline } from '../../animations/pageTransitions';
import useGSAPAnimation from '../../hooks/useGSAPAnimation';
import { GaneshaCrestSVG, RoyalScallopButton } from '../common/HeritageMotifs';

/**
 * Tactile 3D royal invitation envelope with silk belly-band ribbon,
 * dimensional paper-fold shading, patterned foil liner, wax seal burst,
 * shimmer CTA, and smooth Jharokha card extraction.
 */
export function EnvelopeAnimation({
  coupleNames,
  monogram,
  displayDate,
  city,
  tapToOpenLabel = 'Tap to Open',
  headerGroupRef,
  mandalaRef,
  backdropRef,
  onMidReveal,
  onOpenStart,
  onOpenComplete,
}) {
  const scopeRef = useRef(null);
  const tiltWrapperRef = useRef(null);
  const envelopeRef = useRef(null);
  const sealRef = useRef(null);
  const sealBurstRef = useRef(null);
  const auraRef = useRef(null);
  const ribbonLeftRef = useRef(null);
  const ribbonRightRef = useRef(null);
  const flapRef = useRef(null);
  const cardRef = useRef(null);
  const ctaRef = useRef(null);
  const shimmerRef = useRef(null);

  const openTimelineRef = useRef(null);
  const idleTweenRef = useRef(null);
  const auraTweenRef = useRef(null);
  const shimmerTweenRef = useRef(null);
  const tiltXToRef = useRef(null);
  const tiltYToRef = useRef(null);
  const hasTriggeredRef = useRef(false);

  const [isOpening, setIsOpening] = useState(false);

  useGSAPAnimation(
    () => {
      gsap.set(cardRef.current, {
        y: 12,
        scale: 0.94,
        opacity: 0.96,
        zIndex: 10,
      });
      gsap.set(flapRef.current, {
        rotateX: 0,
        transformOrigin: 'top center',
        transformPerspective: 1400,
      });

      // Choreographed entrance for the envelope & wax seal stamp
      gsap.fromTo(
        tiltWrapperRef.current,
        { y: 24, scale: 0.93, opacity: 0, rotationX: 8 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          rotationX: 0,
          duration: 0.85,
          delay: 0.25,
          ease: ROYAL_EASE,
        }
      );

      gsap.fromTo(
        sealRef.current,
        { scale: 1.25, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.5,
          delay: 0.55,
          ease: 'back.out(1.6)',
        }
      );

      if (ctaRef.current) {
        gsap.fromTo(
          ctaRef.current,
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65, delay: 0.65, ease: ROYAL_EASE }
        );
      }

      // Smooth 60fps desktop pointer tilt via gsap.quickTo
      if (tiltWrapperRef.current) {
        gsap.set(tiltWrapperRef.current, { transformPerspective: 1400 });
        tiltXToRef.current = gsap.quickTo(tiltWrapperRef.current, 'rotationX', {
          duration: 0.45,
          ease: 'power2.out',
        });
        tiltYToRef.current = gsap.quickTo(tiltWrapperRef.current, 'rotationY', {
          duration: 0.45,
          ease: 'power2.out',
        });
      }

      // Continuous idle levitation, aura pulse, and button shimmer
      idleTweenRef.current = gsap.to(tiltWrapperRef.current, {
        y: -7,
        rotationX: 1.2,
        duration: 2.5,
        delay: 1.15,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      if (auraRef.current) {
        auraTweenRef.current = gsap.to(auraRef.current, {
          scale: 1.32,
          opacity: 0,
          duration: 2.2,
          delay: 1.0,
          repeat: -1,
          ease: 'power1.out',
        });
      }

      if (shimmerRef.current) {
        shimmerTweenRef.current = gsap.fromTo(
          shimmerRef.current,
          { xPercent: -140 },
          {
            xPercent: 260,
            duration: 1.35,
            repeat: -1,
            repeatDelay: 2.4,
            ease: 'power2.inOut',
          }
        );
      }

      openTimelineRef.current = createEnvelopeTimeline({
        envelopeEl: envelopeRef.current,
        sealEl: sealRef.current,
        sealBurstEl: sealBurstRef.current,
        ribbonLeftEl: ribbonLeftRef.current,
        ribbonRightEl: ribbonRightRef.current,
        flapEl: flapRef.current,
        cardEl: cardRef.current,
        ctaEl: ctaRef.current,
        headerGroupEl: headerGroupRef?.current,
        mandalaEl: mandalaRef?.current,
        backdropEl: backdropRef?.current,
        onMidReveal,
        onComplete: () => onOpenComplete?.(),
      });
    },
    { scope: scopeRef }
  );

  const handlePointerMove = (e) => {
    if (hasTriggeredRef.current || prefersReducedMotion()) return;
    if (e.pointerType === 'touch') return;
    const el = tiltWrapperRef.current;
    if (!el || !tiltXToRef.current || !tiltYToRef.current) return;

    const rect = el.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    tiltXToRef.current(-relY * 7);
    tiltYToRef.current(relX * 9);
  };

  const handlePointerLeave = () => {
    if (hasTriggeredRef.current) return;
    tiltXToRef.current?.(0);
    tiltYToRef.current?.(0);
  };

  const handleOpen = () => {
    if (hasTriggeredRef.current) return;
    hasTriggeredRef.current = true;
    setIsOpening(true);
    onOpenStart?.();

    idleTweenRef.current?.kill();
    auraTweenRef.current?.kill();
    shimmerTweenRef.current?.kill();
    gsap.killTweensOf([tiltWrapperRef.current, sealRef.current, ctaRef.current]);
    if (headerGroupRef?.current) {
      gsap.killTweensOf([
        headerGroupRef.current,
        ...headerGroupRef.current.querySelectorAll('.cover-stagger'),
      ]);
    }

    if (tiltWrapperRef.current && !prefersReducedMotion()) {
      gsap.to(tiltWrapperRef.current, {
        rotationX: 0,
        rotationY: 0,
        y: 0,
        scale: 1,
        duration: 0.2,
        ease: 'power2.out',
      });
    }

    if (prefersReducedMotion()) {
      onMidReveal?.();
      onOpenComplete?.();
      return;
    }

    if (openTimelineRef.current) {
      openTimelineRef.current.play(0);
    } else {
      onMidReveal?.();
      onOpenComplete?.();
    }
  };

  return (
    <div ref={scopeRef} className="flex flex-col items-center justify-center w-full">
      <div className="envelope-stage relative w-full max-w-[330px] sm:max-w-[400px] mx-auto">
        <div
          ref={tiltWrapperRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="preserve-3d relative w-full"
        >
          <div
            role="button"
            tabIndex={0}
            aria-label={`${tapToOpenLabel} wedding invitation envelope`}
            onClick={handleOpen}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleOpen();
              }
            }}
            className={`relative w-full aspect-[1.42/1] select-none outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4 focus-visible:ring-offset-maroon ${
              isOpening ? 'cursor-default pointer-events-none' : 'cursor-pointer group'
            }`}
          >
            {/* Envelope Body */}
            <div
              ref={envelopeRef}
              className="absolute inset-0"
              style={{ boxShadow: 'var(--shadow-envelope)' }}
            >
              {/* 1. Envelope Back Wall & Patterned Gold-Lattice Burgundy Liner */}
              <div
                className="absolute inset-0 bg-burgundy border border-gold/75 overflow-hidden"
                aria-hidden="true"
              >
                <svg className="absolute inset-0 w-full h-full opacity-25" aria-hidden="true">
                  <defs>
                    <pattern
                      id="royal-liner-lattice-v3"
                      width="24"
                      height="24"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M12 0 L24 12 L12 24 L0 12 Z"
                        fill="none"
                        stroke="#E8D2A6"
                        strokeWidth="0.7"
                      />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#royal-liner-lattice-v3)" />
                </svg>
                <div className="absolute inset-2 border border-gold/35" />
              </div>

              {/* 3. Envelope Front Pocket with Dimensional Fold Shading */}
              <div
                aria-hidden="true"
                className="absolute inset-0 z-20 pointer-events-none overflow-hidden"
              >
                <svg
                  viewBox="0 0 400 280"
                  preserveAspectRatio="none"
                  className="absolute inset-0 w-full h-full"
                >
                  <defs>
                    <linearGradient id="pocket-left-v3" x1="0" y1="0" x2="1" y2="0.5">
                      <stop offset="0%" stopColor="#6E161E" />
                      <stop offset="100%" stopColor="#4F0E14" />
                    </linearGradient>
                    <linearGradient id="pocket-right-v3" x1="1" y1="0" x2="0" y2="0.5">
                      <stop offset="0%" stopColor="#69151D" />
                      <stop offset="100%" stopColor="#4B0D13" />
                    </linearGradient>
                    <linearGradient id="pocket-bottom-v3" x1="0" y1="1" x2="0" y2="0">
                      <stop offset="0%" stopColor="#4E0D13" />
                      <stop offset="100%" stopColor="#6D1820" />
                    </linearGradient>
                  </defs>
                  <polygon points="0,0 206,150 0,280" fill="url(#pocket-left-v3)" />
                  <polygon points="400,0 194,150 400,280" fill="url(#pocket-right-v3)" />
                  <polygon
                    points="0,280 200,126 400,280"
                    fill="url(#pocket-bottom-v3)"
                    stroke="#C89D54"
                    strokeOpacity="0.7"
                    strokeWidth="1.2"
                  />
                  <line
                    x1="0"
                    y1="0"
                    x2="200"
                    y2="146"
                    stroke="#C89D54"
                    strokeOpacity="0.45"
                    strokeWidth="1"
                  />
                  <line
                    x1="400"
                    y1="0"
                    x2="200"
                    y2="146"
                    stroke="#C89D54"
                    strokeOpacity="0.45"
                    strokeWidth="1"
                  />
                </svg>

                {/* Antique Gold Silk Belly-Band Ribbon */}
                <div
                  ref={ribbonLeftRef}
                  className="absolute left-0 top-[53%] -translate-y-1/2 w-1/2 h-4 sm:h-5 border-y border-gold-light/75 bg-gold/25"
                />
                <div
                  ref={ribbonRightRef}
                  className="absolute right-0 top-[53%] -translate-y-1/2 w-1/2 h-4 sm:h-5 border-y border-gold-light/75 bg-gold/25"
                />

                <div className="absolute inset-0 border border-gold/80" />
              </div>

              {/* 4. Hinged Top Flap (3D perspective rotation) */}
              <div
                ref={flapRef}
                aria-hidden="true"
                style={{ zIndex: 30, transformStyle: 'preserve-3d' }}
                className="absolute inset-x-0 top-0 h-[58%] pointer-events-none"
              >
                <svg
                  viewBox="0 0 400 164"
                  preserveAspectRatio="none"
                  className="w-full h-full backface-hidden drop-shadow-md"
                >
                  <defs>
                    <linearGradient id="flap-outer-v3" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#771B24" />
                      <stop offset="100%" stopColor="#581118" />
                    </linearGradient>
                  </defs>
                  <polygon
                    points="0,0 400,0 200,158"
                    fill="url(#flap-outer-v3)"
                    stroke="#C89D54"
                    strokeOpacity="0.9"
                    strokeWidth="1.5"
                  />
                  <polygon
                    points="16,6 384,6 200,145"
                    fill="none"
                    stroke="#E8D2A6"
                    strokeOpacity="0.4"
                    strokeWidth="0.9"
                  />
                </svg>

                <svg
                  viewBox="0 0 400 164"
                  preserveAspectRatio="none"
                  className="absolute inset-0 w-full h-full backface-hidden"
                  style={{ transform: 'rotateX(180deg)' }}
                >
                  <polygon
                    points="0,0 400,0 200,158"
                    fill="#85222B"
                    stroke="#C89D54"
                    strokeOpacity="0.7"
                    strokeWidth="1.2"
                  />
                  <polygon
                    points="22,8 378,8 200,142"
                    fill="none"
                    stroke="#E8D2A6"
                    strokeOpacity="0.35"
                    strokeWidth="0.8"
                  />
                </svg>
              </div>

              {/* 5. Embossed Antique-Gold Wax Seal (no CSS transition-transform fighting GSAP) */}
              <div
                aria-hidden="true"
                className="absolute left-1/2 top-[53%] -translate-x-1/2 -translate-y-1/2 z-40"
              >
                <span
                  ref={sealBurstRef}
                  className="pointer-events-none absolute inset-0 rounded-full border-2 border-gold-light opacity-0"
                />
                <div
                  ref={sealRef}
                  className="relative flex items-center justify-center w-16 h-16 sm:w-[78px] sm:h-[78px]"
                >
                  <span
                    ref={auraRef}
                    className="absolute inset-0 rounded-full border border-gold-light opacity-60"
                  />

                  <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-lg">
                    <defs>
                      <radialGradient id="wax-gold-v3" cx="38%" cy="32%" r="70%">
                        <stop offset="0%" stopColor="#F0DCB4" />
                        <stop offset="55%" stopColor="#C89D54" />
                        <stop offset="100%" stopColor="#8C6529" />
                      </radialGradient>
                    </defs>
                    <path
                      d="M50 4 C58 4, 62 9, 69 9 C76 9, 82 14, 86 20 C91 26, 94 33, 94 41 C94 48, 96 54, 92 61 C88 68, 86 76, 80 82 C74 88, 66 91, 58 93 C51 95, 44 95, 37 92 C29 89, 22 86, 16 79 C10 72, 7 64, 6 56 C5 48, 6 40, 10 33 C14 25, 19 18, 26 13 C33 8, 42 4, 50 4 Z"
                      fill="url(#wax-gold-v3)"
                      stroke="#785620"
                      strokeWidth="1.6"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r="33"
                      fill="#C0944C"
                      stroke="#F0DCB4"
                      strokeWidth="1.2"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r="27"
                      fill="none"
                      stroke="#6E161E"
                      strokeOpacity="0.5"
                      strokeWidth="0.9"
                    />
                  </svg>

                  <span className="absolute font-display text-xs sm:text-sm font-semibold tracking-wider text-maroon-deep">
                    {monogram}
                  </span>
                </div>
              </div>
            </div>

            {/* 2. Emerging Miniature Illuminated Jharokha Card (clean two-line footer, zero clipping) */}
            <div
              ref={cardRef}
              aria-hidden="true"
              className="absolute inset-x-4 top-3 bottom-3 bg-ivory paper-texture border border-maroon/75 flex flex-col items-center justify-center px-5 text-center shadow-2xl pointer-events-none overflow-hidden"
            >
              <div className="absolute inset-1.5 border border-gold/80 pointer-events-none" />
              <GaneshaCrestSVG className="w-7 h-7 sm:w-8 sm:h-8 mb-1 relative z-10" />
              <span className="type-eyebrow text-[8px] sm:text-[9px] text-gold-dark mb-0.5 relative z-10">
                Shubh Vivah
              </span>
              <p className="font-script text-3xl sm:text-4xl text-maroon leading-none mb-1.5 relative z-10 tracking-wide">
                {coupleNames}
              </p>
              <div className="w-16 h-px bg-gold/75 mb-1.5 relative z-10" />
              <span className="font-display text-[9px] sm:text-[10px] tracking-[0.18em] uppercase text-ink relative z-10">
                {displayDate}
              </span>
              {city && (
                <span className="font-serif italic text-xs text-burgundy mt-0.5 relative z-10">
                  {city}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Tap to Open Royal Cartouche CTA (pointer lock handled via wrapper, no CSS disabled opacity clash) */}
      <div
        ref={ctaRef}
        className={`mt-7 relative overflow-hidden ${isOpening ? 'pointer-events-none' : ''}`}
      >
        <RoyalScallopButton
          onClick={handleOpen}
          variant="ivory"
          className="relative overflow-hidden"
        >
          <span>{tapToOpenLabel}</span>
          <span
            ref={shimmerRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 w-10 bg-gold-light/35 -skew-x-12"
          />
        </RoyalScallopButton>
      </div>
    </div>
  );
}

export default EnvelopeAnimation;
