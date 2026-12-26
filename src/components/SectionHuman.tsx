import React from 'react';
import { motion } from 'framer-motion';
import { HUMAN_PILLARS } from '../data/edition';

export const SectionHuman: React.FC = () => {
  return (
    <section
      id="human"
      className="relative overflow-hidden bg-[#EAE4D9] py-24 text-[#272727] sm:py-32 lg:py-40"
      aria-labelledby="human-heading"
    >
      <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14">
        <div className="max-w-4xl">
          <p className="font-label text-[11px] tracking-[0.28em] text-[#542B35] uppercase">
            05 — THE HUMAN BEHIND THE INTERESTS
          </p>
          <h2
            id="human-heading"
            className="mt-4 font-display text-[clamp(2.5rem,5vw,4.7rem)] leading-[1.03] font-normal text-[#0A0A0B]"
          >
            BEHIND THE THINGS <em className="text-[#542B35] italic">HE LOVES</em>
          </h2>
          <p className="mt-8 font-editorial text-[clamp(1.6rem,3vw,2.35rem)] leading-snug text-[#272727] italic">
            &ldquo;Beyond every interest, every dream and every ambition, there is a person
            creating his own story.&rdquo;
          </p>
        </div>

        {/* Full-width quiet personal photograph mat */}
        <motion.figure
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 border border-[#272727]/12 bg-[#F7F4EE] p-3 shadow-[0_24px_65px_rgba(39,39,39,0.1)] sm:p-5"
        >
          <div className="overflow-hidden bg-[#181614]">
            <img
              src="/photos/global-background.jpg"
              alt="Personal outdoor photograph together among sunlit trees"
              loading="lazy"
              className="aspect-[2.2/1] w-full object-cover object-center"
            />
          </div>
          <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 font-label text-[10px] tracking-[0.22em] text-[#858585] uppercase">
            <span>PERSONAL PHOTOGRAPH · UNEDITED</span>
            <span>NO CARS. NO SCREENS. JUST LIFE.</span>
          </figcaption>
        </motion.figure>

        {/* Quiet 2-column numbered editorial list — NO boxes or cards */}
        <div className="mt-20 grid grid-cols-1 gap-x-16 gap-y-2 md:grid-cols-2">
          {HUMAN_PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.index}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: idx * 0.04 }}
              className="border-t border-[#272727]/16 py-6"
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-2xl text-[#0A0A0B] sm:text-[26px]">
                  {pillar.label}
                </h3>
                <span className="font-label text-[10px] tracking-[0.24em] text-[#B89A62]">
                  {pillar.index}
                </span>
              </div>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-[#55524D]">{pillar.note}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
