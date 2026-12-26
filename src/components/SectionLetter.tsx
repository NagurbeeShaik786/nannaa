import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MailOpen, RotateCcw } from 'lucide-react';

export const SectionLetter: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section
      id="letter"
      className="relative overflow-hidden bg-[#542B35] py-24 text-[#F2EEE7] sm:py-32 lg:py-40"
      aria-labelledby="letter-heading"
    >
      {/* Subtle velvet vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 42%, rgba(122,62,76,0.45) 0%, rgba(52,25,32,0.85) 68%, #281218 100%)',
        }}
      />
      <div aria-hidden="true" className="film-grain pointer-events-none absolute inset-0 opacity-[0.05]" />

      <div className="relative z-10 mx-auto max-w-[1160px] px-6 sm:px-10 lg:px-14">
        <div className="text-center">
          <p className="font-label text-[11px] tracking-[0.28em] text-[#D2BB8A] uppercase">
            07 — A PERSONAL LETTER
          </p>
          <h2
            id="letter-heading"
            className="mx-auto mt-4 max-w-3xl font-display text-[clamp(2.2rem,4.7vw,4.2rem)] leading-[1.06] font-normal text-[#F2EEE7]"
          >
            SOME WORDS ARE BETTER
            <br />
            <em className="text-[#E6D2AB] italic">FELT THAN SPOKEN.</em>
          </h2>
        </div>

        {/* Physical Envelope ↔ Open Letter Paper Transition */}
        <div className="mt-16 flex flex-col items-center">
          <AnimatePresence mode="wait">
            {!isOpen ? (
              <motion.div
                key="sealed-envelope"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -24, scale: 0.96 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="flex w-full max-w-[600px] flex-col items-center"
              >
                <button
                  type="button"
                  onClick={() => setIsOpen(true)}
                  className="group relative aspect-[16/10.5] w-full cursor-pointer overflow-hidden border border-[#B89A62]/45 bg-[#EFEAE0] text-[#272727] shadow-[0_40px_90px_rgba(18,7,10,0.62)] transition-transform duration-500 hover:-translate-y-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D2BB8A]"
                  aria-label="Open personal birthday letter"
                >
                  {/* Subtle envelope paper fibers */}
                  <div className="paper-texture absolute inset-0" />

                  {/* Triangular top envelope flap */}
                  <svg
                    viewBox="0 0 600 220"
                    className="absolute inset-x-0 top-0 w-full drop-shadow-[0_8px_12px_rgba(39,39,39,0.12)] transition-transform duration-700 origin-top group-hover:[transform:rotateX(18deg)]"
                    preserveAspectRatio="none"
                  >
                    <polygon points="0,0 600,0 300,208" fill="#E6DFD2" stroke="#C8BFA8" strokeWidth="1" />
                  </svg>

                  {/* Bottom side fold lines */}
                  <svg
                    viewBox="0 0 600 390"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                    preserveAspectRatio="none"
                  >
                    <line x1="0" y1="390" x2="300" y2="196" stroke="#C8BFA8" strokeWidth="1" opacity="0.65" />
                    <line x1="600" y1="390" x2="300" y2="196" stroke="#C8BFA8" strokeWidth="1" opacity="0.65" />
                  </svg>

                  {/* Wax-seal inspired antique gold monogram */}
                  <div className="absolute top-[52%] left-1/2 z-10 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-[#D2BB8A] bg-[#542B35] text-[#F2EEE7] shadow-[0_12px_28px_rgba(39,39,39,0.35)] transition-transform duration-500 group-hover:scale-105">
                    <span className="font-display text-2xl leading-none text-[#E6D2AB]">22</span>
                    <span className="mt-0.5 font-label text-[7px] tracking-[0.26em] text-[#D2BB8A] uppercase">
                      FOR YOU
                    </span>
                  </div>

                  {/* Subtle bottom label */}
                  <div className="absolute inset-x-0 bottom-5 z-10 flex items-center justify-center gap-2 font-label text-[10px] tracking-[0.26em] text-[#542B35] uppercase">
                    <MailOpen className="h-3.5 w-3.5" />
                    <span>Open the Letter</span>
                  </div>
                </button>

                <p className="mt-6 font-editorial text-lg text-[#E6D2AB]/85 italic">
                  27 December 2026 · From Nanna
                </p>
              </motion.div>
            ) : (
              <motion.article
                key="opened-letter"
                initial={{ opacity: 0, y: 40, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="paper-texture relative w-full max-w-[820px] border border-[#B89A62]/35 bg-[#F6F2EA] px-7 py-12 text-[#272727] shadow-[0_45px_110px_rgba(18,7,10,0.68)] sm:px-14 sm:py-16"
              >
                {/* Letter header with postage stamp & keepsake photo */}
                <div className="flex flex-wrap items-start justify-between gap-6 border-b border-[#272727]/14 pb-8">
                  <div>
                    <p className="font-label text-[10px] tracking-[0.28em] text-[#B89A62] uppercase">
                      PRIVATE LETTER · ISSUE 22
                    </p>
                    <p className="mt-2 font-editorial text-xl text-[#542B35] italic">
                      27 December 2026
                    </p>
                  </div>

                  {/* Miniature tucked photograph keepsake */}
                  <div className="w-24 shrink-0 rotate-2 border border-[#272727]/14 bg-[#FFFDF9] p-1.5 shadow-[0_10px_24px_rgba(39,39,39,0.16)] sm:w-28">
                    <img
                      src="/photos/shared-memory.jpg"
                      alt="Keepsake photograph together"
                      className="aspect-square w-full object-cover object-center"
                    />
                  </div>
                </div>

                {/* Sincere, personal letter body */}
                <div className="mt-10 space-y-6 font-editorial text-[21px] leading-[1.7] text-[#22201E] sm:text-[23px]">
                  <p className="text-[#542B35]">My dear brother,</p>

                  <p>
                    Happy 22nd birthday. I know I am not always the best at saying what I actually
                    feel out loud, so I wanted to write these words down somewhere quiet — just
                    between us, without rushing past them.
                  </p>

                  <p>
                    You mean far more to me than I usually show. I know I haven&rsquo;t always been
                    perfect either. There have been moments where my words or actions may have hurt
                    you, or made things harder than they needed to be. I am genuinely sorry for
                    those moments. I never want distance or silence to grow between us where
                    understanding should be.
                  </p>

                  <p>
                    Thank you for being in my life — for the quiet support, the belief, and the
                    encouragement you&rsquo;ve given me, especially when things felt heavy. This
                    past year has brought moments where some of my dreams finally began turning
                    real, and having your presence and support beside that journey has meant more
                    than I can put neatly into a single sentence.
                  </p>

                  <p>
                    I know I might not always be the person standing right next to you during every
                    big celebration or loud milestone. Still, I want you to always know this: when
                    life gets difficult, confusing, or exhausting, I want to be someone you can
                    genuinely count on.
                  </p>

                  <p>
                    For twenty-two and everything after, I wish you real success — the kind that
                    brings peace, not just applause. I wish you happiness that stays, honest
                    relationships that make you feel understood, the courage to keep building your
                    own path, and the quiet strength to rise every time something doesn&rsquo;t go
                    to plan.
                  </p>

                  <p>
                    More than anything, I hope we keep talking honestly, keep learning to understand
                    each other better, and keep protecting the bond we share — no matter how fast
                    life moves around us.
                  </p>

                  <div className="pt-8">
                    <p className="font-editorial text-xl text-[#55524D] italic">
                      Always cheering for you,
                    </p>
                    <p className="mt-3 font-hand text-4xl font-semibold text-[#542B35] sm:text-5xl">
                      I LOVE YOU, NANNA. ❤️
                    </p>
                  </div>
                </div>

                {/* Refold button */}
                <div className="mt-12 flex items-center justify-between border-t border-[#272727]/14 pt-6">
                  <span className="font-label text-[10px] tracking-[0.24em] text-[#858585] uppercase">
                    KEPT IN THE ARCHIVE · 2026
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="inline-flex cursor-pointer items-center gap-2 font-label text-[10px] tracking-[0.24em] text-[#542B35] uppercase transition-opacity hover:opacity-70"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Fold Envelope</span>
                  </button>
                </div>
              </motion.article>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
