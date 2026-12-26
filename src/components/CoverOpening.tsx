import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { EDITION_META } from '../data/edition';

interface CoverOpeningProps {
  onEnter: () => void;
}

export const CoverOpening: React.FC<CoverOpeningProps> = ({ onEnter }) => {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const timers = [
      window.setTimeout(() => setStage(1), 220),
      window.setTimeout(() => setStage(2), 950),
      window.setTimeout(() => setStage(3), 1850),
      window.setTimeout(() => setStage(4), 2550),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <motion.section
      key="cover-opening"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.04,
        transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] },
      }}
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#0A0A0B] text-[#F2EEE7]"
      aria-label="Collector's Edition Cover"
    >
      {/* Subtle analog film grain */}
      <div
        aria-hidden="true"
        className="film-grain pointer-events-none fixed inset-0 z-20 opacity-[0.06]"
      />

      {/* Soft ambient vignette & antique gold edge glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 72% 48%, rgba(84,43,53,0.22) 0%, rgba(10,10,11,0.75) 55%, #0A0A0B 100%)',
        }}
      />

      {/* Magazine masthead hairline header */}
      <header className="relative z-10 flex items-center justify-between border-b border-[#F2EEE7]/12 px-6 py-5 sm:px-10 lg:px-14">
        <motion.p
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: stage >= 1 ? 1 : 0, y: stage >= 1 ? 0 : -8 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="font-label text-[10px] tracking-[0.28em] text-[#B89A62] uppercase sm:text-[11px]"
        >
          {EDITION_META.issue}
        </motion.p>
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: stage >= 1 ? 1 : 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="hidden font-label text-[10px] tracking-[0.24em] text-[#B9AFA0] uppercase sm:inline"
        >
          ISSUE NO. 22 · ONE OF ONE
        </motion.span>
      </header>

      {/* Main collector's cover spread */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-center gap-10 px-6 py-10 sm:px-10 lg:grid-cols-12 lg:gap-12 lg:px-14 lg:py-8">
        {/* Left editorial typography column */}
        <div className="flex flex-col justify-center lg:col-span-6 lg:pr-6">
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: stage >= 2 ? 1 : 0, y: stage >= 2 ? 0 : 18 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="font-editorial text-xl tracking-[0.22em] text-[#B9AFA0] uppercase italic sm:text-2xl lg:text-[26px]"
          >
            AN ORIGINAL STORY
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: stage >= 3 ? 1 : 0, y: stage >= 3 ? 0 : 26 }}
            transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4"
          >
            <h1 className="font-display text-[clamp(5.2rem,14vw,11.5rem)] leading-[0.86] font-normal tracking-[-0.04em] text-[#F2EEE7]">
              22
            </h1>
            <div className="mt-4 flex items-center gap-4">
              <span className="h-px w-12 bg-[#B89A62]" />
              <p className="font-label text-xs tracking-[0.34em] text-[#B89A62] uppercase sm:text-sm">
                {EDITION_META.editionName}
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: stage >= 4 ? 1 : 0, y: stage >= 4 ? 0 : 16 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 max-w-md space-y-5"
          >
            <p className="font-label text-xs tracking-[0.28em] text-[#F2EEE7]/85 uppercase">
              {EDITION_META.birthday}
            </p>
            <p className="font-editorial text-xl leading-relaxed text-[#B9AFA0] italic sm:text-2xl">
              &ldquo;{EDITION_META.coverQuote}&rdquo;
            </p>

            <div className="pt-4">
              <button
                type="button"
                onClick={onEnter}
                className="group relative inline-flex cursor-pointer items-center gap-4 overflow-hidden border border-[#B89A62]/75 bg-transparent px-8 py-4 font-label text-[11px] tracking-[0.28em] text-[#F2EEE7] uppercase transition-colors duration-500 hover:text-[#0A0A0B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B89A62]"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -translate-x-full bg-[#F2EEE7] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0"
                />
                <span className="relative z-10">Enter Experience</span>
                <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
              </button>
            </div>
          </motion.div>
        </div>

        {/* Right framed cover photograph — full square aspect preserved so both people remain completely visible */}
        <div className="flex items-center justify-center lg:col-span-6 lg:justify-end">
          <motion.div
            initial={{ opacity: 0, clipPath: 'inset(12% 0% 12% 0%)' }}
            animate={{
              opacity: stage >= 1 ? 1 : 0,
              clipPath: stage >= 1 ? 'inset(0% 0% 0% 0%)' : 'inset(12% 0% 12% 0%)',
            }}
            transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
            className="corner-frame relative w-full max-w-[490px] border border-[#F2EEE7]/18 bg-[#121213] p-3 sm:p-4"
          >
            <div className="relative aspect-square w-full overflow-hidden bg-[#0E0E10]">
              <img
                src="/photos/shared-memory.jpg"
                alt="Evening portrait of brother and sister together"
                className="animate-ken-burns h-full w-full object-cover object-center"
              />
              {/* Subtle luxury editorial film tone overlay */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(10,10,11,0.12) 0%, transparent 40%, rgba(10,10,11,0.28) 100%)',
                }}
              />
            </div>

            <div className="mt-3 flex items-center justify-between font-label text-[9px] tracking-[0.22em] text-[#B9AFA0] uppercase sm:text-[10px]">
              <span>COLLECTOR&rsquo;S COVER PLATE</span>
              <span>ARCHIVE · 2026</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Subtle footer caption bar */}
      <footer className="relative z-10 flex items-center justify-between border-t border-[#F2EEE7]/10 px-6 py-4 font-label text-[10px] tracking-[0.24em] text-[#858585] uppercase sm:px-10 lg:px-14">
        <span>{EDITION_META.tagline}</span>
        <span className="hidden md:inline">NO AUDIO AUTOPLAY · SILENT EDITION</span>
      </footer>
    </motion.section>
  );
};
