import React from 'react';
import { Calendar, Clock, MapPin, ExternalLink } from 'lucide-react';
import { formatInTimezone } from '../../utils/dateFormat';
import SectionReveal from '../common/SectionReveal';
import OrnamentalDivider from '../common/OrnamentalDivider';
import ImageReveal from '../animations/ImageReveal';

/**
 * Ceremony-specific heritage SVG motifs & subtle accent styling
 * mapped uniformly without duplicating card layouts.
 */
const EVENT_MOTIFS = {
  mehendi: {
    label: 'Botanical Henna',
    accentBorder: 'border-gold/65',
    badgeBg: 'bg-beige',
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="w-5 h-5" fill="none" aria-hidden="true">
        <path
          d="M16 4 C22 10, 24 18, 16 27 C8 18, 10 10, 16 4 Z"
          stroke="#641D2D"
          strokeWidth="1.2"
        />
        <path d="M16 8 L16 25" stroke="#C5A46D" strokeWidth="1" />
        <circle cx="16" cy="14" r="2" fill="#C5A46D" />
      </svg>
    ),
  },
  haldi: {
    label: 'Sacred Sunburst',
    accentBorder: 'border-gold-dark/65',
    badgeBg: 'bg-ivory',
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="w-5 h-5" fill="none" aria-hidden="true">
        <circle cx="16" cy="16" r="5" stroke="#9D7D47" strokeWidth="1.3" />
        <circle cx="16" cy="16" r="2" fill="#C5A46D" />
        <path
          d="M16 4 V8 M16 24 V28 M4 16 H8 M24 16 H28 M7.5 7.5 L10.5 10.5 M21.5 21.5 L24.5 24.5 M24.5 7.5 L21.5 10.5 M10.5 21.5 L7.5 24.5"
          stroke="#C5A46D"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  sangeet: {
    label: 'Starlit Melody',
    accentBorder: 'border-burgundy/45',
    badgeBg: 'bg-beige',
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="w-5 h-5" fill="none" aria-hidden="true">
        <path
          d="M20 7 A9 9 0 1 0 25 22 A7 7 0 1 1 20 7 Z"
          stroke="#641D2D"
          strokeWidth="1.2"
        />
        <circle cx="21" cy="13" r="1.5" fill="#C5A46D" />
        <circle cx="15" cy="10" r="1" fill="#C5A46D" />
      </svg>
    ),
  },
  wedding: {
    label: 'Shubh Vivah',
    accentBorder: 'border-maroon/55',
    badgeBg: 'bg-ivory',
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="w-5 h-5" fill="none" aria-hidden="true">
        <path
          d="M16 5 L20 13 L16 21 L12 13 Z"
          stroke="#641D2D"
          strokeWidth="1.2"
        />
        <path
          d="M9 24 H23 M11 27 H21"
          stroke="#C5A46D"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <circle cx="16" cy="13" r="1.8" fill="#C5A46D" />
      </svg>
    ),
  },
  reception: {
    label: 'Royal Banquet',
    accentBorder: 'border-gold/70',
    badgeBg: 'bg-beige',
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="w-5 h-5" fill="none" aria-hidden="true">
        <path
          d="M16 5 C19 10, 19 15, 16 18 C13 15, 13 10, 16 5 Z"
          stroke="#9D7D47"
          strokeWidth="1.2"
        />
        <path
          d="M8 20 C12 24, 20 24, 24 20"
          stroke="#641D2D"
          strokeWidth="1.2"
        />
        <path d="M16 23 V28 M12 28 H20" stroke="#C5A46D" strokeWidth="1.2" />
      </svg>
    ),
  },
  default: {
    label: 'Ceremony',
    accentBorder: 'border-gold/55',
    badgeBg: 'bg-ivory',
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="w-5 h-5" fill="none" aria-hidden="true">
        <path d="M16 6 L24 16 L16 26 L8 16 Z" stroke="#C5A46D" strokeWidth="1.2" />
        <circle cx="16" cy="16" r="2" fill="#641D2D" />
      </svg>
    ),
  },
};

/**
 * Editorial wedding ceremony card rendered along the vertical timeline.
 * Alternates image and text columns on desktop; stacks cleanly on mobile.
 */
