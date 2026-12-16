import { ArrowRight, Cpu, Layers, MapPin, ShieldCheck, Terminal, Zap } from 'lucide-react';
import { UI_COPY, type DeckId, type Locale, type ShipMode } from '../data/portfolioData';

interface BridgeHeroProps {
  locale: Locale;
  shipMode: ShipMode;
  onNavigate: (deck: DeckId) => void;
  onOpenTerminal: () => void;
}

export function BridgeHero({ locale, shipMode, onNavigate, onOpenTerminal }: BridgeHeroProps) {
  const copy = UI_COPY[locale].hero;

  const quickSystems = [
    { icon: Layers, label: 'React / RN / TS' },
    { icon: Cpu, label: 'Python / Node / Cloud' },
    { icon: Zap, label: 'AI & Power Automate' },
    { icon: ShieldCheck, label: 'RLS & Cybersecurity' },
  ];

  return (
    <section id="bridge" className="relative scroll-mt-20 pt-10 pb-16 sm:pt-16 sm:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left Command Column */}
          <div className="relative lg:col-span-7">
            <div className="flex gap-5">
              {/* Sleek LCARS-inspired structural rail */}
              <div className="hidden w-1.5 shrink-0 rounded-full lcars-rail sm:block" aria-hidden="true" />

              <div>
                <div className="inline-flex items-center gap-2 rounded-full border accent-border accent-bg-soft px-3 py-1 font-mono text-[11px] font-medium tracking-wider accent-text">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                  <span>{copy.badge}</span>
                </div>

                <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.08]">
                  {copy.headlineTop}{' '}
                  <span className="bg-gradient-to-r from-sky-300 via-cyan-200 to-amber-300 bg-clip-text text-transparent">
                    {copy.headlineAccent}
                  </span>
                </h1>

                <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                  {copy.subheadline}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {quickSystems.map(({ icon: Icon, label }) => (
                    <span
                      key={label}
                      className="inline-flex items-center gap-1.5 rounded-md border border-slate-800 bg-slate-900/75 px-2.5 py-1 font-mono text-xs text-slate-300"
                    >
                      <Icon className="h-3.5 w-3.5 accent-text" />
                      {label}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('hangar')}
                    className="inline-flex items-center gap-2 rounded-xl bg-sky-400 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/20 transition hover:bg-sky-300"
                  >
                    <span>{copy.primaryCta}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onOpenTerminal();
                      onNavigate('holodeck');
                    }}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/80 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-sky-400/50 hover:bg-slate-800/80"
                  >
                    <Terminal className="h-4 w-4 accent-text" />
                    <span>{copy.secondaryCta}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate('comms')}
                    className="inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium text-slate-300 transition hover:text-white"
                  >
                    <span>{copy.tertiaryCta}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Telemetry Console */}
          <div className="lg:col-span-5">
            <div className="hull-panel relative overflow-hidden rounded-2xl p-5 sm:p-6">
              <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  <span className="font-mono text-xs font-semibold tracking-wider text-slate-200">
                    {copy.telemetryTitle}
                  </span>
                </div>
                <span className="rounded bg-slate-800/90 px-2 py-0.5 font-mono text-[10px] uppercase text-amber-300">
                  {shipMode}
                </span>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {copy.telemetryItems.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-slate-800/80 bg-slate-950/60 p-3.5 transition hover:border-slate-700"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      {item.label}
                    </p>
                    <p className="mt-1 font-display text-sm font-semibold text-white">
                      {item.value}
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] accent-text">{item.note}</p>
                  </div>
                ))}
              </div>

              {/* Vessel Schematic Strip */}
              <div className="mt-4 rounded-xl border border-slate-800/80 bg-slate-950/70 p-3.5">
                <div className="flex items-center justify-between font-mono text-[11px] text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-amber-400" />
                    48.8566° N, 2.3522° E
                  </span>
                  <span className="text-emerald-400">SHIELDS: RLS ACTIVE</span>
                </div>
                <div className="mt-2.5 grid grid-cols-3 gap-2 text-center font-mono text-[10px]">
                  <button
                    type="button"
                    onClick={() => onNavigate('hangar')}
                    className="rounded-lg border border-slate-800 bg-slate-900/80 py-2 text-slate-300 transition hover:border-sky-400/50 hover:text-white"
                  >
                    OPTISCIO
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('hangar')}
                    className="rounded-lg border border-slate-800 bg-slate-900/80 py-2 text-slate-300 transition hover:border-amber-400/50 hover:text-white"
                  >
                    FRUGACE
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('hangar')}
                    className="rounded-lg border border-slate-800 bg-slate-900/80 py-2 text-slate-300 transition hover:border-emerald-400/50 hover:text-white"
                  >
                    PAWLITY
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
