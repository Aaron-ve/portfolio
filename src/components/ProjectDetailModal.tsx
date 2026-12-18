import {
  BadgeCheck,
  CheckCircle2,
  ExternalLink,
  GitBranch,
  Layers,
  Target,
  Wrench,
  X,
} from 'lucide-react';
import {
  TECH_GROUP_LABELS,
  type EngineeringProject,
  type Locale,
  type TechCategoryKey,
} from '../data/starshipData';
import { resolveProjectTechGroups, useProjectOverrides } from '../utils/stackOverrides';
import { TechIcon } from './TechIcon';

interface ProjectDetailModalProps {
  project: EngineeringProject | null;
  locale: Locale;
  onClose: () => void;
}

const ORDERED_CATEGORIES: TechCategoryKey[] = [
  'languages',
  'frontend',
  'backend',
  'database',
  'integrations',
  'tools',
];

export function ProjectDetailModal({ project, locale, onClose }: ProjectDetailModalProps) {
  const { overrides } = useProjectOverrides();

  if (!project) return null;

  const projectOverride = overrides[project.id] ?? { selectedIds: {} };
  const resolved = resolveProjectTechGroups(project, projectOverride);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-md sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label={project.name}
      onClick={onClose}
    >
      <div
        className="hud-glass max-h-[92dvh] w-full max-w-4xl overflow-y-auto rounded-2xl p-5 sm:p-8 animate-deck-enter"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs tracking-wider text-sky-400">{project.code}</span>
              <span className="rounded-full border border-slate-700 bg-slate-900 px-2.5 py-0.5 font-mono text-[10px] text-slate-300">
                {project.category[locale]}
              </span>
              <span className="rounded-full border border-sky-400/30 bg-sky-950/50 px-2.5 py-0.5 font-mono text-[10px] text-sky-200">
                {project.industry[locale]}
              </span>
            </div>
            <h2 className="mt-1.5 font-editorial text-3xl font-semibold text-white sm:text-4xl">
              {project.name} — {project.tagline[locale]}
            </h2>
            <p className="mt-1 flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
              <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
              <span>{project.verificationSource[locale]}</span>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 shrink-0 touch-manipulation items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-slate-300 hover:text-white"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Screenshot / Multi-Screen Phone Stage + Overview */}
        <div className="mt-5 grid gap-5 lg:grid-cols-12">
          <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-slate-800 bg-[#030712] lg:col-span-7">
            {project.uiScreens && project.uiScreens.length > 0 ? (
              <div className="flex h-full w-full items-center justify-center gap-2.5 bg-[radial-gradient(ellipse_at_top,rgba(255,45,135,0.26),#07010E_75%)] p-3 sm:gap-3.5 sm:p-4">
                {project.uiScreens.map((screen) => (
                  <figure
                    key={screen.label}
                    className="flex h-full flex-col items-center justify-between"
                  >
                    <div className="h-[88%] aspect-[9/19] overflow-hidden rounded-[16px] border border-[#d970f5]/75 bg-[#07010E] p-0.5 shadow-[0_0_22px_rgba(255,45,135,0.35)]">
                      <img
                        src={screen.src}
                        alt={`${project.name} — ${screen.label}`}
                        className="h-full w-full rounded-[13px] object-cover object-top"
                      />
                    </div>
                    <figcaption className="mt-1 font-mono text-[9px] text-pink-200/90">
                      {screen.label}
                    </figcaption>
                  </figure>
                ))}
              </div>
            ) : (
              <>
                <img
                  src={project.imageUrl}
                  alt={`${project.name} screenshot`}
                  className="h-full w-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030712]/65 via-transparent to-transparent"
                />
                <span className="pointer-events-none absolute bottom-3 left-3 rounded-md border border-slate-700/80 bg-[#050a16]/85 px-2.5 py-1 font-mono text-[10px] tracking-wider text-sky-200 backdrop-blur-sm">
                  {project.platform}
                </span>
              </>
            )}
          </div>

          <div className="flex flex-col justify-between gap-4 rounded-xl border border-slate-800 bg-[#040915] p-4 lg:col-span-5">
            <div>
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-sky-400">
                {locale === 'en' ? 'Project Overview' : 'Vue d’Ensemble'}
              </span>
              <p className="mt-2 text-sm leading-relaxed text-slate-200">
                {project.overview[locale]}
              </p>
            </div>

            <div className="space-y-2 border-t border-slate-800/80 pt-3">
              {resolved.githubUrl ? (
                <a
                  href={resolved.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex min-h-[38px] w-full touch-manipulation items-center justify-center gap-2 rounded-lg border border-sky-400/35 bg-sky-400/12 px-3 py-2 font-mono text-[11px] font-semibold text-sky-200 transition hover:bg-sky-400 hover:text-slate-950"
                >
                  <GitBranch className="h-3.5 w-3.5" />
                  <span>{locale === 'en' ? 'GITHUB REPOSITORY' : 'DÉPÔT GITHUB'}</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              ) : (
                <div className="rounded-lg border border-dashed border-slate-700 bg-slate-900/50 px-3 py-2 font-mono text-[10px] text-slate-400">
                  GitHub URL: {locale === 'en' ? 'Pending verification / placeholder' : 'À renseigner'}
                </div>
              )}

              {resolved.liveDemoUrl ? (
                <a
                  href={resolved.liveDemoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex min-h-[38px] w-full touch-manipulation items-center justify-center gap-2 rounded-lg border border-emerald-400/35 bg-emerald-500/10 px-3 py-2 font-mono text-[11px] font-semibold text-emerald-200 transition hover:bg-emerald-400 hover:text-slate-950"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>{locale === 'en' ? 'LIVE DEMO URL' : 'DÉMO EN LIGNE'}</span>
                </a>
              ) : (
                <div className="rounded-lg border border-dashed border-slate-700 bg-slate-900/50 px-3 py-2 font-mono text-[10px] text-slate-400">
                  Live Demo URL: {locale === 'en' ? 'Pending deployment URL' : 'URL de démo à ajouter'}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Objectives + Problem & Solution + Key Features */}
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-slate-800 bg-[#040915]/90 p-4">
            <h3 className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-sky-300">
              <Target className="h-3.5 w-3.5" />
              <span>{locale === 'en' ? 'Project Objectives' : 'Objectifs'}</span>
            </h3>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-300">
              {project.objectives[locale].map((obj) => (
                <li key={obj} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-slate-800 bg-[#040915]/90 p-4">
            <h3 className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-300">
              <Layers className="h-3.5 w-3.5" />
              <span>{locale === 'en' ? 'Problem & Solution' : 'Problème & Solution'}</span>
            </h3>
            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              <strong className="text-slate-200">
                {locale === 'en' ? 'Problem:' : 'Problème :'}{' '}
              </strong>
              {project.problem[locale]}
            </p>
            <p className="mt-2.5 text-xs leading-relaxed text-slate-300">
              <strong className="text-emerald-300">
                {locale === 'en' ? 'Solution:' : 'Solution :'}{' '}
              </strong>
              {project.solution[locale]}
            </p>
          </div>
        </div>

        {/* Key Capabilities */}
        <div className="mt-4 rounded-xl border border-slate-800 bg-[#040915]/90 p-4">
          <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-sky-300">
            {locale === 'en' ? 'Key Features & Capabilities' : 'Fonctionnalités Clés'}
          </h3>
          <ul className="mt-3 grid gap-2 text-xs text-slate-200 sm:grid-cols-2">
            {project.highlights[locale].map((h) => (
              <li key={h} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Dedicated Grouped Technology Stack Section */}
        <div className="mt-6 rounded-2xl border border-sky-400/20 bg-[#050c1b]/95 p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
            <div>
              <h3 className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-sky-300">
                <Wrench className="h-3.5 w-3.5" />
                <span>
                  {locale === 'en'
                    ? 'Dedicated Technology Stack'
                    : 'Architecture & Technologies'}
                </span>
              </h3>
              <p className="mt-1 font-mono text-[10px] text-slate-400">
                {project.verificationSource[locale]}
              </p>
            </div>
          </div>

          <div className="mt-4 space-y-5">
            {ORDERED_CATEGORIES.map((cat) => {
              const items = resolved.groups[cat];
              if (!items || items.length === 0) return null;

              return (
                <div key={cat}>
                  <h4 className="mb-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                    {TECH_GROUP_LABELS[cat][locale]}
                  </h4>
                  <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                    {items.map((item, idx) => (
                      <div
                        key={`${item.id}-${idx}`}
                        className="tech-badge-card flex items-start gap-3 rounded-xl border border-slate-800 bg-[#071124]/90 p-3 hover:border-sky-400/60"
                      >
                        <span
                          className="tech-logo-svg mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-950/90"
                          style={{ animationDelay: `${idx * 140}ms` }}
                        >
                          <TechIcon id={item.id} className="h-4 w-4" />
                        </span>
                        <div className="min-w-0">
                          <div className="truncate font-mono text-xs font-semibold text-white">
                            {item.name}
                          </div>
                          <p className="mt-0.5 text-[11px] leading-snug text-slate-400">
                            {item.description[locale]}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
