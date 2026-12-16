import { ArrowRight, CheckCircle2, Move, Smartphone } from 'lucide-react';
import {
  ENGINEERING_PROJECTS,
  type DeckView,
  type EngineeringProject,
  type Locale,
} from '../data/starshipData';
import { RevealOnScroll } from './RevealOnScroll';
import { ThreeProjectCanvas } from './ThreeProjectCanvas';

interface EngineeringDeckProps {
  locale: Locale;
  onSelectDeck: (deck: DeckView) => void;
  onOpenProjectDetail: (project: EngineeringProject) => void;
}

export function EngineeringDeck({
  locale,
  onSelectDeck,
  onOpenProjectDetail,
}: EngineeringDeckProps) {
  const myProjects = ENGINEERING_PROJECTS.filter((p) => p.section === 'mine');
  const clientProjects = ENGINEERING_PROJECTS.filter((p) => p.section === 'client');

  const renderCard = (project: EngineeringProject, index: number) => (
    <RevealOnScroll key={project.id} delayMs={index * 110}>
      <article className="group flex h-full flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#060d1c]/85 p-5 backdrop-blur-md transition duration-300 hover:border-sky-400/45">
      <div>
        {/* Real Interactive 3D WebGL Stage */}
        <div className="relative h-64 overflow-hidden rounded-xl border border-slate-800/90 bg-[#030712]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-3xl"
            style={{
              background:
                project.accent === 'emerald'
                  ? '#34d399'
                  : project.accent === 'amber'
                  ? '#f59e0b'
                  : '#38bdf8',
            }}
          />

          <ThreeProjectCanvas projectId={project.id as 'optiscio' | 'frugace' | 'pawlity'} />

          <span className="pointer-events-none absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-md border border-slate-800/80 bg-[#050a16]/85 px-2.5 py-1 font-mono text-[9px] tracking-wider text-slate-300 backdrop-blur-sm">
            <Move className="h-3 w-3 text-sky-400" />
            {locale === 'en' ? 'DRAG 3D TO EXPLORE' : 'GLISSER EN 3D'}
          </span>
        </div>

        {project.actionType === 'shuttlebay' && (
          <button
            type="button"
            onClick={() => onSelectDeck('shuttlebay')}
            className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-700 bg-slate-900/90 px-3 py-2 font-mono text-[11px] tracking-wider text-slate-200 transition hover:border-amber-400/60 hover:text-amber-200"
          >
            <span>
              {locale === 'en' ? 'FOLLOW IT IN THE SHUTTLEBAY' : 'SUIVRE DANS LA NAVETTE'}
            </span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}

        <div className="mt-4 flex items-center justify-between gap-2 font-mono text-[10px] tracking-wider text-sky-400">
          <span>{project.code}</span>
          <span className="rounded border border-slate-800 bg-slate-900/80 px-2 py-0.5 text-slate-300">
            {project.statusBadge}
          </span>
        </div>

        <h3 className="mt-2 font-editorial text-2xl font-semibold text-white">{project.name}</h3>

        <div className="mt-1 inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
          <Smartphone className="h-3.5 w-3.5 text-sky-400" />
          <span>{project.platform}</span>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-slate-300">
          {project.description[locale]}
        </p>

        <ul className="mt-4 space-y-1.5 text-xs text-slate-400">
          {project.highlights[locale].map((h) => (
            <li key={h} className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
              <span>{h}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-800/80 pt-4">
        <div className="flex flex-wrap gap-1.5">
          {project.stack.slice(0, 3).map((s) => (
            <span
              key={s}
              className="rounded border border-slate-800 bg-slate-950 px-2 py-0.5 font-mono text-[10px] text-slate-300"
            >
              {s}
            </span>
          ))}
        </div>

        <button
          type="button"
          onClick={() => onOpenProjectDetail(project)}
          className="shrink-0 font-mono text-[11px] font-semibold text-sky-300 transition hover:text-sky-200"
        >
          {locale === 'en' ? 'INSPECT →' : 'VOIR →'}
        </button>
      </div>
    </article>
    </RevealOnScroll>
  );

  return (
    <div className="blueprint-grid relative min-h-screen pt-24 pb-20 lg:pt-20">
      <div className="blueprint-crosshairs pointer-events-none fixed inset-0 z-0" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center animate-deck-enter">
          <h1 className="font-editorial text-5xl font-semibold tracking-tight text-white sm:text-6xl">
            {locale === 'en' ? 'Projects' : 'Projets'}
          </h1>
          <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-sky-400/35 bg-sky-950/60 px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-sky-200">
            <span>✦</span>
            <span>{locale === 'en' ? 'ENGINEERING' : 'INGÉNIERIE'}</span>
          </div>
        </div>

        <section className="mt-12">
          <h2 className="font-editorial text-2xl font-semibold text-white">
            {locale === 'en' ? 'My projects' : 'Mes projets'}
          </h2>
          <div className="mt-5 grid gap-6 md:grid-cols-2">
            {myProjects.map((p, idx) => renderCard(p, idx))}
          </div>
        </section>

        <section className="mt-14">
          <h2 className="font-editorial text-2xl font-semibold text-white">
            {locale === 'en' ? 'Projects built for clients' : 'Projets clients'}
          </h2>
          <div className="mt-5 grid gap-6 md:grid-cols-2">
            {clientProjects.map((p, idx) => renderCard(p, idx + 2))}
          </div>
        </section>
      </div>
    </div>
  );
}
