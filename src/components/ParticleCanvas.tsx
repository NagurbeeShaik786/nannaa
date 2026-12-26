import React, { useEffect, useRef } from 'react';

interface ParticleCanvasProps {
  mode: 'rising' | 'shower' | 'ambient';
  density?: number;
  className?: string;
  listenBursts?: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  rotation: number;
  rotSpeed: number;
  wobble: number;
  wobbleSpeed: number;
  kind: 'heart' | 'petal' | 'spark';
  color: string;
  depth: number;
  life?: number;
  maxLife?: number;
  gravity?: number;
}

export interface HeartBurstEventDetail {
  x?: number; // viewport ratio 0..1 or px (> 1)
  y?: number;
  count?: number;
  slow?: boolean;
}

export function triggerHeartBurst(detail: HeartBurstEventDetail = {}) {
  window.dispatchEvent(new CustomEvent('nanna-heart-burst', { detail }));
}

const HEART_COLORS = ['#E8B7C2', '#D6B77A', '#FFF8F1', '#D45B78', '#8C3554', '#F0D3DC'];
const PETAL_COLORS = ['#9E3F60', '#C46885', '#E8B7C2', '#692B43'];
const SPARK_COLORS = ['#D6B77A', '#F3DEC0', '#FFF8F1'];

function drawHeart(ctx: CanvasRenderingContext2D, x: number, y: number, size: number) {
  ctx.beginPath();
  const s = size * 0.5;
  ctx.moveTo(x, y + s * 0.65);
  ctx.bezierCurveTo(x - s * 1.4, y - s * 0.4, x - s * 0.75, y - s * 1.55, x, y - s * 0.55);
  ctx.bezierCurveTo(x + s * 0.75, y - s * 1.55, x + s * 1.4, y - s * 0.4, x, y + s * 0.65);
  ctx.closePath();
  ctx.fill();
}

function drawPetal(ctx: CanvasRenderingContext2D, size: number) {
  ctx.beginPath();
  ctx.ellipse(0, 0, size * 0.65, size * 0.34, 0, 0, Math.PI * 2);
  ctx.fill();
}

