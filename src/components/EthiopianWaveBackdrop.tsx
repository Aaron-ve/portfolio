import { useEffect, useRef } from 'react';
import { getFlagWaveOffsets } from '../utils/flagWave';

interface EthiopianWaveBackdropProps {
  active?: boolean;
  subtle?: boolean;
}

export function EthiopianWaveBackdrop({
  active = true,
  subtle = false,
}: EthiopianWaveBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const subtleRef = useRef(subtle);

  useEffect(() => {
    subtleRef.current = subtle;
  }, [subtle]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    const start = performance.now();
    let rafId = 0;

    const render = (now: number) => {
      const timeSec = prefersReducedMotion ? 0.8 : (now - start) / 1000;
      ctx.clearRect(0, 0, width, height);

      const step = Math.max(12, Math.floor(width / 72));
      const baseAlpha = subtleRef.current ? 0.16 : 0.28;

      const topPoints: { x: number; y: number }[] = [];
      const bottomPoints: { x: number; y: number }[] = [];

      for (let x = 0; x <= width + step; x += step) {
        const { yTopEdge, yBottomEdge } = getFlagWaveOffsets(x, width, height, timeSec);
        topPoints.push({ x, y: yTopEdge });
        bottomPoints.push({ x, y: yBottomEdge });
      }

      // 1. Top Waving Band — Green
      const greenGrad = ctx.createLinearGradient(0, 0, width, 0);
      greenGrad.addColorStop(0, `rgba(7, 137, 48, ${baseAlpha})`);
      greenGrad.addColorStop(0.35, `rgba(34, 197, 94, ${baseAlpha * 1.2})`);
      greenGrad.addColorStop(0.7, `rgba(7, 137, 48, ${baseAlpha * 0.85})`);
      greenGrad.addColorStop(1, `rgba(34, 197, 94, ${baseAlpha * 1.15})`);

      ctx.fillStyle = greenGrad;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(width, 0);
      for (let i = topPoints.length - 1; i >= 0; i--) {
        ctx.lineTo(topPoints[i].x, topPoints[i].y);
      }
      ctx.closePath();
      ctx.fill();

      // 2. Middle Waving Band — Yellow / Gold
      const yellowGrad = ctx.createLinearGradient(0, 0, width, 0);
      yellowGrad.addColorStop(0, `rgba(250, 204, 21, ${baseAlpha * 0.95})`);
      yellowGrad.addColorStop(0.4, `rgba(253, 224, 71, ${baseAlpha * 1.15})`);
      yellowGrad.addColorStop(0.75, `rgba(234, 179, 8, ${baseAlpha * 0.85})`);
      yellowGrad.addColorStop(1, `rgba(250, 204, 21, ${baseAlpha * 1.1})`);

      ctx.fillStyle = yellowGrad;
      ctx.beginPath();
      ctx.moveTo(topPoints[0].x, topPoints[0].y);
      for (let i = 1; i < topPoints.length; i++) {
        ctx.lineTo(topPoints[i].x, topPoints[i].y);
      }
      for (let i = bottomPoints.length - 1; i >= 0; i--) {
        ctx.lineTo(bottomPoints[i].x, bottomPoints[i].y);
      }
      ctx.closePath();
      ctx.fill();

      // 3. Bottom Waving Band — Red
      const redGrad = ctx.createLinearGradient(0, 0, width, 0);
      redGrad.addColorStop(0, `rgba(218, 18, 26, ${baseAlpha})`);
      redGrad.addColorStop(0.38, `rgba(239, 68, 68, ${baseAlpha * 1.2})`);
      redGrad.addColorStop(0.72, `rgba(185, 28, 28, ${baseAlpha * 0.9})`);
      redGrad.addColorStop(1, `rgba(239, 68, 68, ${baseAlpha * 1.15})`);

      ctx.fillStyle = redGrad;
      ctx.beginPath();
      ctx.moveTo(bottomPoints[0].x, bottomPoints[0].y);
      for (let i = 1; i < bottomPoints.length; i++) {
        ctx.lineTo(bottomPoints[i].x, bottomPoints[i].y);
      }
      ctx.lineTo(width, height);
      ctx.lineTo(0, height);
      ctx.closePath();
      ctx.fill();

      // Subtle glowing silk seam lines along the two waving boundaries
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = `rgba(134, 239, 172, ${baseAlpha * 1.15})`;
      ctx.beginPath();
      ctx.moveTo(topPoints[0].x, topPoints[0].y);
      for (let i = 1; i < topPoints.length; i++) {
        ctx.lineTo(topPoints[i].x, topPoints[i].y);
      }
      ctx.stroke();

      ctx.strokeStyle = `rgba(253, 224, 71, ${baseAlpha * 1.15})`;
      ctx.beginPath();
      ctx.moveTo(bottomPoints[0].x, bottomPoints[0].y);
      for (let i = 1; i < bottomPoints.length; i++) {
        ctx.lineTo(bottomPoints[i].x, bottomPoints[i].y);
      }
      ctx.stroke();

      // Vertical fabric light-folds rippling across the flag
      for (let k = 0; k < 3; k++) {
        const foldX = ((width * (0.2 + k * 0.32) + timeSec * 75) % (width + 240)) - 120;
        const foldGrad = ctx.createLinearGradient(foldX - 90, 0, foldX + 90, 0);
        foldGrad.addColorStop(0, 'rgba(255,255,255,0)');
        foldGrad.addColorStop(0.5, `rgba(255,255,255,${subtleRef.current ? 0.04 : 0.075})`);
        foldGrad.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = foldGrad;
        ctx.fillRect(foldX - 90, 0, 180, height);
      }

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(render);
      }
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
      className={`pointer-events-none fixed inset-0 z-[12] mix-blend-screen transition-opacity duration-[1500ms] ease-out ${
        active ? 'opacity-100' : 'opacity-0'
      }`}
    />
  );
}
