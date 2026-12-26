import React from 'react';
import { motion } from 'framer-motion';

export const GamingSanctuaryScene: React.FC = () => {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#0E0D0C]">
      <svg
        viewBox="0 0 1600 900"
        className="h-full w-full object-cover"
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label="Architectural luxury gaming sanctuary with minimalist console silhouette and warm indirect lighting"
      >
        <defs>
          <linearGradient id="wallGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#171513" />
            <stop offset="65%" stopColor="#0E0D0C" />
            <stop offset="100%" stopColor="#090808" />
          </linearGradient>
          <radialGradient id="coveGlow" cx="50%" cy="28%" r="48%">
            <stop offset="0%" stopColor="#B89A62" stopOpacity="0.32" />
            <stop offset="45%" stopColor="#B89A62" stopOpacity="0.09" />
            <stop offset="100%" stopColor="#0E0D0C" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="consoleHalo" cx="50%" cy="62%" r="22%">
            <stop offset="0%" stopColor="#F2EEE7" stopOpacity="0.2" />
            <stop offset="60%" stopColor="#B89A62" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="duskWindow" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1B2230" />
            <stop offset="45%" stopColor="#2E2631" />
            <stop offset="78%" stopColor="#542B35" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#B89A62" stopOpacity="0.32" />
          </linearGradient>
          <linearGradient id="travertine" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#2A2622" />
            <stop offset="35%" stopColor="#433C35" />
            <stop offset="70%" stopColor="#35302A" />
            <stop offset="100%" stopColor="#1F1C19" />
          </linearGradient>
          <linearGradient id="consoleShell" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F2EEE7" />
            <stop offset="65%" stopColor="#D6CFC4" />
            <stop offset="100%" stopColor="#A9A093" />
          </linearGradient>
          <linearGradient id="floorGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#171412" />
            <stop offset="100%" stopColor="#070707" />
          </linearGradient>
          <linearGradient id="beam" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#E6D2AB" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#B89A62" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Backdrop wall */}
        <rect width="1600" height="900" fill="url(#wallGrad)" />

        {/* Architectural walnut vertical slats on left */}
        <g opacity="0.52">
          {Array.from({ length: 24 }).map((_, i) => (
            <rect
              key={`slat-l-${i}`}
              x={i * 22}
              y={0}
              width={11}
              height={690}
              fill={i % 2 === 0 ? '#1C1612' : '#261D17'}
            />
          ))}
        </g>

        {/* Dusk floor-to-ceiling architectural window on right */}
        <g>
          <rect x="1180" y="70" width="340" height="620" fill="url(#duskWindow)" />
          {/* Soft city twilight horizon lights */}
          <rect x="1205" y="470" width="46" height="220" fill="#0B0B0F" opacity="0.72" />
          <rect x="1264" y="420" width="62" height="270" fill="#0A0A0D" opacity="0.82" />
          <rect x="1340" y="490" width="52" height="200" fill="#0D0C10" opacity="0.7" />
          <rect x="1408" y="405" width="76" height="285" fill="#09090B" opacity="0.84" />
          {/* Warm distant window pinpoints */}
          <circle cx="1290" cy="480" r="2" fill="#F2EEE7" opacity="0.45" />
          <circle cx="1302" cy="510" r="1.5" fill="#D2BB8A" opacity="0.55" />
          <circle cx="1434" cy="455" r="2" fill="#D2BB8A" opacity="0.5" />
          <circle cx="1450" cy="495" r="1.5" fill="#F2EEE7" opacity="0.4" />
          <circle cx="1230" cy="530" r="1.5" fill="#D2BB8A" opacity="0.45" />
          {/* Window mullions */}
          <line x1="1350" y1="70" x2="1350" y2="690" stroke="#0A0A0B" strokeWidth="8" />
          <line x1="1180" y1="390" x2="1520" y2="390" stroke="#0A0A0B" strokeWidth="6" />
          <rect x="1180" y="70" width="340" height="620" fill="none" stroke="#181513" strokeWidth="10" />
        </g>

        {/* Ambient architectural cove lighting */}
        <rect width="1600" height="900" fill="url(#coveGlow)" />

        {/* Soft recessed acoustic wall frame */}
        <rect x="460" y="135" width="630" height="360" fill="#121110" stroke="#2D2823" strokeWidth="2" />
        <rect x="468" y="143" width="614" height="344" fill="#0B0B0C" />
        {/* Warm recessed indirect light strip above frame */}
        <rect x="460" y="128" width="630" height="3" fill="#B89A62" opacity="0.7" />
        <polygon points="460,131 1090,131 1190,410 360,410" fill="url(#beam)" />

        {/* Minimalist sculptural art reflection on wall screen */}
        <g opacity="0.88">
          <circle cx="775" cy="315" r="108" fill="none" stroke="#B89A62" strokeWidth="0.9" opacity="0.45" />
          <circle cx="775" cy="315" r="76" fill="none" stroke="#F2EEE7" strokeWidth="0.7" opacity="0.28" />
          <path d="M 620 385 Q 775 215 930 385" fill="none" stroke="#D2BB8A" strokeWidth="1.2" opacity="0.55" />
          <line x1="560" y1="385" x2="990" y2="385" stroke="#B89A62" strokeWidth="0.8" opacity="0.45" />
        </g>

        {/* Overhead architectural spotlight glow */}
        <rect x="0" y="690" width="1600" height="210" fill="url(#floorGrad)" />
        <line x1="0" y1="690" x2="1600" y2="690" stroke="#2A241E" strokeWidth="2" />

        {/* Halo behind sculptural console */}
        <ellipse cx="810" cy="590" rx="340" ry="180" fill="url(#consoleHalo)" />

        {/* Low travertine credenza */}
        <g>
          <rect x="415" y="615" width="720" height="72" fill="url(#travertine)" />
          <rect x="415" y="615" width="720" height="4" fill="#6E6356" opacity="0.65" />
          <line x1="655" y1="619" x2="655" y2="687" stroke="#181513" strokeWidth="2" />
          <line x1="895" y1="619" x2="895" y2="687" stroke="#181513" strokeWidth="2" />
          {/* Credenza plinth shadow */}
          <rect x="445" y="687" width="660" height="14" fill="#050505" />
        </g>

        {/* Sculptural white PS5-inspired vertical monolith silhouette (original art, no logos) */}
        <g transform="translate(888, 466)">
          {/* Matte black curved core */}
          <path d="M 28 16 Q 48 4 68 18 L 62 146 L 26 146 Z" fill="#121316" />
          {/* Left ivory curved fin */}
          <path d="M 8 6 Q 28 12 34 40 L 32 147 L 14 147 Q 10 88 8 6 Z" fill="url(#consoleShell)" />
          {/* Right ivory curved fin */}
          <path d="M 86 2 Q 70 12 64 42 L 62 147 L 80 147 Q 85 88 86 2 Z" fill="url(#consoleShell)" />
          {/* Subtle warm rim indicator line */}
          <path d="M 33 42 L 31 122" stroke="#E8D8B8" strokeWidth="1.4" opacity="0.82" />
          <path d="M 63 44 L 61 118" stroke="#E8D8B8" strokeWidth="1" opacity="0.55" />
          {/* Dark stand base */}
          <ellipse cx="47" cy="148" rx="38" ry="4.5" fill="#0A0A0B" />
        </g>

        {/* Minimalist dual-tone controller silhouette resting on credenza */}
        <g transform="translate(650, 586)">
          <path
            d="M 18 28 Q 14 8 36 6 L 86 6 Q 108 8 104 28 L 100 32 Q 86 30 78 21 L 44 21 Q 36 30 22 32 Z"
            fill="#F2EEE7"
            opacity="0.92"
          />
          <path d="M 40 6 L 82 6 L 78 21 L 44 21 Z" fill="#1B1B1D" />
          <circle cx="49" cy="21" r="4.2" fill="#0D0D0F" />
          <circle cx="73" cy="21" r="4.2" fill="#0D0D0F" />
          <line x1="56" y1="9" x2="66" y2="9" stroke="#B89A62" strokeWidth="1.2" opacity="0.8" />
        </g>

        {/* Ceramic vessel & subtle art books on left of credenza */}
        <g transform="translate(470, 585)">
          <rect x="0" y="18" width="92" height="12" fill="#26211D" />
          <rect x="8" y="8" width="76" height="10" fill="#542B35" opacity="0.85" />
          <rect x="14" y="0" width="60" height="8" fill="#B9AFA0" opacity="0.65" />
        </g>

        {/* Warm architectural table lamp reflection on right */}
        <g transform="translate(1038, 520)">
          <rect x="28" y="28" width="2" height="67" fill="#B89A62" opacity="0.7" />
          <ellipse cx="29" cy="95" rx="18" ry="3.5" fill="#2B251F" />
          <ellipse cx="29" cy="22" rx="22" ry="11" fill="#F2EEE7" opacity="0.9" />
          <ellipse cx="29" cy="22" rx="46" ry="30" fill="#B89A62" opacity="0.22" />
        </g>

        {/* Subtle floor reflection */}
        <ellipse cx="775" cy="740" rx="420" ry="32" fill="#B89A62" opacity="0.06" />
      </svg>

      {/* Animated ambient light shimmer */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        animate={{ opacity: [0.16, 0.3, 0.16] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          background:
            'radial-gradient(ellipse at 54% 48%, rgba(184, 154, 98, 0.18), transparent 60%)',
        }}
      />
    </div>
  );
};
