import { FastForward } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { Locale } from '../data/starshipData';
import { EthiopianWaveBackdrop } from './EthiopianWaveBackdrop';
import { StarfieldCanvas } from './StarfieldCanvas';
import { CrystalSEmblem } from './StarshipHub';

interface FlagIntroLoaderProps {
  locale: Locale;
  onComplete: () => void;
}

const INTRO_DURATION_MS = 5000;

export function FlagIntroLoader({ locale, onComplete }: FlagIntroLoaderProps) {
  const [progress, setProgress] = useState(0);
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = prefersReducedMotion ? 1000 : INTRO_DURATION_MS;
    const start = performance.now();
    let raf = 0;
    let doneTimeout = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, (elapsed / duration) * 100);
      setProgress(pct);

      if (elapsed < duration) {
        raf = requestAnimationFrame(tick);
      } else {
        setFadingOut(true);
        doneTimeout = window.setTimeout(onComplete, 550);
      }
    };

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      if (doneTimeout) clearTimeout(doneTimeout);
    };
  }, [onComplete]);

  const secondsLeft = Math.max(0, Math.ceil(((100 - progress) / 100) * 5));

  const handleSkip = () => {
    if (fadingOut) return;
    setFadingOut(true);
    window.setTimeout(onComplete, 250);
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#02050d] transition-opacity duration-500 ${
        fadingOut ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      {/* Pure 5-second Waving Ethiopian Flag + Tricolor Star-Streaks */}
      <EthiopianWaveBackdrop active={!fadingOut} />
      <StarfieldCanvas horizontalStreaks flagActive />

      {/* Minimalist Centered Tricolor Crystal Emblem & 5s Sequence Readout */}
      <div className="relative z-20 flex flex-col items-center px-6 text-center">
        <div className="animate-float-ship">
          <CrystalSEmblem
            flagActive
            className="h-14 w-14 drop-shadow-[0_0_28px_rgba(250,204,21,0.75)]"
          />
        </div>

        <p className="mt-5 font-mono text-[11px] tracking-[0.34em] text-white/90">
          {locale === 'en'
            ? 'ETHIOPIAN FULL STACK DEVELOPER // INITIALIZING'
            : 'DÉVELOPPEUR FULL STACK ÉTHIOPIEN // INITIALISATION'}
        </p>

        {/* Sleek 5-Second Progress Bar */}
        <div className="mt-4 h-1 w-56 overflow-hidden rounded-full bg-white/15 backdrop-blur-sm sm:w-72">
          <div
            className="h-full rounded-full transition-[width] duration-75"
            style={{
              width: `${progress}%`,
              background: 'linear-gradient(90deg, #22c55e 0%, #facc15 50%, #ef4444 100%)',
            }}
          />
        </div>

        <div className="mt-2.5 font-mono text-[11px] tracking-[0.25em] text-yellow-200/90">
          0{secondsLeft}S
        </div>

        <button
          type="button"
          onClick={handleSkip}
          className="mt-8 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/45 px-4 py-1.5 font-mono text-[10px] tracking-[0.2em] text-white/85 backdrop-blur-md transition hover:border-yellow-300 hover:text-white"
        >
          <FastForward className="h-3 w-3 text-yellow-300" />
          <span>{locale === 'en' ? 'SKIP' : 'PASSER'}</span>
        </button>
      </div>
    </div>
  );
}
