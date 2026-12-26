import React from 'react';
import { motion, useTransform, type MotionValue } from 'framer-motion';

interface FutureHorizonSceneProps {
  scrollProgress: MotionValue<number>;
}

export const FutureHorizonScene: React.FC<FutureHorizonSceneProps> = ({ scrollProgress }) => {
  const sunY = useTransform(scrollProgress, [0, 1], ['62%', '34%']);
  const ridgeFarY = useTransform(scrollProgress, [0, 1], ['0%', '6%']);
  const ridgeMidY = useTransform(scrollProgress, [0, 1], ['0%', '12%']);
  const skyOpacity = useTransform(scrollProgress, [0, 0.55, 1], [0.25, 0.72, 1]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden bg-[#0D0C0E]">
      {/* Shifting dawn sky gradient */}
      <motion.div
        className="absolute inset-0"
        style={{
          opacity: skyOpacity,
          background:
            'linear-gradient(180deg, #16141A 0%, #312529 36%, #7B5C47 64%, #C9AE7E 84%, #F2EEE7 100%)',
        }}
      />

      {/* Rising dawn sun halo */}
      <motion.div
        className="absolute left-1/2 h-[38vw] min-h-[280px] w-[38vw] min-w-[280px] -translate-x-1/2 rounded-full"
        style={{
          top: sunY,
          background:
            'radial-gradient(circle, rgba(242,238,231,0.92) 0%, rgba(210,187,138,0.48) 32%, rgba(184,154,98,0.12) 60%, rgba(184,154,98,0) 76%)',
          filter: 'blur(18px)',
        }}
      />

      {/* Distant mountain ridge */}
      <motion.svg
        style={{ y: ridgeFarY }}
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMax slice"
        className="absolute inset-0 h-full w-full"
      >
        <path
          d="M 0 600 L 180 515 L 360 560 L 580 465 L 790 520 L 1010 445 L 1220 505 L 1430 455 L 1600 500 L 1600 900 L 0 900 Z"
          fill="#261F22"
          opacity="0.72"
        />
      </motion.svg>

      {/* Midground mountain ridge & mist */}
      <motion.svg
        style={{ y: ridgeMidY }}
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMax slice"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="horizonRoad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#D2BB8A" stopOpacity="0.65" />
            <stop offset="40%" stopColor="#4A3E36" />
            <stop offset="100%" stopColor="#0A0A0B" />
          </linearGradient>
        </defs>
        <path
          d="M 0 640 L 240 565 L 510 620 L 760 578 L 1080 612 L 1360 545 L 1600 590 L 1600 900 L 0 900 Z"
          fill="#181517"
        />

        {/* Winding open highway leading into the horizon light */}
        <path
          d="M 796 588 Q 765 655 620 720 Q 430 808 180 900 L 660 900 Q 748 790 802 680 Q 828 625 812 588 Z"
          fill="url(#horizonRoad)"
        />
        {/* Delicate sunlit road centerline */}
        <path
          d="M 804 592 Q 790 658 670 738 Q 520 830 420 900"
          fill="none"
          stroke="#F2EEE7"
          strokeWidth="1.5"
          strokeDasharray="10 18"
          opacity="0.45"
        />

        {/* Minimalist architectural concrete overlook pavilion on right ridge */}
        <g transform="translate(1110, 560)">
          {/* Shadow deck */}
          <rect x="0" y="95" width="380" height="22" fill="#0A0A0B" />
          {/* Vertical brutalist piers */}
          <rect x="28" y="20" width="12" height="75" fill="#1E1B1C" />
          <rect x="190" y="20" width="10" height="75" fill="#1E1B1C" />
          <rect x="330" y="20" width="14" height="75" fill="#171516" />
          {/* Cantilevered roof slab catching dawn gold */}
          <rect x="-12" y="10" width="404" height="12" fill="#2A2625" />
          <rect x="-12" y="10" width="404" height="2" fill="#D2BB8A" opacity="0.6" />
          {/* Warm interior glass glow */}
          <rect x="44" y="28" width="142" height="65" fill="#B89A62" opacity="0.16" />
          <line x1="204" y1="68" x2="328" y2="68" stroke="#B89A62" strokeWidth="1" opacity="0.4" />
        </g>
      </motion.svg>

      {/* Bottom dark vignette for crisp text readability */}
      <div
        className="absolute inset-x-0 bottom-0 h-64"
        style={{
          background: 'linear-gradient(180deg, rgba(10,10,11,0) 0%, rgba(10,10,11,0.88) 100%)',
        }}
      />
    </div>
  );
};
