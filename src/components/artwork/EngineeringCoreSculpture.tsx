import React from 'react';
import { motion } from 'framer-motion';

export const EngineeringCoreSculpture: React.FC = () => {
  return (
    <div className="relative flex aspect-square w-full max-w-[540px] items-center justify-center">
      {/* Studio spotlight cone */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[140%] w-[140%] -translate-x-1/2"
        style={{
          background:
            'radial-gradient(ellipse at 50% 42%, rgba(184, 154, 98, 0.22) 0%, rgba(84, 43, 53, 0.2) 38%, rgba(10, 10, 11, 0) 70%)',
        }}
      />

      {/* Basalt exhibition plinth shadow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-8 left-1/2 h-14 w-[76%] -translate-x-1/2 rounded-full blur-2xl"
        style={{
          background: 'radial-gradient(ellipse, rgba(184, 154, 98, 0.28), transparent 72%)',
        }}
      />

      <motion.svg
        viewBox="0 0 600 600"
        className="relative z-10 h-full w-full drop-shadow-[0_30px_70px_rgba(0,0,0,0.85)]"
        initial={{ opacity: 0, scale: 0.92 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        role="img"
        aria-label="Precision-engineered circular sculpture in brushed antique gold, anodized crimson-wine, and warm ivory inner light"
      >
        <defs>
          <radialGradient id="coreCenterGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFDF8" />
            <stop offset="28%" stopColor="#F2EEE7" />
            <stop offset="56%" stopColor="#D2BB8A" stopOpacity="0.9" />
            <stop offset="82%" stopColor="#B89A62" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#542B35" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="goldRing" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E4CE9F" />
            <stop offset="32%" stopColor="#B89A62" />
            <stop offset="68%" stopColor="#7C6338" />
            <stop offset="100%" stopColor="#D4B882" />
          </linearGradient>
          <linearGradient id="winePlate" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#733946" />
            <stop offset="48%" stopColor="#542B35" />
            <stop offset="100%" stopColor="#261217" />
          </linearGradient>
          <linearGradient id="titaniumRing" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#3D3C40" />
            <stop offset="50%" stopColor="#1B1A1D" />
            <stop offset="100%" stopColor="#323135" />
          </linearGradient>
          <filter id="softGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Outer museum mounting ring */}
        <circle cx="300" cy="300" r="256" fill="none" stroke="#2D2724" strokeWidth="1" />
        <circle cx="300" cy="300" r="244" fill="url(#titaniumRing)" stroke="#3B3530" strokeWidth="1.5" />

        {/* Deep wine anodized precision chassis segments */}
        <g className="animate-spin-ultra-slow" style={{ transformOrigin: '300px 300px' }}>
          {Array.from({ length: 6 }).map((_, i) => {
            const angle = i * 60;
            return (
              <g key={`wine-seg-${i}`} transform={`rotate(${angle} 300 300)`}>
                <path
                  d="M 244 74 A 232 232 0 0 1 356 74 L 344 108 A 196 196 0 0 0 256 108 Z"
                  fill="url(#winePlate)"
                  stroke="#B89A62"
                  strokeWidth="1"
                  strokeOpacity="0.65"
                />
                {/* Machined pin fastener */}
                <circle cx="300" cy="92" r="4.5" fill="#171413" stroke="#B89A62" strokeWidth="1" />
                <circle cx="300" cy="92" r="1.5" fill="#D2BB8A" />
              </g>
            );
          })}
        </g>

        {/* Outer antique gold graduated dial */}
        <circle cx="300" cy="300" r="192" fill="#111011" stroke="url(#goldRing)" strokeWidth="6" />
        <circle cx="300" cy="300" r="181" fill="none" stroke="#B89A62" strokeWidth="0.7" strokeOpacity="0.5" />

        {/* Precision tick marks */}
        {Array.from({ length: 72 }).map((_, i) => {
          const isMajor = i % 6 === 0;
          return (
            <line
              key={`tick-${i}`}
              x1="300"
              y1={isMajor ? '121' : '125'}
              x2="300"
              y2={isMajor ? '137' : '132'}
              stroke={isMajor ? '#E2CB98' : '#8A7348'}
              strokeWidth={isMajor ? '1.8' : '0.9'}
              transform={`rotate(${i * 5} 300 300)`}
            />
          );
        })}

        {/* Counter-rotating turbine coil assembly */}
        <g className="animate-spin-reverse-slow" style={{ transformOrigin: '300px 300px' }}>
          {Array.from({ length: 10 }).map((_, i) => (
            <g key={`coil-${i}`} transform={`rotate(${i * 36} 300 300)`}>
              {/* Brushed copper-gold coil block */}
              <rect
                x="284"
                y="148"
                width="32"
                height="42"
                rx="3"
                fill="url(#goldRing)"
                stroke="#2A1D12"
                strokeWidth="1.2"
              />
              {/* Precision internal coil windings */}
              <line x1="286" y1="158" x2="314" y2="158" stroke="#3D2B1B" strokeWidth="1.6" />
              <line x1="286" y1="166" x2="314" y2="166" stroke="#3D2B1B" strokeWidth="1.6" />
              <line x1="286" y1="174" x2="314" y2="174" stroke="#3D2B1B" strokeWidth="1.6" />
              <line x1="286" y1="182" x2="314" y2="182" stroke="#3D2B1B" strokeWidth="1.6" />
              {/* Luminous conduit slot */}
              <rect
                x="297"
                y="194"
                width="6"
                height="24"
                rx="2"
                fill="#F2EEE7"
                opacity="0.88"
                filter="url(#softGlow)"
              />
            </g>
          ))}
        </g>

        {/* Inner dark titanium bezel */}
        <circle cx="300" cy="300" r="110" fill="#121112" stroke="url(#goldRing)" strokeWidth="4" />
        <circle cx="300" cy="300" r="96" fill="url(#winePlate)" opacity="0.55" />

        {/* Soft breathing luminous inner core */}
        <g className="animate-core-pulse" style={{ transformOrigin: '300px 300px' }}>
          <circle cx="300" cy="300" r="94" fill="url(#coreCenterGlow)" />
          <circle cx="300" cy="300" r="68" fill="none" stroke="#FFFDF8" strokeWidth="10" strokeOpacity="0.92" filter="url(#softGlow)" />
          <circle cx="300" cy="300" r="46" fill="#0E0D0D" stroke="#D2BB8A" strokeWidth="2.5" />
          {/* Sculptural minimal triangular aperture inspired by classical optics */}
          <polygon
            points="300,262 332,320 268,320"
            fill="#F2EEE7"
            fillOpacity="0.9"
            stroke="#FFFDF8"
            strokeWidth="2"
            filter="url(#softGlow)"
          />
          <circle cx="300" cy="302" r="11" fill="#FFFDF8" />
        </g>

        {/* Minimal outer hairline index mark */}
        <circle cx="300" cy="300" r="276" fill="none" stroke="#B89A62" strokeWidth="0.6" strokeDasharray="3 9" opacity="0.45" />
      </motion.svg>
    </div>
  );
};
