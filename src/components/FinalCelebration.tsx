import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, RotateCcw } from 'lucide-react';
import { BIRTHDAY_INFO } from '../data/storyData';
import { ParticleCanvas, triggerHeartBurst } from './ParticleCanvas';
import { MagneticButton } from './MagneticButton';

interface FinalCelebrationProps {
  onReplay: () => void;
}

export const FinalCelebration: React.FC<FinalCelebrationProps> = ({ onReplay }) => {
  const [loveRevealed, setLoveRevealed] = useState(false);
  const [showerBoost, setShowerBoost] = useState(false);
  const introBurstRef = useRef(false);

  const handleHeadingEnter = () => {
    if (introBurstRef.current) return;
    introBurstRef.current = true;
    window.setTimeout(() => {
      triggerHeartBurst({ x: 0.5, y: 0.42, count: 52 });
    }, 320);
  };

  const handleFinalHeartClick = () => {
    setLoveRevealed(true);
    setShowerBoost(true);
    triggerHeartBurst({ x: 0.5, y: 0.45, count: 58 });
    window.setTimeout(() => triggerHeartBurst({ x: 0.25, y: 0.35, count: 32 }), 220);
    window.setTimeout(() => triggerHeartBurst({ x: 0.75, y: 0.35, count: 32 }), 360);
  };

  return (
    <footer
      id="final-celebration"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#100C10] px-6 py-28 text-center text-[#FFF8F1]"
      aria-labelledby="finale-bday-heading"
    >
      {/* Celebratory dark velvet + rose radial lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 45%, rgba(105,43,67,0.68) 0%, rgba(53,21,33,0.78) 42%, #100C10 88%)',
        }}
      />

      {/* Continuous celebratory shower of hearts, rose petals, gold dust & sparkles */}
      <ParticleCanvas
        mode="shower"
        density={showerBoost ? 225 : 165}
      />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center">
        {/* Interactive magnetic glowing heart button */}
        <MagneticButton
          type="button"
          onClick={handleFinalHeartClick}
          strength={0.28}
          aria-label="Tap heart to trigger celebration and reveal message"
          className="animate-heartbeat group relative mb-10 flex h-28 w-28 cursor-pointer items-center justify-center rounded-full border border-[#E8B7C2]/50 bg-[#692B43]/58 shadow-[0_0_64px_rgba(232,183,194,0.48)] backdrop-blur-sm transition-colors hover:border-[#D6B77A] sm:h-32 sm:w-32"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-14 w-14 fill-[#E8B7C2] transition-transform duration-300 group-hover:scale-110 sm:h-16 sm:w-16"
            style={{ filter: 'drop-shadow(0 0 22px rgba(232,183,194,0.92))' }}
          >
            <path d="M12 21s-7.5-4.7-9.6-9C.9 8.9 2.7 5.2 6.5 5c2.2-.1 4 1.1 5.5 2.9C13.5 6.1 15.3 4.9 17.5 5c3.8.2 5.6 3.9 4.1 7-2.1 4.3-9.6 9-9.6 9z" />
          </svg>
        </MagneticButton>

        {/* Big celebratory reveal */}
        <motion.div
          initial={{ opacity: 0, y: 26, scale: 0.94 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          onViewportEnter={handleHeadingEnter}
          transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2
            id="finale-bday-heading"
            className="font-display text-[clamp(2.8rem,8.2vw,6.8rem)] leading-[0.98] font-normal tracking-[-0.02em]"
          >
            <span className="block text-[#FFF8F1]">HAPPY BIRTHDAY</span>
            <span
              className="mt-2 block bg-gradient-to-r from-[#E8B7C2] via-[#FFF8F1] to-[#D6B77A] bg-clip-text text-transparent"
              style={{ filter: 'drop-shadow(0 6px 30px rgba(232,183,194,0.4))' }}
            >
              NANNA ❤️
            </span>
          </h2>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-4 font-label text-xs tracking-[0.3em] text-[#D6B77A] uppercase sm:text-sm">
            <span>{BIRTHDAY_INFO.age}</span>
            <span className="h-1 w-1 rounded-full bg-[#E8B7C2]" />
            <span>{BIRTHDAY_INFO.date}</span>
          </div>

          <p className="mt-8 font-editorial text-2xl text-[#FFF8F1]/88 italic sm:text-3xl">
            &ldquo;Thank you for being you.&rdquo;
          </p>

          <p className="mt-6 font-hand text-5xl font-semibold text-[#E8B7C2] sm:text-6xl">
            LOVE YOU, NANNA ❤️
          </p>
        </motion.div>

        {/* Reveal pill triggered by clicking the glowing heart */}
        <AnimatePresence>
          {loveRevealed && (
            <motion.div
              initial={{ opacity: 0, scale: 0.82, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ type: 'spring', stiffness: 190, damping: 16 }}
              className="mt-8 inline-flex items-center gap-2.5 rounded-full border border-[#D6B77A]/70 bg-[#351521]/88 px-7 py-3 font-label text-xs tracking-[0.26em] text-[#FFF8F1] uppercase shadow-[0_0_38px_rgba(232,183,194,0.48)]"
            >
              <Heart className="h-4 w-4 fill-[#E8B7C2] text-[#E8B7C2]" />
              <span>LOVE YOU NANNA ❤️</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Helper caption + magnetic replay button */}
        <div className="mt-12 flex flex-col items-center gap-5">
          {!loveRevealed && (
            <p className="font-label text-[10px] tracking-[0.26em] text-[#E8B7C2]/70 uppercase">
              Tap the glowing heart for a full shower
            </p>
          )}

          <MagneticButton
            type="button"
            onClick={onReplay}
            className="inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-[#D6B77A]/60 bg-[#351521]/72 px-7 py-3.5 font-label text-[11px] tracking-[0.24em] text-[#FFF8F1] uppercase transition-all hover:border-[#E8B7C2] hover:bg-[#692B43]/85"
          >
            <RotateCcw className="h-3.5 w-3.5 text-[#D6B77A]" />
            <span>Replay Our Story</span>
          </MagneticButton>
        </div>

        <p className="mt-16 font-label text-[9px] tracking-[0.28em] text-[#FFF8F1]/45 uppercase">
          THANK YOU FOR COMING INTO MY LIFE, NANNA · 2004 — 2026
        </p>
      </div>
    </footer>
  );
};
