import React, { useRef } from 'react';
import weddingData from '../../data/weddingData';
import { gsap } from '../../animations/gsapConfig';
import { ROYAL_EASE } from '../../animations/animationPresets';
import useGSAPAnimation from '../../hooks/useGSAPAnimation';
import SectionReveal from '../common/SectionReveal';
import { RoyalElephantSVG } from '../common/HeritageMotifs';
import TextReveal from '../animations/TextReveal';
import FloralAnimation from '../animations/FloralAnimation';

/**
 * With Best Compliments panel displaying both families and an animated
 * ceremonial Royal Elephant arrival.
 */
export function FamilySection() {
  const { familySection } = weddingData;
  const elephantRef = useRef(null);

  useGSAPAnimation(
    () => {
      if (!elephantRef.current) return;
      gsap.fromTo(
        elephantRef.current,
        { x: 30, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.95,
          ease: ROYAL_EASE,
          force3D: true,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: elephantRef.current,
            start: 'top 90%',
            once: true,
          },
        }
      );
    },
    { scope: elephantRef }
  );

  if (!familySection) return null;

  return (
    <section
      id="family-blessings"
      aria-label="With Best Compliments"
      className="relative h-full bg-ivory/80 border border-maroon/65 p-5 sm:p-7 flex flex-col justify-between overflow-hidden shadow-[var(--shadow-editorial)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-1.5 border border-gold/65"
      />

      <div
        ref={elephantRef}
        className="hidden sm:block absolute bottom-2 right-2 w-32 h-24 md:w-36 md:h-28"
      >
        <RoyalElephantSVG className="w-full h-full opacity-95" />
      </div>

      <SectionReveal className="relative z-10 flex flex-col items-center text-center sm:items-start sm:text-left sm:pr-28">
        <FloralAnimation
          variant="lotus"
          theme="maroon"
          opacity={0.85}
          className="w-14 h-8 mb-1"
        />
        <TextReveal as="h2" className="type-h2 text-maroon font-normal mb-2">
          With Best Compliments
        </TextReveal>

        <p className="font-serif text-lg text-ink font-medium mb-1">
          {familySection.brideFamily?.heading} &amp; {familySection.groomFamily?.heading}
        </p>

        <p className="text-sm text-ink-soft leading-relaxed mb-3">
          {familySection.brideFamily?.hosts} &middot; {familySection.groomFamily?.hosts}
        </p>

        {familySection.coupleNote && (
          <p className="font-serif italic text-base text-burgundy leading-relaxed">
            &ldquo;{familySection.coupleNote}&rdquo;
          </p>
        )}
      </SectionReveal>

      <div className="sm:hidden flex justify-end mt-4">
        <RoyalElephantSVG className="w-28 h-22" />
      </div>
    </section>
  );
}

export default FamilySection;
