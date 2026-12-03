import React, { useState, useRef } from 'react';
import { Calendar, Clock, MapPin, ExternalLink } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import weddingData from '../../data/weddingData';
import { formatInTimezone } from '../../utils/dateFormat';
import { gsap } from '../../animations/gsapConfig';
import { ROYAL_EASE } from '../../animations/animationPresets';
import useGSAPAnimation from '../../hooks/useGSAPAnimation';
import { JharokhaArchFrame } from '../common/HeritageMotifs';
import TextReveal from '../animations/TextReveal';

function formatShortMonthDay(dateISO, timeZone) {
  const d = new Date(dateISO);
  if (Number.isNaN(d.getTime())) return '';
  try {
    return new Intl.DateTimeFormat('en-US', {
      timeZone,
      month: 'short',
      day: 'numeric',
    }).format(d);
  } catch {
    return '';
  }
}

/**
 * Wedding Celebrations panel with staggered wave arrival across 5 Jharokha arches
 * and an interactive ceremony detail drawer.
 */
export function EventsTimeline() {
  const { events = [], wedding } = weddingData;
  const prefersReducedMotion = useReducedMotion();
  const rowRef = useRef(null);
  const [selectedId, setSelectedId] = useState(events[0]?.id || null);

  useGSAPAnimation(
    () => {
      if (!rowRef.current) return;
      const cards = rowRef.current.querySelectorAll('.celebration-arch-btn');
      if (!cards.length) return;

      gsap.fromTo(
        cards,
        { y: 26, scale: 0.94, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: ROYAL_EASE,
          force3D: true,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: rowRef.current,
            start: 'top 86%',
            once: true,
          },
        }
      );
    },
    { scope: rowRef, dependencies: [events.length] }
  );

  if (!events || events.length === 0) return null;

  const activeEvent = events.find((ev) => ev.id === selectedId) || events[0];
  const activeFormatted = activeEvent
    ? formatInTimezone(activeEvent.dateISO, wedding.timezone)
    : { isValid: false };

  return (
    <section
      id="wedding-events"
      aria-label="Wedding Celebrations"
      className="relative h-full bg-ivory/80 border border-maroon/65 p-5 sm:p-7 flex flex-col justify-between shadow-[var(--shadow-editorial)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-1.5 border border-gold/65"
      />

      <div className="relative z-10 text-center mb-6">
        <TextReveal as="h2" className="type-h2 text-maroon font-normal">
          Wedding Celebrations
        </TextReveal>
        <p className="font-serif italic text-base sm:text-lg text-ink-soft mt-0.5">
          Join us for the festivities
        </p>
      </div>

      {/* Staggered Wave Row of 5 Jharokha Arch Ceremony Miniatures */}
      <div
        ref={rowRef}
        className="relative z-10 grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-3 mb-6"
      >
        {events.map((event, idx) => {
          const isSelected = activeEvent?.id === event.id;
          const shortDate =
            formatShortMonthDay(event.dateISO, wedding.timezone) || event.date;

          return (
            <button
              key={event.id || idx}
              type="button"
              onClick={() => setSelectedId(event.id)}
              aria-pressed={isSelected}
              className={`celebration-arch-btn group flex flex-col items-center text-center transition-transform duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                isSelected ? '-translate-y-1.5' : 'hover:-translate-y-1'
              }`}
            >
              <JharokhaArchFrame
                className={`w-full transition-shadow duration-300 ${
                  isSelected ? 'ring-2 ring-maroon border-maroon shadow-lg' : ''
                }`}
              >
                <img
                  src={event.photo}
                  alt={event.photoAlt || event.name}
                  width={event.width || 900}
                  height={event.height || 720}
                  loading="lazy"
                  className="w-full aspect-[4/5] object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </JharokhaArchFrame>

              <span
                className={`mt-2 font-serif font-semibold text-sm leading-tight ${
                  isSelected ? 'text-maroon underline decoration-gold underline-offset-4' : 'text-ink'
                }`}
              >
                {event.name}
              </span>
              <span className="font-display text-[10px] tracking-[0.12em] uppercase text-gold-dark mt-0.5">
                {shortDate}
              </span>
            </button>
          );
        })}
      </div>

      {activeEvent && (
        <AnimatePresence mode="wait">
          <motion.div
            key={activeEvent.id}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
            transition={{ duration: prefersReducedMotion ? 0.12 : 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 bg-beige/75 border border-gold/65 p-4 sm:p-5"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
              <h3 className="font-serif text-xl sm:text-2xl text-maroon font-medium">
                {activeEvent.name}
              </h3>
              {activeEvent.dressCode && (
                <span className="font-serif italic text-xs sm:text-sm text-burgundy">
                  Attire: {activeEvent.dressCode}
                </span>
              )}
            </div>

            <p className="text-sm text-ink-soft leading-relaxed mb-3">
              {activeEvent.description}
            </p>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-ink border-t border-gold/40 pt-3">
              {activeFormatted.isValid && (
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-maroon" strokeWidth={1.7} />
                  <span>{activeFormatted.shortDateText}</span>
                </span>
              )}
              {activeFormatted.isValid && (
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-maroon" strokeWidth={1.7} />
                  <span>
                    {activeFormatted.timeText} {wedding.timezoneLabel}
                  </span>
                </span>
              )}
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-maroon" strokeWidth={1.7} />
                <span>{activeEvent.venue}</span>
              </span>

              {activeEvent.mapUrl && (
                <a
                  href={activeEvent.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-auto inline-flex items-center gap-1 type-eyebrow text-[10px] text-maroon hover:text-burgundy border-b border-gold pb-0.5"
                >
                  <span>Directions</span>
                  <ExternalLink className="w-3 h-3" strokeWidth={1.7} />
                </a>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      )}
    </section>
  );
}

export default EventsTimeline;
