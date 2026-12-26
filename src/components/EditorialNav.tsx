import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { EDITION_META, NAV_SECTIONS } from '../data/edition';

interface EditorialNavProps {
  onReplayCover: () => void;
}

export const EditorialNav: React.FC<EditorialNavProps> = ({ onReplayCover }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleJump = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <nav
        aria-label="Primary Editorial Navigation"
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          scrolled
            ? 'border-b border-[#F2EEE7]/10 bg-[#0A0A0B]/88 backdrop-blur-md'
            : 'bg-gradient-to-b from-[#0A0A0B]/70 to-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-4 sm:px-10 lg:px-14">
          <button
            type="button"
            onClick={onReplayCover}
            className="group flex cursor-pointer items-center gap-3 text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B89A62]"
            title="Return to Collector's Cover"
          >
            <span className="font-display text-xl tracking-tight text-[#F2EEE7]">22</span>
            <span className="h-3.5 w-px bg-[#B89A62]/60" />
            <span className="font-label text-[10px] tracking-[0.26em] text-[#B9AFA0] uppercase transition-colors group-hover:text-[#F2EEE7]">
              The Original Edition
            </span>
          </button>

          <div className="flex items-center gap-6">
            <span className="hidden font-label text-[10px] tracking-[0.24em] text-[#858585] uppercase md:inline">
              {EDITION_META.birthday}
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="flex cursor-pointer items-center gap-2 border border-[#F2EEE7]/20 px-4 py-2 font-label text-[10px] tracking-[0.24em] text-[#F2EEE7] uppercase transition-colors hover:border-[#B89A62] hover:text-[#B89A62] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B89A62]"
              aria-expanded={menuOpen}
              aria-controls="editorial-index-overlay"
            >
              <span>Index</span>
              <Menu className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Hairline antique gold reading progress rule */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="h-[1.5px] w-full origin-left bg-[#B89A62]"
        />
      </nav>

      {/* Full-screen Table of Contents / Monograph Index overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="editorial-index-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Edition Table of Contents"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#0A0A0B]/98 px-6 py-8 text-[#F2EEE7] backdrop-blur-xl sm:px-12 lg:px-16"
          >
            <div className="mx-auto flex w-full max-w-[1360px] items-center justify-between border-b border-[#F2EEE7]/12 pb-6">
              <div>
                <p className="font-label text-[10px] tracking-[0.3em] text-[#B89A62] uppercase">
                  TABLE OF CONTENTS
                </p>
                <p className="mt-1 font-editorial text-2xl italic text-[#F2EEE7]">
                  22 — The Original Edition
                </p>
              </div>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="flex cursor-pointer items-center gap-2 border border-[#F2EEE7]/25 px-4 py-2 font-label text-[10px] tracking-[0.24em] uppercase transition-colors hover:border-[#B89A62] hover:text-[#B89A62]"
                aria-label="Close Table of Contents"
              >
                <span>Close</span>
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mx-auto grid w-full max-w-[1360px] flex-1 grid-cols-1 content-center gap-x-16 gap-y-4 py-10 md:grid-cols-2">
              {NAV_SECTIONS.map((item, idx) => (
                <motion.button
                  key={item.id}
                  type="button"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => handleJump(item.id)}
                  className="group flex cursor-pointer items-baseline justify-between border-b border-[#F2EEE7]/10 py-4 text-left transition-colors hover:border-[#B89A62]/60"
                >
                  <span className="flex items-baseline gap-6">
                    <span className="font-label text-xs tracking-[0.24em] text-[#B89A62]">
                      {item.index}
                    </span>
                    <span className="font-display text-3xl font-normal text-[#F2EEE7] transition-transform duration-300 group-hover:translate-x-2 sm:text-4xl">
                      {item.label}
                    </span>
                  </span>
                  <span className="font-editorial text-lg text-[#858585] italic transition-colors group-hover:text-[#B89A62]">
                    Read
                  </span>
                </motion.button>
              ))}
            </div>

            <div className="mx-auto flex w-full max-w-[1360px] flex-wrap items-center justify-between gap-4 border-t border-[#F2EEE7]/12 pt-6 font-label text-[10px] tracking-[0.26em] text-[#858585] uppercase">
              <span>{EDITION_META.secondaryTagline}</span>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onReplayCover();
                }}
                className="editorial-link cursor-pointer text-[#B89A62]"
              >
                Re-open Collector&rsquo;s Cover
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
