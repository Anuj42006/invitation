import React from 'react';
import { ArrowUp, RotateCcw } from 'lucide-react';
import weddingData from '../../data/weddingData';
import { prefersReducedMotion } from '../../animations/gsapConfig';
import { RoyalScallopButton, TapestryBorderBand } from '../common/HeritageMotifs';
import GoldParticles from '../animations/GoldParticles';
import FloatingPetals from '../animations/FloatingPetals';
import FloralAnimation from '../animations/FloralAnimation';
import TextReveal from '../animations/TextReveal';

/**
 * Crimson-Maroon Closing Banner matching the reference scroll finale:
 * Left "We Await Your Presence", Center "RSVP Now" ivory plaque,
 * Right Lotus + "Thank You!", framed by woven Rajasthani tapestry bands.
 */
export function ClosingSection({ onReplayIntro, onOpenDesignPreview }) {
  const { closingSection, couple, wedding, meta } = weddingData;
  if (!closingSection) return null;

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  };

  return (
    <footer
      id="closing"
      aria-label="Closing Invitation"
      className="relative royal-surface text-ivory overflow-hidden"
    >
      <TapestryBorderBand />

      <div className="relative py-12 sm:py-16 px-5 sm:px-10">
        <GoldParticles maxCount={8} />
        <FloatingPetals maxCount={5} />

        <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center text-center">
          {/* Left Presence Prompt */}
          <div className="md:col-span-4 md:text-left">
            <h2 className="font-serif text-2xl sm:text-3xl text-ivory font-normal">
              We Await Your Presence
            </h2>
            <p className="font-serif italic text-base text-gold-light/90 mt-1">
              With love, warmth &amp; family blessings
            </p>
          </div>

          {/* Center Ivory Scalloped CTA */}
          <div className="md:col-span-4 flex flex-col items-center justify-center">
            <RoyalScallopButton
              variant="ivory"
              onClick={() => scrollToSection('wedding-events')}
            >
              View Ceremonies
            </RoyalScallopButton>
            <p className="font-script text-3xl text-gold-light mt-4">
              {couple.displayOrder === 'groomFirst'
                ? `${couple.groom.firstName} & ${couple.bride.firstName}`
                : `${couple.bride.firstName} & ${couple.groom.firstName}`}
            </p>
            <p className="type-eyebrow text-[10px] text-gold/80 mt-0.5">
              {wedding.displayDate} &middot; {meta.hashtag}
            </p>
          </div>

          {/* Right Thank You + Utility Links */}
          <div className="md:col-span-4 md:text-right flex flex-col items-center md:items-end">
            <div className="inline-flex items-center gap-2.5 mb-1">
              <FloralAnimation
                variant="lotus"
                theme="gold"
                opacity={0.9}
                className="w-12 h-7"
              />
              <TextReveal as="span" className="font-serif text-2xl sm:text-3xl text-ivory">
                Thank You!
              </TextReveal>
            </div>
            <p className="font-serif italic text-base text-gold-light/90 mb-4">
              for being a part of our special day
            </p>

            <div className="flex flex-wrap items-center justify-center md:justify-end gap-3">
              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex items-center gap-1.5 border border-gold/55 px-3.5 py-1.5 text-ivory hover:bg-gold/15 transition-colors cursor-pointer"
              >
                <ArrowUp className="w-3 h-3 text-gold-light" strokeWidth={1.6} />
                <span className="type-eyebrow text-[9px]">Top</span>
              </button>
              {onReplayIntro && (
                <button
                  type="button"
                  onClick={onReplayIntro}
                  className="inline-flex items-center gap-1.5 border border-gold/55 px-3.5 py-1.5 text-gold-light hover:text-ivory transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" strokeWidth={1.6} />
                  <span className="type-eyebrow text-[9px]">Replay Cover</span>
                </button>
              )}
              {onOpenDesignPreview && (
                <button
                  type="button"
                  onClick={onOpenDesignPreview}
                  className="type-eyebrow text-[9px] text-gold-light/70 hover:text-ivory underline underline-offset-4 cursor-pointer"
                >
                  Tokens
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <TapestryBorderBand />
    </footer>
  );
}

export default ClosingSection;
