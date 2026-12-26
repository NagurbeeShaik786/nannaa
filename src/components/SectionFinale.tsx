import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, RotateCcw } from 'lucide-react';
import { EDITION_META } from '../data/edition';

interface SectionFinaleProps {
  onReplayCover: () => void;
}

export const SectionFinale: React.FC<SectionFinaleProps> = ({ onReplayCover }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToLetter = () => {
    const el = document.getElementById('letter');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer
      id="finale"
      className="paper-texture relative overflow-hidden bg-[#F2EEE7] py-28 text-[#272727] sm:py-36 lg:py-44"
      aria-labelledby="finale-heading"
    >
      {/* Subtle antique gold ambient border frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 border border-[#B89A62]/30 sm:inset-8"
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-6 text-center sm:px-10">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.85 }}
          className="font-label text-[11px] tracking-[0.34em] text-[#B89A62] uppercase"
        >
          AND THIS IS ONLY THE BEGINNING...
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 18 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 1.05, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10"
        >
          <h2
            id="finale-heading"
            className="font-display text-[clamp(2.8rem,7.2vw,6.8rem)] leading-[0.95] font-normal tracking-[-0.025em] text-[#0A0A0B]"
          >
            HAPPY 22<sup className="text-[0.42em] text-[#B89A62]">ND</sup>
            <br />
            <em className="text-[#542B35] italic">BIRTHDAY!</em>
          </h2>

          <p className="mt-7 font-label text-xs tracking-[0.34em] text-[#272727] uppercase sm:text-sm">
            {EDITION_META.birthday}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.95, delay: 0.38 }}
          className="mx-auto mt-16 max-w-2xl border-y border-[#B89A62]/45 py-12"
        >
          <p className="font-display text-[clamp(1.8rem,4vw,3.3rem)] tracking-[0.04em] text-[#0A0A0B]">
            THE ORIGINAL EDITION
          </p>
          <p className="mt-3 font-label text-[11px] tracking-[0.36em] text-[#B89A62] uppercase">
            ONE OF ONE. ALWAYS.
          </p>
          <p className="mt-8 font-editorial text-2xl leading-relaxed text-[#55524D] italic sm:text-3xl">
            &ldquo;Keep creating your story. Keep being yourself. And never stop dreaming.&rdquo;
          </p>
          <p className="mt-8 font-hand text-4xl text-[#542B35] sm:text-5xl">
            WITH LOVE — NANNA ❤️
          </p>
        </motion.div>

        {/* Quiet closing actions */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.5 }}
          className="mt-14 flex flex-wrap items-center justify-center gap-4"
        >
          <button
            type="button"
            onClick={onReplayCover}
            className="inline-flex cursor-pointer items-center gap-2.5 border border-[#0A0A0B] bg-[#0A0A0B] px-6 py-3.5 font-label text-[10px] tracking-[0.26em] text-[#F2EEE7] uppercase transition-colors hover:border-[#542B35] hover:bg-[#542B35]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Replay Cover</span>
          </button>

          <button
            type="button"
            onClick={scrollToLetter}
            className="inline-flex cursor-pointer items-center gap-2.5 border border-[#272727]/30 px-6 py-3.5 font-label text-[10px] tracking-[0.26em] text-[#272727] uppercase transition-colors hover:border-[#B89A62] hover:text-[#542B35]"
          >
            <span>Re-read the Letter</span>
          </button>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex cursor-pointer items-center gap-2.5 border border-[#272727]/30 px-6 py-3.5 font-label text-[10px] tracking-[0.26em] text-[#272727] uppercase transition-colors hover:border-[#B89A62] hover:text-[#542B35]"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span>Back to Top</span>
          </button>
        </motion.div>

        {/* Refined colophon */}
        <div className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-[#272727]/12 pt-6 font-label text-[9px] tracking-[0.26em] text-[#858585] uppercase">
          <span>22 — THE ORIGINAL EDITION</span>
          <span>PRIVATE COLLECTOR&rsquo;S ISSUE · 2026</span>
          <span>MADE FOR ONE EXTRAORDINARY BROTHER</span>
        </div>
      </div>
    </footer>
  );
};
