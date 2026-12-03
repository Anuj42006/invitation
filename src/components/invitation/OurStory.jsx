import React, { useState, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import weddingData from '../../data/weddingData';
import { gsap, ScrollTrigger } from '../../animations/gsapConfig';
import { ROYAL_EASE } from '../../animations/animationPresets';
import useGSAPAnimation from '../../hooks/useGSAPAnimation';
import SectionReveal from '../common/SectionReveal';
import OrnamentalDivider from '../common/OrnamentalDivider';
import {
  RoyalScallopButton,
  BotanicalTreeSVG,
  FloralVineSVG,
} from '../common/HeritageMotifs';
import TextReveal from '../animations/TextReveal';
import FloralAnimation from '../animations/FloralAnimation';

const POLAROID_TILTS = [-3, 1.2, 3.2];

/**
 * Our Story band with GSAP Polaroid fan-out animation on scroll,
 * gentle botanical sway, and expandable story chapters.
 */
export function OurStory() {
  const { storySection } = weddingData;
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const polaroidGroupRef = useRef(null);
  const [showChapters, setShowChapters] = useState(false);

  const milestones = storySection?.milestones || [];

  useGSAPAnimation(
    () => {
      if (polaroidGroupRef.current) {
        const cards = polaroidGroupRef.current.querySelectorAll('.story-polaroid');
        if (cards.length) {
          gsap.fromTo(
            cards,
            (i) => ({
              x: i === 0 ? 48 : i === 2 ? -48 : 0,
              y: 36,
              rotation: 0,
              scale: 0.9,
              opacity: 0,
            }),
            {
              x: 0,
              y: 0,
              rotation: (i) => POLAROID_TILTS[i % POLAROID_TILTS.length],
              scale: 1,
              opacity: 1,
              duration: 0.95,
              stagger: 0.11,
              ease: ROYAL_EASE,
              force3D: true,
              scrollTrigger: {
                trigger: polaroidGroupRef.current,
                start: 'top 84%',
                once: true,
              },
            }
          );
        }
      }
    },
    { scope: sectionRef, dependencies: [milestones.length] }
  );

  if (!storySection) return null;

  const { scriptAccent, title, intro } = storySection;

  return (
    <section
      ref={sectionRef}
      id="our-story"
      aria-label="Our Story"
      className="relative paper-texture py-14 sm:py-20 px-4 sm:px-8 overflow-hidden"
    >
      <div className="relative z-10 max-w-6xl mx-auto border border-maroon/65 bg-beige/55 px-5 py-10 sm:px-10 sm:py-14 shadow-[var(--shadow-editorial)] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-1.5 border border-gold/75"
        />

        <BotanicalTreeSVG className="hidden lg:block absolute bottom-1 left-2 w-40 h-40 opacity-90" />
        <FloralVineSVG flipped className="hidden lg:block absolute bottom-2 right-2 w-20 h-44 opacity-85" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <SectionReveal className="lg:col-span-5 flex flex-col items-center text-center px-2 lg:pl-14">
            <FloralAnimation
              variant="lotus"
              theme="maroon"
              opacity={0.9}
              className="w-16 h-9 mb-1"
            />
            <TextReveal as="h2" className="type-h1 text-maroon font-normal mb-1.5">
              {title}
            </TextReveal>
            <p className="font-serif italic text-lg text-burgundy mb-3">
              {scriptAccent}
            </p>
            <p className="text-ink-soft leading-relaxed max-w-md mb-6">
              {intro}
            </p>
            <RoyalScallopButton
              variant="maroon"
              onClick={() => {
                setShowChapters((prev) => !prev);
                window.setTimeout(() => ScrollTrigger.refresh(), 480);
              }}
            >
              {showChapters ? 'Hide Story Chapters' : 'Read Our Story'}
            </RoyalScallopButton>
          </SectionReveal>

          {/* Fanning Keepsake Polaroids */}
          <div
            ref={polaroidGroupRef}
            className="lg:col-span-7 flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-2 lg:gap-4 px-2 lg:pr-8"
          >
            {milestones.slice(0, 3).map((item, idx) => (
              <div
                key={item.id || idx}
                className="story-polaroid w-full max-w-[225px] sm:w-1/3"
              >
                <button
                  type="button"
                  onClick={() => {
                    setShowChapters(true);
                    window.setTimeout(() => ScrollTrigger.refresh(), 480);
                  }}
                  aria-label={`Read ${item.title}`}
                  className="relative group block w-full bg-ivory p-2.5 pb-6 border border-gold shadow-[0_14px_28px_-10px_rgba(54,22,23,0.35)] transition-transform duration-500 hover:scale-[1.05] hover:-translate-y-1.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -top-2 left-1/2 -translate-x-1/2 w-10 h-3 bg-gold/45 border border-gold-dark/40"
                  />
                  <div className="overflow-hidden bg-beige aspect-[4/5] border border-maroon/20">
                    <img
                      src={item.photo}
                      alt={item.photoAlt || item.title}
                      width={item.width || 800}
                      height={item.height || 1000}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <span className="mt-2.5 block font-serif italic text-sm text-maroon truncate">
                    {item.title}
                  </span>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Expandable Full Story Chapters */}
        <AnimatePresence initial={false}>
          {showChapters && (
            <motion.div
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
              transition={{ duration: prefersReducedMotion ? 0.2 : 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="mt-10 pt-8 border-t border-gold/60 grid grid-cols-1 md:grid-cols-3 gap-6">
                {milestones.map((item, index) => (
                  <article
                    key={item.id || index}
                    className="bg-ivory/95 border border-maroon/40 p-5 text-center flex flex-col items-center shadow-sm"
                  >
                    <span className="type-eyebrow text-[10px] text-gold-dark mb-1">
                      {item.chapter} &middot; {item.dateLabel}
                    </span>
                    <h3 className="type-h3 text-maroon mb-1">{item.title}</h3>
                    <p className="font-serif italic text-sm text-burgundy mb-3">
                      {item.location}
                    </p>
                    <OrnamentalDivider variant="minimal" theme="gold" maxWidth="110px" />
                    <p className="text-sm text-ink-soft leading-relaxed mt-3">
                      {item.description}
                    </p>
                  </article>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

export default OurStory;
