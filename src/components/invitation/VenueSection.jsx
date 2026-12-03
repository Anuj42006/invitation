import React from 'react';
import { MapPin } from 'lucide-react';
import weddingData from '../../data/weddingData';
import SectionReveal from '../common/SectionReveal';
import { RoyalScallopButton } from '../common/HeritageMotifs';
import TextReveal from '../animations/TextReveal';
import ImageReveal from '../animations/ImageReveal';

/**
 * Heritage Venue panel paired alongside Best Compliments in the scroll layout.
 */
export function VenueSection() {
  const { venueSection } = weddingData;
  if (!venueSection) return null;

  return (
    <section
      id="wedding-venue"
      aria-label="Our Venue"
      className="relative h-full bg-ivory/80 border border-maroon/65 p-5 sm:p-7 flex flex-col justify-center shadow-[var(--shadow-editorial)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-1.5 border border-gold/65"
      />

      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
        {/* Palace Photograph */}
        <div className="sm:col-span-6">
          <ImageReveal direction="bottom">
            <div className="bg-beige p-1.5 border border-gold/75 shadow-sm">
              <img
                src={venueSection.photo}
                alt={venueSection.photoAlt || venueSection.name}
                width={venueSection.width || 1000}
                height={venueSection.height || 700}
                loading="lazy"
                className="w-full aspect-[10/7] object-cover"
              />
            </div>
          </ImageReveal>
        </div>

        {/* Venue Copy & View on Map Button */}
        <SectionReveal className="sm:col-span-6 text-center sm:text-left flex flex-col items-center sm:items-start">
          <TextReveal as="h2" className="type-h2 text-maroon font-normal mb-1.5">
            Our Venue
          </TextReveal>

          <p className="font-serif text-lg text-ink font-semibold leading-snug mb-1">
            {venueSection.name}
          </p>

          <p className="inline-flex items-start gap-1.5 text-sm text-ink-soft mb-4">
            <MapPin className="w-4 h-4 text-maroon shrink-0 mt-0.5" strokeWidth={1.7} />
            <span>{venueSection.completeAddress}</span>
          </p>

          {venueSection.mapsUrl && (
            <RoyalScallopButton
              href={venueSection.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="maroon"
            >
              View on Map
            </RoyalScallopButton>
          )}
        </SectionReveal>
      </div>
    </section>
  );
}

export default VenueSection;
