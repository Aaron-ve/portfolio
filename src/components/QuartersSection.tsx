import { Award, Briefcase, CheckCircle2, Compass, Layers3 } from 'lucide-react';
import { LOG_ENTRIES, SERVICE_MODULES, SHIP_META, UI_COPY, type Locale } from '../data/portfolioData';

interface QuartersSectionProps {
  locale: Locale;
}

export function QuartersSection({ locale }: QuartersSectionProps) {
  const copy = UI_COPY[locale].quarters;

  return (
    <section id="quarters" className="relative scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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

        {/* Officer Dossier */}
        <div className="hull-panel mt-10 rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-800/80 pb-5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-amber-400/30 bg-amber-400/10 text-amber-300">
                <Award className="h-5 w-5" />
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  {copy.bioTitle}
                </p>
                <h3 className="font-display text-xl font-bold text-white">
                  {SHIP_META.captain} ({SHIP_META.handle})
                </h3>
              </div>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 font-mono text-[11px] font-medium text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              {copy.availabilityBadge}
            </span>
          </div>
          <p className="mt-4 max-w-4xl text-sm leading-relaxed text-slate-300 sm:text-base">
            {copy.bioBody}
          </p>
        </div>

        {/* Captain's Logbook + Services */}
        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          {/* Captain's Log Timeline */}
          <div className="lg:col-span-7">
            <div className="mb-5 flex items-center gap-2">
              <Compass className="h-4 w-4 accent-text" />
              <h3 className="font-display text-xl font-bold text-white">{copy.logTitle}</h3>
            </div>

            <div className="relative space-y-5 before:absolute before:left-4 before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-slate-800">
              {LOG_ENTRIES.map((entry) => (
                <article key={entry.id} className="relative pl-11">
                  <span className="absolute left-2.5 top-5 h-3 w-3 rounded-full border-2 border-sky-400 bg-[#05070d]" />
                  <div className="hull-panel rounded-2xl p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-semibold accent-text">
                        {entry.stardate}
                      </span>
                      <span className="rounded bg-slate-900 px-2 py-0.5 font-mono text-[11px] text-slate-400">
                        {entry.period[locale]}
                      </span>
                    </div>

                    <h4 className="mt-2 font-display text-lg font-bold text-white">
                      {entry.role[locale]}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {entry.summary[locale]}
                    </p>

                    <ul className="mt-3 space-y-1.5 text-xs text-slate-300">
                      {entry.outcomes[locale].map((o) => (
                        <li key={o} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                          <span>{o}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {entry.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded border border-slate-800 bg-slate-950/80 px-2 py-0.5 font-mono text-[10px] text-slate-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Services Grid */}
          <div className="lg:col-span-5">
            <div className="mb-5 flex items-center gap-2">
              <Briefcase className="h-4 w-4 text-amber-400" />
              <h3 className="font-display text-xl font-bold text-white">{copy.servicesTitle}</h3>
            </div>

            <div className="space-y-4">
              {SERVICE_MODULES.map((mod) => (
                <div key={mod.id} className="hull-panel rounded-2xl p-5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-semibold text-amber-300">
                      {mod.code}
                    </span>
                    <Layers3 className="h-4 w-4 text-slate-500" />
                  </div>
                  <h4 className="mt-2 font-display text-base font-bold text-white">
                    {mod.title[locale]}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                    {mod.description[locale]}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {mod.deliverables[locale].map((d) => (
                      <span
                        key={d}
                        className="rounded-md border border-slate-800 bg-slate-950/70 px-2 py-0.5 font-mono text-[10px] text-slate-300"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
