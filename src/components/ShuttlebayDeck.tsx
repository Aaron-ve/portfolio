import { ArrowUpRight, CheckCircle2, Clock, Package } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  ENGINEERING_PROJECTS,
  SHUTTLEBAY_STEPS,
  type DeckView,
  type EngineeringProject,
  type Locale,
} from '../data/starshipData';

interface ShuttlebayDeckProps {
  locale: Locale;
  onSelectDeck: (deck: DeckView) => void;
  onOpenProjectDetail: (project: EngineeringProject) => void;
}

export function ShuttlebayDeck({
  locale,
  onSelectDeck,
  onOpenProjectDetail,
}: ShuttlebayDeckProps) {
  const [selectedStep, setSelectedStep] = useState(2);
  const [productCount, setProductCount] = useState(0);
  const [retailerCount, setRetailerCount] = useState(0);

  const frugaceProject = ENGINEERING_PROJECTS.find((p) => p.id === 'frugace')!;
  const currentStep = SHUTTLEBAY_STEPS.find((s) => s.step === selectedStep) ?? SHUTTLEBAY_STEPS[1];

  useEffect(() => {
    const start = performance.now();
    const duration = 900;
    let raf = 0;

    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setProductCount(Math.round(140000 * eased));
      setRetailerCount(Math.round(7 * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="blueprint-grid relative min-h-screen pt-24 pb-20 lg:pt-20">
      <div className="blueprint-crosshairs pointer-events-none fixed inset-0 z-0" aria-hidden="true" />

      {/* Vertical tactical ruler ticks along left margin matching video 00:46–00:52 */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-2 top-24 bottom-12 z-10 hidden w-3 flex-col justify-between opacity-35 sm:flex"
      >
        {Array.from({ length: 28 }).map((_, i) => (
          <span
            key={i}
            className={`block h-px bg-amber-300/70 ${i % 4 === 0 ? 'w-3' : 'w-1.5'}`}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 animate-deck-enter">
        <div className="text-center">
          <h1 className="font-editorial text-5xl font-semibold tracking-tight text-white sm:text-6xl">
            {locale === 'en' ? 'Shuttlebay' : 'Navette'}
          </h1>
          <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-sky-400/35 bg-sky-950/60 px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-sky-200">
            <span>✦</span>
            <span>{locale === 'en' ? 'WORK IN PROGRESS' : 'CHANTIER EN COURS'}</span>
          </div>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {/* Left Frugace Feature Card with subtle gold corner brackets */}
          <div className="relative flex flex-col justify-between rounded-2xl border border-amber-400/30 bg-[#080d17]/90 p-6 backdrop-blur-md lg:col-span-5">
            <span aria-hidden="true" className="pointer-events-none absolute left-0 top-0 h-3 w-3 rounded-tl-2xl border-l-2 border-t-2 border-amber-400/75" />
            <span aria-hidden="true" className="pointer-events-none absolute right-0 top-0 h-3 w-3 rounded-tr-2xl border-r-2 border-t-2 border-amber-400/75" />
            <span aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 h-3 w-3 rounded-bl-2xl border-b-2 border-l-2 border-amber-400/75" />
            <span aria-hidden="true" className="pointer-events-none absolute bottom-0 right-0 h-3 w-3 rounded-br-2xl border-b-2 border-r-2 border-amber-400/75" />
            <div>
              <div className="flex items-center justify-between font-mono text-[11px] text-slate-400">
                <span>
                  {locale === 'en'
                    ? 'Last updated: 30 September 2026'
                    : 'Mise à jour : 30 septembre 2026'}
                </span>
                <span className="h-2 w-2 animate-pulse rounded-full bg-amber-400" />
              </div>

              <h2 className="mt-4 font-editorial text-4xl font-semibold text-white">Frugace</h2>
              <p className="mt-2 font-editorial text-lg italic leading-snug text-amber-300/95">
                {locale === 'en'
                  ? 'The app that does your grocery shopping at the best price — no comparing required.'
                  : 'L’application qui fait vos courses au meilleur prix — sans rien comparer.'}
              </p>

              <div className="my-6 flex h-32 items-center justify-center rounded-xl border border-amber-400/20 bg-slate-950/80">
                <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-amber-400/35 bg-amber-400/10 shadow-[0_0_35px_rgba(245,158,11,0.24)]">
                  <Package className="h-10 w-10 text-amber-400" />
                  <span className="absolute -right-2 -top-2 rounded-full bg-amber-400 px-1.5 py-0.5 font-mono text-[9px] font-bold text-slate-950">
                    WIP
                  </span>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-slate-300">
                {locale === 'en'
                  ? "Frugace is the project I'm building right now, alongside my work as a developer. Here's where it comes from, where it stands, and how to come aboard."
                  : 'Frugace est le projet que je développe en ce moment en parallèle de mon activité. Voici son origine, son avancement et la suite.'}
              </p>
            </div>

            <div className="mt-6 space-y-2.5">
              <a
                href="https://frugace.com"
                target="_blank"
                rel="noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-amber-400/40 bg-amber-500/15 px-4 py-2.5 font-mono text-xs font-semibold tracking-wider text-amber-200 transition hover:bg-amber-500/25"
              >
                <span>DISCOVER FRUGACE.COM</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <button
                type="button"
                onClick={() => {
                  onSelectDeck('engineering');
                  onOpenProjectDetail(frugaceProject);
                }}
                className="w-full rounded-lg border border-slate-700 bg-slate-900/80 px-4 py-2.5 font-mono text-xs tracking-wider text-slate-300 transition hover:border-sky-400/50 hover:text-white"
              >
                {locale === 'en' ? 'SEE THE PROJECT PAGE' : 'VOIR LA FICHE PROJET'}
              </button>
            </div>
          </div>

          {/* Right Live Telemetry Card with Sweeping Orbital Radar */}
          <div className="relative overflow-hidden rounded-2xl border border-slate-800/90 bg-[#060d1c]/90 p-6 backdrop-blur-md lg:col-span-7">
            <svg
              aria-hidden="true"
              viewBox="0 0 300 300"
              className="pointer-events-none absolute -right-14 -top-14 h-80 w-80 opacity-30 animate-spin-slow"
            >
              <defs>
                <radialGradient id="radarBeam" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
                </radialGradient>
              </defs>
              <circle cx="150" cy="150" r="60" fill="none" stroke="#38bdf8" strokeDasharray="4 4" />
              <circle cx="150" cy="150" r="105" fill="none" stroke="#f59e0b" strokeOpacity="0.65" />
              <circle cx="150" cy="150" r="142" fill="none" stroke="#38bdf8" strokeOpacity="0.45" />
              <path d="M150 150 L150 8 A142 142 0 0 1 275 80 Z" fill="url(#radarBeam)" />
            </svg>

            <div className="relative z-10">
              <span className="font-mono text-[11px] tracking-wider text-amber-300">01-02</span>
              <h3 className="mt-1 font-editorial text-3xl font-semibold text-white">
                {locale === 'en' ? "What I'm working on right now" : 'Ce sur quoi je travaille'}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {locale === 'en'
                  ? "The data is ready: more than 140,000 products tracked across 7 major retailers. Right now I'm building the brain of the app: the engine that takes your shopping list and finds the most advantageous mix of stores and offers. Next up: the mobile app, then a beta."
                  : 'Les données sont prêtes : plus de 140 000 produits suivis dans 7 grandes enseignes. Je construis actuellement le cerveau de l’application : le moteur qui optimise votre liste de courses. Prochaine étape : l’app mobile, puis la bêta.'}
              </p>

              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="rounded-xl border border-slate-800 bg-slate-950/75 p-4">
                  <div className="font-editorial text-3xl font-bold text-white sm:text-4xl">
                    {productCount.toLocaleString()}+
                  </div>
                  <div className="mt-1 font-mono text-xs text-slate-400">
                    {locale === 'en' ? 'Products tracked' : 'Produits suivis'}
                  </div>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-950/75 p-4">
                  <div className="font-editorial text-3xl font-bold text-amber-300 sm:text-4xl">
                    {retailerCount}
                  </div>
                  <div className="mt-1 font-mono text-xs text-slate-400">
                    {locale === 'en' ? 'Major retailers' : 'Grandes enseignes'}
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
                  {SHUTTLEBAY_STEPS.map((s) => {
                    const isSelected = selectedStep === s.step;
                    const isDone = s.status === 'done';
                    const isActive = s.status === 'active';
                    return (
                      <button
                        key={s.step}
                        type="button"
                        onClick={() => setSelectedStep(s.step)}
                        className={`flex flex-col items-center rounded-xl border p-2.5 text-center transition ${
                          isSelected
                            ? 'border-amber-400/60 bg-amber-400/10'
                            : 'border-slate-800/80 bg-slate-950/50 hover:border-slate-700'
                        }`}
                      >
                        <div
                          className={`flex h-7 w-7 items-center justify-center rounded-full font-mono text-xs font-bold ${
                            isDone
                              ? 'bg-emerald-400 text-slate-950'
                              : isActive
                              ? 'animate-pulse border border-amber-400 bg-amber-400/20 text-amber-300'
                              : 'border border-slate-700 bg-slate-900 text-slate-400'
                          }`}
                        >
                          {s.step}
                        </div>
                        <div className="mt-2 font-mono text-[10px] font-semibold text-white">
                          {s.title[locale]}
                        </div>
                        <div
                          className={`mt-0.5 font-mono text-[9px] ${
                            isDone
                              ? 'text-emerald-400'
                              : isActive
                              ? 'text-amber-300'
                              : 'text-slate-500'
                          }`}
                        >
                          {s.statusText[locale]}
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-slate-800 bg-slate-950/80 p-3.5 text-xs text-slate-300">
                  {currentStep.status === 'done' ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  ) : (
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                  )}
                  <div>
                    <span className="font-mono font-semibold text-white">
                      0{currentStep.step} — {currentStep.title[locale]}:
                    </span>{' '}
                    {currentStep.detail[locale]}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-slate-800/90 bg-[#060d1c]/85 p-6 backdrop-blur-md sm:p-8">
          <span className="font-mono text-[11px] tracking-wider text-amber-300">
            00-01 • PERSONAL LOG
          </span>
          <h3 className="mt-2 font-editorial text-3xl font-semibold text-white">
            {locale === 'en' ? 'How it started' : 'Comment tout a commencé'}
          </h3>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
            {locale === 'en'
              ? 'When I started living on my own and managing my own budget, I looked for ways to cut the expenses that come back every month, so I could put more aside. Groceries quickly stood out. In France there is no shortage of levers: deals, cashback, loyalty cards — Frugace automates combining them effortlessly.'
              : 'En gérant mon propre budget au quotidien, j’ai cherché comment réduire les dépenses récurrentes sans sacrifier la qualité. Les courses se sont vite imposées : entre promos, cartes de fidélité et écarts d’enseignes, Frugace automatise la combinaison optimale.'}
          </p>
        </div>
      </div>
    </div>
  );
}
