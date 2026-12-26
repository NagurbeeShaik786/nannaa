import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GAMING_EXHIBITS, TECH_FEATURES } from '../data/edition';
import { GamingSanctuaryScene } from './artwork/GamingSanctuaryScene';
import { EngineeringCoreSculpture } from './artwork/EngineeringCoreSculpture';

gsap.registerPlugin(ScrollTrigger);

export const SectionWorlds: React.FC = () => {
  const [gamingIdx, setGamingIdx] = useState(0);
  const currentGaming = GAMING_EXHIBITS[gamingIdx];
  const autoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !autoRef.current) return;

    const ctx = gsap.context(() => {
      const plates = gsap.utils.toArray<HTMLElement>('.auto-parallax-img');
      plates.forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -5, scale: 1.09 },
          {
            yPercent: 5,
            scale: 1.03,
            ease: 'none',
            scrollTrigger: {
              trigger: img.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.1,
            },
          }
        );
      });
    }, autoRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="worlds" className="relative overflow-hidden" aria-labelledby="worlds-heading">
      {/* =======================================================
          EXHIBITION A — GAMING (MIDNIGHT CINEMA)
      ======================================================== */}
      <div className="relative bg-[#0A0A0B] py-24 text-[#F2EEE7] sm:py-32">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#F2EEE7]/12 pb-8">
            <div>
              <p className="font-label text-[11px] tracking-[0.28em] text-[#B89A62] uppercase">
                03 — HIS WORLD
              </p>
              <h2
                id="worlds-heading"
                className="mt-4 font-display text-[clamp(2.5rem,5.4vw,5rem)] leading-[1] font-normal tracking-[-0.02em]"
              >
                A MIND WITH
                <br />
                <em className="text-[#D2BB8A] italic">MANY WORLDS</em>
              </h2>
            </div>

            <div className="max-w-sm">
              <p className="font-label text-[10px] tracking-[0.26em] text-[#B89A62] uppercase">
                A. GAMING EXHIBITION
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#B9AFA0]">
                PlayStation 5, open-world avenues, mythological scale, and soaring city skylines —
                reimagined as calm architectural cinema.
              </p>
            </div>
          </div>

          {/* Widescreen cinema viewer */}
          <div className="mt-12 overflow-hidden border border-[#F2EEE7]/14 bg-[#070708]">
            <div className="relative aspect-[16/9] w-full overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentGaming.id}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  {currentGaming.customScene === 'sanctuary' ? (
                    <GamingSanctuaryScene />
                  ) : (
                    <img
                      src={currentGaming.image}
                      alt={currentGaming.alt}
                      className="animate-ken-burns h-full w-full object-cover object-center"
                      loading="lazy"
                    />
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(10,10,11,0.18) 0%, rgba(10,10,11,0.08) 45%, rgba(10,10,11,0.86) 100%)',
                    }}
                  />
                </motion.div>
              </AnimatePresence>

              {/* Editorial caption overlay anchored bottom-left */}
              <div className="absolute inset-x-0 bottom-0 z-10 p-6 sm:p-10 lg:p-12">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`cap-${currentGaming.id}`}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.45 }}
                    className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
                  >
                    <div className="max-w-xl">
                      <p className="font-label text-[10px] tracking-[0.26em] text-[#B89A62] uppercase">
                        EXHIBITION {currentGaming.index} · {currentGaming.reference}
                      </p>
                      <h3 className="mt-2 font-display text-2xl text-[#F2EEE7] sm:text-4xl">
                        {currentGaming.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#F2EEE7]/82 sm:text-base">
                        {currentGaming.description}
                      </p>
                    </div>
                    <span className="shrink-0 font-editorial text-lg text-[#D2BB8A] italic">
                      {currentGaming.mood}
                    </span>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Horizontal exhibition index selector */}
            <div
              className="grid grid-cols-2 border-t border-[#F2EEE7]/12 sm:grid-cols-3 lg:grid-cols-5"
              role="tablist"
              aria-label="Gaming exhibition rooms"
            >
              {GAMING_EXHIBITS.map((item, idx) => {
                const active = idx === gamingIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setGamingIdx(idx)}
                    className={`cursor-pointer border-r border-[#F2EEE7]/10 px-5 py-4 text-left transition-colors last:border-r-0 ${
                      active
                        ? 'bg-[#F2EEE7] text-[#0A0A0B]'
                        : 'bg-[#0C0C0E] text-[#B9AFA0] hover:bg-[#171618] hover:text-[#F2EEE7]'
                    }`}
                  >
                    <span
                      className={`block font-label text-[10px] tracking-[0.22em] ${
                        active ? 'text-[#542B35]' : 'text-[#B89A62]'
                      }`}
                    >
                      {item.index}
                    </span>
                    <span className="mt-1 block truncate font-label text-[11px] tracking-[0.12em] uppercase">
                      {item.reference.split('·')[0].trim()}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* =======================================================
          EXHIBITION B — TECHNOLOGY EDITORIAL (WARM IVORY SPREAD)
      ======================================================== */}
      <div className="paper-texture relative bg-[#F2EEE7] py-24 text-[#272727] sm:py-32 lg:py-36">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 items-end gap-8 border-b border-[#272727]/15 pb-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="font-label text-[11px] tracking-[0.28em] text-[#542B35] uppercase">
                B. TECHNOLOGY EDITORIAL FEATURE
              </p>
              <h3 className="mt-4 font-display text-[clamp(2.2rem,4.4vw,4.1rem)] leading-[1.06] font-normal text-[#0A0A0B]">
                POWER IS NOT JUST ABOUT SPEED.
                <br />
                <em className="text-[#542B35] italic">IT IS ABOUT POSSIBILITIES.</em>
              </h3>
            </div>
            <p className="text-sm leading-relaxed text-[#55524D] lg:col-span-4">
              From flagship mobile architecture (iQOO &amp; Xiaomi) to the parallel computing vision
              of NVIDIA and Jensen Huang — appreciating machines crafted to expand human creation.
            </p>
          </div>

          {/* Alternating luxury magazine rows (no dashboard cards!) */}
          <div className="mt-16 space-y-20 lg:space-y-28">
            {TECH_FEATURES.map((tech, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <motion.article
                  key={tech.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                  className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14"
                >
                  <div className={`lg:col-span-7 ${reversed ? 'lg:order-2' : ''}`}>
                    <div className="overflow-hidden border border-[#272727]/14 bg-[#101012] p-2 shadow-[0_24px_60px_rgba(39,39,39,0.12)]">
                      <img
                        src={tech.image}
                        alt={tech.alt}
                        loading="lazy"
                        className="aspect-[4/3] w-full object-cover transition-transform duration-1000 hover:scale-[1.03]"
                      />
                    </div>
                  </div>

                  <div className={`lg:col-span-5 ${reversed ? 'lg:order-1' : ''}`}>
                    <div className="flex items-center gap-4">
                      <span className="font-display text-2xl text-[#B89A62]">{tech.index}</span>
                      <span className="h-px w-8 bg-[#272727]/25" />
                      <span className="font-label text-[10px] tracking-[0.26em] text-[#858585] uppercase">
                        {tech.category}
                      </span>
                    </div>

                    <h4 className="mt-5 font-display text-3xl text-[#0A0A0B] sm:text-4xl">
                      {tech.title}
                    </h4>
                    <p className="mt-2 font-editorial text-xl text-[#542B35] italic">
                      {tech.reference}
                    </p>
                    <p className="mt-5 text-base leading-relaxed text-[#272727]">{tech.summary}</p>
                    <p className="mt-3 border-l border-[#B89A62] pl-4 text-sm leading-relaxed text-[#55524D]">
                      {tech.detail}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>

      {/* =======================================================
          EXHIBITION C — PRECISION ENGINEERING (IRON MAN INSPIRATION)
      ======================================================== */}
      <div className="relative overflow-hidden bg-[#150E10] py-24 text-[#F2EEE7] sm:py-32 lg:py-40">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 30% 50%, rgba(84,43,53,0.45) 0%, rgba(16,12,13,0.92) 60%, #0A0A0B 100%)',
          }}
        />
        <div className="relative z-10 mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-14 px-6 sm:px-10 lg:grid-cols-12 lg:px-14">
          <div className="flex justify-center lg:col-span-6">
            <EngineeringCoreSculpture />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <p className="font-label text-[11px] tracking-[0.28em] text-[#B89A62] uppercase">
              C. ENGINEERING EXHIBITION · INSPIRED BY TONY STARK
            </p>
            <h3 className="mt-5 font-display text-[clamp(2.4rem,4.8vw,4.5rem)] leading-[1.03] font-normal">
              IMAGINATION.
              <br />
              ENGINEERING.
              <br />
              <em className="text-[#D2BB8A] italic">POSSIBILITY.</em>
            </h3>
            <p className="mt-7 max-w-lg font-editorial text-2xl leading-relaxed text-[#F2EEE7]/88">
              An original sculptural study in brushed antique gold, anodized crimson-wine, and
              machined geometry — honoring the spirit of building ideas that once sounded impossible.
            </p>
            <div className="mt-8 grid max-w-lg grid-cols-3 gap-6 border-t border-[#F2EEE7]/14 pt-6">
              <div>
                <p className="font-label text-[9px] tracking-[0.22em] text-[#B89A62] uppercase">
                  Medium
                </p>
                <p className="mt-1 text-xs text-[#B9AFA0]">Original Vector Sculpture</p>
              </div>
              <div>
                <p className="font-label text-[9px] tracking-[0.22em] text-[#B89A62] uppercase">
                  Palette
                </p>
                <p className="mt-1 text-xs text-[#B9AFA0]">Wine · Gold · Titanium</p>
              </div>
              <div>
                <p className="font-label text-[9px] tracking-[0.22em] text-[#B89A62] uppercase">
                  Note
                </p>
                <p className="mt-1 text-xs text-[#B9AFA0]">Artistic Tribute Only</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* =======================================================
          EXHIBITION D — AUTOMOBILES (TWO DRAMATIC PLATES)
      ======================================================== */}
      <div ref={autoRef} className="bg-[#0A0A0B] py-24 text-[#F2EEE7] sm:py-32">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#F2EEE7]/12 pb-8">
            <div>
              <p className="font-label text-[11px] tracking-[0.28em] text-[#B89A62] uppercase">
                D. AUTOMOTIVE PHOTOGRAPHY EXHIBITION
              </p>
              <h3 className="mt-4 font-display text-[clamp(2.3rem,4.6vw,4.2rem)] leading-[1.02] font-normal">
                FORM, TERRAIN <em className="text-[#D2BB8A] italic">&amp; PRESENCE</em>
              </h3>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#B9AFA0]">
              Two distinct moods — rugged mountain freedom and hushed architectural sculpture.
            </p>
          </div>

          <div className="mt-14 space-y-16">
            {/* Plate 01 — Mahindra Thar (Outdoor Rugged) */}
            <motion.figure
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden border border-[#F2EEE7]/14"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <img
                  src="/images/garage-thar.jpg"
                  alt="Matte black rugged off-road SUV parked on a misty mountain ridge"
                  loading="lazy"
                  className="auto-parallax-img h-full w-full object-cover will-change-transform"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(90deg, rgba(10,10,11,0.78) 0%, rgba(10,10,11,0.18) 55%, rgba(10,10,11,0.2) 100%)',
                  }}
                />
                <figcaption className="absolute inset-0 flex flex-col justify-between p-6 sm:p-10 lg:p-14">
                  <span className="font-label text-[10px] tracking-[0.28em] text-[#B89A62] uppercase">
                    PLATE 01 · OUTDOOR EDITION
                  </span>
                  <div className="max-w-md">
                    <h4 className="font-display text-3xl text-[#F2EEE7] sm:text-5xl">
                      Mahindra Thar
                    </h4>
                    <p className="mt-2 font-editorial text-xl text-[#D2BB8A] italic sm:text-2xl">
                      Built for the unmapped.
                    </p>
                    <p className="mt-3 hidden text-sm leading-relaxed text-[#F2EEE7]/78 sm:block">
                      Mist, wet stone, and quiet elevation — a machine that belongs wherever the
                      pavement ends.
                    </p>
                  </div>
                </figcaption>
              </div>
            </motion.figure>

            {/* Plate 02 — Lamborghini (Brutalist Luxury Studio) */}
            <motion.figure
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden border border-[#F2EEE7]/14"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <img
                  src="/images/garage-lambo.jpg"
                  alt="Matte grey wedge supercar photographed inside a brutalist concrete studio"
                  loading="lazy"
                  className="auto-parallax-img h-full w-full object-cover will-change-transform"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(270deg, rgba(10,10,11,0.8) 0%, rgba(10,10,11,0.18) 55%, rgba(10,10,11,0.18) 100%)',
                  }}
                />
                <figcaption className="absolute inset-0 flex flex-col items-end justify-between p-6 text-right sm:p-10 lg:p-14">
                  <span className="font-label text-[10px] tracking-[0.28em] text-[#B89A62] uppercase">
                    PLATE 02 · STUDIO EDITION
                  </span>
                  <div className="max-w-md">
                    <h4 className="font-display text-3xl text-[#F2EEE7] sm:text-5xl">
                      Lamborghini
                    </h4>
                    <p className="mt-2 font-editorial text-xl text-[#D2BB8A] italic sm:text-2xl">
                      Sculpted for stillness and speed.
                    </p>
                    <p className="mt-3 hidden text-sm leading-relaxed text-[#F2EEE7]/78 sm:block">
                      Raw concrete, a single blade of light, and pure geometric intent.
                    </p>
                  </div>
                </figcaption>
              </div>
            </motion.figure>
          </div>
        </div>
      </div>
    </section>
  );
};
