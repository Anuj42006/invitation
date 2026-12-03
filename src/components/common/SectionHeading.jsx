import React from 'react';
import OrnamentalDivider from './OrnamentalDivider';
import TextReveal from '../animations/TextReveal';
import OrnamentalDraw from '../animations/OrnamentalDraw';

/**
 * Editorial section heading with GSAP split-text title,
 * SVG stroke-drawn ornamental divider, and subtitle.
 */
export function SectionHeading({
  eyebrow,
  title,
  scriptAccent,
  subtitle,
  align = 'center',
  theme = 'light',
  dividerVariant = 'mandala',
  className = '',
}) {
  const isDark = theme === 'dark';
  const alignClasses =
    align === 'left'
      ? 'text-left items-start'
      : 'text-center items-center mx-auto';

  const eyebrowColor = isDark ? 'text-gold-light' : 'text-gold-dark';
  const titleColor = isDark ? 'text-ivory' : 'text-maroon';
  const subtitleColor = isDark ? 'text-ivory/80' : 'text-ink-soft';
  const dividerTheme = isDark ? 'ivory' : 'gold';

  return (
    <div className={`flex flex-col max-w-2xl ${alignClasses} ${className}`}>
      {eyebrow && (
        <span className={`type-eyebrow mb-3 block ${eyebrowColor}`}>
          {eyebrow}
        </span>
      )}

      {scriptAccent && (
        <span
          className={`font-script text-3xl sm:text-4xl mb-1 block ${
            isDark ? 'text-gold' : 'text-burgundy'
          }`}
        >
          {scriptAccent}
        </span>
      )}

      <TextReveal
        as="h2"
        className={`type-h1 font-normal tracking-tight ${titleColor}`}
      >
        {title}
      </TextReveal>

      {dividerVariant && (
        <OrnamentalDraw
          className={`mt-5 mb-5 w-full ${align === 'left' ? 'max-w-[220px]' : ''}`}
        >
          <OrnamentalDivider
            variant={dividerVariant}
            theme={dividerTheme}
            maxWidth={align === 'left' ? '220px' : '280px'}
          />
        </OrnamentalDraw>
      )}

      {subtitle && (
        <p
          className={`font-serif italic text-lg sm:text-xl leading-relaxed ${subtitleColor}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

export default SectionHeading;