export function EventCard({ event, index, timeZone = 'Asia/Kolkata', timezoneLabel = '' }) {
  const isEven = index % 2 === 0;
  const motif = EVENT_MOTIFS[event.styleKey] || EVENT_MOTIFS[event.id] || EVENT_MOTIFS.default;
  const formatted = formatInTimezone(event.dateISO, timeZone);

  const dateDisplay = formatted.isValid ? formatted.dateText : event.date;
  const timeDisplay = formatted.isValid
    ? `${formatted.timeText}${timezoneLabel ? ` ${timezoneLabel}` : ''}`
    : event.time;

  return (
    <article className="relative pl-10 sm:pl-12 lg:pl-0">
      {/* Mobile & Tablet Timeline Node Marker */}
      <div
        aria-hidden="true"
        className="lg:hidden absolute left-0 top-6 w-6 h-6 rotate-45 border border-gold bg-ivory flex items-center justify-center z-10"
      >
        <span className="w-2 h-2 bg-maroon" />
      </div>

      {/* Desktop Center Timeline Node Marker */}
      <div
        aria-hidden="true"
        className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rotate-45 border border-gold bg-ivory items-center justify-center z-10 shadow-sm"
      >
        <span className="w-2.5 h-2.5 bg-maroon" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-14 items-center">
        {/* Photograph Column */}
        <div
          className={`lg:col-span-6 ${
            isEven ? 'lg:order-1 lg:pr-10' : 'lg:order-2 lg:pl-10'
          }`}
        >
          <ImageReveal direction="bottom">
            <div className="group relative bg-ivory p-2.5 border border-gold/55 shadow-[var(--shadow-editorial)]">
              <div className="relative overflow-hidden bg-beige">
                <img
                  src={event.photo}
                  alt={event.photoAlt || `${event.name} ceremony`}
                  width={event.width || 900}
                  height={event.height || 720}
                  loading="lazy"
                  sizes="(max-width: 1024px) 90vw, 42vw"
                  className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-2.5 border border-gold/35"
                />
              </div>
            </div>
          </ImageReveal>
        </div>

        {/* Ceremony Details Column */}
        <SectionReveal
          delay={0.14}
          direction={isEven ? 'left' : 'right'}
          className={`lg:col-span-6 ${
            isEven ? 'lg:order-2 lg:pl-10' : 'lg:order-1 lg:pr-10'
          }`}
        >
          <div
            className={`relative bg-ivory p-6 sm:p-8 border ${motif.accentBorder} shadow-[var(--shadow-editorial)]`}
          >
            {/* Inner editorial hairline */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-2 border border-gold/25"
            />

            <div className="relative z-10">
              {/* Event Motif Crest & Ceremony Index */}
              <div className="flex items-center justify-between gap-4 mb-4">
                <div className="inline-flex items-center gap-2.5">
                  <span
                    className={`w-9 h-9 border border-gold/50 flex items-center justify-center ${motif.badgeBg}`}
                  >
                    {motif.renderIcon()}
                  </span>
                  <span className="type-eyebrow text-[10px] text-gold-dark">
                    {motif.label}
                  </span>
                </div>
                <span className="font-serif italic text-base text-burgundy">
                  0{index + 1}
                </span>
              </div>

              <h3 className="type-h2 text-maroon font-normal mb-3">
                {event.name}
              </h3>

              <div className="w-full max-w-[140px] mb-4">
                <OrnamentalDivider variant="minimal" theme="gold" maxWidth="140px" />
              </div>

              {event.description && (
                <p className="text-ink-soft leading-relaxed mb-5">
                  {event.description}
                </p>
              )}

              {/* Date, Time & Venue Metadata */}
              <dl className="space-y-2.5 border-t border-gold/30 pt-4 text-sm">
                {dateDisplay && (
                  <div className="flex items-start gap-2.5 text-ink">
                    <Calendar
                      className="w-4 h-4 text-gold-dark shrink-0 mt-0.5"
                      strokeWidth={1.6}
                    />
                    <dd className="font-serif text-base text-maroon">{dateDisplay}</dd>
                  </div>
                )}

                {timeDisplay && (
                  <div className="flex items-start gap-2.5 text-ink">
                    <Clock
                      className="w-4 h-4 text-gold-dark shrink-0 mt-0.5"
                      strokeWidth={1.6}
                    />
                    <dd className="text-ink-soft">{timeDisplay}</dd>
                  </div>
                )}

                {event.venue && (
                  <div className="flex items-start gap-2.5 text-ink">
                    <MapPin
                      className="w-4 h-4 text-gold-dark shrink-0 mt-0.5"
                      strokeWidth={1.6}
                    />
                    <dd>
                      <span className="block font-medium text-ink">
                        {event.venue}
                      </span>
                      {event.venueDetail && (
                        <span className="block text-xs text-ink-soft">
                          {event.venueDetail}
                        </span>
                      )}
                    </dd>
                  </div>
                )}
              </dl>

              {/* Dress Code & Map Action */}
              {(event.dressCode || event.mapUrl) && (
                <div className="mt-5 pt-4 border-t border-gold/25 flex flex-wrap items-center justify-between gap-3">
                  {event.dressCode && (
                    <span className="font-serif italic text-sm text-burgundy">
                      Attire: {event.dressCode}
                    </span>
                  )}

                  {event.mapUrl && (
                    <a
                      href={event.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 type-eyebrow text-[10px] text-maroon hover:text-burgundy border-b border-gold/60 hover:border-maroon pb-0.5 transition-colors"
                    >
                      <span>View Location</span>
                      <ExternalLink className="w-3 h-3" strokeWidth={1.6} />
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </SectionReveal>
      </div>
    </article>
  );
}

export default EventCard;
