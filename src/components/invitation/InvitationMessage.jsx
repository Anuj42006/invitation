import React, { useRef } from 'react';
import weddingData from '../../data/weddingData';
import { gsap } from '../../animations/gsapConfig';
import { ROYAL_EASE } from '../../animations/animationPresets';
import useGSAPAnimation from '../../hooks/useGSAPAnimation';
import {
  ScrollRollerBar,
  ScrollVerticalBorder,
  LotusVineOrnament,
} from '../common/RoyalScrollChrome';
import TextReveal from '../animations/TextReveal';

/**
 * Unrolling Deep-Maroon Royal Scroll section inspired by traditional Indian Farmans:
 * Top 3D velvet roller with turned gold finials, vertical floret side borders,
 * antique-gold typography, formal invitation copy, and central Lotus Vine ornament.
 */
export function InvitationMessage() {
  const sectionRef = useRef(null);
  const clothRef = useRef(null);
  const contentRef = useRef(null);

  const { invitationMessage, invocation, couple } = weddingData;

  useGSAPAnimation(
    () => {
      if (!clothRef.current) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
      });

      tl.fromTo(
        clothRef.current,
        { clipPath: 'inset(0% 0% 85% 0%)', opacity: 0.7 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          opacity: 1,
          duration: 1.05,
          ease: ROYAL_EASE,
          clearProps: 'clipPath',
        }
      );

      if (contentRef.current) {
        const items = contentRef.current.querySelectorAll('.scroll-stagger');
        tl.fromTo(
          items,
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            stagger: 0.08,
            ease: ROYAL_EASE,
            clearProps: 'transform',
          },
          0.25
        );
      }
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="invitation-message"
      aria-label="Formal Wedding Invitation Scroll"
      className="relative py-10 sm:py-14 px-4 sm:px-10 overflow-visible"
    >
      <div className="max-w-4xl mx-auto relative">
        {/* Top 3D Velvet-Maroon & Turned Gold Scroll Roller */}
        <ScrollRollerBar position="top" />

        {/* Unrolling Deep Maroon Scroll Cloth */}
        <div
          ref={clothRef}
          className="relative bg-maroon-deep text-ivory px-7 py-10 sm:px-16 sm:py-14 text-center shadow-[0_24px_50px_-16px_rgba(54,22,23,0.55)] overflow-hidden"
          style={{
            backgroundImage:
              'radial-gradient(circle at 50% 35%, rgba(133, 34, 43, 0.55), rgba(78, 13, 19, 0.96) 72%)',
          }}
        >
          {/* Left & Right Gold Floret Scroll Borders */}
          <ScrollVerticalBorder side="left" />
          <ScrollVerticalBorder side="right" />

          <div ref={contentRef} className="relative z-10 max-w-2xl mx-auto">
            <p className="scroll-stagger font-serif text-base sm:text-lg text-gold-light mb-2">
              {invocation.sanskrit}
            </p>

            <span className="scroll-stagger type-eyebrow text-[10px] text-gold/90 block mb-2">
              {invitationMessage.eyebrow}
            </span>

            <TextReveal
              as="h2"
              className="type-h1 text-gold-light font-normal mb-6"
            >
              {invitationMessage.heading}
            </TextReveal>

            {/* Couple Lineage Highlights (matching the classic royal scroll style) */}
            <div className="scroll-stagger grid grid-cols-1 sm:grid-cols-2 gap-6 border-y border-gold/35 py-6 mb-7">
              <div className="space-y-1">
                <p className="font-serif text-2xl sm:text-[1.65rem] text-gold-light">
                  {couple.bride.fullName}
                </p>
                <p className="font-serif italic text-sm text-ivory/85">
                  {couple.bride.parentsLine}
                </p>
                {couple.bride.grandparentsLine && (
                  <p className="font-serif text-xs text-gold-light/75">
                    {couple.bride.grandparentsLine}
                  </p>
                )}
              </div>

              <div className="space-y-1">
                <p className="font-serif text-2xl sm:text-[1.65rem] text-gold-light">
                  {couple.groom.fullName}
                </p>
                <p className="font-serif italic text-sm text-ivory/85">
                  {couple.groom.parentsLine}
                </p>
                {couple.groom.grandparentsLine && (
                  <p className="font-serif text-xs text-gold-light/75">
                    {couple.groom.grandparentsLine}
                  </p>
                )}
              </div>
            </div>

            {/* Formal Invitation Salutation & Copy */}
            <div className="scroll-stagger space-y-4">
              <p className="font-serif italic text-xl text-gold-light">
                {invitationMessage.salutation}
              </p>

              {invitationMessage.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-ivory/90 leading-relaxed sm:leading-loose text-sm sm:text-base"
                >
                  {paragraph}
                </p>
              ))}

              <p className="font-serif italic text-lg text-gold-light pt-1">
                {invitationMessage.closingLine}
              </p>
            </div>

            <p className="scroll-stagger font-serif text-base text-gold-light/95 whitespace-pre-line leading-relaxed mt-6">
              {invitationMessage.hostsSignature}
            </p>

            {/* Central Pink & Gold Lotus Vine Ornament */}
            <div className="scroll-stagger flex justify-center mt-8">
              <LotusVineOrnament className="w-64 sm:w-80 h-auto" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default InvitationMessage;
