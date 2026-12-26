import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ImageIcon } from 'lucide-react';
import { CHAPTERS } from '../data/edition';

export const SectionChapters: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(5);
  const current = CHAPTERS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? CHAPTERS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === CHAPTERS.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const section = document.getElementById('chapters');
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const visible = rect.top < window.innerHeight * 0.7 && rect.bottom > window.innerHeight * 0.3;
      if (!visible) return;
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <section
      id="chapters"
      className="relative overflow-hidden bg-[#0E0E10] py-24 text-[#F2EEE7] sm:py-32 lg:py-40"
      aria-labelledby="chapters-heading"
    >
      {/* Subtle grain */}
      <div aria-hidden="true" className="film-grain pointer-events-none absolute inset-0 opacity-[0.04]" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#F2EEE7]/12 pb-8">
          <div>
            <p className="font-label text-[11px] tracking-[0.28em] text-[#B89A62] uppercase">
              02 — CHAPTERS OF LIFE
            </p>
            <h2
              id="chapters-heading"
              className="mt-4 font-display text-[clamp(2.4rem,5vw,4.6rem)] leading-[1.02] font-normal tracking-[-0.02em]"
            >
              THE YEARS THAT
              <br />
              <em className="text-[#D2BB8A] italic">MADE THE STORY</em>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-[#B9AFA0]">
            Structured like a collector&rsquo;s printed photography book. Early years remain
            respectfully open for authentic family prints — nothing fabricated, nothing assumed.
          </p>
        </div>

        {/* Printed Book Chapter Tabs */}
        <div
          className="mt-10 grid grid-cols-2 gap-px border border-[#F2EEE7]/12 bg-[#F2EEE7]/12 sm:grid-cols-3 lg:grid-cols-6"
          role="tablist"
          aria-label="Life chapters"
        >
          {CHAPTERS.map((ch, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={ch.number}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                className={`group flex cursor-pointer flex-col items-start gap-1.5 px-4 py-4 text-left transition-colors duration-300 ${
                  isActive
                    ? 'bg-[#F2EEE7] text-[#0A0A0B]'
                    : 'bg-[#0E0E10] text-[#B9AFA0] hover:bg-[#19181B] hover:text-[#F2EEE7]'
                }`}
              >
                <span
                  className={`font-label text-[10px] tracking-[0.24em] ${
                    isActive ? 'text-[#542B35]' : 'text-[#B89A62]'
                  }`}
                >
                  {ch.number}
                </span>
                <span className="font-display text-xl">{ch.year}</span>
                <span className="line-clamp-1 font-label text-[9px] tracking-[0.18em] uppercase opacity-75">
                  {ch.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Open Photography Book Spread */}
        <div className="mt-10 overflow-hidden border border-[#F2EEE7]/14 bg-[#141315] shadow-[0_40px_100px_rgba(0,0,0,0.55)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.number}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="grid min-h-[500px] grid-cols-1 lg:grid-cols-12"
            >
              {/* Left visual plate */}
              <div className="relative flex items-center justify-center border-b border-[#F2EEE7]/12 bg-[#0A0A0B] p-6 sm:p-10 lg:col-span-7 lg:border-r lg:border-b-0">
                {current.imageKind === 'personal' && current.image && (
                  <div className="w-full space-y-3">
                    <div className="corner-frame relative w-full overflow-hidden border border-[#F2EEE7]/18 bg-[#121213] p-2">
                      <img
                        src={current.image}
                        alt={current.imageAlt || current.title}
                        className="aspect-[2.2/1] w-full object-cover object-center"
                      />
                    </div>
                    <p className="font-label text-[10px] tracking-[0.24em] text-[#B89A62] uppercase">
                      {current.plateLabel}
                    </p>
                  </div>
                )}

                {current.imageKind === 'editorial' && current.image && (
                  <div className="w-full max-w-[440px] space-y-3">
                    <div className="relative overflow-hidden border border-[#F2EEE7]/16 bg-[#121213] p-2.5">
                      <img
                        src={current.image}
                        alt={current.imageAlt || current.title}
                        className="aspect-[3/4] max-h-[430px] w-full object-cover object-center"
                      />
                    </div>
                    <p className="font-label text-[10px] tracking-[0.22em] text-[#B9AFA0] uppercase">
                      {current.plateLabel}
                    </p>
                  </div>
                )}

                {current.imageKind === 'archival-blank' && (
                  <div className="flex aspect-[4/3] w-full max-w-[520px] flex-col items-center justify-center border border-dashed border-[#B89A62]/40 bg-[#111012] p-8 text-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#B89A62]/40 text-[#B89A62]">
                      <ImageIcon className="h-5 w-5" strokeWidth={1.5} />
                    </div>
                    <p className="mt-6 font-display text-6xl text-[#F2EEE7]/15 sm:text-7xl">
                      {current.year}
                    </p>
                    <p className="mt-4 font-label text-[10px] tracking-[0.28em] text-[#B89A62] uppercase">
                      {current.plateLabel}
                    </p>
                    <p className="mt-3 max-w-xs font-editorial text-lg text-[#B9AFA0] italic">
                      Reserved for an authentic photograph from the family album.
                    </p>
                  </div>
                )}
              </div>

              {/* Right editorial monograph page */}
              <div className="flex flex-col justify-between p-8 sm:p-12 lg:col-span-5">
                <div>
                  <div className="flex items-center justify-between font-label text-[10px] tracking-[0.28em] text-[#B89A62] uppercase">
                    <span>CHAPTER {current.number}</span>
                    <span>{current.year}</span>
                  </div>

                  <div className="my-6 h-px w-full bg-[#F2EEE7]/12" />

                  <p className="font-editorial text-lg text-[#B9AFA0] italic">{current.subtitle}</p>
                  <h3 className="mt-2 font-display text-3xl font-normal leading-tight text-[#F2EEE7] sm:text-4xl">
                    {current.title}
                  </h3>

                  <p className="mt-6 font-editorial text-2xl leading-relaxed text-[#F2EEE7]/92">
                    {current.caption}
                  </p>

                  <p className="mt-6 border-l border-[#B89A62]/60 pl-4 text-xs leading-relaxed text-[#858585]">
                    {current.note}
                  </p>
                </div>

                {/* Page turn navigation controls */}
                <div className="mt-10 flex items-center justify-between border-t border-[#F2EEE7]/12 pt-6">
                  <span className="font-label text-[11px] tracking-[0.24em] text-[#858585]">
                    PAGE {current.number} / 0{CHAPTERS.length}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous chapter"
                      className="flex h-10 w-10 cursor-pointer items-center justify-center border border-[#F2EEE7]/22 text-[#F2EEE7] transition-colors hover:border-[#B89A62] hover:text-[#B89A62]"
                    >
                      <ArrowLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next chapter"
                      className="flex h-10 w-10 cursor-pointer items-center justify-center border border-[#F2EEE7]/22 text-[#F2EEE7] transition-colors hover:border-[#B89A62] hover:text-[#B89A62]"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
