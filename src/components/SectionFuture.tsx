import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { BIRTHDAY_WISHES } from '../data/edition';
import { FutureHorizonScene } from './artwork/FutureHorizonScene';

const HORIZON_LINES = [
  'MORE TO DISCOVER.',
  'MORE TO EXPERIENCE.',
  'MORE TO ACHIEVE.',
  'MORE REASONS TO SMILE.',
];

export const SectionFuture: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const [openedWishes, setOpenedWishes] = useState<number[]>([]);

  const toggleWish = (id: number) => {
    setOpenedWishes((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section
      id="future"
      ref={containerRef}
      className="relative overflow-hidden bg-[#0D0C0E] py-28 text-[#F2EEE7] sm:py-36 lg:py-44"
      aria-labelledby="future-heading"
    >
      <FutureHorizonScene scrollProgress={scrollYProgress} />

      <div className="relative z-10 mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14">
        <div className="max-w-4xl">
          <p className="font-label text-[11px] tracking-[0.28em] text-[#D2BB8A] uppercase">
            06 — THE NEXT 22 YEARS
          </p>
          <h2
            id="future-heading"
            className="mt-5 font-display text-[clamp(2.3rem,4.9vw,4.6rem)] leading-[1.05] font-normal text-[#F2EEE7]"
          >
            THE FUTURE IS NOT A DESTINATION.
            <br />
            <em className="text-[#E6D2AB] italic">IT IS SOMETHING YOU CREATE.</em>
          </h2>
        </div>

        {/* Sequential poetic reveals */}
        <div className="mt-20 space-y-6 border-l border-[#D2BB8A]/45 pl-6 sm:mt-24 sm:space-y-9 sm:pl-10">
          {HORIZON_LINES.map((line, idx) => (
            <motion.p
              key={line}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.45 }}
              transition={{ duration: 0.85, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[clamp(1.75rem,3.6vw,3.3rem)] tracking-[-0.01em] text-[#F2EEE7]"
            >
              {line}
            </motion.p>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9 }}
          className="mt-14 max-w-2xl font-editorial text-2xl leading-relaxed text-[#F2EEE7]/92 italic sm:text-3xl"
        >
          &ldquo;Twenty-two is not the finish line. It is another beginning.&rdquo;
        </motion.p>

        {/* Interactive Birthday Wishes Folio */}
        <div className="mt-24 border-t border-[#F2EEE7]/20 pt-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-label text-[10px] tracking-[0.28em] text-[#D2BB8A] uppercase">
                COLLECTOR&rsquo;S WISH ARCHIVE
              </p>
              <h3 className="mt-2 font-display text-2xl text-[#F2EEE7] sm:text-3xl">
                Six Wishes for Year Twenty-Two
              </h3>
            </div>
            <p className="font-editorial text-lg text-[#F2EEE7]/78 italic">
              Select any seal to open a note.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {BIRTHDAY_WISHES.map((wish) => {
              const isOpen = openedWishes.includes(wish.id);
              return (
                <button
                  key={wish.id}
                  type="button"
                  onClick={() => toggleWish(wish.id)}
                  aria-expanded={isOpen}
                  className={`group flex min-h-[188px] cursor-pointer flex-col justify-between border p-6 text-left transition-all duration-500 ${
                    isOpen
                      ? 'border-[#D2BB8A]/70 bg-[#F2EEE7] text-[#272727] shadow-[0_24px_60px_rgba(0,0,0,0.45)]'
                      : 'border-[#F2EEE7]/22 bg-[#0A0A0B]/62 text-[#F2EEE7] backdrop-blur-md hover:border-[#D2BB8A]/65'
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <span
                      className={`font-display text-2xl ${
                        isOpen ? 'text-[#542B35]' : 'text-[#D2BB8A]'
                      }`}
                    >
                      {wish.numeral}
                    </span>
                    <Sparkles
                      className={`h-4 w-4 transition-opacity ${
                        isOpen ? 'text-[#B89A62] opacity-100' : 'text-[#D2BB8A] opacity-55 group-hover:opacity-100'
                      }`}
                    />
                  </div>

                  <AnimatePresence mode="wait">
                    {isOpen ? (
                      <motion.div
                        key="open"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.35 }}
                        className="mt-4"
                      >
                        <p className="font-label text-[10px] tracking-[0.22em] text-[#542B35] uppercase">
                          {wish.title}
                        </p>
                        <p className="mt-2 font-editorial text-lg leading-relaxed text-[#272727]">
                          {wish.message}
                        </p>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="closed"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="mt-4"
                      >
                        <p className="font-display text-xl text-[#F2EEE7]">{wish.title}</p>
                        <p className="mt-1 font-label text-[10px] tracking-[0.22em] text-[#D2BB8A] uppercase">
                          Tap to unseal
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
