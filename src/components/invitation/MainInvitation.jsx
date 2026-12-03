import React, { useState, useEffect } from 'react';
import { RotateCcw } from 'lucide-react';
import weddingData from '../../data/weddingData';
import { ScrollTrigger } from '../../animations/gsapConfig';
import useLenis from '../../hooks/useLenis';
import ScrollProgress from '../animations/ScrollProgress';
import { TapestryBorderBand } from '../common/HeritageMotifs';
import {
  ScrollRollerBar,
  ScrollVerticalBorder,
} from '../common/RoyalScrollChrome';
import FloralDecoration from '../common/FloralDecoration';
import HeroSection from './HeroSection';
import InvitationMessage from './InvitationMessage';
import CoupleSection from './CoupleSection';
import OurStory from './OurStory';
import PhotoGallery from './PhotoGallery';
import Countdown from './Countdown';
import EventsTimeline from './EventsTimeline';
import VenueSection from './VenueSection';
import FamilySection from './FamilySection';
import ClosingSection from './ClosingSection';
import MusicPlayer from './MusicPlayer';

const NAV_LINKS = [
  { href: '#our-story', label: 'Our Story' },
  { href: '#wedding-events', label: 'Events' },
  { href: '#wedding-venue', label: 'Venue' },
  { href: '#photo-gallery', label: 'Gallery' },
];

/**
 * Main Wedding Invitation illuminated scroll container.
 * Suspends the entire royal scroll over a subtle cream damask wallpaper backdrop,
 * capped top and bottom by 3D scroll rollers and bordered down both sides by gold florets.
 */
export function MainInvitation({ onReplayIntro, onOpenDesignPreview }) {
  const { meta } = weddingData;
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const lenisRef = useLenis({ enabled: true, paused: isLightboxOpen });

  useEffect(() => {
    const refreshId = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 350);
    return () => window.clearTimeout(refreshId);
  }, []);

  const handleAnchorClick = (e, href) => {
    if (!href.startsWith('#')) return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target);
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <main className="relative min-h-screen damask-backdrop text-ink overflow-x-hidden">
      <ScrollProgress />

      {/* Top Parchment Navigation Bar */}
      <header className="fixed top-0 inset-x-0 z-30 bg-ivory/95 border-b border-maroon/35 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-2.5 flex items-center justify-between gap-3">
          <a
            href="#top"
            onClick={(e) => handleAnchorClick(e, '#top')}
            className="inline-flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            aria-label="Return to top of invitation"
          >
            <FloralDecoration
              variant="lotus"
              theme="maroon"
              opacity={0.9}
              className="w-10 h-6"
            />
            <span className="font-script text-xl text-maroon leading-none">
              {meta.monogram}
            </span>
          </a>

          <nav
            aria-label="Invitation Sections"
            className="flex items-center gap-3 sm:gap-5"
          >
            <div className="hidden md:flex items-center gap-5">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleAnchorClick(e, item.href)}
                  className="font-serif font-medium text-sm text-ink hover:text-maroon transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  {item.label}
                </a>
              ))}
            </div>

            {onReplayIntro && (
              <button
                type="button"
                onClick={onReplayIntro}
                className="inline-flex items-center gap-1 border border-maroon/40 px-2.5 py-1 text-maroon hover:bg-maroon hover:text-ivory transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                title="Replay Envelope Opening"
              >
                <RotateCcw className="w-3 h-3" strokeWidth={1.6} />
                <span className="type-eyebrow text-[9px] hidden sm:inline">
                  Cover
                </span>
              </button>
            )}

            <MusicPlayer inline />
          </nav>
        </div>
      </header>

      {/* Central Royal Scroll Column suspended over Cream Damask Wallpaper */}
      <div className="max-w-[78rem] mx-auto px-2.5 sm:px-6 lg:px-10 pt-16 sm:pt-20 pb-10 sm:pb-14">
        <ScrollRollerBar position="top" />

        <div className="relative paper-texture shadow-[0_28px_70px_-18px_rgba(54,22,23,0.42)] px-3.5 sm:px-5">
          {/* Continuous Vertical Gold Floret Side Borders */}
          <ScrollVerticalBorder side="left" />
          <ScrollVerticalBorder side="right" />

          <div id="top">
            <HeroSection />
          </div>

          <TapestryBorderBand />

          <CoupleSection />

          <TapestryBorderBand />

          <InvitationMessage />

          <TapestryBorderBand />

          <OurStory />

          <TapestryBorderBand />

          {/* Split Scroll Band: Wedding Celebrations (Left) + Countdown to Our Big Day (Right) */}
          <div className="parchment-surface py-12 sm:py-16 px-4 sm:px-8">
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-7">
                <EventsTimeline />
              </div>
              <div className="lg:col-span-5">
                <Countdown />
              </div>
            </div>
          </div>

          <TapestryBorderBand />

          {/* Split Scroll Band: Our Venue (Left) + With Best Compliments (Right) */}
          <div className="paper-texture py-12 sm:py-16 px-4 sm:px-8">
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-6">
                <VenueSection />
              </div>
              <div className="lg:col-span-6">
                <FamilySection />
              </div>
            </div>
          </div>

          <TapestryBorderBand />

          <PhotoGallery onLightboxChange={setIsLightboxOpen} />

          <ClosingSection
            onReplayIntro={onReplayIntro}
            onOpenDesignPreview={onOpenDesignPreview}
          />
        </div>

        <ScrollRollerBar position="bottom" />
      </div>
    </main>
  );
}

export default MainInvitation;
