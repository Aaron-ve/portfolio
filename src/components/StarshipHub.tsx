import gsap from 'gsap';
import { FastForward, Rocket } from 'lucide-react';
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type MouseEvent,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import { SHIP_NODES, type DeckView, type Locale, type ShipNode } from '../data/starshipData';
import {
  playCountdownBeep,
  playEngineIgnition,
  playHoverBlip,
  playHyperspaceBoom,
} from '../utils/soundFx';
import {
  DepartureShaderCanvas,
  type DepartureUniformState,
} from './DepartureShaderCanvas';
import { MobileRocketBackdrop } from './MobileRocketStage';
import { PortalLens } from './PortalLens';

type LaunchPhase = 'idle' | 'countdown' | 'ignition' | 'accelerate' | 'hyperspace';

interface StarshipHubProps {
  locale: Locale;
  soundEnabled: boolean;
  flagActive: boolean;
  autoLaunch?: boolean;
  onAutoLaunchConsumed?: () => void;
  onSelectDeck: (
    deck: Exclude<DeckView, 'hub'>,
    skipOverlay?: boolean,
    triggerFireworks?: boolean
  ) => void;
  onOpenLegal: () => void;
}

const DESKTOP_POSITIONS: Record<ShipNode['id'], { x: number; y: number }> = {
  shuttlebay: { x: 22, y: 55 },
  bridge: { x: 35, y: 44 },
  quarters: { x: 49.5, y: 41.5 },
  engineering: { x: 58.5, y: 24.5 },
  holodeck: { x: 59, y: 55 },
};

const MOBILE_VERTICAL_ORDER: { id: ShipNode['id']; topPct: number }[] = [
  { id: 'bridge', topPct: 13 },
  { id: 'shuttlebay', topPct: 27.5 },
  { id: 'holodeck', topPct: 42 },
  { id: 'quarters', topPct: 56.5 },
  { id: 'engineering', topPct: 71 },
];

const ORIGINAL_CYAN_PALETTE = {
  border: 'border-cyan-300/90',
  hoverBorder: 'border-cyan-200',
  shadow: 'shadow-[0_0_24px_rgba(56,189,248,0.65)]',
  hoverShadow: 'shadow-[0_0_42px_rgba(56,189,248,0.95)]',
  pill: 'border-sky-400/35 bg-[#091830]/92 text-sky-100',
  hoverPill:
    'border-cyan-200 bg-cyan-400 text-slate-950 shadow-[0_0_18px_rgba(56,189,248,0.75)]',
};

function getBandPalette(yPct: number, flagActive: boolean) {
  if (!flagActive) return ORIGINAL_CYAN_PALETTE;
  if (yPct < 33.33) {
    return {
      border: 'border-emerald-400/90',
      hoverBorder: 'border-emerald-200',
      shadow: 'shadow-[0_0_24px_rgba(34,197,94,0.65)]',
      hoverShadow: 'shadow-[0_0_42px_rgba(34,197,94,0.95)]',
      pill: 'border-emerald-400/45 bg-[#061f12]/90 text-emerald-100',
      hoverPill:
        'border-emerald-200 bg-emerald-400 text-slate-950 shadow-[0_0_18px_rgba(34,197,94,0.8)]',
    };
  }
  if (yPct < 66.66) {
    return {
      border: 'border-yellow-400/90',
      hoverBorder: 'border-yellow-200',
      shadow: 'shadow-[0_0_24px_rgba(250,204,21,0.62)]',
      hoverShadow: 'shadow-[0_0_42px_rgba(250,204,21,0.95)]',
      pill: 'border-yellow-400/45 bg-[#1f1a06]/90 text-yellow-100',
      hoverPill:
        'border-yellow-200 bg-yellow-400 text-slate-950 shadow-[0_0_18px_rgba(250,204,21,0.8)]',
    };
  }
  return {
    border: 'border-red-400/90',
    hoverBorder: 'border-red-200',
    shadow: 'shadow-[0_0_24px_rgba(239,68,68,0.65)]',
    hoverShadow: 'shadow-[0_0_42px_rgba(239,68,68,0.95)]',
    pill: 'border-red-400/45 bg-[#220709]/90 text-red-100',
    hoverPill:
      'border-red-200 bg-red-500 text-white shadow-[0_0_18px_rgba(239,68,68,0.8)]',
  };
}