export const ParticleCanvas: React.FC<ParticleCanvasProps> = ({
  mode,
  density = 95,
  className = '',
  listenBursts = false,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      width = rect ? rect.width : window.innerWidth;
      height = rect ? rect.height : window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const createParticle = (initial: boolean): Particle => {
      const isShower = mode === 'shower';
      const isRising = mode === 'rising';
      const depth = 0.45 + Math.random() * 0.85;

      let kind: Particle['kind'] = 'heart';
      const r = Math.random();
      if (isShower) {
        if (r < 0.56) kind = 'heart';
        else if (r < 0.8) kind = 'petal';
        else kind = 'spark';
      } else if (isRising) {
        kind = r < 0.66 ? 'heart' : r < 0.84 ? 'spark' : 'petal';
      } else {
        kind = r < 0.5 ? 'heart' : r < 0.74 ? 'spark' : 'petal';
      }

      const color =
        kind === 'heart'
          ? HEART_COLORS[Math.floor(Math.random() * HEART_COLORS.length)]
          : kind === 'petal'
          ? PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)]
          : SPARK_COLORS[Math.floor(Math.random() * SPARK_COLORS.length)];

      const baseSize =
        kind === 'spark'
          ? 2 + Math.random() * 3.4
          : kind === 'petal'
          ? 8 + Math.random() * 10
          : 5 + Math.random() * (isShower ? 13 : 10);

      const x = Math.random() * width;
      const y = initial
        ? Math.random() * height
        : isShower
        ? -24 - Math.random() * 70
        : height + 24 + Math.random() * 50;

      const vy = isShower
        ? (0.55 + Math.random() * 1.45) * depth
        : isRising
        ? -(0.35 + Math.random() * 0.95) * depth
        : -(0.18 + Math.random() * 0.48) * depth;

      return {
        x,
        y,
        vx: (Math.random() - 0.5) * 0.55 * depth,
        vy,
        size: baseSize * depth,
        alpha: (0.2 + Math.random() * 0.62) * Math.min(1, depth + 0.15),
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.032,
        wobble: Math.random() * Math.PI * 2,
        wobbleSpeed: 0.012 + Math.random() * 0.022,
        kind,
        color,
        depth,
      };
    };

    const isMobile = window.innerWidth < 768;
    const count = Math.min(density, isMobile ? Math.floor(density * 0.58) : density);
    const particles: Particle[] = Array.from({ length: count }, () => createParticle(true));
    const burstParticles: Particle[] = [];

    const onBurst = (evt: Event) => {
      const detail = (evt as CustomEvent<HeartBurstEventDetail>).detail || {};
      const bx =
        detail.x === undefined
          ? width * 0.5
          : detail.x <= 1
          ? detail.x * width
          : detail.x;
      const by =
        detail.y === undefined
          ? height * 0.45
          : detail.y <= 1
          ? detail.y * height
          : detail.y;
      const burstCount = Math.min(detail.count ?? 28, isMobile ? 22 : 52);
      const speedMul = detail.slow ? 0.58 : 1;

      for (let i = 0; i < burstCount; i++) {
        const angle = (Math.PI * 2 * i) / burstCount + (Math.random() - 0.5) * 0.45;
        const speed = (1.6 + Math.random() * 4.2) * speedMul;
        const kind: Particle['kind'] = i % 5 === 0 ? 'spark' : i % 7 === 0 ? 'petal' : 'heart';
        const color =
          kind === 'spark'
            ? SPARK_COLORS[Math.floor(Math.random() * SPARK_COLORS.length)]
            : HEART_COLORS[Math.floor(Math.random() * HEART_COLORS.length)];
        burstParticles.push({
          x: bx,
          y: by,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - (detail.slow ? 0.8 : 1.4),
          size: kind === 'spark' ? 3 + Math.random() * 3.5 : 8 + Math.random() * 11,
          alpha: 0.95,
          rotation: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.08,
          wobble: Math.random() * Math.PI * 2,
          wobbleSpeed: 0.04,
          kind,
          color,
          depth: 1,
          life: 0,
          maxLife: detail.slow ? 125 + Math.random() * 45 : 85 + Math.random() * 40,
          gravity: detail.slow ? 0.025 : 0.045,
        });
      }
      // Cap total burst array for silky performance
      if (burstParticles.length > 160) {
        burstParticles.splice(0, burstParticles.length - 160);
      }
    };

    if (listenBursts) {
      window.addEventListener('nanna-heart-burst', onBurst);
    }

    const pointer = { x: width * 0.5, y: height * 0.5, active: false };
    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const drawItem = (p: Particle) => {
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.fillStyle = p.color;

      if (p.kind === 'heart') {
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation * 0.35 + Math.sin(p.wobble) * 0.25);
        if (p.depth > 0.72) {
          ctx.shadowColor = p.color;
          ctx.shadowBlur = 11;
        }
        drawHeart(ctx, 0, 0, p.size);
      } else if (p.kind === 'petal') {
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        drawPetal(ctx, p.size);
      } else {
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 0.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.wobble += p.wobbleSpeed;
        p.rotation += p.rotSpeed;

        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 18000 && distSq > 10) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / 134) * 0.16 * p.depth;
            p.x += (dx / dist) * force;
            p.y += (dy / dist) * force;
          }
        }

        p.x += p.vx + Math.sin(p.wobble) * 0.42 * p.depth;
        p.y += p.vy;

        if (mode === 'shower' && p.y > height + 30) {
          particles[i] = createParticle(false);
        } else if (mode !== 'shower' && p.y < -30) {
          particles[i] = createParticle(false);
        }
        if (p.x < -30) p.x = width + 25;
        if (p.x > width + 30) p.x = -25;

        drawItem(p);
      }

      // Render burst particles
      for (let i = burstParticles.length - 1; i >= 0; i--) {
        const b = burstParticles[i];
        b.life = (b.life ?? 0) + 1;
        b.vx *= 0.985;
        b.vy += b.gravity ?? 0.04;
        b.x += b.vx;
        b.y += b.vy;
        b.rotation += b.rotSpeed;
        b.alpha = 1 - b.life / (b.maxLife ?? 100);

        if (b.life >= (b.maxLife ?? 100)) {
          burstParticles.splice(i, 1);
          continue;
        }
        drawItem(b);
      }

      animId = window.requestAnimationFrame(render);
    };

    animId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      if (listenBursts) {
        window.removeEventListener('nanna-heart-burst', onBurst);
      }
    };
  }, [mode, density, listenBursts]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
};
