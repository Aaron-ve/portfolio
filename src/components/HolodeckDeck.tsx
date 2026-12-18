import { Pause, Play } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  ORBIT_CATEGORY_LABELS,
  ORBIT_SKILLS,
  type Locale,
  type OrbitSkill,
} from '../data/starshipData';
import { playHoverBlip } from '../utils/soundFx';
import { TechIcon } from './TechIcon';

interface HolodeckDeckProps {
  locale: Locale;
  soundEnabled: boolean;
}

// Dense wide elliptical galaxy proportions matching video 01:05–01:14
const RING_RADII: Record<OrbitSkill['ring'], { rx: number; ry: number }> = {
  1: { rx: 14, ry: 10.5 },
  2: { rx: 25, ry: 18 },
  3: { rx: 36, ry: 25.5 },
};

const RING_SPEED: Record<OrbitSkill['ring'], number> = {
  1: 4.5,
  2: -2.8,
  3: 1.8,
};

function ellipsePoint(rx: number, ry: number, angleDeg: number, bloom = 1) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: 50 + rx * bloom * Math.cos(rad),
    y: 50 + ry * bloom * Math.sin(rad),
  };
}

export function HolodeckDeck({ locale, soundEnabled }: HolodeckDeckProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | OrbitSkill['category']>('All');
  const [activeSkill, setActiveSkill] = useState<OrbitSkill>(
    ORBIT_SKILLS.find((s) => s.id === 'jira') ?? ORBIT_SKILLS[0]
  );
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [orbitTime, setOrbitTime] = useState(0);
  const [bloom, setBloom] = useState(0.05);

  useEffect(() => {
    const start = performance.now();
    const duration = 760;
    let raf = 0;

    const grow = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setBloom(0.05 + 0.95 * eased);
      if (t < 1) raf = requestAnimationFrame(grow);
    };

    raf = requestAnimationFrame(grow);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let raf = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      if (!isPaused && !hoveredId) {
        setOrbitTime((prev) => prev + dt);
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isPaused, hoveredId]);

  const categories: ('All' | OrbitSkill['category'])[] = [
    'All',
    'Frontend',
    'Backend',
    'Data & AI',
    'Mobile',
    'Database',
    'Cloud & DevOps',
    'Design',
    'Workflow',
    'Tools',
  ];

  const isHighlighted = (skill: OrbitSkill) =>
    selectedCategory === 'All' || skill.category === selectedCategory;

  const getSkillPos = (skill: OrbitSkill) => {
    const { rx, ry } = RING_RADII[skill.ring];
    const angle = skill.angleDeg + orbitTime * RING_SPEED[skill.ring];
    return ellipsePoint(rx, ry, angle, bloom);
  };

  const activePos = getSkillPos(activeSkill);
  const tooltipOnLeft = activePos.x > 60;
  const tooltipAbove = activePos.y > 66;

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#02050d] pt-24 pb-20 lg:pt-20">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_center,rgba(186,230,253,0.18)_0%,rgba(56,189,248,0.1)_28%,rgba(15,23,42,0.22)_52%,#02050d_78%)]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 animate-deck-enter">
        <div className="text-center">
          <h1 className="font-editorial text-5xl font-semibold tracking-tight text-white sm:text-6xl">
            {locale === 'en' ? 'Skills' : 'Compétences'}
          </h1>
          <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-sky-400/35 bg-sky-950/60 px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-sky-200">
            <span>✦</span>
            <span>HOLODECK</span>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-1.5">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full border px-3 py-1 font-mono text-[11px] transition ${
                  active
                    ? 'border-sky-400 bg-sky-400/20 text-sky-200'
                    : 'border-slate-800 bg-slate-900/70 text-slate-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setIsPaused((p) => !p)}
            className="ml-1 inline-flex items-center gap-1 rounded-full border border-slate-700 bg-slate-900/80 px-2.5 py-1 font-mono text-[10px] text-slate-300 hover:border-sky-400/50"
          >
            {isPaused ? (
              <Play className="h-3 w-3 text-emerald-400" />
            ) : (
              <Pause className="h-3 w-3 text-sky-400" />
            )}
            <span>{isPaused ? 'ORBIT' : 'PAUSE'}</span>
          </button>
        </div>

        {/* Dense Wide Elliptical Galaxy Disc matching video 01:05–01:14 */}
        <div className="relative mx-auto mt-3 aspect-[4/3] w-full max-w-[350px] sm:aspect-[16/9] sm:max-w-[820px]">
          {/* Soft colored sector nebula glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[24%] top-[48%] h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/14 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[76%] top-[48%] h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-500/14 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[50%] top-[24%] h-36 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-500/14 blur-3xl"
          />

          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full">
            {([1, 2, 3] as const).map((r) => (
              <ellipse
                key={r}
                cx="50"
                cy="50"
                rx={RING_RADII[r].rx * bloom}
                ry={RING_RADII[r].ry * bloom}
                fill="none"
                stroke="rgba(56, 189, 248, 0.14)"
                strokeWidth="0.16"
                strokeDasharray={r < 3 ? '0.9 1.2' : undefined}
              />
            ))}

            {ORBIT_SKILLS.map((skill) => {
              const pos = getSkillPos(skill);
              const active = activeSkill.id === skill.id;
              return (
                <line
                  key={`line-${skill.id}`}
                  x1="50"
                  y1="50"
                  x2={pos.x}
                  y2={pos.y}
                  stroke={active ? skill.color : 'rgba(148, 163, 184, 0.14)'}
                  strokeWidth={active ? '0.28' : '0.12'}
                  strokeOpacity={isHighlighted(skill) ? (active ? 0.9 : 0.35) : 0.06}
                />
              );
            })}
          </svg>

          {/* Blazing Central Sun */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-11 w-11 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_65px_24px_rgba(224,242,254,0.75)] sm:h-16 sm:w-16 sm:shadow-[0_0_95px_36px_rgba(224,242,254,0.8)]" />

          {/* Category Labels */}
          {ORBIT_CATEGORY_LABELS.map((cat) => {
            const pos = ellipsePoint(44, 34, cat.angleDeg, bloom);
            const active = selectedCategory === cat.name;
            return (
              <button
                key={cat.name}
                type="button"
                onClick={() =>
                  setSelectedCategory((prev) => (prev === cat.name ? 'All' : cat.name))
                }
                style={{ left: `${pos.x}%`, top: `${pos.y}%`, color: cat.color }}
                className={`absolute hidden -translate-x-1/2 -translate-y-1/2 font-editorial text-sm italic transition hover:scale-105 sm:block ${
                  active ? 'font-semibold underline underline-offset-4' : 'opacity-85'
                }`}
              >
                {cat.name}
              </button>
            );
          })}

          {/* Orbiting Skill Icons */}
          {ORBIT_SKILLS.map((skill) => {
            const pos = getSkillPos(skill);
            const active = activeSkill.id === skill.id;
            const visible = isHighlighted(skill);
            const dimmed = hoveredId && hoveredId !== skill.id;

            return (
              <button
                key={skill.id}
                type="button"
                aria-label={`${skill.name} — ${skill.level}%`}
                aria-pressed={active}
                onMouseEnter={() => {
                  setHoveredId(skill.id);
                  setActiveSkill(skill);
                  playHoverBlip(soundEnabled);
                }}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => {
                  setActiveSkill(skill);
                  playHoverBlip(soundEnabled);
                }}
                style={{
                  left: `${pos.x}%`,
                  top: `${pos.y}%`,
                  borderColor: active ? '#e0f2fe' : 'rgba(148, 163, 184, 0.28)',
                  boxShadow: active ? `0 0 26px ${skill.color}aa` : undefined,
                }}
                className={`absolute flex h-8 w-8 touch-manipulation -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border bg-[#060f20]/90 transition-all duration-150 sm:h-10 sm:w-10 ${
                  !visible ? 'opacity-15' : dimmed ? 'opacity-65' : 'opacity-100'
                } ${active ? 'z-20 scale-125' : 'z-10 hover:scale-125'}`}
                title={skill.name}
              >
                <TechIcon id={skill.id} className="h-3.5 w-3.5 sm:h-5 sm:w-5" />
              </button>
            );
          })}

          {/* Floating Tooltip Card matching video 01:07–01:13 */}
          <div
            style={{
              left: `${activePos.x}%`,
              top: `${activePos.y}%`,
              transform: `translate(${tooltipOnLeft ? 'calc(-100% - 20px)' : '20px'}, ${
                tooltipAbove ? 'calc(-100% - 8px)' : '-35%'
              })`,
            }}
            className="pointer-events-none absolute z-30 hidden w-56 rounded-xl border border-slate-700/80 bg-[#060b16]/95 px-3.5 py-2.5 shadow-2xl backdrop-blur-xl transition-all duration-100 sm:block"
          >
            <div className="flex items-center gap-2.5">
              <span className="flex h-6 w-6 items-center justify-center rounded-full border border-slate-700 bg-slate-900">
                <TechIcon id={activeSkill.id} className="h-3.5 w-3.5" />
              </span>
              <span className="font-display text-sm font-bold text-white">
                {activeSkill.name}
              </span>
            </div>

            <div className="mt-2 font-mono text-[11px]">
              <span
                className={
                  activeSkill.status === 'mastered' ? 'text-emerald-400' : 'text-amber-300'
                }
              >
                {activeSkill.status === 'mastered'
                  ? locale === 'en'
                    ? 'Mastered'
                    : 'Maîtrisé'
                  : `${activeSkill.level}% — ${
                      locale === 'en' ? 'In progress' : 'En progression'
                    }`}
                {activeSkill.status === 'mastered' ? ` — ${activeSkill.level}%` : ''}
              </span>
            </div>

            <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${activeSkill.level}%`,
                  backgroundColor:
                    activeSkill.status === 'mastered' ? '#34d399' : activeSkill.color,
                }}
              />
            </div>
          </div>
        </div>

        {/* Mobile Active Skill Telemetry Card + Grid */}
        <div className="mt-4 space-y-4 sm:hidden">
          <div className="hud-glass rounded-2xl p-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-700 bg-slate-900">
                  <TechIcon id={activeSkill.id} className="h-4 w-4" />
                </span>
                <div>
                  <div className="font-display text-sm font-bold text-white">
                    {activeSkill.name}
                  </div>
                  <div className="font-mono text-[10px] text-slate-400">{activeSkill.category}</div>
                </div>
              </div>
              <span
                className={`font-mono text-xs font-semibold ${
                  activeSkill.status === 'mastered' ? 'text-emerald-400' : 'text-amber-300'
                }`}
              >
                {activeSkill.level}%
              </span>
            </div>
            <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${activeSkill.level}%`,
                  backgroundColor:
                    activeSkill.status === 'mastered' ? '#34d399' : activeSkill.color,
                }}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {ORBIT_SKILLS.filter(isHighlighted).map((skill) => {
              const selected = activeSkill.id === skill.id;
              return (
                <button
                  key={skill.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => {
                    setActiveSkill(skill);
                    playHoverBlip(soundEnabled);
                  }}
                  className={`min-h-[56px] touch-manipulation rounded-xl border p-3 text-left transition ${
                    selected
                      ? 'border-sky-400 bg-sky-400/10'
                      : 'border-slate-800 bg-[#071022]/90'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1.5">
                    <span className="inline-flex items-center gap-1.5 truncate font-display text-xs font-semibold text-white">
                      <TechIcon id={skill.id} className="h-4 w-4 shrink-0" />
                      <span className="truncate">{skill.name}</span>
                    </span>
                    <span className="font-mono text-[10px] text-sky-300">{skill.level}%</span>
                  </div>
                  <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-slate-800">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${skill.level}%`, backgroundColor: skill.color }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
