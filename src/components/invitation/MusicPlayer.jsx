import React, { useState, useRef, useEffect } from 'react';
import { Music2, VolumeX } from 'lucide-react';
import weddingData from '../../data/weddingData';

/**
 * Optional background music toggle supporting inline top-bar mode
 * or floating mode. Starts muted and honors browser autoplay rules.
 */
export function MusicPlayer({ inline = false }) {
  const audioRef = useRef(null);
  const trackUrl = weddingData.meta?.backgroundMusicUrl?.trim() || '';
  const trackLabel = weddingData.meta?.backgroundMusicLabel || 'Wedding Music';

  const [isPlaying, setIsPlaying] = useState(false);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    if (!notice) return undefined;
    const id = window.setTimeout(() => setNotice(''), 3500);
    return () => window.clearTimeout(id);
  }, [notice]);

  const handleToggle = async () => {
    if (!trackUrl) {
      setNotice('Supply a licensed audio file in weddingData.js to enable music.');
      return;
    }

    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      audio.muted = true;
      setIsPlaying(false);
      return;
    }

    try {
      audio.muted = false;
      await audio.play();
      setIsPlaying(true);
      setNotice('');
    } catch {
      audio.muted = true;
      setIsPlaying(false);
      setNotice('Playback blocked by browser. Tap again to allow audio.');
    }
  };

  return (
    <div
      className={
        inline
          ? 'relative inline-flex items-center'
          : 'fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-2'
      }
    >
      {notice && (
        <div
          role="status"
          className={`bg-maroon text-ivory border border-gold/65 px-3 py-2 text-[11px] leading-snug shadow-lg ${
            inline ? 'absolute top-full right-0 mt-2 w-56 z-50' : 'max-w-[230px]'
          }`}
        >
          {notice}
        </div>
      )}

      {trackUrl && (
        <audio
          ref={audioRef}
          src={trackUrl}
          loop
          muted
          preload="none"
          aria-label={trackLabel}
        />
      )}

      <button
        type="button"
        onClick={handleToggle}
        aria-pressed={isPlaying}
        aria-label={isPlaying ? 'Mute background music' : 'Play background music'}
        title={isPlaying ? 'Mute Music' : 'Play Music (Muted)'}
        className={`inline-flex items-center justify-center border border-maroon/65 bg-ivory text-maroon hover:bg-maroon hover:text-ivory transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
          inline ? 'w-8 h-8 rounded-full' : 'gap-2 px-3.5 py-2 shadow-md'
        }`}
      >
        {isPlaying ? (
          <Music2 className="w-3.5 h-3.5 shrink-0" strokeWidth={1.8} />
        ) : (
          <VolumeX className="w-3.5 h-3.5 shrink-0" strokeWidth={1.8} />
        )}
        {!inline && (
          <span className="type-eyebrow text-[10px]">
            {isPlaying ? 'Music On' : 'Music Muted'}
          </span>
        )}
      </button>
    </div>
  );
}

export default MusicPlayer;
