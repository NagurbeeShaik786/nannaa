import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { EDITION_META } from '../data/edition';

export const SectionPerson: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [34, -34]);
  const giantNumeralX = useTransform(scrollYProgress, [0, 1], [-24, 24]);

  return (
    <section
      id="person"
      ref={sectionRef}
      className="paper-texture relative overflow-hidden bg-[#F2EEE7] py-24 text-[#272727] sm:py-32 lg:py-40"
      aria-labelledby="person-heading"
    >
      {/* Subtle oversized background editorial numeral */}
      <motion.div
        aria-hidden="true"
        style={{ x: giantNumeralX }}
        className="pointer-events-none absolute -top-12 right-0 select-none font-display text-[clamp(14rem,30vw,28rem)] leading-none text-[#272727]/[0.04]"
      >
        22
      </motion.div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Section index & hairline */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#272727]/15 pb-5">
          <div className="flex items-center gap-4">
            <span className="font-label text-[11px] tracking-[0.28em] text-[#B89A62] uppercase">
              01 — THE PERSON
            </span>
          </div>
          <span className="font-label text-[10px] tracking-[0.24em] text-[#858585] uppercase">
            PORTRAIT EDITION · {EDITION_META.dob} — {EDITION_META.birthday}
          </span>
        </div>

        {/* Main asymmetric split editorial layout */}
        <div className="mt-14 grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Portrait occupying majority visual weight */}
          <div className="lg:col-span-7">
            <motion.figure
              style={{ y: portraitY }}
              initial={{ opacity: 0, clipPath: 'inset(6% 0% 6% 0%)' }}
              whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto max-w-[680px]"
            >
              {/* Crisp gallery mat frame */}
              <div className="border border-[#272727]/14 bg-[#F7F4EE] p-3 shadow-[0_30px_80px_rgba(39,39,39,0.12)] sm:p-5">
                <div className="relative aspect-square w-full overflow-hidden bg-[#181615]">
                  <img
                    src="/photos/shared-memory.jpg"
                    alt="Original evening portrait of my brother in a deep wine shirt alongside me in a red and gold saree"
                    className="h-full w-full object-cover object-center transition-transform duration-1000 hover:scale-[1.02]"
                    loading="eager"
                  />
                </div>
                <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#272727]/12 pt-3 font-label text-[10px] tracking-[0.22em] text-[#858585] uppercase">
                  <span>FIG. 01 — ORIGINAL SUPPLIED PHOTOGRAPH</span>
                  <span>NO ALTERATIONS · FULL FRAME</span>
                </figcaption>
              </div>

              {/* Delicate editorial margin annotation */}
              <div className="mt-4 hidden items-center gap-3 sm:flex">
                <span className="h-px w-10 bg-[#B89A62]" />
                <span className="font-editorial text-lg text-[#542B35] italic">
                  Preserved exactly as photographed — authentic and unfiltered.
                </span>
              </div>
            </motion.figure>
          </div>

          {/* Opposite editorial typography column */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="font-label text-[11px] tracking-[0.3em] text-[#542B35] uppercase">
                COLLECTOR&rsquo;S PROFILE
              </p>

              <h2
                id="person-heading"
                className="mt-4 font-display text-[clamp(2.8rem,5.2vw,4.9rem)] leading-[0.98] font-normal tracking-[-0.02em] text-[#0A0A0B]"
              >
                MORE THAN
                <br />
                JUST A <em className="font-normal text-[#542B35] italic">NUMBER</em>
              </h2>

              <div className="my-8 flex items-baseline gap-4 border-y border-[#272727]/15 py-6">
                <span className="font-display text-6xl text-[#B89A62] sm:text-7xl">22</span>
                <span className="font-label text-xs tracking-[0.32em] text-[#272727] uppercase">
                  YEARS
                </span>
              </div>

              <p className="font-editorial text-2xl leading-snug text-[#0A0A0B] sm:text-3xl">
                STILL DISCOVERING.
                <br />
                STILL GROWING.
                <br />
                <span className="text-[#542B35] italic">STILL BECOMING.</span>
              </p>

              <div className="mt-8 space-y-4 border-l border-[#B89A62] pl-5">
                <p className="font-label text-[11px] leading-relaxed tracking-[0.22em] text-[#272727] uppercase">
                  {EDITION_META.tagline}
                </p>
                <p className="text-sm leading-relaxed text-[#55524D]">
                  {EDITION_META.secondaryTagline}
                </p>
              </div>

              {/* Minimal editorial index notes */}
              <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-[#272727]/15 pt-6">
                <div>
                  <dt className="font-label text-[9px] tracking-[0.26em] text-[#858585] uppercase">
                    First Chapter
                  </dt>
                  <dd className="mt-1 font-editorial text-xl text-[#0A0A0B]">27 Dec 2004</dd>
                </div>
                <div>
                  <dt className="font-label text-[9px] tracking-[0.26em] text-[#858585] uppercase">
                    Current Edition
                  </dt>
                  <dd className="mt-1 font-editorial text-xl text-[#0A0A0B]">27 Dec 2026</dd>
                </div>
              </dl>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
