import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, MailOpen, RotateCcw } from 'lucide-react';
import { FINAL_LETTER_PARAGRAPHS } from '../data/storyData';
import { ParticleCanvas, triggerHeartBurst } from './ParticleCanvas';
import { MagneticButton } from './MagneticButton';

export const FinalLetter: React.FC = () => {
  const [opened, setOpened] = useState(false);

  const handleOpen = () => {
    setOpened(true);
    triggerHeartBurst({ x: 0.5, y: 0.48, count: 38, slow: true });
  };

  return (
    <section
      id="final-letter"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#2A0F1A] px-6 py-28 text-[#FFF8F1] sm:px-10 sm:py-36"
      aria-labelledby="letter-nanna-heading"
    >
      {/* Quiet deep burgundy radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 38%, rgba(105,43,67,0.7) 0%, rgba(53,21,33,0.92) 56%, #100C10 100%)',
        }}
      />

      <ParticleCanvas mode="ambient" density={42} />

      {/* Gentle pulsing heart aura */}
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.12, 1], opacity: [0.22, 0.44, 0.22] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-[24%] left-1/2 h-[340px] w-[340px] -translate-x-1/2 rounded-full blur-[90px]"
        style={{
          background:
            'radial-gradient(circle, rgba(232,183,194,0.52), rgba(214,183,122,0.18), transparent 75%)',
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[780px] text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.8 }}
          className="font-label text-[10px] tracking-[0.34em] text-[#D6B77A] uppercase sm:text-[11px]"
        >
          FROM MY HEART
        </motion.p>

        <motion.h2
          id="letter-nanna-heading"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 1, delay: 0.1 }}
          className="mt-4 font-display text-[clamp(3rem,8vw,5.6rem)] leading-none font-normal text-[#FFF8F1]"
        >
          NANNA...
        </motion.h2>

        {/* Cinematic Envelope → Unfolded Letter Sequence */}
        <div className="mt-12 flex flex-col items-center">
          <AnimatePresence mode="wait">
            {!opened ? (
              <motion.div
                key="sealed-letter-envelope"
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -28, scale: 0.94 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="flex w-full max-w-[560px] flex-col items-center"
              >
                <MagneticButton
                  type="button"
                  strength={0.14}
                  onClick={handleOpen}
                  aria-label="Open personal apology letter"
                  className="group relative aspect-[16/10.5] w-full cursor-pointer overflow-hidden rounded-2xl border border-[#D6B77A]/50 bg-[#FFF8F1] text-[#351521] shadow-[0_38px_90px_rgba(10,6,9,0.68)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8B7C2]"
                >
                  <div className="note-paper absolute inset-0" />

                  {/* Animated top envelope flap */}
                  <svg
                    viewBox="0 0 600 220"
                    className="absolute inset-x-0 top-0 w-full origin-top drop-shadow-[0_8px_14px_rgba(53,21,33,0.16)] transition-transform duration-700 group-hover:[transform:rotateX(22deg)]"
                    preserveAspectRatio="none"
                  >
                    <polygon
                      points="0,0 600,0 300,206"
                      fill="#F3E5E9"
                      stroke="#D6B77A"
                      strokeWidth="1"
                      strokeOpacity="0.65"
                    />
                  </svg>

                  {/* Envelope fold geometry */}
                  <svg
                    viewBox="0 0 600 390"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                    preserveAspectRatio="none"
                  >
                    <line
                      x1="0"
                      y1="390"
                      x2="300"
                      y2="195"
                      stroke="#D6B77A"
                      strokeWidth="1"
                      opacity="0.45"
                    />
                    <line
                      x1="600"
                      y1="390"
                      x2="300"
                      y2="195"
                      stroke="#D6B77A"
                      strokeWidth="1"
                      opacity="0.45"
                    />
                  </svg>

                  {/* Gentle glowing heart seal */}
                  <div className="animate-heartbeat absolute top-[52%] left-1/2 z-10 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#D6B77A] bg-gradient-to-br from-[#692B43] to-[#351521] shadow-[0_14px_32px_rgba(53,21,33,0.45)]">
                    <Heart className="h-8 w-8 fill-[#E8B7C2] text-[#E8B7C2]" />
                  </div>

                  <div className="absolute inset-x-0 bottom-5 z-10 flex items-center justify-center gap-2 font-label text-[10px] tracking-[0.26em] text-[#692B43] uppercase">
                    <MailOpen className="h-3.5 w-3.5" />
                    <span>Tap Heart Seal to Open Letter</span>
                  </div>
                </MagneticButton>
              </motion.div>
            ) : (
              <motion.div
                key="unfolded-letter-sheet"
                initial={{ opacity: 0, y: 42, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-full rounded-3xl border border-[#D6B77A]/38 bg-[#1A0B12]/72 px-7 py-10 text-left shadow-[0_36px_95px_rgba(10,6,9,0.68)] backdrop-blur-md sm:px-12 sm:py-14"
              >
                <div className="space-y-6 font-editorial text-[22px] leading-[1.7] text-[#FFF8F1]/92 sm:text-[25px]">
                  {FINAL_LETTER_PARAGRAPHS.map((paragraph, i) => (
                    <motion.p
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.65, delay: 0.1 + i * 0.08 }}
                      className={
                        i === 0
                          ? 'text-[#E8B7C2] italic'
                          : i === 5
                          ? 'text-[#D6B77A] italic'
                          : ''
                      }
                    >
                      {paragraph}
                    </motion.p>
                  ))}

                  {/* Handwritten left-to-right ink signature animation */}
                  <motion.p
                    initial={{ opacity: 0, clipPath: 'inset(0% 100% 0% 0%)' }}
                    animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
                    transition={{ duration: 1.5, delay: 0.72, ease: [0.22, 1, 0.36, 1] }}
                    className="pt-4 font-hand text-4xl font-semibold text-[#E8B7C2] sm:text-5xl"
                  >
                    Love you so much, Nanna. ❤️
                  </motion.p>
                </div>

                <div className="mt-10 flex items-center justify-between border-t border-[#FFF8F1]/12 pt-5">
                  <span className="font-label text-[10px] tracking-[0.24em] text-[#D6B77A]/75 uppercase">
                    Written from the heart
                  </span>
                  <button
                    type="button"
                    onClick={() => setOpened(false)}
                    className="inline-flex cursor-pointer items-center gap-2 font-label text-[10px] tracking-[0.22em] text-[#E8B7C2] uppercase transition-opacity hover:opacity-75"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Fold Letter</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
