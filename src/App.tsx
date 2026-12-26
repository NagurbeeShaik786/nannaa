import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { OpeningScene } from './components/OpeningScene';
import { StoryChrome } from './components/StoryChrome';
import { StoryChapter } from './components/StoryChapter';
import { FinalLetter } from './components/FinalLetter';
import { FinalCelebration } from './components/FinalCelebration';
import { HeartCursor } from './components/HeartCursor';
import { ParticleCanvas } from './components/ParticleCanvas';
import { STORY_PHOTOS } from './data/storyData';
import { musicEngine } from './utils/musicEngine';

export default function App() {
  const [started, setStarted] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [musicPlaying, setMusicPlaying] = useState(false);

  const handleOpenSurprise = () => {
    setStarted(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleReplay = () => {
    setStarted(false);
    setActiveIndex(0);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleToggleMusic = () => {
    if (musicPlaying) {
      musicEngine.stop();
      setMusicPlaying(false);
    } else {
      musicEngine.start();
      setMusicPlaying(true);
    }
  };

  const handleJumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Track active story chapter for progress badge (01/08 .. 08/08)
  useEffect(() => {
    if (!started) return;
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>('[data-story-index]')
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const raw = entry.target.getAttribute('data-story-index');
            if (raw !== null) {
              setActiveIndex(Number(raw));
            }
          }
        });
      },
      { threshold: 0.35 }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [started]);

  // Cleanup audio on unmount
  useEffect(() => {
    return () => {
      musicEngine.stop();
    };
  }, []);

  return (
    <div className="heart-cursor-active relative min-h-screen bg-[#100C10] text-[#FFF8F1]">
      <HeartCursor />

      <AnimatePresence mode="wait">
        {!started ? (
          <OpeningScene key="opening" onOpenSurprise={handleOpenSurprise} />
        ) : (
          <motion.div
            key="story-experience"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            <StoryChrome
              activeIndex={activeIndex}
              musicPlaying={musicPlaying}
              onToggleMusic={handleToggleMusic}
              onReplay={handleReplay}
              onJumpTo={handleJumpTo}
            />

            {/* Global floating heart, petal & sparkle atmosphere across all chapters */}
            <div className="pointer-events-none fixed inset-0 z-20 overflow-hidden">
              <ParticleCanvas mode="ambient" density={52} listenBursts />
            </div>

            <main className="relative z-10">
              {STORY_PHOTOS.map((photo, index) => (
                <StoryChapter key={photo.id} photo={photo} index={index} />
              ))}
              <FinalLetter />
            </main>

            <FinalCelebration onReplay={handleReplay} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
