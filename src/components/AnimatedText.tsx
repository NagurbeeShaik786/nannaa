import React from 'react';
import { motion } from 'framer-motion';

const EMPHASIS_PHRASES = [
  'THANK YOU',
  'MY GUIDE',
  'MY SMILE',
  'MY SUCCESS',
  'MY NANNA',
  'NANNA',
];

function escapeRegExp(str: string) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const EMPHASIS_REGEX = new RegExp(`(${EMPHASIS_PHRASES.map(escapeRegExp).join('|')})`, 'gi');

export function renderEmphasizedText(text: string, isLightSurface = false): React.ReactNode {
  const parts = text.split(EMPHASIS_REGEX);
  return parts.map((part, idx) => {
    const isMatch = EMPHASIS_PHRASES.some((p) => p.toLowerCase() === part.toLowerCase());
    if (!isMatch) return <React.Fragment key={idx}>{part}</React.Fragment>;
    return (
      <span
        key={idx}
        className={
          isLightSurface
            ? 'font-semibold text-[#692B43] underline decoration-[#D6B77A]/70 decoration-1 underline-offset-4'
            : 'bg-gradient-to-r from-[#E8B7C2] via-[#FFF8F1] to-[#D6B77A] bg-clip-text text-transparent drop-shadow-[0_0_16px_rgba(232,183,194,0.28)]'
        }
      >
        {part}
      </span>
    );
  });
}

interface AnimatedHeadlineProps {
  text: string;
  mode?: 'words' | 'chars';
  isLightSurface?: boolean;
  delay?: number;
}

export const AnimatedHeadline: React.FC<AnimatedHeadlineProps> = ({
  text,
  mode = 'words',
  isLightSurface = false,
  delay = 0.08,
}) => {
  if (mode === 'chars') {
    const words = text.split(' ');
    let runningIndex = 0;
    return (
      <span className="inline-block">
        {words.map((word, wIdx) => (
          <span key={wIdx} className="inline-block whitespace-nowrap">
            {Array.from(word).map((char, cIdx) => {
              const i = runningIndex++;
              return (
                <motion.span
                  key={cIdx}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{
                    duration: 0.48,
                    delay: delay + Math.min(i * 0.018, 0.72),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="inline-block"
                >
                  {char}
                </motion.span>
              );
            })}
            {wIdx < words.length - 1 && <span>&nbsp;</span>}
          </span>
        ))}
      </span>
    );
  }

  const segments = text.split(EMPHASIS_REGEX).filter(Boolean);
  let wordCounter = 0;

  return (
    <span className="inline-block">
      {segments.map((seg, sIdx) => {
        const isEmphasized = EMPHASIS_PHRASES.some(
          (p) => p.toLowerCase() === seg.trim().toLowerCase()
        );
        const words = seg.split(/(\s+)/);
        return (
          <span
            key={sIdx}
            className={
              isEmphasized
                ? isLightSurface
                  ? 'font-semibold text-[#692B43] underline decoration-[#D6B77A]/70 decoration-1 underline-offset-4'
                  : 'bg-gradient-to-r from-[#E8B7C2] via-[#FFF8F1] to-[#D6B77A] bg-clip-text text-transparent drop-shadow-[0_0_16px_rgba(232,183,194,0.3)]'
                : ''
            }
          >
            {words.map((token, tIdx) => {
              if (/^\s+$/.test(token)) {
                return <span key={tIdx}>&nbsp;</span>;
              }
              const idx = wordCounter++;
              return (
                <motion.span
                  key={tIdx}
                  initial={{ opacity: 0, y: 18, letterSpacing: '0.03em' }}
                  whileInView={{ opacity: 1, y: 0, letterSpacing: '0em' }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.62,
                    delay: delay + idx * 0.07,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="inline-block"
                >
                  {token}
                </motion.span>
              );
            })}
          </span>
        );
      })}
    </span>
  );
};
