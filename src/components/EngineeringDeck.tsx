import { ArrowUpRight, BadgeCheck, CheckCircle2, Layers, PencilLine } from 'lucide-react';
import { useState } from 'react';
import {
  ENGINEERING_PROJECTS,
  type DeckView,
  type EngineeringProject,
  type Locale,
  type TechStackItem,
} from '../data/starshipData';
import { resolveProjectTechGroups, useProjectOverrides } from '../utils/stackOverrides';
import { RevealOnScroll } from './RevealOnScroll';
import { TechIcon } from './TechIcon';

interface EngineeringDeckProps {
  locale: Locale;
  onSelectDeck: (deck: DeckView) => void;
  onOpenProjectDetail: (project: EngineeringProject) => void;
}

function ProjectThumbnail({
  project,
  isConfirmed,
}: {
  project: EngineeringProject;
  isConfirmed: boolean;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-slate-800/90 bg-[#040a17]">
      {project.uiScreens && project.uiScreens.length >= 3 ? (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_top,rgba(255,45,135,0.28),#07010E_72%)] px-4 pt-9 pb-2">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-8 top-6 h-36 w-36 rounded-full bg-purple-600/25 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-8 bottom-2 h-36 w-36 rounded-full bg-pink-500/25 blur-2xl"
          />

          <div className="relative z-10 flex h-full w-full items-end justify-center gap-2.5 sm:gap-3">
            {/* Left Phone: Welcome */}
            <div className="h-[88%] aspect-[9/19] shrink-0 -rotate-3 overflow-hidden rounded-[18px] border border-[#d970f5]/60 bg-[#07010E] p-1 shadow-[0_0_24px_rgba(168,85,247,0.4)] transition-transform duration-500 group-hover:-translate-y-1 group-hover:-rotate-6">
              <img
                src={project.uiScreens[0].src}
                alt={`${project.name} ${project.uiScreens[0].label}`}
                loading="lazy"
                className="h-full w-full rounded-[14px] object-cover object-top"
              />
            </div>

            {/* Center Primary Phone: Discover Feed */}
            <div className="z-20 h-full aspect-[9/19] shrink-0 overflow-hidden rounded-[20px] border-2 border-[#ff2d87]/85 bg-[#07010E] p-1 shadow-[0_0_32px_rgba(255,45,135,0.55)] transition-transform duration-500 group-hover:scale-105">
              <img
                src={project.uiScreens[1].src}
                alt={`${project.name} ${project.uiScreens[1].label}`}
                loading="lazy"
                className="h-full w-full rounded-[15px] object-cover object-top"
              />
            </div>

            {/* Right Phone: Sign In / Onboarding */}
            <div className="h-[88%] aspect-[9/19] shrink-0 rotate-3 overflow-hidden rounded-[18px] border border-[#d970f5]/60 bg-[#07010E] p-1 shadow-[0_0_24px_rgba(168,85,247,0.4)] transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-6">
              <img
                src={project.uiScreens[3]?.src ?? project.uiScreens[2].src}
                alt={`${project.name} Sign In`}
                loading="lazy"
                className="h-full w-full rounded-[14px] object-cover object-top"
              />
            </div>
          </div>
        </div>
      ) : !imgFailed ? (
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

      <div
        className={`pointer-events-none absolute right-3 top-3 inline-flex items-center gap-1 rounded-full border px-2.5 py-1 font-mono text-[9px] font-semibold tracking-[0.14em] backdrop-blur-md ${
          isConfirmed
            ? 'border-emerald-400/40 bg-emerald-950/80 text-emerald-200'
            : 'border-amber-400/40 bg-amber-950/80 text-amber-200'
        }`}
      >
        {isConfirmed ? (
          <BadgeCheck className="h-3 w-3 text-emerald-400" />
        ) : (
          <PencilLine className="h-3 w-3 text-amber-300" />
        )}
        <span>
          {project.stackVerification === 'verified'
            ? 'VERIFIED STACK'
            : isConfirmed
            ? 'CONFIRMED BY USER'
            : 'EDITABLE STACK'}
        </span>
      </div>
    </div>
  );
}

function TechMiniChip({
  item,
  locale,
  index,
  onSelect,
}: {
  item: TechStackItem;
  locale: Locale;
  index: number;
  onSelect: (desc: string) => void;
}) {
  return (
    <div
      onMouseEnter={() => onSelect(`${item.name}: ${item.description[locale]}`)}
      className={`tech-badge-card inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-mono text-[10px] ${
        item.confirmed
          ? 'border-slate-700/80 bg-[#081226]/95 text-slate-200 hover:border-sky-400/60 hover:bg-sky-950/40'
          : 'border-dashed border-amber-400/40 bg-amber-950/20 text-amber-200 hover:border-amber-300'
      }`}
      title={item.description[locale]}
    >
      <span
        className="tech-logo-svg inline-flex h-4 w-4 shrink-0 items-center justify-center"
        style={{ animationDelay: `${index * 180}ms` }}
      >
        <TechIcon id={item.id} className="h-4 w-4" />
      </span>
      <span className="truncate font-semibold">{item.name}</span>
    </div>
  );
}

export function EngineeringDeck({
  locale,
  onSelectDeck: _onSelectDeck,
  onOpenProjectDetail,
}: EngineeringDeckProps) {
  const { overrides } = useProjectOverrides();
  const [hoveredTip, setHoveredTip] = useState<Record<string, string>>({});

  const renderCard = (project: EngineeringProject, index: number) => {
    const resolved = resolveProjectTechGroups(project, overrides[project.id]);
    const languages = resolved.groups.languages;
    const frameworksAndStack = [
      ...resolved.groups.frontend,
      ...resolved.groups.backend,
      ...resolved.groups.database,
      ...resolved.groups.integrations,
    ];
    const activeTip =
      hoveredTip[project.id] ||
      (project.stackVerification === 'verified'
        ? project.verificationSource[locale]
        : locale === 'en'
        ? 'Hover a badge or open Case Study to confirm exact stack.'
        : 'Survolez un badge ou ouvrez l’étude pour confirmer la stack.');

    return (
      <RevealOnScroll key={project.id} delayMs={index * 100}>
        <article className="group flex h-full flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#060d1c]/88 p-5 shadow-xl shadow-black/40 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-sky-400/50 hover:shadow-[0_18px_40px_-14px_rgba(56,189,248,0.22)]">
          <div>
            <button
              type="button"
              onClick={() => onOpenProjectDetail(project)}
              className="block w-full touch-manipulation text-left focus:outline-none"
              aria-label={`Inspect ${project.name}`}
            >
              <ProjectThumbnail project={project} isConfirmed={resolved.isConfirmed} />
            </button>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-wider text-sky-400">
              <span>{project.category[locale].toUpperCase()}</span>
              <span className="rounded border border-slate-800 bg-slate-900/85 px-2 py-0.5 text-slate-300">
                {project.industry[locale]}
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
              {project.overview[locale]}
            </p>

            {/* Key Capabilities */}
            <ul className="mt-4 grid grid-cols-1 gap-1.5 text-xs text-slate-300 sm:grid-cols-2">
              {project.highlights[locale].map((h) => (
                <li key={h} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            {/* Dedicated Technology Stack Section on Every Card */}
            <div className="mt-5 rounded-xl border border-sky-400/15 bg-[#040916]/90 p-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-sky-300">
                  {locale === 'en' ? 'Technology Stack' : 'Stack Technique'}
                </span>
                {!resolved.isConfirmed && (
                  <button
                    type="button"
                    onClick={() => onOpenProjectDetail(project)}
                    className="font-mono text-[10px] text-amber-300 underline-offset-2 hover:underline"
                  >
                    {locale === 'en' ? 'Edit / Verify Stack' : 'Vérifier Stack'}
                  </button>
                )}
              </div>

              {/* Languages Row */}
              <div className="mt-2.5">
                <div className="mb-1.5 font-mono text-[9px] uppercase tracking-wider text-slate-400">
                  {locale === 'en' ? 'Languages' : 'Langages'}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {languages.map((item, idx) => (
                    <TechMiniChip
                      key={item.id}
                      item={item}
                      locale={locale}
                      index={idx}
                      onSelect={(desc) =>
                        setHoveredTip((prev) => ({ ...prev, [project.id]: desc }))
                      }
                    />
                  ))}
                </div>
              </div>

              {/* Frameworks, Backend & Databases Row */}
              <div className="mt-3">
                <div className="mb-1.5 font-mono text-[9px] uppercase tracking-wider text-slate-400">
                  {locale === 'en'
                    ? 'Frameworks, Backend & Data'
                    : 'Frameworks, Backend & Données'}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {frameworksAndStack.slice(0, 6).map((item, idx) => (
                    <TechMiniChip
                      key={`${item.id}-${idx}`}
                      item={item}
                      locale={locale}
                      index={idx + languages.length}
                      onSelect={(desc) =>
                        setHoveredTip((prev) => ({ ...prev, [project.id]: desc }))
                      }
                    />
                  ))}
                  {frameworksAndStack.length > 6 && (
                    <button
                      type="button"
                      onClick={() => onOpenProjectDetail(project)}
                      className="rounded-lg border border-slate-800 bg-slate-900/90 px-2.5 py-1.5 font-mono text-[10px] text-sky-300 hover:border-sky-400/50"
                    >
                      +{frameworksAndStack.length - 6} more
                    </button>
                  )}
                </div>
              </div>

              <p className="mt-2.5 min-h-[28px] border-t border-slate-800/80 pt-2 font-mono text-[10px] leading-snug text-slate-400">
                {activeTip}
              </p>
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-800/80 pt-4">
            <span className="font-mono text-[10px] text-slate-400">
              {project.code}
            </span>

            <button
              type="button"
              onClick={() => onOpenProjectDetail(project)}
              className="inline-flex min-h-[38px] shrink-0 touch-manipulation items-center gap-1.5 rounded-lg border border-sky-400/35 bg-sky-400/12 px-3.5 py-1.5 font-mono text-[11px] font-semibold text-sky-200 transition hover:bg-sky-400 hover:text-slate-950"
            >
              <span>{locale === 'en' ? 'CASE STUDY & STACK' : 'ÉTUDE & STACK'}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </article>
      </RevealOnScroll>
    );
  };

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
          <div className="grid gap-6 lg:grid-cols-2">
            {ENGINEERING_PROJECTS.map((p, idx) => renderCard(p, idx))}
          </div>
        </section>
      </div>
    </div>
  );
}
