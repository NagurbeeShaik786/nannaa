import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import { BIRTHDAY_INFO } from '../data/storyData';
import { ParticleCanvas, triggerHeartBurst } from './ParticleCanvas';
import { MagneticButton } from './MagneticButton';

interface OpeningSceneProps {
  onOpenSurprise: () => void;
}

export const OpeningScene: React.FC<OpeningSceneProps> = ({ onOpenSurprise }) => {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const timers = [
      window.setTimeout(() => setStage(1), 380), // tiny glowing heart appears
      window.setTimeout(() => setStage(2), 1150), // soft pink pulse spreads + burst from center
      window.setTimeout(() => {
        setStage(3);
        triggerHeartBurst({ x: 0.5, y: 0.44, count: 44, slow: true });
      }, 1700), // particles emerge from center + intro line
      window.setTimeout(() => setStage(4), 2550), // HAPPY BIRTHDAY reveals
      window.setTimeout(() => {
        setStage(5);
        triggerHeartBurst({ x: 0.5, y: 0.5, count: 36 });
      }, 3350), // NANNA reveals + heart shower starts
      window.setTimeout(() => setStage(6), 4150), // date, message, CTA
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  const titleWords = 'HAPPY BIRTHDAY'.split('');

  return (
    <motion.section
      key="opening-scene"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.06, transition: { duration: 0.95, ease: [0.76, 0, 0.24, 1] } }}
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#1D0B12] px-6 py-12 text-center text-[#FFF8F1]"
      aria-label="Birthday Opening Scene"
    >
      {/* 1. Rich dark burgundy base */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 44%, rgba(105,43,67,0.72) 0%, rgba(53,21,33,0.92) 52%, #100C10 100%)',
        }}
      />

      {/* Rising heart & sparkle atmosphere + burst listener */}
      <ParticleCanvas mode="rising" density={115} listenBursts />

      {/* 8. Gentle falling shower of hearts once NANNA reveals */}
      {stage >= 5 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.85 }}
          transition={{ duration: 1.6 }}
          className="pointer-events-none absolute inset-0"
        >
          <ParticleCanvas mode="shower" density={55} />
        </motion.div>
      )}

      {/* Subtle film grain */}
      <div aria-hidden="true" className="film-grain pointer-events-none absolute inset-0 opacity-[0.045]" />

      {/* 4. Soft pink radiant pulse spreading outward from center */}
      {stage >= 2 && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0.65, scale: 0.2 }}
          animate={{ opacity: 0, scale: 3.4 }}
          transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute top-[44%] left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#E8B7C2]/55"
          style={{
            background:
              'radial-gradient(circle, rgba(232,183,194,0.42) 0%, rgba(214,183,122,0.12) 52%, transparent 76%)',
          }}
        />
      )}

      {/* Continuous breathing rose ambient halo */}
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.14, 1], opacity: [0.3, 0.56, 0.3] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-[44%] left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[90px]"
        style={{
          background:
            'radial-gradient(circle, rgba(232,183,194,0.46) 0%, rgba(214,183,122,0.2) 55%, transparent 78%)',
        }}
      />

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center">
        {/* 2 & 3. Tiny glowing heart beats & grows */}
        <motion.div
          initial={{ opacity: 0, scale: 0.2 }}
          animate={{
            opacity: stage >= 1 ? 1 : 0,
            scale: stage >= 2 ? 1 : stage >= 1 ? 0.62 : 0.2,
          }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="animate-heartbeat mb-8 flex h-24 w-24 items-center justify-center rounded-full border border-[#E8B7C2]/32 bg-[#692B43]/38 backdrop-blur-sm sm:h-28 sm:w-28"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-12 w-12 fill-[#E8B7C2] sm:h-14 sm:w-14"
            style={{ filter: 'drop-shadow(0 0 20px rgba(232,183,194,0.88))' }}
            aria-hidden="true"
          >
            <path d="M12 21s-7.5-4.7-9.6-9C.9 8.9 2.7 5.2 6.5 5c2.2-.1 4 1.1 5.5 2.9C13.5 6.1 15.3 4.9 17.5 5c3.8.2 5.6 3.9 4.1 7-2.1 4.3-9.6 9-9.6 9z" />
          </svg>
        </motion.div>

        {/* Intro lines */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: stage >= 3 ? 1 : 0, y: stage >= 3 ? 0 : 12 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="font-editorial text-2xl tracking-[0.04em] text-[#E8B7C2] italic sm:text-3xl"
        >
          &ldquo;Today is not just another day...&rdquo;
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: stage >= 3 ? 1 : 0, y: stage >= 3 ? 0 : 12 }}
          transition={{ duration: 0.9, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="mt-3 font-editorial text-xl text-[#FFF8F1]/85 sm:text-2xl"
        >
          Today is the day someone very special was born.
        </motion.p>

        {/* 6 & 7. HAPPY BIRTHDAY character reveal + NANNA glow scale */}
        <div className="mt-8">
          <h1 className="font-display text-[clamp(2.8rem,8.5vw,6.4rem)] leading-[0.98] font-normal tracking-[-0.02em] text-[#FFF8F1]">
            <span className="block overflow-hidden">
              {titleWords.map((char, idx) => (
                <motion.span
                  key={idx}
                  initial={{ opacity: 0, y: 28, letterSpacing: '0.18em' }}
                  animate={{
                    opacity: stage >= 4 ? 1 : 0,
                    y: stage >= 4 ? 0 : 28,
                    letterSpacing: stage >= 4 ? '0em' : '0.18em',
                  }}
                  transition={{
                    duration: 0.65,
                    delay: idx * 0.032,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="inline-block"
                >
                  {char === ' ' ? '\u00A0' : char}
                </motion.span>
              ))}
            </span>

            <motion.span
              initial={{ opacity: 0, scale: 0.82, filter: 'blur(10px)' }}
              animate={{
                opacity: stage >= 5 ? 1 : 0,
                scale: stage >= 5 ? 1 : 0.82,
                filter: stage >= 5 ? 'blur(0px)' : 'blur(10px)',
              }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              className="mt-2 block bg-gradient-to-r from-[#E8B7C2] via-[#FFF8F1] to-[#D6B77A] bg-clip-text text-transparent"
              style={{ filter: 'drop-shadow(0 6px 32px rgba(232,183,194,0.45))' }}
            >
              NANNA ❤️
            </motion.span>
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: stage >= 6 ? 1 : 0, y: stage >= 6 ? 0 : 12 }}
            transition={{ duration: 0.8 }}
            className="mt-6 flex flex-wrap items-center justify-center gap-4 font-label text-xs tracking-[0.3em] text-[#D6B77A] uppercase sm:text-sm"
          >
            <span>{BIRTHDAY_INFO.date}</span>
            <span className="h-1 w-1 rounded-full bg-[#E8B7C2]" />
            <span>{BIRTHDAY_INFO.age}</span>
          </motion.div>
        </div>

        {/* Subtitle + Magnetic CTA */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: stage >= 6 ? 1 : 0, y: stage >= 6 ? 0 : 18 }}
          transition={{ duration: 0.95, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="mt-9 flex flex-col items-center gap-7"
        >
          <p className="max-w-xl font-editorial text-lg leading-relaxed text-[#FFF8F1]/82 italic sm:text-xl">
            &ldquo;{BIRTHDAY_INFO.mainMessage}&rdquo;
          </p>

          <MagneticButton
            type="button"
            onClick={() => {
              triggerHeartBurst({ x: 0.5, y: 0.7, count: 40 });
              onOpenSurprise();
            }}
            className="group relative inline-flex cursor-pointer items-center gap-3 overflow-hidden rounded-full border border-[#D6B77A]/75 bg-gradient-to-r from-[#692B43]/88 via-[#843855]/88 to-[#692B43]/88 px-9 py-4 font-label text-xs tracking-[0.26em] text-[#FFF8F1] uppercase shadow-[0_18px_48px_rgba(16,12,16,0.6),0_0_28px_rgba(232,183,194,0.22)] transition-all duration-500 hover:border-[#E8B7C2] hover:shadow-[0_22px_58px_rgba(16,12,16,0.72),0_0_44px_rgba(232,183,194,0.45)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8B7C2]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#FFF8F1]/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
            />
            <Heart className="h-4 w-4 fill-[#E8B7C2] text-[#E8B7C2]" />
            <span>Open Your Surprise</span>
            <Sparkles className="h-3.5 w-3.5 text-[#D6B77A]" />
          </MagneticButton>

          <p className="font-label text-[10px] tracking-[0.24em] text-[#E8B7C2]/65 uppercase">
            An Eight-Photograph Story · With Optional Soft Music
          </p>
        </motion.div>
      </div>
    </motion.section>
  );
};
