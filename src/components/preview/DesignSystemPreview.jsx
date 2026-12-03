import React from 'react';
import SectionHeading from '../common/SectionHeading';
import OrnamentalDivider from '../common/OrnamentalDivider';
import FloralDecoration from '../common/FloralDecoration';
import SectionReveal from '../common/SectionReveal';

const COLOR_TOKENS = [
  { name: 'Deep Maroon', token: '--color-maroon', hex: '#641D2D', textClass: 'text-ivory' },
  { name: 'Burgundy', token: '--color-burgundy', hex: '#7A263A', textClass: 'text-ivory' },
  { name: 'Antique Gold', token: '--color-gold', hex: '#C5A46D', textClass: 'text-maroon-deep' },
  { name: 'Ivory', token: '--color-ivory', hex: '#FFF9EF', textClass: 'text-maroon' },
  { name: 'Soft Beige', token: '--color-beige', hex: '#F3EBDD', textClass: 'text-maroon' },
];

/**
 * Temporary design-system demonstration page showcasing typography,
 * royal palette, CSS tokens, and reusable ornamental components.
 */
export function DesignSystemPreview({ onReturnToInvite }) {
  return (
    <div className="min-h-screen paper-texture text-ink py-16 px-5 sm:px-10">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gold/40 pb-6 mb-14">
          <div>
            <span className="type-eyebrow text-gold-dark block mb-1">
              Design System Foundation
            </span>
            <h1 className="type-h2 text-maroon">Royal Indian Wedding Aesthetic</h1>
          </div>
          {onReturnToInvite && (
            <button
              type="button"
              onClick={onReturnToInvite}
              className="type-eyebrow text-xs px-5 py-2.5 border border-maroon text-maroon hover:bg-maroon hover:text-ivory transition-colors cursor-pointer"
            >
              View Live Invitation
            </button>
          )}
        </div>

        {/* Color Palette */}
        <section className="mb-16">
          <SectionHeading
            eyebrow="01 · Palette"
            title="Royal Color System"
            subtitle="Deep maroon, heritage burgundy, antique gold, ivory paper, and warm parchment."
            align="left"
            dividerVariant="diamond"
          />
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 mt-8">
            {COLOR_TOKENS.map((swatch) => (
              <div
                key={swatch.hex}
                className="border border-gold/45 bg-ivory p-3 flex flex-col"
              >
                <div
                  className={`h-24 w-full flex items-end p-2.5 border border-gold/25 ${swatch.textClass}`}
                  style={{ backgroundColor: swatch.hex }}
                >
                  <span className="font-mono text-xs">{swatch.hex}</span>
                </div>
                <p className="font-serif text-lg text-maroon mt-3">{swatch.name}</p>
                <span className="font-mono text-[11px] text-ink-soft">{swatch.token}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Typography Scale */}
        <section className="mb-16 royal-frame bg-ivory p-8 sm:p-12">
          <SectionHeading
            eyebrow="02 · Typography"
            title="Editorial Type Hierarchy"
            align="left"
            dividerVariant="minimal"
          />
          <div className="space-y-7 mt-8">
            <div className="border-b border-gold/25 pb-5">
              <span className="type-eyebrow text-gold-dark block mb-2">
                Great Vibes · Decorative Script
              </span>
              <p className="type-script-xl text-maroon">madhvi &amp; vaibhav</p>
            </div>
            <div className="border-b border-gold/25 pb-5">
              <span className="type-eyebrow text-gold-dark block mb-2">
                Cormorant Garamond · Editorial Serif Hero
              </span>
              <p className="type-hero text-maroon">Shubh Vivah Ceremony</p>
            </div>
            <div className="border-b border-gold/25 pb-5">
              <span className="type-eyebrow text-gold-dark block mb-2">
                Cinzel · Ceremonial Display Label
              </span>
              <p className="font-display tracking-[0.22em] text-lg uppercase text-burgundy">
                Eighteenth December Two Thousand Twenty-Six
              </p>
            </div>
            <div>
              <span className="type-eyebrow text-gold-dark block mb-2">
                Lato · Body Copy
              </span>
              <p className="max-w-2xl text-ink-soft leading-relaxed">
                With immense joy in our hearts and the cherished blessings of our elders,
                we invite you to celebrate three days of timeless rituals, music, and warm
                hospitality in Udaipur.
              </p>
            </div>
          </div>
        </section>

        {/* Reusable Components */}
        <section className="space-y-10">
          <SectionHeading
            eyebrow="03 · Components"
            title="Ornaments & Scroll Reveals"
            scriptAccent="Crafted Filigree"
          />
          <SectionReveal className="parchment-surface border border-gold/45 p-8 sm:p-12 relative overflow-hidden">
            <FloralDecoration
              variant="corner"
              position="top-left"
              theme="maroon"
              opacity={0.3}
              className="absolute w-24 h-24"
            />
            <FloralDecoration
              variant="corner"
              position="bottom-right"
              theme="maroon"
              opacity={0.3}
              className="absolute w-24 h-24"
            />
            <div className="flex flex-col items-center gap-7 py-4">
              <OrnamentalDivider variant="mandala" theme="gold" />
              <OrnamentalDivider variant="crest" theme="maroon" />
              <OrnamentalDivider variant="diamond" theme="gold" />
              <div className="flex items-center gap-8 pt-2">
                <FloralDecoration variant="lotus" theme="maroon" opacity={0.7} className="w-24 h-12" />
                <FloralDecoration variant="sprig" theme="gold" opacity={0.85} className="w-32 h-10" />
              </div>
            </div>
          </SectionReveal>
        </section>
      </div>
    </div>
  );
}

export default DesignSystemPreview;
