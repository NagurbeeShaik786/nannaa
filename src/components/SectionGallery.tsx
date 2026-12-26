import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/edition';

export const SectionGallery: React.FC = () => {
  const [selected, setSelected] = useState<GalleryItem | null>(null);
  const [zoomed, setZoomed] = useState(false);

  const selectedIndex = selected
    ? GALLERY_ITEMS.findIndex((item) => item.id === selected.id)
    : -1;

  const openNext = () => {
    if (selectedIndex < 0) return;
    setZoomed(false);
    setSelected(GALLERY_ITEMS[(selectedIndex + 1) % GALLERY_ITEMS.length]);
  };

  const openPrev = () => {
    if (selectedIndex < 0) return;
    setZoomed(false);
    setSelected(GALLERY_ITEMS[(selectedIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length]);
  };

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setZoomed(false);
        setSelected(null);
      }
      if (e.key === 'ArrowRight') openNext();
      if (e.key === 'ArrowLeft') openPrev();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [selected, selectedIndex]);

  const personalEvening = GALLERY_ITEMS[0];
  const personalGrove = GALLERY_ITEMS[1];
  const studyRain = GALLERY_ITEMS[2];
  const studyCamera = GALLERY_ITEMS[3];

  return (
    <section
      id="gallery"
      className="paper-texture relative bg-[#F2EEE7] py-24 text-[#272727] sm:py-32 lg:py-40"
      aria-labelledby="gallery-heading"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Heading */}
        <div className="grid grid-cols-1 items-end gap-6 border-b border-[#272727]/15 pb-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="font-label text-[11px] tracking-[0.28em] text-[#542B35] uppercase">
              04 — THE ART OF SEEING
            </p>
            <h2
              id="gallery-heading"
              className="mt-4 font-display text-[clamp(2.3rem,4.7vw,4.3rem)] leading-[1.04] font-normal text-[#0A0A0B]"
            >
              NOT EVERYONE SEES THE WORLD
              <br />
              <em className="text-[#542B35] italic">THE SAME WAY.</em>
            </h2>
          </div>
          <p className="font-editorial text-2xl text-[#55524D] italic lg:col-span-4 lg:text-right">
            &ldquo;Some people notice the details others miss.&rdquo;
          </p>
        </div>

        {/* Asymmetrical Museum Gallery Wall */}
        <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Large framed personal square photograph */}
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85 }}
            onClick={() => setSelected(personalEvening)}
            className="group cursor-pointer text-left lg:col-span-6"
          >
            <div className="border border-[#272727]/16 bg-[#F7F4EE] p-4 shadow-[0_28px_70px_rgba(39,39,39,0.12)] sm:p-6">
              <div className="relative aspect-square overflow-hidden bg-[#141312]">
                <img
                  src={personalEvening.image}
                  alt={personalEvening.alt}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-1000 group-hover:scale-[1.03]"
                />
                <span className="absolute right-4 bottom-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#0A0A0B]/70 text-[#F2EEE7] opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                  <Expand className="h-4 w-4" />
                </span>
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-4">
                <div>
                  <span className="font-label text-[10px] tracking-[0.22em] text-[#B89A62] uppercase">
                    {personalEvening.sourceType} · {personalEvening.frame}
                  </span>
                  <h3 className="mt-1 font-display text-2xl text-[#0A0A0B]">
                    {personalEvening.title}
                  </h3>
                </div>
                <span className="font-editorial text-base text-[#858585] italic">View</span>
              </div>
            </div>
          </motion.button>

          {/* Right column: wide personal print + polaroid-style diptych studies */}
          <div className="space-y-10 lg:col-span-6 lg:pt-12">
            {/* Wide personal print */}
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.85, delay: 0.1 }}
              onClick={() => setSelected(personalGrove)}
              className="group block w-full cursor-pointer text-left"
            >
              <div className="border border-[#272727]/16 bg-[#F7F4EE] p-4 shadow-[0_24px_60px_rgba(39,39,39,0.1)]">
                <div className="relative aspect-[2.2/1] overflow-hidden bg-[#141312]">
                  <img
                    src={personalGrove.image}
                    alt={personalGrove.alt}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-1000 group-hover:scale-[1.03]"
                  />
                  <span className="absolute right-3 bottom-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#0A0A0B]/70 text-[#F2EEE7] opacity-0 transition-opacity group-hover:opacity-100">
                    <Expand className="h-3.5 w-3.5" />
                  </span>
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <div>
                    <span className="font-label text-[10px] tracking-[0.22em] text-[#B89A62] uppercase">
                      {personalGrove.sourceType} · {personalGrove.frame}
                    </span>
                    <h3 className="mt-1 font-display text-xl text-[#0A0A0B]">
                      {personalGrove.title}
                    </h3>
                  </div>
                  <span className="font-editorial text-base text-[#858585] italic">Full Frame</span>
                </div>
              </div>
            </motion.button>

            {/* Polaroid-inspired diptych of editorial studies */}
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
              {[studyRain, studyCamera].map((study, i) => (
                <motion.button
                  key={study.id}
                  type="button"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.8, delay: 0.15 + i * 0.1 }}
                  onClick={() => setSelected(study)}
                  className={`group cursor-pointer bg-[#FAF8F3] p-3 pb-7 text-left shadow-[0_22px_50px_rgba(39,39,39,0.12)] transition-transform duration-500 hover:-translate-y-1.5 ${
                    i === 0 ? 'sm:-rotate-1' : 'sm:rotate-1'
                  }`}
                >
                  <div className="relative aspect-[3/4] overflow-hidden bg-[#121212]">
                    <img
                      src={study.image}
                      alt={study.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-[1.04]"
                    />
                  </div>
                  <p className="mt-3 font-hand text-xl text-[#272727]">{study.title}</p>
                  <p className="font-label text-[9px] tracking-[0.2em] text-[#858585] uppercase">
                    {study.sourceType}
                  </p>
                </motion.button>
              ))}
            </div>
          </div>
        </div>

        {/* 35mm Film Contact Sheet Strip */}
        <div className="mt-20 overflow-hidden bg-[#111112] text-[#F2EEE7] shadow-[0_28px_70px_rgba(10,10,11,0.18)]">
          <div className="sprocket-strip h-5 w-full border-b border-[#F2EEE7]/10" />
          <div className="grid grid-cols-2 gap-4 px-5 py-6 sm:grid-cols-4 sm:px-8">
            {GALLERY_ITEMS.map((item) => (
              <button
                key={`strip-${item.id}`}
                type="button"
                onClick={() => setSelected(item)}
                className="group cursor-pointer text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B89A62]"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#0A0A0B]">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="h-full w-full object-cover object-center opacity-85 transition-all duration-500 group-hover:scale-105 group-hover:opacity-100"
                  />
                </div>
                <div className="mt-2 flex items-center justify-between font-label text-[9px] tracking-[0.2em] text-[#B89A62] uppercase">
                  <span>{item.frame}</span>
                  <span className="text-[#858585]">{item.sourceType === 'Personal Archive' ? 'ORIG' : 'STUDY'}</span>
                </div>
              </button>
            ))}
          </div>
          <div className="sprocket-strip h-5 w-full border-t border-[#F2EEE7]/10" />
        </div>
      </div>

      {/* Interactive Full-Screen Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => {
              setZoomed(false);
              setSelected(null);
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0B]/95 p-4 backdrop-blur-md sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden border border-[#F2EEE7]/16 bg-[#111112] text-[#F2EEE7]"
            >
              <button
                type="button"
                onClick={() => {
                  setZoomed(false);
                  setSelected(null);
                }}
                aria-label="Close lightbox"
                className="absolute top-4 right-4 z-20 flex h-10 w-10 cursor-pointer items-center justify-center border border-[#F2EEE7]/25 bg-[#0A0A0B]/80 text-[#F2EEE7] transition-colors hover:border-[#B89A62] hover:text-[#B89A62]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative flex max-h-[70vh] min-h-[280px] items-center justify-center overflow-auto bg-[#070708] p-4 sm:p-6">
                <img
                  src={selected.image}
                  alt={selected.alt}
                  onClick={() => setZoomed((prev) => !prev)}
                  className={`max-h-[64vh] w-auto max-w-full object-contain transition-transform duration-500 ${
                    zoomed ? 'scale-150 cursor-zoom-out' : 'scale-100 cursor-zoom-in'
                  }`}
                  title={zoomed ? 'Click to reset zoom' : 'Click to inspect detail'}
                />

                <button
                  type="button"
                  onClick={openPrev}
                  aria-label="Previous image"
                  className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center border border-[#F2EEE7]/20 bg-[#0A0A0B]/70 text-[#F2EEE7] hover:border-[#B89A62] hover:text-[#B89A62]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={openNext}
                  aria-label="Next image"
                  className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center border border-[#F2EEE7]/20 bg-[#0A0A0B]/70 text-[#F2EEE7] hover:border-[#B89A62] hover:text-[#B89A62]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#F2EEE7]/12 px-6 py-5">
                <div>
                  <p className="font-label text-[10px] tracking-[0.24em] text-[#B89A62] uppercase">
                    {selected.sourceType} · {selected.frame}
                  </p>
                  <h4 className="mt-1 font-display text-2xl text-[#F2EEE7]">{selected.title}</h4>
                  <p className="mt-1 text-sm text-[#B9AFA0]">{selected.caption}</p>
                </div>
                <p className="font-label text-[10px] tracking-[0.18em] text-[#858585] uppercase">
                  {selected.note}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
