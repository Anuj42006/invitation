import React, { useState, useEffect, useCallback, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, Maximize2 } from 'lucide-react';
import weddingData from '../../data/weddingData';
import { gsap, Flip, ScrollTrigger } from '../../animations/gsapConfig';
import SectionHeading from '../common/SectionHeading';
import OrnamentalDivider from '../common/OrnamentalDivider';
import { JharokhaArchFrame } from '../common/HeritageMotifs';
import ImageReveal from '../animations/ImageReveal';
import ParallaxImage from '../animations/ParallaxImage';

const LAYOUT_STYLES = {
  'tall-arch': {
    colSpan: 'sm:col-span-1 lg:col-span-5',
    frameClass: 'rounded-t-[999px] overflow-hidden',
    innerFrameClass: 'rounded-t-[999px]',
    sizes: '(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 38vw',
    parallaxRange: 26,
  },
  wide: {
    colSpan: 'sm:col-span-2 lg:col-span-7 lg:mt-10',
    frameClass: 'overflow-hidden',
    innerFrameClass: '',
    sizes: '(max-width: 1024px) 92vw, 55vw',
    parallaxRange: 18,
  },
  square: {
    colSpan: 'sm:col-span-1 lg:col-span-4',
    frameClass: 'overflow-hidden',
    innerFrameClass: '',
    sizes: '(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 30vw',
    parallaxRange: 24,
  },
  portrait: {
    colSpan: 'sm:col-span-1 lg:col-span-4 lg:-mt-8',
    frameClass: 'overflow-hidden',
    innerFrameClass: '',
    sizes: '(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 30vw',
    parallaxRange: 30,
  },
};

/**
 * Asymmetric editorial photo gallery with GSAP mask reveals, parallax depth,
 * Flip layout filtering, and Framer Motion Lightbox.
 */
