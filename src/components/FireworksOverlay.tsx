import { useEffect, useRef } from 'react';
import { playFireworkBurst } from '../utils/soundFx';

interface FireworksOverlayProps {
  triggerKey: number;
  soundEnabled: boolean;
  zClass?: string;
  active?: boolean;
  loopBreakMs?: number;
}

interface Rocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  hue: string;
  secondaryHue: string;
  style: 'chrysanthemum' | 'ring' | 'double';
  trail: { x: number; y: number }[];
}

interface Spark {
  x: number;
  y: number;
  px: number;
  py: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  hue: string;
  size: number;
  twinkle: boolean;
}

const PALETTES = [
  ['#22c55e', '#86efac'], // Vibrant Green
  ['#facc15', '#fef08a'], // Radiant Yellow / Gold
  ['#ef4444', '#fca5a5'], // Brilliant Red
  ['#22c55e', '#facc15'], // Green + Yellow
  ['#facc15', '#ef4444'], // Yellow + Red
  ['#ef4444', '#22c55e'], // Red + Green
];

export function FireworksOverlay({
  triggerKey,
  soundEnabled,
  zClass = 'z-40',
  active = true,
  loopBreakMs = 2000,
}: FireworksOverlayProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const soundRef = useRef(soundEnabled);

  useEffect(() => {
    soundRef.current = soundEnabled;
  }, [soundEnabled]);

  useEffect(() => {
    if (!active || triggerKey === 0) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    const rockets: Rocket[] = [];
    const sparks: Spark[] = [];
    const activeTimeouts = new Set<number>();
    let disposed = false;
    let rafId = 0;
    let waveSpawningDone = false;
    let waveStart = 0;

    const spawnRocket = () => {
      const pair = PALETTES[Math.floor(Math.random() * PALETTES.length)];
      const styles: Rocket['style'][] = ['chrysanthemum', 'ring', 'double'];
      const startX = width * (0.14 + Math.random() * 0.72);
      rockets.push({
        x: startX,
        y: height + 10,
        vx: (Math.random() - 0.5) * 2.2,
        vy: -(8.8 + Math.random() * 4.2),
        targetY: height * (0.16 + Math.random() * 0.34),
        hue: pair[0],
        secondaryHue: pair[1],
        style: styles[Math.floor(Math.random() * styles.length)],
        trail: [],
      });
    };

    const detonate = (r: Rocket) => {
      playFireworkBurst(soundRef.current);
      const density = width < 640 ? 0.58 : 1;

      if (r.style === 'ring') {
        const count = Math.round(56 * density);
        const speed = 4.6 + Math.random() * 1.8;
        for (let i = 0; i < count; i++) {
          const angle = (i / count) * Math.PI * 2;
          sparks.push({
            x: r.x,
            y: r.y,
            px: r.x,
            py: r.y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            alpha: 1,
            decay: 0.012 + Math.random() * 0.008,
            hue: i % 2 === 0 ? r.hue : r.secondaryHue,
            size: 2.2,
            twinkle: i % 3 === 0,
          });
        }
        return;
      }

      if (r.style === 'double') {
        for (let ring = 0; ring < 2; ring++) {
          const count = Math.round((ring === 0 ? 40 : 72) * density);
          const baseSpeed = ring === 0 ? 2.6 : 5.4;
          const color = ring === 0 ? r.secondaryHue : r.hue;
          for (let i = 0; i < count; i++) {
            const angle = Math.random() * Math.PI * 2;
            const spd = baseSpeed * (0.78 + Math.random() * 0.44);
            sparks.push({
              x: r.x,
              y: r.y,
              px: r.x,
              py: r.y,
              vx: Math.cos(angle) * spd,
              vy: Math.sin(angle) * spd,
              alpha: 1,
              decay: 0.011 + Math.random() * 0.009,
              hue: color,
              size: ring === 0 ? 2.4 : 1.9,
              twinkle: Math.random() > 0.45,
            });
          }
        }
        return;
      }

      // Chrysanthemum full spherical burst
      const count = Math.round(88 * density);
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const spd = 1.6 + Math.random() * 5.6;
        sparks.push({
          x: r.x,
          y: r.y,
          px: r.x,
          py: r.y,
          vx: Math.cos(angle) * spd,
          vy: Math.sin(angle) * spd,
          alpha: 1,
          decay: 0.01 + Math.random() * 0.009,
          hue: Math.random() > 0.28 ? r.hue : r.secondaryHue,
          size: 1.7 + Math.random() * 1.4,
          twinkle: Math.random() > 0.4,
        });
      }
    };

    const maxWaveDurationMs = 5600;
    const launchSchedule = [0, 240, 520, 840, 1200, 1600, 2040, 2500];

    const scheduleTimer = (fn: () => void, delayMs: number) => {
      const id = window.setTimeout(() => {
        activeTimeouts.delete(id);
        if (!disposed) fn();
      }, delayMs);
      activeTimeouts.add(id);
    };

    const launchWave = () => {
      if (disposed) return;
      waveSpawningDone = false;
      waveStart = performance.now();

      launchSchedule.forEach((delay, idx) => {
        scheduleTimer(() => {
          spawnRocket();
          if (idx === launchSchedule.length - 1) {
            waveSpawningDone = true;
          }
        }, delay);
      });

      rafId = requestAnimationFrame(render);
    };

    const render = (now: number) => {
      if (disposed) return;
      const elapsed = now - waveStart;
      ctx.clearRect(0, 0, width, height);

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      // Update & draw rising rockets
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 8) r.trail.shift();

        r.x += r.vx;
        r.y += r.vy;
        r.vy *= 0.985;

        // Draw rocket tail
        if (r.trail.length > 1) {
          ctx.strokeStyle = r.secondaryHue;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(r.trail[0].x, r.trail[0].y);
          for (let j = 1; j < r.trail.length; j++) {
            ctx.lineTo(r.trail[j].x, r.trail[j].y);
          }
          ctx.stroke();
        }

        // Rocket head glow
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.4, 0, Math.PI * 2);
        ctx.fill();

        if (r.y <= r.targetY || r.vy > -1.5) {
          detonate(r);
          rockets.splice(i, 1);
        }
      }

      // Update & draw glowing burst embers
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.px = s.x;
        s.py = s.y;
        s.vx *= 0.968;
        s.vy = s.vy * 0.968 + 0.065; // Gravity + air drag
        s.x += s.vx;
        s.y += s.vy;
        s.alpha -= s.decay;

        if (s.alpha <= 0.02) {
          sparks.splice(i, 1);
          continue;
        }

        const flicker = s.twinkle && Math.random() > 0.72 ? 0.35 : 1;
        ctx.globalAlpha = Math.max(0, s.alpha * flicker);
        ctx.strokeStyle = s.hue;
        ctx.lineWidth = s.size;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(s.px, s.py);
        ctx.lineTo(s.x, s.y);
        ctx.stroke();

        // Bright core tip
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * 0.45, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
      ctx.globalAlpha = 1;

      const waveActive =
        !waveSpawningDone || (elapsed < maxWaveDurationMs && (rockets.length > 0 || sparks.length > 0));

      if (waveActive) {
        rafId = requestAnimationFrame(render);
      } else {
        rockets.length = 0;
        sparks.length = 0;
        ctx.clearRect(0, 0, width, height);
        if (loopBreakMs > 0) {
          scheduleTimer(launchWave, loopBreakMs);
        }
      }
    };

    launchWave();

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      activeTimeouts.forEach((id) => clearTimeout(id));
      activeTimeouts.clear();
      window.removeEventListener('resize', onResize);
      ctx.clearRect(0, 0, width, height);
    };
  }, [active, triggerKey, loopBreakMs]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 ${zClass}`}
    />
  );
}
