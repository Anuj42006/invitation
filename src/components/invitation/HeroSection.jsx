import React, { useRef } from 'react';
import weddingData from '../../data/weddingData';
import { gsap, prefersReducedMotion } from '../../animations/gsapConfig';
import { ROYAL_EASE } from '../../animations/animationPresets';
import { createSvgDrawTween } from '../../animations/scrollAnimations';
import useGSAPAnimation from '../../hooks/useGSAPAnimation';
import {
  GaneshaCrestSVG,
  PeacockFloralSVG,
  FloralVineSVG,
  RoyalScallopButton,
  JharokhaArchFrame,
} from '../common/HeritageMotifs';
import ImageReveal from '../animations/ImageReveal';
import ParallaxImage from '../animations/ParallaxImage';
import TextReveal from '../animations/TextReveal';
import FloatingPetals from '../animations/FloatingPetals';

/**
 * Illuminated Rajasthani Cusped-Arch Hero Banner with floating petals,
 * SVG-drawn Mughal arch, swaying botanicals, and Jharokha portrait cameos.
 */
export function HeroSection() {
  const sectionRef = useRef(null);
  const centerGroupRef = useRef(null);
  const archSvgRef = useRef(null);

  const { couple, wedding, invocation, cover } = weddingData;

  useGSAPAnimation(
    () => {
      if (archSvgRef.current) {
        createSvgDrawTween(archSvgRef.current, null, { duration: 1.4, stagger: 0.14 });
      }

      if (centerGroupRef.current) {
        const items = centerGroupRef.current.querySelectorAll('.hero-stagger');
        gsap.fromTo(
          items,
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            stagger: 0.085,
            delay: 0.12,
            ease: ROYAL_EASE,
            force3D: true,
            clearProps: 'transform',
          }
        );
      }
    },
    { scope: sectionRef }
  );

  const scrollToCouple = () => {
    const el = document.getElementById('meet-the-couple');
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Wedding Hero"
      className="relative w-full paper-texture overflow-hidden pt-6 pb-8 sm:pt-8 sm:pb-10 px-4 sm:px-8"
    >
      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="relative border-2 border-maroon/80 bg-ivory/80 px-4 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12 shadow-[var(--shadow-editorial)] overflow-hidden">
          <FloatingPetals maxCount={6} />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-1.5 border border-gold/80"
          />

          {/* Stationary Climbing Vines & Corner Peacocks */}
          <FloralVineSVG className="hidden md:block absolute top-2 left-3 w-20 h-44 opacity-85" />
          <FloralVineSVG flipped className="hidden md:block absolute top-2 right-3 w-20 h-44 opacity-85" />
          <PeacockFloralSVG className="hidden lg:block absolute bottom-1 left-2 w-40 h-40 opacity-90" />
          <PeacockFloralSVG
            flipped
            className="hidden lg:block absolute bottom-1 right-2 w-40 h-40 opacity-90"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
            {/* Left Cusped Jharokha Cameo */}
            <div className="order-2 lg:order-1 lg:col-span-3 flex justify-center">
              <ParallaxImage range={18} className="w-52 sm:w-60 lg:w-full max-w-[225px]">
                <ImageReveal trigger="mount" direction="bottom" duration={1.0}>
                  <JharokhaArchFrame>
                    <img
                      src={wedding.heroPhoto}
                      alt={wedding.heroPhotoAlt}
                      width={1200}
                      height={805}
                      loading="eager"
                      fetchPriority="high"
                      className="w-full aspect-[4/5] object-cover"
                    />
                  </JharokhaArchFrame>
                </ImageReveal>
              </ParallaxImage>
            </div>

            {/* Center Illuminated Cusped Arch Panel */}
            <div
              ref={centerGroupRef}
              className="order-1 lg:order-2 lg:col-span-6 relative flex flex-col items-center text-center px-5 py-9 sm:px-10 sm:py-11 bg-beige/40"
            >
              {/* True Multi-Cusped Mughal Arch SVG Border drawn via GSAP */}
              <svg
                ref={archSvgRef}
                viewBox="0 0 400 420"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 w-full h-full"
              >
                <path
                  d="M6 414 L6 122 C6 92, 28 74, 52 74 C60 48, 90 38, 114 44 C128 18, 168 12, 200 3 C232 12, 272 18, 286 44 C310 38, 340 48, 348 74 C372 74, 394 92, 394 122 L394 414 Z"
                  fill="none"
                  stroke="#6E161E"
                  strokeWidth="2.2"
                />
                <path
                  d="M12 408 L12 125 C12 99, 32 82, 55 82 C64 58, 92 48, 116 54 C131 28, 170 22, 200 13 C230 22, 269 28, 284 54 C308 48, 336 58, 345 82 C368 82, 388 99, 388 125 L388 408 Z"
                  fill="none"
                  stroke="#C89D54"
                  strokeWidth="1.2"
                />
              </svg>

              <div className="hero-stagger relative z-10 flex flex-col items-center mb-1.5">
                <GaneshaCrestSVG className="w-11 h-11 sm:w-12 sm:h-12 mb-1" />
                <p className="font-serif text-base sm:text-lg text-maroon font-medium">
                  {invocation.sanskrit}
                </p>
              </div>

              <p className="hero-stagger relative z-10 font-serif text-sm sm:text-base text-ink-soft mb-1">
                {cover.familyLine}
              </p>

              <h1 className="relative z-10 font-script text-5xl sm:text-6xl lg:text-[4.35rem] text-maroon leading-[1.08] my-1.5">
                <TextReveal as="span" trigger="mount" delay={0.14}>
                  {couple.displayOrder === 'groomFirst'
                    ? `${couple.groom.firstName} & ${couple.bride.firstName}`
                    : `${couple.bride.firstName} & ${couple.groom.firstName}`}
                </TextReveal>
              </h1>

              <p className="hero-stagger relative z-10 font-serif italic text-base sm:text-lg text-ink-soft mb-4">
                {cover.subheading} their royal wedding
              </p>

              <div className="hero-stagger relative z-10 inline-flex items-center gap-3 bg-maroon text-ivory border border-gold px-6 py-1.5 mb-3 shadow-sm">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-[2px] border border-gold/45"
                />
                <span className="h-1.5 w-1.5 rotate-45 bg-gold-light" aria-hidden="true" />
                <span className="font-display text-xs sm:text-sm tracking-[0.22em] uppercase relative z-10">
                  {wedding.displayDate}
                </span>
                <span className="h-1.5 w-1.5 rotate-45 bg-gold-light" aria-hidden="true" />
              </div>

              <p className="hero-stagger relative z-10 font-serif italic text-base text-burgundy max-w-sm mb-5">
                {wedding.tagline}
              </p>

              <div className="hero-stagger relative z-10">
                <RoyalScallopButton onClick={scrollToCouple} variant="maroon">
                  Explore Invitation
                </RoyalScallopButton>
              </div>
            </div>

            {/* Right Cusped Jharokha Cameo */}
            <div className="hidden lg:flex lg:order-3 lg:col-span-3 justify-center">
              <ParallaxImage range={24} className="w-full max-w-[225px]">
                <ImageReveal trigger="mount" direction="bottom" delay={0.12} duration={1.05}>
                  <JharokhaArchFrame>
                    <img
                      src={weddingData.gallerySection.items[0]?.photo || wedding.heroPhoto}
                      alt={
                        weddingData.gallerySection.items[0]?.photoAlt ||
                        wedding.heroPhotoAlt
                      }
                      width={800}
                      height={1060}
                      loading="eager"
                      className="w-full aspect-[4/5] object-cover"
                    />
                  </JharokhaArchFrame>
                </ImageReveal>
              </ParallaxImage>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