export function CrystalSEmblem({
  className = 'h-9 w-9',
  flagActive = false,
}: {
  className?: string;
  flagActive?: boolean;
}) {
  return (
    <svg viewBox="0 0 48 56" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="sCrystalEthiopian" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#22c55e" />
          <stop offset="33.3%" stopColor="#22c55e" />
          <stop offset="33.4%" stopColor="#facc15" />
          <stop offset="66.6%" stopColor="#facc15" />
          <stop offset="66.7%" stopColor="#ef4444" />
          <stop offset="100%" stopColor="#ef4444" />
        </linearGradient>
        <linearGradient id="sCrystalCyan" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#a5f3fc" />
          <stop offset="50%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#2563eb" />
        </linearGradient>
      </defs>
      <path
        d="M24 3 L41 13 L29 21 L18 15 L18 22 L38 33 L38 44 L24 53 L7 43 L19 35 L30 41 L30 34 L10 23 L10 12 Z"
        fill={flagActive ? 'url(#sCrystalEthiopian)' : 'url(#sCrystalCyan)'}
        stroke={flagActive ? '#fef08a' : '#bae6fd'}
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function StarshipHub({
  locale,
  soundEnabled,
  flagActive,
  autoLaunch = false,
  onAutoLaunchConsumed,
  onSelectDeck,
  onOpenLegal,
}: StarshipHubProps) {
  const [hoveredNode, setHoveredNode] = useState<ShipNode['id'] | null>(null);
  const [dockedNodes, setDockedNodes] = useState<Record<ShipNode['id'], boolean>>({
    shuttlebay: false,
    bridge: false,
    quarters: false,
    engineering: false,
    holodeck: false,
  });
  const [dragOffsets, setDragOffsets] = useState<
    Partial<Record<ShipNode['id'], { x: number; y: number }>>
  >({});
  const [launchPhase, setLaunchPhase] = useState<LaunchPhase>('idle');
  const [countdownText, setCountdownText] = useState('T-03');
  const [targetLabel, setTargetLabel] = useState('');
  const [enginePct, setEnginePct] = useState(0);
  const targetDeckRef = useRef<Exclude<DeckView, 'hub'>>('engineering');

  const bgRef = useRef<HTMLDivElement | null>(null);
  const shipStageRef = useRef<HTMLDivElement | null>(null);
  const mobileRocketRef = useRef<HTMLDivElement | null>(null);
  const portalsLayerRef = useRef<HTMLDivElement | null>(null);
  const mobilePortalsRef = useRef<HTMLDivElement | null>(null);
  const desktopTopNavRef = useRef<HTMLElement | null>(null);
  const mobileTopNavRef = useRef<HTMLElement | null>(null);
  const desktopItemRefs = useRef<Partial<Record<ShipNode['id'], HTMLButtonElement | null>>>({});
  const mobileItemRefs = useRef<Partial<Record<ShipNode['id'], HTMLButtonElement | null>>>({});
  const pendingMovesRef = useRef<
    Partial<Record<ShipNode['id'], { toTop: boolean; desktop?: DOMRect; mobile?: DOMRect }>>
  >({});
  const dragSessionRef = useRef<{
    id: ShipNode['id'];
    startX: number;
    startY: number;
    originX: number;
    originY: number;
    moved: boolean;
  } | null>(null);
  const suppressClickRef = useRef<ShipNode['id'] | null>(null);
  const engineGlowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const flashRef = useRef<HTMLDivElement | null>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  const anyDocked = SHIP_NODES.some((n) => dockedNodes[n.id]);

  const uniformStateRef = useRef<DepartureUniformState>({
    enginePower: 0,
    warpIntensity: 0,
    shipLiftY: 0,
  });

  const targetTilt = useRef({ rx: 0, ry: 0, tx: 0, ty: 0 });
  const currentTilt = useRef({ rx: 0, ry: 0, tx: 0, ty: 0 });

  const isLaunching = launchPhase !== 'idle';

  // Every 10 seconds, queue all 5 discs one by one with a slow beat to the top navbar, hold 10s, then queue back
  useEffect(() => {
    if (isLaunching) return undefined;

    const timers = new Set<number>();
    let cancelled = false;
    const HOLD_MS = 10000;
    const QUEUE_BEAT_MS = 3000;

    const schedule = (fn: () => void, delayMs: number) => {
      const id = window.setTimeout(() => {
        timers.delete(id);
        if (!cancelled) fn();
      }, delayMs);
      timers.add(id);
    };

    const moveSingleNode = (id: ShipNode['id'], toTop: boolean) => {
      const dEl = desktopItemRefs.current[id];
      const mEl = mobileItemRefs.current[id];
      pendingMovesRef.current[id] = {
        toTop,
        desktop: dEl?.getBoundingClientRect(),
        mobile: mEl?.getBoundingClientRect(),
      };
      if (!toTop) {
        setDragOffsets((prev) => {
          if (!prev[id]) return prev;
          const next = { ...prev };
          delete next[id];
          return next;
        });
      }
      setDockedNodes((prev) => (prev[id] === toTop ? prev : { ...prev, [id]: toTop }));
    };

    const runCycle = (goingToTop: boolean) => {
      const order = goingToTop
        ? SHIP_NODES.map((n) => n.id)
        : [...SHIP_NODES].reverse().map((n) => n.id);

      order.forEach((id, idx) => {
        schedule(() => moveSingleNode(id, goingToTop), idx * QUEUE_BEAT_MS);
      });

      const queueTotalMs = (order.length - 1) * QUEUE_BEAT_MS + 1350;
      schedule(() => runCycle(!goingToTop), queueTotalMs + HOLD_MS);
    };

    schedule(() => runCycle(true), HOLD_MS);

    return () => {
      cancelled = true;
      timers.forEach((id) => clearTimeout(id));
      timers.clear();
    };
  }, [isLaunching]);

  // Animate each queued disc smoothly with a slow rhythmic beat curve
  useLayoutEffect(() => {
    const moves = pendingMovesRef.current;
    const entries = Object.entries(moves) as [
      ShipNode['id'],
      { toTop: boolean; desktop?: DOMRect; mobile?: DOMRect }
    ][];
    if (entries.length === 0) return;
    pendingMovesRef.current = {};

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const animateSingle = (el: HTMLButtonElement | null | undefined, prevRect?: DOMRect) => {
      if (!el || !prevRect || prevRect.width === 0) return;
      gsap.killTweensOf(el);
      gsap.set(el, { clearProps: 'transform' });
      const nextRect = el.getBoundingClientRect();
      if (nextRect.width === 0) return;

      const dx = prevRect.left + prevRect.width / 2 - (nextRect.left + nextRect.width / 2);
      const dy = prevRect.top + prevRect.height / 2 - (nextRect.top + nextRect.height / 2);

      // Slow, smooth flight paired with a slow rhythmic beat pulse along the path
      gsap.set(el, { scale: 0.92 });
      gsap.fromTo(
        el,
        { x: dx, y: dy },
        {
          x: 0,
          y: 0,
          duration: 1.35,
          ease: 'sine.inOut',
        }
      );

      gsap.to(el, {
        keyframes: [
          { scale: 1.18, duration: 0.36, ease: 'sine.inOut' },
          { scale: 0.96, duration: 0.34, ease: 'sine.inOut' },
          { scale: 1.1, duration: 0.32, ease: 'sine.inOut' },
          { scale: 1, duration: 0.33, ease: 'sine.out' },
        ],
        clearProps: 'transform',
      });
    };

    entries.forEach(([id, info]) => {
      animateSingle(desktopItemRefs.current[id], info.desktop);
      animateSingle(mobileItemRefs.current[id], info.mobile);
    });
  }, [dockedNodes]);

  // Idle mouse parallax loop (paused automatically during launch sequence)
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      if (!isLaunching) {
        const c = currentTilt.current;
        const t = targetTilt.current;
        c.rx += (t.rx - c.rx) * 0.06;
        c.ry += (t.ry - c.ry) * 0.06;
        c.tx += (t.tx - c.tx) * 0.06;
        c.ty += (t.ty - c.ty) * 0.06;

        if (bgRef.current) {
          bgRef.current.style.transform = `scale(1.06) perspective(1400px) translate3d(${c.tx}px, ${c.ty}px, 0) rotateX(${c.rx}deg) rotateY(${c.ry}deg)`;
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isLaunching]);

  const cleanupTimeline = useCallback(() => {
    if (timelineRef.current) {
      timelineRef.current.kill();
      timelineRef.current = null;
    }
    uniformStateRef.current = { enginePower: 0, warpIntensity: 0, shipLiftY: 0 };
  }, []);

  useEffect(() => {
    return () => cleanupTimeline();
  }, [cleanupTimeline]);

  const skipSequence = useCallback(() => {
    cleanupTimeline();
    setLaunchPhase('idle');
    onSelectDeck(targetDeckRef.current, true, true);
  }, [cleanupTimeline, onSelectDeck]);

  const startLaunchSequence = useCallback(
    (destination: Exclude<DeckView, 'hub'> = 'engineering', fastMode = false) => {
      if (launchPhase !== 'idle') return;

      targetDeckRef.current = destination;
      const destNode = SHIP_NODES.find((n) => n.id === destination);
      setTargetLabel(destNode ? `${destNode.hoverLabel[locale]}` : destination.toUpperCase());

      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReducedMotion) {
        playHyperspaceBoom(soundEnabled);
        onSelectDeck(destination, false, false);
        return;
      }

      cleanupTimeline();
      const uniforms = uniformStateRef.current;

      const tl = gsap.timeline({
        onComplete: () => {
          setLaunchPhase('idle');
          onSelectDeck(destination, destination !== 'holodeck', true);
        },
      });
      timelineRef.current = tl;

      // Retract circular portals and top website navbars cleanly
      tl.to(
        [
          portalsLayerRef.current,
          mobilePortalsRef.current,
          desktopTopNavRef.current,
          mobileTopNavRef.current,
        ],
        {
          opacity: 0,
          scale: 0.92,
          duration: fastMode ? 0.3 : 0.55,
          ease: 'power2.inOut',
        }
      );

      if (!fastMode) {
        setLaunchPhase('countdown');
        setCountdownText('T-03');
        setEnginePct(18);
        playCountdownBeep(soundEnabled, false);

        tl.to(
          uniforms,
          {
            enginePower: 0.55,
            duration: 2.0,
            ease: 'power2.in',
            onUpdate: () => setEnginePct(Math.round(uniforms.enginePower * 100)),
          },
          0
        );
        tl.to(
          engineGlowRefs.current,
          { opacity: 0.85, scale: 1.5, duration: 1.9, ease: 'power2.in' },
          0.1
        );

        tl.call(
          () => {
            setCountdownText('T-02');
            playCountdownBeep(soundEnabled, false);
          },
          undefined,
          0.6
        );
        tl.call(
          () => {
            setCountdownText('T-01');
            playCountdownBeep(soundEnabled, false);
          },
          undefined,
          1.2
        );
      }

      const ignStart = fastMode ? 0.2 : 1.8;
      const accelStart = fastMode ? 0.95 : 2.65;
      const warpStart = fastMode ? 2.15 : 4.05;
      // On first opening launch (!fastMode), hold the glowing hyperspace light passage for ~5s before wiping into Fireworks
      const flashStart = fastMode ? 3.55 : 8.25;

      tl.call(
        () => {
          setLaunchPhase('ignition');
          setCountdownText('IGNITION');
          playCountdownBeep(soundEnabled, true);
          playEngineIgnition(soundEnabled);
        },
        undefined,
        ignStart
      );

      tl.to(
        uniforms,
        {
          enginePower: 1.0,
          duration: fastMode ? 0.55 : 0.85,
          ease: 'power3.out',
          onUpdate: () => setEnginePct(Math.round(uniforms.enginePower * 100)),
        },
        ignStart
      );

      tl.to(
        engineGlowRefs.current,
        { opacity: 1, scale: 2.25, duration: fastMode ? 0.5 : 0.75, ease: 'power2.out' },
        ignStart
      );

      const shakeSteps = fastMode ? 6 : 10;
      const shakeTargets = [shipStageRef.current, mobileRocketRef.current];
      for (let s = 0; s < shakeSteps; s++) {
        const t = ignStart + 0.04 + s * 0.075;
        const amp = 3 + s * 0.45;
        tl.to(
          shakeTargets,
          {
            x: (s % 2 === 0 ? 1 : -1) * amp,
            y: (s % 3 === 0 ? -1 : 1) * (amp * 0.65),
            rotation: s % 2 === 0 ? 0.35 : -0.35,
            duration: 0.07,
            ease: 'none',
          },
          t
        );
      }

      tl.call(
        () => {
          setLaunchPhase('accelerate');
          setCountdownText(locale === 'en' ? 'DEPARTURE' : 'DÉPART');
        },
        undefined,
        accelStart
      );

      tl.to(
        shipStageRef.current,
        {
          x: -115,
          y: -155,
          scale: 1.48,
          rotation: -6.5,
          filter: 'blur(2.5px) brightness(1.18)',
          duration: fastMode ? 1.25 : 1.65,
          ease: 'power2.inOut',
        },
        accelStart
      );

      tl.to(
        mobileRocketRef.current,
        {
          x: 0,
          y: -340,
          scale: 1.24,
          rotation: 0,
          filter: 'blur(2px) brightness(1.15)',
          duration: fastMode ? 1.25 : 1.65,
          ease: 'power2.inOut',
        },
        accelStart
      );

      tl.to(
        uniforms,
        {
          shipLiftY: 1.2,
          warpIntensity: 0.45,
          duration: fastMode ? 1.2 : 1.55,
          ease: 'power2.inOut',
        },
        accelStart + 0.05
      );

      // Step 4: Slower Cinematic Hyperspace Light Passage & Luminous Wipe
      tl.call(
        () => {
          setLaunchPhase('hyperspace');
          setCountdownText('HYPERSPACE');
          playHyperspaceBoom(soundEnabled);
        },
        undefined,
        warpStart
      );

      tl.to(
        shipStageRef.current,
        {
          x: -360,
          y: -320,
          scale: 0.25,
          opacity: 0,
          filter: 'blur(14px) brightness(1.8)',
          duration: fastMode ? 1.25 : 1.5,
          ease: 'power3.inOut',
        },
        warpStart
      );

      tl.to(
        mobileRocketRef.current,
        {
          y: -900,
          scale: 0.5,
          opacity: 0,
          filter: 'blur(12px) brightness(1.8)',
          duration: fastMode ? 1.25 : 1.5,
          ease: 'power3.inOut',
        },
        warpStart
      );

      tl.to(
        uniforms,
        {
          warpIntensity: 1.0,
          duration: fastMode ? 1.35 : 4.2,
          ease: 'power1.inOut',
        },
        warpStart - 0.05
      );

      // Luminous light wipe builds smoothly after ~5s light pass and clears right as Fireworks start
      tl.to(
        flashRef.current,
        {
          opacity: 0.95,
          duration: 0.55,
          ease: 'power2.inOut',
        },
        flashStart
      );
      tl.to(
        flashRef.current,
        {
          opacity: 0,
          duration: 0.4,
          ease: 'power2.out',
        },
        flashStart + 0.55
      );
    },
    [cleanupTimeline, launchPhase, locale, onSelectDeck, soundEnabled]
  );

  // Automatic launch immediately after the 5-second flag intro finishes
  useEffect(() => {
    if (autoLaunch && launchPhase === 'idle') {
      onAutoLaunchConsumed?.();
      const t = window.setTimeout(() => {
        startLaunchSequence('engineering', false);
      }, 250);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [autoLaunch, launchPhase, onAutoLaunchConsumed, startLaunchSequence]);

  // Keyboard shortcuts: Enter/Space to launch when idle; Escape/S to skip when launching
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (launchPhase === 'idle') {
        if ((e.key === 'Enter' || e.key === ' ') && document.activeElement === document.body) {
          e.preventDefault();
          startLaunchSequence();
        }
      } else if (e.key === 'Escape' || e.key.toLowerCase() === 's') {
        e.preventDefault();
        skipSequence();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [launchPhase, skipSequence, startLaunchSequence]);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (window.innerWidth < 640 || isLaunching) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    targetTilt.current = {
      rx: ny * -2.8,
      ry: nx * 3.4,
      tx: nx * -14,
      ty: ny * -10,
    };
  };

  const handleMouseLeave = () => {
    targetTilt.current = { rx: 0, ry: 0, tx: 0, ty: 0 };
  };

  const getNode = (id: ShipNode['id']) => SHIP_NODES.find((n) => n.id === id)!;

  const handleDiscPointerDown = (
    id: ShipNode['id'],
    e: ReactPointerEvent<HTMLButtonElement>
  ) => {
    if (dockedNodes[id] || isLaunching) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const cur = dragOffsets[id] ?? { x: 0, y: 0 };
    dragSessionRef.current = {
      id,
      startX: e.clientX,
      startY: e.clientY,
      originX: cur.x,
      originY: cur.y,
      moved: false,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleDiscPointerMove = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const session = dragSessionRef.current;
    if (!session) return;
    const deltaX = e.clientX - session.startX;
    const deltaY = e.clientY - session.startY;
    if (!session.moved && Math.hypot(deltaX, deltaY) < 6) return;
    session.moved = true;
    setDragOffsets((prev) => ({
      ...prev,
      [session.id]: {
        x: Math.max(-220, Math.min(220, session.originX + deltaX)),
        y: Math.max(-180, Math.min(180, session.originY + deltaY)),
      },
    }));
  };

  const handleDiscPointerEnd = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const session = dragSessionRef.current;
    if (!session) return;
    dragSessionRef.current = null;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    if (session.moved) {
      suppressClickRef.current = session.id;
      window.setTimeout(() => {
        if (suppressClickRef.current === session.id) suppressClickRef.current = null;
      }, 80);
    }
  };

  const handleNodeClick = (id: Exclude<DeckView, 'hub'>) => {
    if (suppressClickRef.current === id) {
      suppressClickRef.current = null;
      return;
    }
    startLaunchSequence(id, true);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[100dvh] w-full overflow-hidden"
    >
      {/* Custom Three.js WebGL Engine Glow + Hyperspace Shader Layer */}
      <DepartureShaderCanvas active={isLaunching} uniformStateRef={uniformStateRef} />

      {/* ================= DESKTOP FULL-BLEED STARSHIP ================= */}
      <div className="relative hidden h-[100dvh] w-full sm:block">
        <div ref={shipStageRef} className="absolute inset-0 will-change-transform">
          <div ref={bgRef} className="absolute inset-0 will-change-transform">
            <img
              src="/images/ethiopia-fullstack.jpg"
              alt="ETHIOPIA FULLSTACK Starship"
              loading="eager"
              decoding="async"
              className="h-full w-full object-cover object-center animate-float-ship"
              draggable={false}
            />

            {/* Deflector Dish Engine Glow (ignites intensely during launch) */}
            <div
              ref={(el) => {
                engineGlowRefs.current[0] = el;
              }}
              aria-hidden="true"
              className="pointer-events-none absolute left-[47%] top-[67%] h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-300/45 blur-2xl animate-energy-flare"
            />
            {/* Upper Warp Nacelle Glow */}
            <div
              ref={(el) => {
                engineGlowRefs.current[1] = el;
              }}
              aria-hidden="true"
              className="pointer-events-none absolute left-[62%] top-[32%] h-16 w-48 -translate-x-1/2 -translate-y-1/2 -rotate-12 rounded-full bg-sky-400/35 blur-2xl animate-energy-flare"
            />
            {/* Lower Warp Nacelle Exhaust Flare */}
            <div
              ref={(el) => {
                engineGlowRefs.current[2] = el;
              }}
              aria-hidden="true"
              className="pointer-events-none absolute left-[78%] top-[44%] h-16 w-44 -translate-x-1/2 -translate-y-1/2 -rotate-12 rounded-full bg-cyan-400/30 blur-2xl animate-energy-flare"
            />

            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse at center, transparent 44%, rgba(2, 5, 13, 0.45) 86%, rgba(2, 5, 13, 0.85) 100%)',
              }}
            />
          </div>
        </div>

        {/* Floating Crystal "S" Emblem (shifts top-left when discs queue into top website navbar) */}
        <div
          className={`pointer-events-none fixed top-3.5 z-[36] transition-all duration-700 ease-out ${
            anyDocked
              ? 'left-6 translate-x-0 scale-90'
              : 'left-1/2 -translate-x-1/2 animate-float-ship'
          }`}
        >
          <CrystalSEmblem
            flagActive={flagActive}
            className="h-9 w-9 drop-shadow-[0_0_18px_rgba(56,189,248,0.85)]"
          />
        </div>

        {/* Top Website Navigation Bar (receives discs one by one with name-only links) */}
        <nav
          ref={desktopTopNavRef}
          aria-label="Primary website navigation"
          className={`fixed inset-x-0 top-0 z-[35] flex h-14 items-center justify-center border-b border-cyan-400/20 bg-[#040a18]/80 pl-14 pr-40 shadow-[0_6px_28px_rgba(2,5,13,0.65)] backdrop-blur-xl transition-opacity duration-500 md:px-44 lg:px-48 ${
            anyDocked ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
          }`}
        >
          <div className="flex items-center justify-center gap-4 md:gap-7 lg:gap-10">
            {SHIP_NODES.map((node) => {
              const isDocked = dockedNodes[node.id];
              const isHovered = hoveredNode === node.id;
              return isDocked ? (
                <button
                  key={`top-${node.id}`}
                  ref={(el) => {
                    desktopItemRefs.current[node.id] = el;
                  }}
                  type="button"
                  disabled={isLaunching}
                  onClick={() => handleNodeClick(node.id)}
                  onMouseEnter={() => {
                    setHoveredNode(node.id);
                    playHoverBlip(soundEnabled);
                  }}
                  onMouseLeave={() => setHoveredNode(null)}
                  className="group relative py-1 font-mono text-[10px] font-semibold tracking-[0.18em] text-slate-200 transition-colors hover:text-cyan-300 focus:outline-none md:text-[11px]"
                  aria-label={`${node.deckLabel[locale]} — ${node.hoverLabel[locale]}`}
                >
                  <span>{isHovered ? node.hoverLabel[locale] : node.deckLabel[locale]}</span>
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] origin-center scale-x-0 rounded-full bg-cyan-400 transition-transform duration-200 group-hover:scale-x-100"
                  />
                </button>
              ) : (
                <span
                  key={`spacer-${node.id}`}
                  aria-hidden="true"
                  className="invisible select-none py-1 font-mono text-[10px] font-semibold tracking-[0.18em] md:text-[11px]"
                >
                  {node.deckLabel[locale]}
                </span>
              );
            })}
          </div>
        </nav>

        {/* 5 Movable Circular Room-Portal Hotspots on the Ship */}
        <div ref={portalsLayerRef} className="pointer-events-none relative z-20 h-full w-full">
          {SHIP_NODES.map((node, idx) => {
            if (dockedNodes[node.id]) return null;
            const pos = DESKTOP_POSITIONS[node.id];
            const drag = dragOffsets[node.id] ?? { x: 0, y: 0 };
            const isHovered = hoveredNode === node.id;
            const bandY =
              node.id === 'engineering'
                ? 24.5
                : node.id === 'bridge' || node.id === 'quarters'
                ? 44
                : 72;
            const palette = getBandPalette(bandY, flagActive);

            return (
              <div
                key={node.id}
                style={{
                  left: `${pos.x}%`,
                  top: `${pos.y}%`,
                  transform: `translate(calc(-50% + ${drag.x}px), calc(-50% + ${drag.y}px))`,
                }}
                className="pointer-events-auto absolute"
              >
                <button
                  ref={(el) => {
                    desktopItemRefs.current[node.id] = el;
                  }}
                  type="button"
                  disabled={isLaunching}
                  onPointerDown={(e) => handleDiscPointerDown(node.id, e)}
                  onPointerMove={handleDiscPointerMove}
                  onPointerUp={handleDiscPointerEnd}
                  onPointerCancel={handleDiscPointerEnd}
                  onClick={() => handleNodeClick(node.id)}
                  onMouseEnter={() => {
                    setHoveredNode(node.id);
                    playHoverBlip(soundEnabled);
                  }}
                  onMouseLeave={() => setHoveredNode(null)}
                  className="group touch-none cursor-grab select-none focus:outline-none active:cursor-grabbing disabled:pointer-events-none"
                  aria-label={`${node.deckLabel[locale]} — ${node.hoverLabel[locale]}`}
                >
                  <div
                    className="relative flex flex-col items-center animate-float-ship"
                    style={{ animationDelay: `${idx * 0.45}s` }}
                  >
                    <div
                      className={`relative h-20 w-20 overflow-hidden rounded-full border-2 transition-all duration-300 md:h-24 md:w-24 lg:h-[106px] lg:w-[106px] ${
                        isHovered
                          ? `scale-110 ${palette.hoverBorder} ${palette.hoverShadow}`
                          : `${palette.border} ${palette.shadow}`
                      }`}
                    >
                      <PortalLens id={node.id} />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-full ring-2 ring-inset ring-white/25"
                      />
                    </div>

                    <div
                      className={`mt-2 inline-flex items-center gap-1.5 rounded-[4px] border px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.16em] shadow-lg backdrop-blur-md transition-all duration-200 ${
                        isHovered ? palette.hoverPill : palette.pill
                      }`}
                    >
                      <span className="text-[9px] opacity-80">❖</span>
                      <span>{isHovered ? node.hoverLabel[locale] : node.deckLabel[locale]}</span>
                    </div>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* ================= MOBILE VERTICAL ROCKET STAGE ================= */}
      <div className="relative h-[100dvh] min-h-[590px] w-full overflow-hidden sm:hidden">
        <div ref={mobileRocketRef} className="absolute inset-0 will-change-transform">
          <MobileRocketBackdrop />
          {/* Mobile Rocket Thruster Exhaust Glow */}
          <div
            ref={(el) => {
              engineGlowRefs.current[3] = el;
            }}
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[12%] left-1/2 h-28 w-28 -translate-x-1/2 rounded-full bg-cyan-400/35 blur-2xl"
          />
        </div>

        <div
          className={`pointer-events-none fixed left-4 z-[36] transition-all duration-700 ease-out sm:hidden ${
            anyDocked ? 'top-2.5 scale-75' : 'top-[42%] -translate-y-1/2 scale-100'
          }`}
        >
          <CrystalSEmblem
            flagActive={flagActive}
            className="h-9 w-9 drop-shadow-[0_0_16px_rgba(56,189,248,0.85)]"
          />
        </div>

        {/* Mobile Top Navigation Bar (receives discs one by one) */}
        <nav
          ref={mobileTopNavRef}
          aria-label="Mobile top navigation"
          className={`fixed inset-x-3 top-14 z-[35] flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 rounded-xl border border-cyan-400/20 bg-[#040a18]/85 px-2.5 py-2 shadow-lg backdrop-blur-xl transition-opacity duration-500 ${
            anyDocked ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
          }`}
        >
          {MOBILE_VERTICAL_ORDER.map(({ id }) => {
            const node = getNode(id);
            const isDocked = dockedNodes[id];
            return isDocked ? (
              <button
                key={`mob-top-${id}`}
                ref={(el) => {
                  mobileItemRefs.current[id] = el;
                }}
                type="button"
                disabled={isLaunching}
                onClick={() => handleNodeClick(id)}
                className="inline-flex min-h-[36px] touch-manipulation items-center px-1.5 font-mono text-[10px] font-semibold tracking-[0.14em] text-slate-200 transition-colors hover:text-cyan-300 focus:outline-none active:scale-95"
                aria-label={`${node.deckLabel[locale]} — ${node.hoverLabel[locale]}`}
              >
                {node.deckLabel[locale]}
              </button>
            ) : (
              <span
                key={`mob-spacer-${id}`}
                aria-hidden="true"
                className="invisible inline-flex min-h-[36px] select-none items-center px-1.5 font-mono text-[10px] font-semibold tracking-[0.14em]"
              >
                {node.deckLabel[locale]}
              </span>
            );
          })}
        </nav>

        <div ref={mobilePortalsRef} className="pointer-events-none relative z-20 h-full w-full">
          {MOBILE_VERTICAL_ORDER.map(({ id, topPct }, idx) => {
            if (dockedNodes[id]) return null;
            const node = getNode(id);
            const drag = dragOffsets[id] ?? { x: 0, y: 0 };
            const palette = getBandPalette(topPct, flagActive);
            return (
              <div
                key={`mob-${id}`}
                style={{
                  top: `${topPct}%`,
                  left: '50%',
                  transform: `translate(calc(-50% + ${drag.x}px), calc(-50% + ${drag.y}px))`,
                }}
                className="pointer-events-auto absolute"
              >
                <button
                  ref={(el) => {
                    mobileItemRefs.current[id] = el;
                  }}
                  type="button"
                  disabled={isLaunching}
                  onPointerDown={(e) => handleDiscPointerDown(id, e)}
                  onPointerMove={handleDiscPointerMove}
                  onPointerUp={handleDiscPointerEnd}
                  onPointerCancel={handleDiscPointerEnd}
                  onClick={() => handleNodeClick(id)}
                  className="group touch-none cursor-grab select-none focus:outline-none active:scale-95 active:cursor-grabbing"
                  aria-label={`${node.deckLabel[locale]} — ${node.hoverLabel[locale]}`}
                >
                  <div
                    className="flex flex-col items-center animate-float-ship"
                    style={{ animationDelay: `${idx * 0.45}s` }}
                  >
                    <div
                      className={`relative h-16 w-16 min-[390px]:h-[72px] min-[390px]:w-[72px] overflow-hidden rounded-full border-2 ${palette.border} ${palette.shadow}`}
                    >
                      <PortalLens id={node.id} />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-full ring-2 ring-inset ring-white/25"
                      />
                    </div>
                    <div
                      className={`mt-1 inline-flex items-center gap-1 rounded-[4px] border px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-[0.14em] shadow-md ${palette.pill}`}
                    >
                      <span className="text-[9px] opacity-80">❖</span>
                      <span>{node.deckLabel[locale]}</span>
                    </div>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* ================= LAUNCH CONTROL HUD (START MISSION / COUNTDOWN / SKIP) ================= */}
      {!isLaunching ? (
        <div className="fixed bottom-16 left-1/2 z-30 -translate-x-1/2 sm:bottom-14">
          <button
            type="button"
            onClick={() => startLaunchSequence('engineering', false)}
            className="group inline-flex min-h-[44px] touch-manipulation items-center gap-2.5 rounded-full border border-cyan-300/55 bg-[#061326]/85 px-5 py-2.5 font-mono text-[11px] font-semibold tracking-[0.2em] text-cyan-100 shadow-[0_0_28px_rgba(56,189,248,0.35)] backdrop-blur-xl transition-all hover:scale-105 hover:border-cyan-200 hover:bg-cyan-400 hover:text-slate-950 hover:shadow-[0_0_36px_rgba(56,189,248,0.75)] active:scale-95"
          >
            <Rocket className="h-3.5 w-3.5 text-cyan-300 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-slate-950" />
            <span>{locale === 'en' ? 'START MISSION' : 'LANCER LA MISSION'}</span>
          </button>
        </div>
      ) : (
        <div className="pointer-events-none fixed inset-0 z-40 flex flex-col items-center justify-between py-16">
          {/* Futuristic Countdown & Engine Telemetry Reticle */}
          <div className="mt-6 flex flex-col items-center">
            <div className="rounded-full border border-cyan-300/45 bg-[#040c1b]/80 px-5 py-2 backdrop-blur-xl">
              <div className="flex flex-wrap items-center justify-center gap-3 font-mono text-xs tracking-[0.24em] text-cyan-200">
                <span className="h-2 w-2 animate-ping rounded-full bg-cyan-300" />
                <span className="text-sm font-bold text-white sm:text-base">{countdownText}</span>
                {targetLabel && (
                  <>
                    <span className="text-slate-400">→</span>
                    <span className="text-[11px] font-semibold text-amber-300">{targetLabel}</span>
                  </>
                )}
                <span className="text-slate-400">|</span>
                <span className="text-[10px] text-cyan-300">WARP CORE {enginePct}%</span>
              </div>
            </div>
          </div>

          {/* Skip Animation Button */}
          <div className="pointer-events-auto mb-2">
            <button
              type="button"
              onClick={skipSequence}
              className="inline-flex items-center gap-2 rounded-full border border-slate-600/80 bg-[#040a17]/85 px-4 py-2 font-mono text-[10px] tracking-[0.2em] text-slate-200 backdrop-blur-xl transition hover:border-cyan-300 hover:text-white"
            >
              <FastForward className="h-3.5 w-3.5 text-cyan-300" />
              <span>{locale === 'en' ? 'SKIP SEQUENCE (ESC)' : 'PASSER (ESC)'}</span>
            </button>
          </div>
        </div>
      )}

      {/* Bright Hyperspace Warp Flash Overlay */}
      <div
        ref={flashRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[45] bg-gradient-to-b from-cyan-100 via-sky-200 to-white opacity-0"
      />

      {/* ================= BOTTOM HUD BAR ================= */}
      <footer
        className={`fixed inset-x-0 bottom-0 z-30 flex items-center justify-end bg-gradient-to-t from-[#02050d] via-[#02050d]/85 to-transparent px-4 py-3 transition-opacity duration-300 sm:px-6 ${
          isLaunching ? 'pointer-events-none opacity-25' : 'opacity-100'
        }`}
      >
        <button
          type="button"
          onClick={onOpenLegal}
          className="font-mono text-[10px] tracking-[0.2em] text-slate-300 transition hover:text-yellow-300"
        >
          {locale === 'en' ? 'LEGAL NOTICES' : 'MENTIONS LÉGALES'}
        </button>
      </footer>
    </div>
  );
}