export function PhotoGallery({ onLightboxChange }) {
  const { gallerySection } = weddingData;
  const prefersReducedMotion = useReducedMotion();
  const gridRef = useRef(null);

  const [activeFilter, setActiveFilter] = useState('all'); // 'all' | 'portraits' | 'moments'
  const [activeIndex, setActiveIndex] = useState(null);

  const allItems = gallerySection?.items || [];
  const items =
    activeFilter === 'all'
      ? allItems
      : activeFilter === 'portraits'
      ? allItems.filter((it) => it.layout === 'tall-arch' || it.layout === 'portrait')
      : allItems.filter((it) => it.layout === 'wide' || it.layout === 'square');

  const total = items.length;
  const isOpen = activeIndex !== null && Boolean(items[activeIndex]);

  const handleFilterChange = (nextFilter) => {
    if (nextFilter === activeFilter) return;
    if (gridRef.current && !prefersReducedMotion) {
      const state = Flip.getState(gridRef.current.querySelectorAll('.gallery-flip-item'));
      setActiveFilter(nextFilter);
      requestAnimationFrame(() => {
        Flip.from(state, {
          duration: 0.55,
          ease: 'power2.inOut',
          stagger: 0.04,
          absolute: false,
          onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.45 }),
          onComplete: () => ScrollTrigger.refresh(),
        });
      });
    } else {
      setActiveFilter(nextFilter);
      window.setTimeout(() => ScrollTrigger.refresh(), 60);
    }
  };

  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % total));
  }, [total]);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? 0 : (prev - 1 + total) % total));
  }, [total]);

  useEffect(() => {
    onLightboxChange?.(isOpen);
  }, [isOpen, onLightboxChange]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') showNext();
      if (e.key === 'ArrowLeft') showPrev();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, closeLightbox, showNext, showPrev]);

  if (!gallerySection || allItems.length === 0) return null;

  const activeItem = isOpen ? items[activeIndex] : null;

  return (
    <section
      id="photo-gallery"
      aria-label="Photo Gallery"
      className="relative paper-texture py-14 sm:py-20 px-4 sm:px-8 overflow-hidden"
    >
      <div className="relative max-w-6xl mx-auto border border-maroon/65 bg-beige/40 px-5 py-10 sm:px-10 sm:py-14 shadow-[var(--shadow-editorial)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-1.5 border border-gold/75"
        />
        <div className="relative z-10">
          <SectionHeading
            eyebrow={gallerySection.eyebrow}
            scriptAccent={gallerySection.scriptAccent}
            title={gallerySection.title}
            subtitle={gallerySection.subtitle}
            dividerVariant="crest"
            className="mb-10 sm:mb-12"
          />

        {/* Editorial Filter Tabs powered by GSAP Flip */}
        <div
          role="tablist"
          aria-label="Gallery view filter"
          className="flex items-center justify-center gap-3 sm:gap-5 mb-12 sm:mb-16"
        >
          {[
            { id: 'all', label: 'All Frames' },
            { id: 'portraits', label: 'Portraits' },
            { id: 'moments', label: 'Moments' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeFilter === tab.id}
              onClick={() => handleFilterChange(tab.id)}
              className={`type-eyebrow text-[10px] px-4 py-2 border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                activeFilter === tab.id
                  ? 'bg-maroon text-ivory border-maroon'
                  : 'bg-ivory text-maroon border-gold/50 hover:border-maroon'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Asymmetric Editorial Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-7 sm:gap-9 items-start"
        >
          {items.map((item, idx) => {
            const styleCfg = LAYOUT_STYLES[item.layout] || LAYOUT_STYLES.portrait;
            const isArch = item.layout === 'tall-arch';

            return (
              <div
                key={item.id || idx}
                className={`gallery-flip-item ${styleCfg.colSpan}`}
              >
                <ParallaxImage range={styleCfg.parallaxRange}>
                  <figure className="group flex flex-col">
                    <ImageReveal direction="bottom">
                      <button
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`Open photo ${idx + 1}${item.caption ? `: ${item.caption}` : ''}`}
                        className="relative block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                      >
                        {isArch ? (
                          <JharokhaArchFrame className="w-full">
                            <img
                              src={item.photo}
                              alt={item.photoAlt || item.caption || `Gallery frame ${idx + 1}`}
                              width={item.width || 800}
                              height={item.height || 1000}
                              loading="lazy"
                              sizes={styleCfg.sizes}
                              className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                            />
                            <span
                              aria-hidden="true"
                              className="absolute bottom-3 right-3 inline-flex items-center justify-center w-8 h-8 bg-ivory/95 border border-gold text-maroon opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                            >
                              <Maximize2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                            </span>
                          </JharokhaArchFrame>
                        ) : (
                          <div className="relative bg-ivory border border-maroon/65 p-2 sm:p-2.5 shadow-[var(--shadow-editorial)]">
                            <div className="relative overflow-hidden bg-beige">
                              <img
                                src={item.photo}
                                alt={item.photoAlt || item.caption || `Gallery frame ${idx + 1}`}
                                width={item.width || 800}
                                height={item.height || 1000}
                                loading="lazy"
                                sizes={styleCfg.sizes}
                                className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                              />
                              <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-2 border border-gold/55"
                              />
                              <span
                                aria-hidden="true"
                                className="absolute bottom-3 right-3 inline-flex items-center justify-center w-8 h-8 bg-ivory/95 border border-gold text-maroon opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                              >
                                <Maximize2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                              </span>
                            </div>
                          </div>
                        )}
                      </button>
                    </ImageReveal>

                    {(item.caption || item.location) && (
                      <figcaption className="mt-3 flex items-baseline justify-between gap-4 px-1">
                        {item.caption && (
                          <span className="font-serif italic text-base text-maroon">
                            {item.caption}
                          </span>
                        )}
                        {item.location && (
                          <span className="type-eyebrow text-[10px] text-gold-dark shrink-0">
                            {item.location}
                          </span>
                        )}
                      </figcaption>
                    )}
                  </figure>
                </ParallaxImage>
              </div>
            );
          })}
        </div>
        </div>
      </div>

      {/* Lightbox Modal (Framer Motion AnimatePresence) */}
      <AnimatePresence>
        {isOpen && activeItem && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.caption || 'Expanded gallery photograph'}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.15 : 0.3 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 bg-maroon-deep/95 flex flex-col justify-between p-4 sm:p-8"
          >
            <div
              className="flex items-center justify-between max-w-6xl w-full mx-auto text-ivory"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="type-eyebrow text-[11px] text-gold-light">
                {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close gallery lightbox"
                className="inline-flex items-center gap-2 border border-gold/55 px-3 py-1.5 text-ivory hover:bg-gold/15 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <span className="type-eyebrow text-[10px] hidden sm:inline">Close</span>
                <X className="w-4 h-4" strokeWidth={1.6} />
              </button>
            </div>

            <div
              className="relative flex-1 flex items-center justify-center max-w-5xl w-full mx-auto my-4"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous photograph"
                className="absolute left-0 sm:-left-4 z-10 w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center bg-maroon/90 border border-gold/60 text-ivory hover:bg-gold hover:text-maroon-deep transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <ChevronLeft className="w-5 h-5" strokeWidth={1.6} />
              </button>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeItem.id || activeIndex}
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                  transition={{ duration: prefersReducedMotion ? 0.15 : 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="max-h-[72vh] flex flex-col items-center px-12 sm:px-16"
                >
                  <div className="bg-ivory p-2 sm:p-3 border border-gold/75 shadow-2xl">
                    <img
                      src={activeItem.photo}
                      alt={activeItem.photoAlt || activeItem.caption || 'Expanded wedding photograph'}
                      width={activeItem.width || 800}
                      height={activeItem.height || 1000}
                      className="max-h-[64vh] w-auto object-contain"
                    />
                  </div>
                </motion.div>
              </AnimatePresence>

              <button
                type="button"
                onClick={showNext}
                aria-label="Next photograph"
                className="absolute right-0 sm:-right-4 z-10 w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center bg-maroon/90 border border-gold/60 text-ivory hover:bg-gold hover:text-maroon-deep transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <ChevronRight className="w-5 h-5" strokeWidth={1.6} />
              </button>
            </div>

            <div
              className="max-w-xl w-full mx-auto text-center text-ivory pb-2"
              onClick={(e) => e.stopPropagation()}
            >
              {activeItem.caption && (
                <p className="font-serif italic text-lg sm:text-xl text-ivory mb-2">
                  {activeItem.caption}
                </p>
              )}
              {activeItem.location && (
                <p className="type-eyebrow text-[10px] text-gold-light mb-3">
                  {activeItem.location}
                </p>
              )}
              <OrnamentalDivider variant="minimal" theme="gold" maxWidth="140px" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default PhotoGallery;
