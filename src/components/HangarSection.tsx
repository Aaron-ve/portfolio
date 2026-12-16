import { ArrowUpRight, Box, Cpu, Smartphone } from 'lucide-react';
import { useState } from 'react';
import { MISSIONS, UI_COPY, type Locale, type ProjectMission } from '../data/portfolioData';

interface HangarSectionProps {
  locale: Locale;
  onInspectMission: (mission: ProjectMission) => void;
}

const FILTER_MAP: Record<string, string> = {
  All: 'All',
  Tout: 'All',
  Mobile: 'Mobile',
  'Full-Stack': 'Full-Stack',
  'Data & AI': 'Data & AI',
  'Data & IA': 'Data & AI',
};

export function HangarSection({ locale, onInspectMission }: HangarSectionProps) {
  const copy = UI_COPY[locale].hangar;
  const [selectedFilter, setSelectedFilter] = useState<string>('All');

  const filteredMissions = MISSIONS.filter(
    (m) => selectedFilter === 'All' || m.category === selectedFilter
  );

  const getIcon = (category: ProjectMission['category']) => {
    if (category === 'Mobile') return Smartphone;
    if (category === 'Data & AI') return Cpu;
    return Box;
  };

  return (
    <section id="hangar" className="relative scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-semibold tracking-widest accent-text">
              {copy.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {copy.title}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
              {copy.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 rounded-xl border border-slate-800 bg-slate-900/70 p-1">
            {copy.filters.map((label) => {
              const normalized = FILTER_MAP[label] ?? 'All';
              const active = selectedFilter === normalized;
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => setSelectedFilter(normalized)}
                  className={`rounded-lg px-3 py-1.5 font-mono text-xs transition ${
                    active
                      ? 'bg-sky-400 font-semibold text-slate-950'
                      : 'text-slate-400 hover:text-slate-100'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {filteredMissions.map((mission) => {
            const Icon = getIcon(mission.category);
            return (
              <article
                key={mission.id}
                className="hull-panel group relative flex flex-col justify-between overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/50"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[11px] font-medium tracking-wider accent-text">
                      {mission.code}
                    </span>
                    <div
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/90"
                      style={{ color: mission.accentColor }}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-bold text-white">
                    {mission.name}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-slate-400">{mission.platformLabel}</p>

                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {mission.summary[locale]}
                  </p>

                  <div className="mt-5 grid grid-cols-3 gap-2">
                    {mission.telemetry.map((t) => (
                      <div
                        key={t.value}
                        className="rounded-lg border border-slate-800/80 bg-slate-950/60 p-2"
                      >
                        <div className="font-mono text-[9px] uppercase text-slate-500">
                          {t.label[locale]}
                        </div>
                        <div className="mt-0.5 truncate font-mono text-[11px] font-semibold text-slate-200">
                          {t.value}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 border-t border-slate-800/80 pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {mission.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-slate-800 bg-slate-900/70 px-2 py-0.5 font-mono text-[10px] text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => onInspectMission(mission)}
                    className="mt-4 inline-flex w-full items-center justify-between rounded-xl border border-slate-700/80 bg-slate-900/80 px-4 py-2.5 text-xs font-semibold text-slate-100 transition group-hover:border-sky-400/50 group-hover:bg-sky-400/10 group-hover:text-sky-200"
                  >
                    <span>{copy.inspectBtn}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
