import React, { useRef } from 'react';
import weddingData from '../../data/weddingData';
import useCountdown from '../../hooks/useCountdown';
import { formatInTimezone } from '../../utils/dateFormat';
import { gsap } from '../../animations/gsapConfig';
import { ROYAL_EASE } from '../../animations/animationPresets';
import useGSAPAnimation from '../../hooks/useGSAPAnimation';
import FloralDecoration from '../common/FloralDecoration';
import {
  PalaceSkylineSVG,
  ScallopedMedallionFrame,
} from '../common/HeritageMotifs';
import TextReveal from '../animations/TextReveal';
import OrnamentalDraw from '../animations/OrnamentalDraw';

function ScallopedCountdownPlaque({ value, label, index }) {
  const plaqueRef = useRef(null);
  const numRef = useRef(null);
  const prevValueRef = useRef(value);

  useGSAPAnimation(
    () => {
      if (plaqueRef.current) {
        gsap.fromTo(
          plaqueRef.current,
          { scale: 0.88, y: 18, opacity: 0 },
          {
            scale: 1,
            y: 0,
            opacity: 1,
            duration: 0.7,
            delay: index * 0.08,
            ease: ROYAL_EASE,
            force3D: true,
            clearProps: 'transform',
            scrollTrigger: {
              trigger: plaqueRef.current,
              start: 'top 90%',
              once: true,
            },
          }
        );
      }
    },
    { scope: plaqueRef, dependencies: [index] }
  );

  useGSAPAnimation(
    () => {
      if (prevValueRef.current !== value && numRef.current) {
        prevValueRef.current = value;
        gsap.fromTo(
          numRef.current,
          { yPercent: -55, opacity: 0.35 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.4,
            ease: 'power2.out',
            force3D: true,
            clearProps: 'transform',
          }
        );
      }
    },
    { scope: numRef, dependencies: [value] }
  );

  return (
    <div
      ref={plaqueRef}
      className="relative aspect-square max-w-[106px] w-full mx-auto flex flex-col items-center justify-center p-2"
    >
      <ScallopedMedallionFrame />
      <div className="relative z-10 royal-digit-window mb-0.5">
        <span
          ref={numRef}
          className="font-serif text-3xl sm:text-[2.1rem] font-normal text-ivory tabular-nums leading-none inline-block"
        >
          {value}
        </span>
      </div>
      <span className="relative z-10 font-serif italic text-xs sm:text-sm text-gold-light">
        {label}
      </span>
    </div>
  );
}

/**
 * Deep Crimson-Maroon Countdown panel featuring 8-lobed scalloped gold medallions,
 * rolling digits, and an SVG-drawn Rajasthani Palace Skyline silhouette.
 */
export function Countdown() {
  const { wedding, countdownSection } = weddingData;
  const { status, days, hours, minutes, seconds } = useCountdown(wedding.dateISO);
  const formatted = formatInTimezone(wedding.dateISO, wedding.timezone);

  const units = [
    { label: 'Days', value: String(days).padStart(2, '0') },
    { label: 'Hours', value: String(hours).padStart(2, '0') },
    { label: 'Minutes', value: String(minutes).padStart(2, '0') },
    { label: 'Seconds', value: String(seconds).padStart(2, '0') },
  ];

  return (
    <section
      id="countdown"
      aria-label="Countdown to Our Big Day"
      className="relative h-full royal-surface text-ivory border border-gold/80 p-5 sm:p-7 flex flex-col justify-between overflow-hidden shadow-[var(--shadow-editorial)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-1.5 border border-gold/45"
      />
      <FloralDecoration
        variant="corner"
        position="top-left"
        theme="gold"
        opacity={0.45}
        className="absolute top-1.5 left-1.5 w-16 h-16 sm:w-20 sm:h-20"
      />
      <FloralDecoration
        variant="corner"
        position="top-right"
        theme="gold"
        opacity={0.45}
        className="absolute top-1.5 right-1.5 w-16 h-16 sm:w-20 sm:h-20"
      />

      <div className="relative z-10 text-center pt-2">
        <TextReveal as="h2" className="type-h2 text-ivory font-normal mb-1">
          {status === 'expired'
            ? countdownSection.expiredTitle
            : 'Countdown to Our Big Day'}
        </TextReveal>
        {formatted.isValid && (
          <p className="font-serif italic text-sm sm:text-base text-gold-light/90">
            {formatted.shortDateText} &middot; {formatted.timeText} {wedding.timezoneLabel}
          </p>
        )}
      </div>

      {status === 'counting' && (
        <div
          role="timer"
          aria-live="polite"
          className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-3 my-6"
        >
          {units.map((unit, index) => (
            <ScallopedCountdownPlaque
              key={unit.label}
              value={unit.value}
              label={unit.label}
              index={index}
            />
          ))}
        </div>
      )}

      {status === 'expired' && (
        <p className="relative z-10 font-serif italic text-xl text-gold-light text-center my-8">
          {countdownSection.expiredMessage}
        </p>
      )}

      {status === 'invalid' && (
        <p className="relative z-10 font-serif italic text-base text-ivory/85 text-center my-8">
          {countdownSection.invalidMessage}
        </p>
      )}

      <OrnamentalDraw duration={1.6} stagger={0.04} className="relative z-10 -mx-2 -mb-2 pt-2">
        <PalaceSkylineSVG className="w-full h-16 sm:h-20" />
      </OrnamentalDraw>
    </section>
  );
}

export default Countdown;
