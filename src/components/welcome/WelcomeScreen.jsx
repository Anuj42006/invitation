import React, { useRef, useState } from 'react';
import weddingData from '../../data/weddingData';
import { gsap, prefersReducedMotion } from '../../animations/gsapConfig';
import { ROYAL_EASE } from '../../animations/animationPresets';
import useGSAPAnimation from '../../hooks/useGSAPAnimation';
import FloralDecoration from '../common/FloralDecoration';
import OrnamentalDivider from '../common/OrnamentalDivider';
import {
  GaneshaCrestSVG,
  TapestryBorderBand,
  FloralVineSVG,
  PalaceSkylineSVG,
} from '../common/HeritageMotifs';
import OrnamentalDraw from '../animations/OrnamentalDraw';
import GoldParticles from '../animations/GoldParticles';
import EnvelopeAnimation from './EnvelopeAnimation';

/**
 * Full-screen Illuminated Royal Cover / Welcome Experience.
 * Features a rotating antique-gold mandala halo, climbing floral vines,
 * palace skyline whisper, unified GSAP entrance, and collision-free 3D envelope reveal.
 */
export function WelcomeScreen({ onMidReveal, onComplete }) {
  const coverRef = useRef(null);
  const headerGroupRef = useRef(null);
  const mandalaRef = useRef(null);
  const archFrameRef = useRef(null);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const { invocation, cover, couple, wedding } = weddingData;
  const coupleNames =
    couple.displayOrder === 'groomFirst'
      ? `${couple.groom.firstName} & ${couple.bride.firstName}`
      : `${couple.bride.firstName} & ${couple.groom.firstName}`;

  useGSAPAnimation(
    () => {
      if (mandalaRef.current) {
        gsap.to(mandalaRef.current, {
          rotation: 360,
          duration: 72,
          repeat: -1,
          ease: 'none',
        });
      }

      if (archFrameRef.current) {
        gsap.fromTo(
          archFrameRef.current,
          { opacity: 0, scale: 0.97 },
          { opacity: 1, scale: 1, duration: 0.85, ease: ROYAL_EASE }
        );
      }

      if (headerGroupRef.current) {
        const items = headerGroupRef.current.querySelectorAll('.cover-stagger');
        gsap.fromTo(
          items,
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.72,
            stagger: 0.08,
            ease: ROYAL_EASE,
            clearProps: 'transform',
          }
        );
      }
    },
    { scope: coverRef }
  );

  const handleSkip = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    onMidReveal?.();

    if (prefersReducedMotion() || !coverRef.current) {
      onComplete?.();
      return;
    }

    gsap.to(coverRef.current, {
      opacity: 0,
      duration: 0.45,
      ease: 'power2.inOut',
      onComplete: () => onComplete?.(),
    });
  };

  return (
    <section
      ref={coverRef}
      aria-label="Wedding Invitation Cover"
      className={`fixed inset-0 z-50 flex flex-col justify-between royal-surface text-ivory min-h-[100dvh] overflow-y-auto overflow-x-hidden ${
        isTransitioning ? 'pointer-events-none' : ''
      }`}
    >
      <GoldParticles maxCount={10} />

      {/* Rotating Sacred Gold Mandala Halo behind Center Stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 flex items-center justify-center overflow-hidden z-0"
      >
        <svg
          ref={mandalaRef}
          viewBox="0 0 400 400"
          className="w-[520px] h-[520px] sm:w-[700px] sm:h-[700px] opacity-[0.14]"
          fill="none"
        >
          <circle cx="200" cy="200" r="188" stroke="#E8D2A6" strokeWidth="1" strokeDasharray="4 6" />
          <circle cx="200" cy="200" r="158" stroke="#C89D54" strokeWidth="1.2" />
          <circle cx="200" cy="200" r="120" stroke="#E8D2A6" strokeWidth="0.9" strokeDasharray="2 4" />
          <circle cx="200" cy="200" r="82" stroke="#C89D54" strokeWidth="1" />
          {Array.from({ length: 16 }).map((_, idx) => {
            const angle = (idx * 360) / 16;
            return (
              <g key={idx} transform={`rotate(${angle} 200 200)`}>
                <path
                  d="M200 18 C210 42, 210 64, 200 84 C190 64, 190 42, 200 18 Z"
                  stroke="#E8D2A6"
                  strokeWidth="0.9"
                />
                <circle cx="200" cy="14" r="2.2" fill="#C89D54" />
              </g>
            );
          })}
        </svg>
      </div>

      <TapestryBorderBand className="relative z-20 shrink-0" />

      {/* Outer double-gold ornamental border */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-3 inset-y-8 sm:inset-x-5 sm:inset-y-9 royal-frame z-10"
      />

      {/* Climbing Vines & Corner Florals */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-3 inset-y-8 sm:inset-x-5 sm:inset-y-9 z-10 overflow-hidden"
      >
        <FloralDecoration
          variant="corner"
          position="top-left"
          theme="gold"
          opacity={0.55}
          className="absolute w-24 h-24 sm:w-36 sm:h-36 md:w-40 md:h-40"
        />
        <FloralDecoration
          variant="corner"
          position="top-right"
          theme="gold"
          opacity={0.55}
          className="absolute w-24 h-24 sm:w-36 sm:h-36 md:w-40 md:h-40"
        />
        <FloralDecoration
          variant="corner"
          position="bottom-left"
          theme="gold"
          opacity={0.55}
          className="absolute w-24 h-24 sm:w-36 sm:h-36 md:w-40 md:h-40"
        />
        <FloralDecoration
          variant="corner"
          position="bottom-right"
          theme="gold"
          opacity={0.55}
          className="absolute w-24 h-24 sm:w-36 sm:h-36 md:w-40 md:h-40"
        />
        <FloralVineSVG className="hidden lg:block absolute bottom-4 left-4 w-24 h-52 opacity-55" />
        <FloralVineSVG flipped className="hidden lg:block absolute bottom-4 right-4 w-24 h-52 opacity-55" />
      </div>

      {/* Top Bar: Monogram & Skip Intro Control */}
      <div className="relative z-20 flex items-center justify-between max-w-5xl w-full mx-auto pt-3 px-5 sm:pt-4 sm:px-8">
        <span className="font-script text-2xl text-gold-light">
          {weddingData.meta.monogram}
        </span>
        <button
          type="button"
          onClick={handleSkip}
          disabled={isTransitioning}
          className="type-eyebrow text-[10px] sm:text-[11px] text-gold-light hover:text-ivory border-b border-gold/65 hover:border-ivory pb-0.5 transition-colors cursor-pointer disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          {cover.skipIntro}
        </button>
      </div>

      {/* Center Stage */}
      <div
        ref={archFrameRef}
        className="relative z-20 flex flex-col items-center justify-center text-center max-w-2xl w-full mx-auto my-auto py-4 px-5 sm:px-10"
      >
        <div ref={headerGroupRef} className="flex flex-col items-center mb-5 sm:mb-7">
          <div className="cover-stagger flex flex-col items-center mb-3">
            <div className="bg-ivory rounded-full p-1.5 border-2 border-gold mb-2 shadow-md">
              <GaneshaCrestSVG className="w-10 h-10 sm:w-11 sm:h-11" />
            </div>
            <p className="font-serif text-lg sm:text-xl tracking-wide text-gold-light">
              {invocation.sanskrit}
            </p>
            <p className="type-eyebrow text-[10px] sm:text-[11px] text-gold/90 mt-0.5">
              {invocation.transliteration}
            </p>
          </div>

          <p className="cover-stagger font-serif italic text-base sm:text-lg text-ivory/95 mb-1 max-w-md">
            {cover.familyLine}
          </p>

          <h1 className="cover-stagger type-h2 font-normal text-ivory tracking-wide mb-2">
            {cover.heading}
          </h1>

          <OrnamentalDraw trigger="mount" className="cover-stagger w-full max-w-[230px]">
            <OrnamentalDivider variant="crest" theme="gold" maxWidth="230px" />
          </OrnamentalDraw>
        </div>

        <EnvelopeAnimation
          coupleNames={coupleNames}
          monogram={cover.sealText}
          displayDate={wedding.displayDate}
          city={wedding.city}
          tapToOpenLabel={cover.tapToOpen}
          headerGroupRef={headerGroupRef}
          mandalaRef={mandalaRef}
          backdropRef={coverRef}
          onMidReveal={onMidReveal}
          onOpenStart={() => setIsTransitioning(true)}
          onOpenComplete={() => onComplete?.()}
        />
      </div>

      {/* Subtle Palace Skyline Whisper + Tapestry Band */}
      <div className="relative z-20 flex flex-col items-center">
        <PalaceSkylineSVG className="w-72 sm:w-96 h-10 opacity-45 -mb-1" />
        <p className="type-eyebrow text-[10px] text-gold-light/85 pb-2.5">
          {wedding.city} &middot; {wedding.displayDate}
        </p>
        <TapestryBorderBand />
      </div>
    </section>
  );
}

export default WelcomeScreen;
