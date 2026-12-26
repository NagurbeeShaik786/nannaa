import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Music, Pause, RotateCcw } from 'lucide-react';
import { STORY_PHOTOS } from '../data/storyData';

interface StoryChromeProps {
  activeIndex: number; // 0..7 for photos, 8 for letter/finale
  musicPlaying: boolean;
  onToggleMusic: () => void;
  onReplay: () => void;
  onJumpTo: (id: string) => void;
}

export const StoryChrome: React.FC<StoryChromeProps> = ({
  activeIndex,
  musicPlaying,
  onToggleMusic,
  onReplay,
  onJumpTo,
}) => {
  const displayNumber = activeIndex < 8 ? `0${activeIndex + 1}` : '08';
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <>
      {/* Top minimal floating header */}
      <header className="fixed inset-x-0 top-0 z-40 border-b border-[#FFF8F1]/10 bg-[#100C10]/68 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-3 sm:px-8">
          {/* Brand + Photo Progress */}
          <button
            type="button"
            onClick={onReplay}
            className="flex cursor-pointer items-center gap-3 text-left transition-opacity hover:opacity-85"
            title="Replay opening surprise"
          >
            <span className="font-display text-base tracking-wide text-[#FFF8F1] sm:text-lg">
              For Nanna <span className="text-[#E8B7C2]">❤️</span>
            </span>
            <span className="hidden h-3.5 w-px bg-[#D6B77A]/50 sm:inline-block" />
            <span className="hidden font-label text-[10px] tracking-[0.26em] text-[#D6B77A] uppercase sm:inline">
              27 DEC 2026
            </span>
          </button>

          {/* Right controls: progress badge + music toggle + replay */}
          <div className="flex items-center gap-2 sm:gap-3">
            <span className="rounded-full border border-[#D6B77A]/35 bg-[#351521]/75 px-3 py-1 font-label text-[10px] tracking-[0.24em] text-[#D6B77A]">
              {displayNumber}/08
            </span>

            <button
              type="button"
              onClick={onToggleMusic}
              aria-pressed={musicPlaying}
              className="flex cursor-pointer items-center gap-2 rounded-full border border-[#E8B7C2]/35 bg-[#351521]/75 px-3 py-1.5 font-label text-[10px] tracking-[0.2em] text-[#FFF8F1] uppercase transition-colors hover:border-[#E8B7C2] hover:bg-[#692B43]/80"
              aria-label={musicPlaying ? 'Pause gentle background music' : 'Play gentle background music'}
            >
              {musicPlaying ? (
                <>
                  <span className="flex h-3 items-end gap-[2px]" aria-hidden="true">
                    <span className="eq-bar-1 h-full w-[2px] rounded-full bg-[#E8B7C2]" />
                    <span className="eq-bar-2 h-full w-[2px] rounded-full bg-[#D6B77A]" />
                    <span className="eq-bar-3 h-full w-[2px] rounded-full bg-[#E8B7C2]" />
                  </span>
                  <Pause className="h-3 w-3 text-[#E8B7C2]" />
                  <span className="hidden sm:inline">Pause</span>
                </>
              ) : (
                <>
                  <Music className="h-3 w-3 text-[#D6B77A]" />
                  <span className="hidden sm:inline">Music</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onReplay}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#FFF8F1]/20 bg-[#100C10]/60 text-[#FFF8F1]/80 transition-colors hover:border-[#D6B77A] hover:text-[#D6B77A]"
              aria-label="Replay story from the beginning"
              title="Replay story"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Smooth blush-to-gold hairline reading progress */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: smoothProgress }}
          className="h-[2px] w-full origin-left bg-gradient-to-r from-[#E8B7C2] via-[#FFF8F1] to-[#D6B77A]"
        />
      </header>

      {/* Side desktop progress dots (01–08) */}
      <nav
        aria-label="Story chapter navigation"
        className="fixed top-1/2 right-4 z-30 hidden -translate-y-1/2 flex-col items-center gap-3 lg:flex"
      >
        {STORY_PHOTOS.map((photo, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={photo.id}
              type="button"
              onClick={() => onJumpTo(photo.id)}
              aria-label={`Jump to photo ${photo.number}`}
              className="group flex cursor-pointer items-center gap-2 p-1"
            >
              <span
                className={`block rounded-full transition-all duration-300 ${
                  active
                    ? 'h-3 w-3 bg-[#E8B7C2] shadow-[0_0_12px_rgba(232,183,194,0.85)]'
                    : 'h-2 w-2 bg-[#FFF8F1]/30 group-hover:bg-[#D6B77A]'
                }`}
              />
            </button>
          );
        })}
      </nav>
    </>
  );
};
