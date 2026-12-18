import { useEffect, useRef } from 'react';
import { getWavingBandColor } from '../utils/flagWave';

interface StarfieldCanvasProps {
  warpActive?: boolean;
  horizontalStreaks?: boolean;
  streaksSettled?: boolean;
  flagActive?: boolean;
}

interface StreakStar {
  x: number;
  y: number;
  z: number;
  speed: number;
  length: number;
  opacity: number;
  thickness: number;
  originalHue: string;
}

export function StarfieldCanvas({
  warpActive = false,
  horizontalStreaks = false,
  streaksSettled = false,
  flagActive = true,
}: StarfieldCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const warpRef = useRef(warpActive);
  const horizRef = useRef(horizontalStreaks);
  const settledRef = useRef(streaksSettled);
  const flagRef = useRef(flagActive);

  useEffect(() => {
    warpRef.current = warpActive;
    horizRef.current = horizontalStreaks;
    settledRef.current = streaksSettled;
    flagRef.current = flagActive;
  }, [warpActive, horizontalStreaks, streaksSettled, flagActive]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const originalPalette = ['#ffffff', '#e0f2fe', '#bae6fd', '#93c5fd'];
    const count = width < 640 ? 125 : 270;

    const stars: StreakStar[] = Array.from({ length: count }, (_, i) => {
      const layer = Math.random();
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        z: Math.random() * width,
        speed: layer > 0.72 ? 6.5 + Math.random() * 6 : 2.2 + Math.random() * 3.8,
        length: layer > 0.72 ? 45 + Math.random() * 75 : 14 + Math.random() * 34,
        opacity: layer > 0.72 ? 0.65 + Math.random() * 0.35 : 0.35 + Math.random() * 0.42,
        thickness: layer > 0.85 ? 1.9 : 1.15,
        originalHue: originalPalette[i % originalPalette.length],
      };
    });

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    const start = performance.now();
    let streakEase = 1;
    let rafId = 0;

    const render = (now: number) => {
      const timeSec = prefersReducedMotion ? 0.8 : (now - start) / 1000;
      ctx.clearRect(0, 0, width, height);

      if (warpRef.current && !prefersReducedMotion) {
        const cx = width / 2;
        const cy = height / 2;
        for (const s of stars) {
          const prevZ = s.z;
          s.z -= 30;
          if (s.z <= 2) {
            s.z = width;
            s.x = (Math.random() - 0.5) * width * 1.4;
            s.y = (Math.random() - 0.5) * height * 1.4;
            continue;
          }
          const k1 = 300 / s.z;
          const k0 = 300 / prevZ;
          const x1 = s.x * k1 + cx;
          const y1 = s.y * k1 + cy;
          ctx.strokeStyle = flagRef.current
            ? getWavingBandColor(x1, y1, width, height, timeSec)
            : s.originalHue;
          ctx.globalAlpha = Math.min(0.95, s.opacity + 0.25);
          ctx.lineWidth = s.thickness;
          ctx.beginPath();
          ctx.moveTo(s.x * k0 + cx, s.y * k0 + cy);
          ctx.lineTo(x1, y1);
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
      } else if (horizRef.current) {
        // Smoothly finish star-like light streaks within 5s when streaksSettled turns true
        const targetEase = settledRef.current ? 0 : 1;
        streakEase += (targetEase - streakEase) * 0.04;

        for (const s of stars) {
          if (!prefersReducedMotion && streakEase > 0.01) {
            s.x -= s.speed * streakEase;
            if (s.x + s.length < 0) {
              s.x = width + Math.random() * 140;
              s.y = Math.random() * height;
            }
          }

          const color = flagRef.current
            ? getWavingBandColor(s.x, s.y, width, height, timeSec)
            : s.originalHue;

          if (streakEase > 0.08) {
            const curLen = Math.max(2, s.length * streakEase);
            const grad = ctx.createLinearGradient(s.x, s.y, s.x + curLen, s.y);
            grad.addColorStop(0, color);
            grad.addColorStop(0.4, color);
            grad.addColorStop(1, 'transparent');

            ctx.globalAlpha = s.opacity;
            ctx.strokeStyle = grad;
            ctx.lineWidth = s.thickness;
            ctx.beginPath();
            ctx.moveTo(s.x, s.y);
            ctx.lineTo(s.x + curLen, s.y);
            ctx.stroke();
          } else {
            // Calm stationary starfield once 5s star-light pass finishes
            ctx.globalAlpha = s.opacity * 0.55;
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.thickness * 0.9, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.globalAlpha = 1;
      } else {
        for (const s of stars) {
          if (!prefersReducedMotion) {
            s.y += s.speed * 0.08;
            if (s.y > height) {
              s.y = 0;
              s.x = Math.random() * width;
            }
          }
          ctx.globalAlpha = s.opacity * 0.72;
          ctx.fillStyle = flagRef.current
            ? getWavingBandColor(s.x, s.y, width, height, timeSec)
            : s.originalHue;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.thickness * 0.95, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[15] mix-blend-screen opacity-95"
    />
  );
}
