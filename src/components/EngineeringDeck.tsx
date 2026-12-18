import { ArrowUpRight, CheckCircle2, Layers } from 'lucide-react';
import { useState } from 'react';
import {
  ENGINEERING_PROJECTS,
  type DeckView,
  type EngineeringProject,
  type Locale,
} from '../data/starshipData';
import { RevealOnScroll } from './RevealOnScroll';

interface EngineeringDeckProps {
  locale: Locale;
  onSelectDeck: (deck: DeckView) => void;
  onOpenProjectDetail: (project: EngineeringProject) => void;
}

function ProjectThumbnail({ project }: { project: EngineeringProject }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-slate-800/90 bg-[#040a17]">
      {!imgFailed ? (
        <img
          src={project.imageUrl}
          alt={`${project.name} — ${project.tagline.en}`}
          loading="lazy"
          decoding="async"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.22),transparent_65%)] p-6 text-center">
          <span className="font-mono text-2xl font-bold tracking-[0.2em] text-sky-300">
            {project.order}
          </span>
          <span className="mt-1 font-editorial text-xl text-white">{project.name}</span>
        </div>
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060d1c] via-[#060d1c]/15 to-transparent"
      />

      <div className="pointer-events-none absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-sky-400/35 bg-[#050c19]/85 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.16em] text-sky-200 backdrop-blur-md">
        <span>{project.order}</span>
        <span className="text-slate-500">/</span>
        <span>{project.platform.toUpperCase()}</span>
      </div>
    </div>
  );
}

export function EngineeringDeck({
  locale,
  onSelectDeck: _onSelectDeck,
  onOpenProjectDetail,
}: EngineeringDeckProps) {
  const renderCard = (project: EngineeringProject, index: number) => (
    <RevealOnScroll key={project.id} delayMs={index * 100}>
      <article className="group flex h-full flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#060d1c]/88 p-5 shadow-xl shadow-black/40 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-sky-400/50 hover:shadow-[0_18px_40px_-14px_rgba(56,189,248,0.22)]">
        <div>
          <button
            type="button"
            onClick={() => onOpenProjectDetail(project)}
            className="block w-full touch-manipulation text-left focus:outline-none"
            aria-label={`Inspect ${project.name}`}
          >
            <ProjectThumbnail project={project} />
          </button>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-wider text-sky-400">
            <span>{project.code}</span>
            <span className="rounded border border-slate-800 bg-slate-900/85 px-2 py-0.5 text-slate-300">
              {project.statusBadge}
            </span>
          </div>

          <h2 className="mt-2 font-editorial text-2xl font-semibold text-white sm:text-3xl">
            {project.name}
          </h2>

          <div className="mt-1 inline-flex items-center gap-1.5 font-mono text-[11px] text-sky-300/90">
            <Layers className="h-3.5 w-3.5 text-sky-400" />
            <span>{project.tagline[locale]}</span>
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

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-4">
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
            className="inline-flex min-h-[36px] shrink-0 touch-manipulation items-center gap-1 rounded-lg border border-sky-400/30 bg-sky-400/10 px-3 py-1.5 font-mono text-[11px] font-semibold text-sky-200 transition hover:bg-sky-400 hover:text-slate-950"
          >
            <span>{locale === 'en' ? 'INSPECT' : 'VOIR'}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </article>
    </RevealOnScroll>
  );

  return (
    <div className="blueprint-grid relative min-h-screen pt-24 pb-24 lg:pt-20">
      <div className="blueprint-crosshairs pointer-events-none fixed inset-0 z-0" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center animate-deck-enter">
          <h1 className="font-editorial text-5xl font-semibold tracking-tight text-white sm:text-6xl">
            {locale === 'en' ? 'Projects' : 'Projets'}
          </h1>
          <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-sky-400/35 bg-sky-950/60 px-3.5 py-1 font-mono text-[10px] tracking-[0.2em] text-sky-200">
            <span>✦</span>
            <span>
              {locale === 'en'
                ? 'FOUR DIGITAL PRODUCTS · 2026'
                : 'QUATRE PRODUITS NUMÉRIQUES · 2026'}
            </span>
          </div>
        </div>

        <section className="mt-10 sm:mt-12" aria-label="Featured Digital Products">
          <div className="grid gap-6 md:grid-cols-2">
            {ENGINEERING_PROJECTS.map((p, idx) => renderCard(p, idx))}
          </div>
        </section>
      </div>
    </div>
  );
}
