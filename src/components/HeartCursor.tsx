import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface HeartDot {
  id: number;
  x: number;
  y: number;
  angle?: number;
  distance?: number;
  size: number;
  color: string;
  isTrail?: boolean;
}

const COLORS = ['#E8B7C2', '#D6B77A', '#FFF8F1', '#D45B78'];

export const HeartCursor: React.FC = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [enabled, setEnabled] = useState(false);
  const [hearts, setHearts] = useState<HeartDot[]>([]);

  useEffect(() => {
    const isFine = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFine || prefersReduced) return;

    setEnabled(true);
    let counter = 0;
    let lastTrailTime = 0;

    const onMove = (e: PointerEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      const now = performance.now();
      if (now - lastTrailTime > 75) {
        lastTrailTime = now;
        const id = ++counter;
        const dot: HeartDot = {
          id,
          x: e.clientX + (Math.random() - 0.5) * 10,
          y: e.clientY + (Math.random() - 0.5) * 10,
          size: 7 + Math.random() * 6,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          isTrail: true,
        };
        setHearts((prev) => [...prev.slice(-24), dot]);
        window.setTimeout(() => {
          setHearts((prev) => prev.filter((item) => item.id !== id));
        }, 720);
      }
    };

    const onClick = (e: MouseEvent) => {
      const next: HeartDot[] = Array.from({ length: 8 }).map((_, i) => ({
        id: ++counter,
        x: e.clientX,
        y: e.clientY,
        angle: (Math.PI * 2 * i) / 8 + (Math.random() - 0.5) * 0.4,
        distance: 32 + Math.random() * 48,
        size: 10 + Math.random() * 9,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      }));
      setHearts((prev) => [...prev.slice(-26), ...next]);
      window.setTimeout(() => {
        const ids = new Set(next.map((b) => b.id));
        setHearts((prev) => prev.filter((item) => !ids.has(item.id)));
      }, 920);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('click', onClick);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('click', onClick);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90] overflow-hidden">
      {/* Glowing heart cursor accessory */}
      <motion.div
        animate={{ x: pos.x - 10, y: pos.y - 10 }}
        transition={{ type: 'spring', stiffness: 450, damping: 28, mass: 0.35 }}
        className="fixed top-0 left-0 text-[#E8B7C2]"
        style={{ filter: 'drop-shadow(0 0 10px rgba(232,183,194,0.75))' }}
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current opacity-85">
          <path d="M12 21s-7.5-4.7-9.6-9C.9 8.9 2.7 5.2 6.5 5c2.2-.1 4 1.1 5.5 2.9C13.5 6.1 15.3 4.9 17.5 5c3.8.2 5.6 3.9 4.1 7-2.1 4.3-9.6 9-9.6 9z" />
        </svg>
      </motion.div>

      {/* Soft cursor trail + click burst miniature hearts */}
      <AnimatePresence>
        {hearts.map((b) => (
          <motion.svg
            key={b.id}
            viewBox="0 0 24 24"
            initial={{ opacity: b.isTrail ? 0.68 : 0.95, scale: b.isTrail ? 0.8 : 0.4, x: b.x, y: b.y }}
            animate={
              b.isTrail
                ? { opacity: 0, scale: 0.25, x: b.x, y: b.y - 22 }
                : {
                    opacity: 0,
                    scale: 1.2,
                    x: b.x + Math.cos(b.angle ?? 0) * (b.distance ?? 40),
                    y: b.y + Math.sin(b.angle ?? 0) * (b.distance ?? 40) - 24,
                  }
            }
            exit={{ opacity: 0 }}
            transition={{ duration: b.isTrail ? 0.7 : 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 left-0"
            style={{
              width: b.size,
              height: b.size,
              fill: b.color,
              filter: `drop-shadow(0 0 6px ${b.color})`,
            }}
          >
            <path d="M12 21s-7.5-4.7-9.6-9C.9 8.9 2.7 5.2 6.5 5c2.2-.1 4 1.1 5.5 2.9C13.5 6.1 15.3 4.9 17.5 5c3.8.2 5.6 3.9 4.1 7-2.1 4.3-9.6 9-9.6 9z" />
          </motion.svg>
        ))}
      </AnimatePresence>
    </div>
  );
};
