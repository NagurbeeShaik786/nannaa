import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import type { StoryPhoto } from '../data/storyData';
import { AnimatedHeadline, renderEmphasizedText } from './AnimatedText';
import { triggerHeartBurst } from './ParticleCanvas';

interface StoryChapterProps {
  photo: StoryPhoto;
  index: number;
}

export const StoryChapter: React.FC<StoryChapterProps> = ({ photo, index }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const burstFiredRef = useRef(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [28, -28]);

  const isWide = photo.orientation === 'wide';
  const isSquare = photo.orientation === 'square';
  const reverseDesktop = !isWide && index % 2 === 1;

  const isHeartMask = photo.variant === 'heart-mask';
  const isCamera = photo.variant === 'cinematic-zoom';
  const isCurtain = photo.variant === 'curtain-gold';
  const isBook = photo.variant === 'page-turn';
  const isFocus = photo.variant === 'blur-focus';
  const isGolden = photo.variant === 'golden-sweep';
  const isPetals = photo.variant === 'petals-cinema';
  const isPlayful = photo.variant === 'playful-pop';

  const frameSizeClass =
    photo.orientation === 'tall-portrait'
      ? 'max-w-[330px] sm:max-w-[360px]'
      : photo.orientation === 'portrait'
      ? 'max-w-[360px] sm:max-w-[400px]'
      : isSquare
      ? 'max-w-[470px] sm:max-w-[520px]'
      : 'w-full max-w-[920px]';

  // Desktop cursor micro-tilt on photographs
  const handleTiltMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 4.5, ry: px * 4.5 });
  };

  const handleTiltLeave = () => setTilt({ rx: 0, ry: 0 });

  // Trigger celebratory bursts once when Photo 06 / 08 enter view
  const handleBurstOnEnter = () => {
    if (burstFiredRef.current) return;
    if (isGolden) {
      burstFiredRef.current = true;
      window.setTimeout(() => {
        triggerHeartBurst({ x: 0.5, y: 0.48, count: 38, slow: true });
      }, 450);
    } else if (isPlayful) {
      burstFiredRef.current = true;
      window.setTimeout(() => {
        triggerHeartBurst({ x: 0.62, y: 0.52, count: 44 });
      }, 550);
    }
  };

  const getFrameAnimation = () => {
    if (isHeartMask) {
      return {
        initial: { opacity: 0, scale: 0.9 },
        whileInView: { opacity: 1, scale: 1 },
        transition: { duration: 1.25, ease: [0.22, 1, 0.36, 1] as const },
      };
    }
    if (isCamera) {
      return {
        initial: { opacity: 0, scale: 1.12 },
        whileInView: { opacity: 1, scale: 1 },
        transition: { duration: 1.3, ease: [0.22, 1, 0.36, 1] as const },
      };
    }
    if (isCurtain) {
      return {
        initial: { opacity: 0, scale: 0.96 },
        whileInView: { opacity: 1, scale: 1 },
        transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const },
      };
    }
    if (isBook) {
      return {
        initial: { opacity: 0, rotateY: -32, x: -24 },
        whileInView: { opacity: 1, rotateY: 0, x: 0 },
        transition: { duration: 1.3, ease: [0.22, 1, 0.36, 1] as const },
      };
    }
    if (isFocus) {
      return {
        initial: { opacity: 0, filter: 'blur(18px)', scale: 1.05 },
        whileInView: { opacity: 1, filter: 'blur(0px)', scale: 1 },
        transition: { duration: 1.35, ease: [0.22, 1, 0.36, 1] as const },
      };
    }
    if (isGolden) {
      return {
        initial: { opacity: 0, y: 36, scale: 0.95 },
        whileInView: { opacity: 1, y: 0, scale: 1 },
        transition: { duration: 1.15, ease: [0.22, 1, 0.36, 1] as const },
      };
    }
    if (isPetals) {
      return {
        initial: { opacity: 0, filter: 'blur(10px)', scale: 1.06 },
        whileInView: { opacity: 1, filter: 'blur(0px)', scale: 1 },
        transition: { duration: 1.35, ease: [0.22, 1, 0.36, 1] as const },
      };
    }
    return {
      initial: { opacity: 0, scale: 0.78, rotate: -3 },
      whileInView: { opacity: 1, scale: 1, rotate: 0 },
      transition: { type: 'spring' as const, stiffness: 170, damping: 14 },
    };
  };

  const frameAnim = getFrameAnimation();

  // Distinct interlude transition styles between sections
  const renderInterlude = () => {
    if (!photo.interludeAfter) return null;
    const styleIdx = index % 4;
    return (
      <div className="relative overflow-hidden bg-[#100C10] px-6 py-16 text-center sm:py-20">
        {styleIdx === 0 && (
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mb-6 h-px max-w-md origin-center bg-gradient-to-r from-transparent via-[#E8B7C2]/65 to-transparent"
          />
        )}
        {styleIdx === 1 && (
          <div
            aria-hidden="true"
            className="animate-light-leak pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse at 50% 50%, rgba(214,183,122,0.16), transparent 65%)',
            }}
          />
        )}
        {styleIdx === 2 && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            {[0, 1, 2, 3].map((p) => (
              <span
                key={p}
                className="animate-petal-fall absolute top-0 h-3 w-5 rounded-full bg-[#C46885]/55"
                style={{
                  left: `${22 + p * 18}%`,
                  animationDuration: `${5.5 + p}s`,
                  animationDelay: `${p * 0.9}s`,
                }}
              />
            ))}
          </div>
        )}
        {styleIdx === 3 && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D6B77A]/35 to-transparent"
          />
        )}

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.85 }}
          className="relative z-10 mx-auto flex max-w-2xl flex-col items-center gap-4"
        >
          <Heart className="animate-heartbeat h-4 w-4 fill-[#E8B7C2]/80 text-[#E8B7C2]" />
          <p className="font-label text-[11px] tracking-[0.34em] text-[#E8B7C2]/85 uppercase sm:text-xs">
            {photo.interludeAfter}
          </p>
        </motion.div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#E8B7C2]/22 to-transparent"
        />
      </div>
    );
  };

  return (
    <>
      <section
        id={photo.id}
        ref={sectionRef}
        data-story-index={index}
        className={`relative flex min-h-screen w-full items-center overflow-hidden bg-gradient-to-b ${photo.bgTone} py-24 sm:py-28 lg:py-32`}
        aria-labelledby={`${photo.id}-heading`}
      >
        {/* Subtle animated light leak background */}
        <div
          aria-hidden="true"
          className="animate-light-leak pointer-events-none absolute inset-0"
          style={{
            background:
              photo.accent === 'gold'
                ? 'radial-gradient(ellipse at 50% 45%, rgba(214,183,122,0.18) 0%, transparent 66%)'
                : 'radial-gradient(ellipse at 50% 45%, rgba(232,183,194,0.2) 0%, transparent 66%)',
          }}
        />

        {/* Delicate rose petals drifting around Photo 07 */}
        {isPetals && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            {[0, 1, 2, 3, 4, 5].map((p) => (
              <span
                key={`petal-${p}`}
                className="animate-petal-fall absolute top-0 h-3.5 w-6 rounded-full bg-gradient-to-r from-[#9E3F60]/65 to-[#E8B7C2]/65"
                style={{
                  left: `${8 + p * 16}%`,
                  animationDuration: `${7 + (p % 3) * 1.8}s`,
                  animationDelay: `${p * 1.1}s`,
                }}
              />
            ))}
          </div>
        )}

        {/* Floating chapter hearts */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {[...Array(isPlayful ? 10 : isFocus ? 8 : 6)].map((_, i) => (
            <motion.span
              key={`${photo.id}-h-${i}`}
              className={`absolute ${i % 2 === 0 ? 'text-[#E8B7C2]/32' : 'text-[#D6B77A]/30'}`}
              style={{
                left: `${8 + ((i * 17) % 84)}%`,
                top: `${12 + ((i * 21) % 72)}%`,
              }}
              animate={{
                y: [0, -26, 0],
                rotate: [0, i % 2 === 0 ? 12 : -12, 0],
                opacity: [0.16, 0.56, 0.16],
                scale: [0.9, 1.16, 0.9],
              }}
              transition={{
                duration: 5.5 + (i % 4) * 1.4,
                repeat: Infinity,
                delay: i * 0.4,
                ease: 'easeInOut',
              }}
            >
              <Heart className={`${i % 3 === 0 ? 'h-5 w-5' : 'h-3.5 w-3.5'} fill-current`} />
            </motion.span>
          ))}
        </div>

        {/* Soft chapter number watermark */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-16 left-6 select-none font-display text-[clamp(5rem,14vw,11rem)] leading-none text-[#FFF8F1]/[0.04] sm:left-12"
        >
          {photo.number}
        </span>

        {/* Main layout */}
        <div
          className={`relative z-10 mx-auto w-full max-w-[1320px] px-5 sm:px-10 lg:px-14 ${
            isWide
              ? 'flex flex-col items-center gap-12 text-center'
              : 'grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14'
          }`}
          style={{ perspective: '1300px' }}
        >
          {/* PHOTOGRAPH WITH UNIQUE ANIMATION + CURSOR MICRO-TILT */}
          <div
            className={`flex justify-center ${
              isWide ? 'w-full' : `lg:col-span-6 ${reverseDesktop ? 'lg:order-2' : ''}`
            }`}
          >
            <motion.div
              style={{
                y: isPetals ? parallaxY : undefined,
                transformStyle: 'preserve-3d',
              }}
              className={`w-full ${frameSizeClass}`}
              onPointerMove={handleTiltMove}
              onPointerLeave={handleTiltLeave}
            >
              <motion.figure
                initial={frameAnim.initial}
                whileInView={frameAnim.whileInView}
                viewport={{ once: true, amount: 0.25 }}
                transition={frameAnim.transition}
                onViewportEnter={handleBurstOnEnter}
                animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
                style={{ transformOrigin: isBook ? 'left center' : 'center center' }}
                className="group relative w-full"
              >
                {/* Luminous halo behind photograph */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -inset-4 -z-10 rounded-[28px] blur-2xl transition-opacity duration-700 ${
                    isGolden || isCurtain ? 'opacity-85' : 'opacity-65 group-hover:opacity-95'
                  }`}
                  style={{
                    background:
                      photo.accent === 'gold'
                        ? 'radial-gradient(circle, rgba(214,183,122,0.42), rgba(105,43,67,0.24), transparent 72%)'
                        : 'radial-gradient(circle, rgba(232,183,194,0.42), rgba(105,43,67,0.24), transparent 72%)',
                  }}
                />

                {/* Edge hearts emerging outward on Photo 01 */}
                {isHeartMask && (
                  <div aria-hidden="true" className="pointer-events-none absolute -inset-6 z-20">
                    {[
                      { l: '8%', t: '12%' },
                      { l: '90%', t: '18%' },
                      { l: '6%', t: '76%' },
                      { l: '92%', t: '72%' },
                    ].map((pos, hi) => (
                      <motion.span
                        key={`edge-h-${hi}`}
                        initial={{ opacity: 0, scale: 0.4, y: 12 }}
                        whileInView={{ opacity: [0, 0.9, 0], scale: [0.4, 1.1, 0.8], y: -28 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 2.6,
                          delay: 0.7 + hi * 0.25,
                          repeat: Infinity,
                          repeatDelay: 2.4,
                        }}
                        className="absolute text-[#E8B7C2]"
                        style={{ left: pos.l, top: pos.t }}
                      >
                        <Heart className="h-4 w-4 fill-current" />
                      </motion.span>
                    ))}
                  </div>
                )}

                {/* Gallery frame preserving original photograph intact */}
                <div
                  className={`relative overflow-hidden rounded-2xl border p-2 shadow-[0_32px_80px_rgba(10,6,9,0.68)] sm:p-3 ${
                    photo.accent === 'gold'
                      ? 'border-[#D6B77A]/48 bg-[#2A131C]/78'
                      : 'border-[#E8B7C2]/42 bg-[#2E131F]/78'
                  }`}
                >
                  <div
                    className={`relative w-full overflow-hidden rounded-xl bg-[#120A0E] ${photo.aspectClass}`}
                  >
                    {/* Photo 01: Soft heart-shaped expanding mask overlay */}
                    {isHeartMask && (
                      <motion.svg
                        viewBox="0 0 100 100"
                        preserveAspectRatio="xMidYMid slice"
                        className="pointer-events-none absolute inset-0 z-20 h-full w-full"
                        initial={{ opacity: 1 }}
                        whileInView={{ opacity: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 1.5, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <defs>
                          <mask id="heart-reveal-mask">
                            <rect width="100" height="100" fill="white" />
                            <motion.path
                              d="M50 84 C32 68 12 52 12 34 C12 20 22 12 34 12 C42 12 47 17 50 23 C53 17 58 12 66 12 C78 12 88 20 88 34 C88 52 68 68 50 84 Z"
                              fill="black"
                              initial={{ scale: 0.15, opacity: 1 }}
                              whileInView={{ scale: 2.35, opacity: 1 }}
                              viewport={{ once: true, amount: 0.3 }}
                              transition={{ duration: 1.45, ease: [0.22, 1, 0.36, 1] }}
                              style={{ transformOrigin: '50px 46px' }}
                            />
                          </mask>
                        </defs>
                        <rect width="100" height="100" fill="#2A101A" mask="url(#heart-reveal-mask)" />
                      </motion.svg>
                    )}

                    {/* Photo 03: Two animated velvet curtain panels parting left & right */}
                    {isCurtain && (
                      <>
                        <motion.div
                          aria-hidden="true"
                          initial={{ x: '0%' }}
                          whileInView={{ x: '-102%' }}
                          viewport={{ once: true, amount: 0.3 }}
                          transition={{ duration: 1.25, delay: 0.18, ease: [0.76, 0, 0.24, 1] }}
                          className="pointer-events-none absolute inset-y-0 left-0 z-20 w-1/2 border-r border-[#D6B77A]/50 bg-gradient-to-r from-[#2A0E19] to-[#4F1D32]"
                        />
                        <motion.div
                          aria-hidden="true"
                          initial={{ x: '0%' }}
                          whileInView={{ x: '102%' }}
                          viewport={{ once: true, amount: 0.3 }}
                          transition={{ duration: 1.25, delay: 0.18, ease: [0.76, 0, 0.24, 1] }}
                          className="pointer-events-none absolute inset-y-0 right-0 z-20 w-1/2 border-l border-[#D6B77A]/50 bg-gradient-to-l from-[#2A0E19] to-[#4F1D32]"
                        />
                      </>
                    )}

                    <img
                      src={photo.image}
                      alt={photo.alt}
                      loading={index <= 1 ? 'eager' : 'lazy'}
                      className={`h-full w-full object-cover object-center transition-transform duration-1000 group-hover:scale-[1.035] ${
                        isCamera || isHeartMask ? 'animate-camera-push' : ''
                      }`}
                    />

                    {/* Photo 04: Subtle printed paper sheen */}
                    {isBook && (
                      <div aria-hidden="true" className="printed-grain pointer-events-none absolute inset-0 opacity-60" />
                    )}

                    {/* Photo 05: Warm drifting lens flare */}
                    {isFocus && (
                      <div
                        aria-hidden="true"
                        className="animate-lens-flare pointer-events-none absolute -top-10 -left-10 h-44 w-44 rounded-full blur-2xl"
                        style={{
                          background:
                            'radial-gradient(circle, rgba(255,248,241,0.52) 0%, rgba(232,183,194,0.28) 45%, transparent 72%)',
                        }}
                      />
                    )}

                    {/* Horizontal light sweep for Photo 02, 03 & 06 */}
                    {(isCamera || isCurtain || isGolden) && (
                      <div
                        aria-hidden="true"
                        className="animate-gold-sweep pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-[#FFF8F1]/26 to-transparent"
                      />
                    )}
                  </div>

                  <figcaption className="mt-3 flex items-center justify-between px-1 font-label text-[9px] tracking-[0.26em] text-[#D6B77A]/85 uppercase sm:text-[10px]">
                    <span>MEMORY {photo.number} / 08</span>
                    <span className="inline-flex items-center gap-1.5 text-[#E8B7C2]">
                      <Heart className="h-2.5 w-2.5 fill-current" />
                      FOR NANNA
                    </span>
                  </figcaption>
                </div>
              </motion.figure>
            </motion.div>
          </div>

          {/* STORY TEXT WITH EMOTIONAL EMPHASIS & UNIQUE REVEALS */}
          <div
            className={`${
              isWide ? 'max-w-3xl' : `lg:col-span-6 ${reverseDesktop ? 'lg:order-1' : ''}`
            }`}
          >
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className={
                isBook
                  ? 'note-paper rounded-2xl border border-[#D6B77A]/55 bg-[#FFF8F1] p-7 text-left text-[#351521] shadow-[0_28px_70px_rgba(10,6,9,0.52)] sm:p-10'
                  : ''
              }
            >
              <p
                className={`font-label text-[10px] tracking-[0.28em] uppercase sm:text-[11px] ${
                  isBook ? 'text-[#692B43]' : 'text-[#D6B77A]'
                }`}
              >
                {photo.eyebrow}
              </p>

              <h2
                id={`${photo.id}-heading`}
                className={`mt-4 font-display leading-[1.06] font-normal tracking-[-0.015em] ${
                  isWide
                    ? 'text-[clamp(2rem,4.4vw,3.8rem)]'
                    : 'text-[clamp(2rem,3.9vw,3.45rem)]'
                } ${isBook ? 'text-[#351521]' : 'text-[#FFF8F1]'}`}
              >
                <AnimatedHeadline
                  text={photo.headline}
                  mode={isGolden || isHeartMask ? 'chars' : 'words'}
                  isLightSurface={isBook}
                  delay={0.12}
                />
              </h2>

              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.85, delay: 0.22 }}
                className={`my-6 h-px ${isWide ? 'mx-auto w-24 origin-center' : 'w-20 origin-left'} ${
                  isBook ? 'bg-[#692B43]/38' : 'bg-[#D6B77A]/55'
                }`}
              />

              <div className="space-y-4">
                {photo.paragraphs.map((line, pIdx) => {
                  const is80Joke = photo.highlight && line.includes('80%');
                  return (
                    <motion.p
                      key={pIdx}
                      initial={
                        isBook
                          ? { opacity: 0, clipPath: 'inset(0% 100% 0% 0%)' }
                          : { opacity: 0, y: 12 }
                      }
                      whileInView={
                        isBook
                          ? { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }
                          : { opacity: 1, y: 0 }
                      }
                      viewport={{ once: true, amount: 0.35 }}
                      transition={{
                        duration: isBook ? 1.1 : 0.72,
                        delay: 0.18 + pIdx * 0.14,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={`${
                        isBook
                          ? 'font-hand text-[26px] leading-[1.42] text-[#351521] sm:text-[30px]'
                          : 'font-editorial text-[22px] leading-[1.6] text-[#FFF8F1]/90 sm:text-[25px]'
                      } ${is80Joke ? 'text-[#FFF8F1]' : ''}`}
                    >
                      {is80Joke ? (
                        <>
                          And when that day comes, don&rsquo;t forget to give me my{' '}
                          <motion.span
                            initial={{ scale: 0.86 }}
                            whileInView={{ scale: [0.92, 1.12, 1] }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.9, delay: 0.55 }}
                            onClick={() => triggerHeartBurst({ x: 0.55, y: 0.55, count: 36 })}
                            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D6B77A]/75 bg-[#D6B77A]/22 px-3.5 py-0.5 font-label text-sm font-semibold tracking-[0.08em] text-[#F5DFB0] shadow-[0_0_26px_rgba(214,183,122,0.4)] sm:text-base"
                            title="Tap for a heart burst!"
                          >
                            <Sparkles className="h-3.5 w-3.5 text-[#D6B77A]" />
                            80% share! 😂❤️
                          </motion.span>
                        </>
                      ) : (
                        renderEmphasizedText(line, isBook)
                      )}
                    </motion.p>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {renderInterlude()}
    </>
  );
};
