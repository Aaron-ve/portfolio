import { MapPin } from 'lucide-react';
import { CAREER_ENTRIES, type Locale } from '../data/starshipData';
import { RevealOnScroll } from './RevealOnScroll';
import { TechIcon } from './TechIcon';

interface QuartersDeckProps {
  locale: Locale;
}

export function QuartersDeck({ locale }: QuartersDeckProps) {
  return (
    <div className="blueprint-grid relative min-h-screen pt-24 pb-24 lg:pt-20">
      <div className="blueprint-crosshairs pointer-events-none fixed inset-0 z-0" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 animate-deck-enter">
        <div className="text-center">
          <h1 className="font-editorial text-5xl font-semibold tracking-tight text-white sm:text-6xl">
            {locale === 'en' ? 'Career' : 'Parcours'}
          </h1>
          <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-sky-400/35 bg-sky-950/60 px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-sky-200">
            <span>✦</span>
            <span>{locale === 'en' ? 'QUARTERS' : 'QUARTIERS'}</span>
          </div>
        </div>

        <div className="mt-14">
          <h2 className="font-editorial text-4xl font-semibold text-white">
            {locale === 'en' ? "Captain's Log" : 'Journal du Capitaine'}
          </h2>
          <p className="mt-1 font-mono text-xs tracking-[0.22em] text-slate-400">
            {locale === 'en'
              ? 'AGENTIC DEVELOPMENT APPRENTICE'
              : 'APPRENTI DÉVELOPPEMENT AGENTIQUE'}
          </p>
        </div>

        <div className="relative mt-10 space-y-12 before:absolute before:left-[11px] before:top-3 before:h-[calc(100%-2rem)] before:w-px before:bg-gradient-to-b before:from-sky-400/70 before:via-sky-400/30 before:to-transparent">
          {CAREER_ENTRIES.map((entry, idx) => {
            const inProgress = entry.status === 'in_progress';
            return (
              <RevealOnScroll key={entry.id} delayMs={idx * 130}>
                <article className="relative pl-10">
                <span
                  className={`absolute left-1.5 top-2.5 h-3.5 w-3.5 rounded-full border-2 bg-[#040914] ${
                    inProgress
                      ? 'border-emerald-400 shadow-[0_0_12px_#34d399]'
                      : 'border-sky-400 shadow-[0_0_12px_#38bdf8]'
                  }`}
                />

                <div className="font-mono text-[10px] tracking-[0.22em] text-sky-400">
                  STARDATE
                </div>
                <h3 className="mt-1 font-editorial text-3xl font-semibold text-white sm:text-4xl">
                  {entry.stardate}
                </h3>

                <div className="mt-4 rounded-2xl border border-slate-800/90 bg-[#070f20]/85 p-6 backdrop-blur-md">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h4 className="font-display text-xl font-bold text-white">{entry.company}</h4>
                      <p className="font-mono text-xs text-sky-300">{entry.role[locale]}</p>
                    </div>

                    <div className="flex flex-col items-start gap-1.5 sm:items-end">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider ${
                          inProgress
                            ? 'border-emerald-400/40 bg-emerald-400/10 text-emerald-300'
                            : 'border-sky-400/40 bg-sky-400/10 text-sky-300'
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            inProgress ? 'animate-pulse bg-emerald-400' : 'bg-sky-400'
                          }`}
                        />
                        {entry.statusLabel[locale]}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] text-slate-400">
                        <MapPin className="h-3 w-3 text-slate-500" />
                        {entry.location}
                      </span>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-300">
                    {entry.intro[locale]}
                  </p>

                  <ul className="mt-4 space-y-2 text-xs leading-relaxed text-slate-300">
                    {entry.bullets.map((b) => (
                      <li key={b.label} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-sky-400" />
                        <span>
                          <strong className="text-slate-100">{b.label}:</strong> {b.text[locale]}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-800/80 pt-4">
                    {entry.stack.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center gap-1.5 rounded-md border border-slate-800 bg-slate-950/90 px-2.5 py-1 font-mono text-[10px] text-slate-300"
                      >
                        <TechIcon id={tech} className="h-3.5 w-3.5" />
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </div>
  );
}
