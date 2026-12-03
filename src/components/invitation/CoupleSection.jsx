import React, { useRef } from 'react';
import weddingData from '../../data/weddingData';
import { gsap } from '../../animations/gsapConfig';
import useGSAPAnimation from '../../hooks/useGSAPAnimation';
import SectionReveal from '../common/SectionReveal';
import {
  JharokhaArchFrame,
  PeacockFloralSVG,
  FloralVineSVG,
} from '../common/HeritageMotifs';
import ImageReveal from '../animations/ImageReveal';
import ParallaxImage from '../animations/ParallaxImage';
import TextReveal from '../animations/TextReveal';
import FloralAnimation from '../animations/FloralAnimation';

/**
 * Meet the Couple band with swaying botanical & peacock corner illustrations
 * and twin cusped Jharokha portraits.
 */
export function CoupleSection() {
  const sectionRef = useRef(null);
  const { couple } = weddingData;
  const leftPerson =
    couple.displayOrder === 'groomFirst' ? couple.groom : couple.bride;
  const rightPerson =
    couple.displayOrder === 'groomFirst' ? couple.bride : couple.groom;

  useGSAPAnimation(
    () => {
      if (!sectionRef.current) return;
      const swayItems = sectionRef.current.querySelectorAll('.couple-sway');
      swayItems.forEach((node, idx) => {
        gsap.to(node, {
          rotation: idx % 2 === 0 ? 2 : -2,
          y: idx % 2 === 0 ? -3 : 3,
          duration: 3.6 + idx * 0.3,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          force3D: true,
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="meet-the-couple"
      aria-label="Meet the Couple"
      className="relative parchment-surface py-14 sm:py-20 px-4 sm:px-8 overflow-hidden"
    >
      <div className="relative z-10 max-w-6xl mx-auto border border-maroon/65 bg-ivory/75 px-5 py-10 sm:px-10 sm:py-12 shadow-[var(--shadow-editorial)] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-1.5 border border-gold/75"
        />

        {/* Swaying Botanical Vines & Corner Peacocks */}
        <FloralVineSVG className="couple-sway hidden md:block absolute top-2 left-2 w-16 h-36 opacity-85 origin-top" />
        <FloralVineSVG flipped className="couple-sway hidden md:block absolute top-2 right-2 w-16 h-36 opacity-85 origin-top" />
        <PeacockFloralSVG className="couple-sway hidden lg:block absolute bottom-1 left-2 w-40 h-40 opacity-95 origin-bottom-left" />
        <PeacockFloralSVG
          flipped
          className="couple-sway hidden lg:block absolute bottom-1 right-2 w-40 h-40 opacity-95 origin-bottom-right"
        />

        {/* Centered Section Header */}
        <div className="relative z-10 flex flex-col items-center text-center mb-9 sm:mb-11">
          <FloralAnimation
            variant="lotus"
            theme="maroon"
            opacity={0.9}
            className="w-16 h-9 mb-1"
          />
          <TextReveal as="h2" className="type-h1 text-maroon font-normal">
            Meet the Couple
          </TextReveal>
          <p className="font-serif italic text-lg text-ink-soft mt-1">
            Two souls, one beautiful journey
          </p>
        </div>

        {/* Symmetric Miniature Scroll Grid */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <SectionReveal
            direction="right"
            className="md:col-span-3 text-center md:text-right flex flex-col items-center md:items-end order-2 md:order-1"
          >
            <span className="type-eyebrow text-[10px] text-gold-dark mb-1">
              {leftPerson.roleLabel}
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl text-maroon font-normal mb-1.5">
              {leftPerson.firstName}
            </h3>
            <p className="font-serif text-base text-ink font-medium leading-snug mb-2 max-w-[230px]">
              {leftPerson.parentsLine}
            </p>
            <p className="text-sm text-ink-soft leading-relaxed max-w-[240px]">
              {leftPerson.bio}
            </p>
            <span className="mt-2 type-eyebrow text-[10px] text-burgundy">
              {leftPerson.hometown}
            </span>
          </SectionReveal>

          <div className="md:col-span-6 order-1 md:order-2 relative grid grid-cols-2 gap-4 sm:gap-7 items-end max-w-md mx-auto w-full">
            <ParallaxImage range={14}>
              <ImageReveal direction="bottom">
                <JharokhaArchFrame>
                  <img
                    src={leftPerson.photo}
                    alt={leftPerson.photoAlt}
                    width={896}
                    height={1200}
                    loading="lazy"
                    className="w-full aspect-[3/4] object-cover hover:scale-[1.04] transition-transform duration-700"
                  />
                </JharokhaArchFrame>
              </ImageReveal>
            </ParallaxImage>

            <ParallaxImage range={20}>
              <ImageReveal direction="bottom" delay={0.12}>
                <JharokhaArchFrame>
                  <img
                    src={rightPerson.photo}
                    alt={rightPerson.photoAlt}
                    width={896}
                    height={1200}
                    loading="lazy"
                    className="w-full aspect-[3/4] object-cover hover:scale-[1.04] transition-transform duration-700"
                  />
                </JharokhaArchFrame>
              </ImageReveal>
            </ParallaxImage>
          </div>

          <SectionReveal
            direction="left"
            delay={0.08}
            className="md:col-span-3 text-center md:text-left flex flex-col items-center md:items-start order-3"
          >
            <span className="type-eyebrow text-[10px] text-gold-dark mb-1">
              {rightPerson.roleLabel}
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl text-maroon font-normal mb-1.5">
              {rightPerson.firstName}
 