import { CheckCircle2, Layers, Shield, Smartphone, Sparkles, X } from 'lucide-react';
import { useState } from 'react';
import { UI_COPY, type Locale, type ProjectMission } from '../data/portfolioData';

interface MissionModalProps {
  mission: ProjectMission | null;
  locale: Locale;
  onClose: () => void;
}

function InteractiveMissionPreview({ mission, locale }: { mission: ProjectMission; locale: Locale }) {
  const [optiscioMode, setOptiscioMode] = useState<'training' | 'rest'>('training');
  const [frugaceMode, setFrugaceMode] = useState<'single' | 'split'>('split');
  const [pawlitySurface, setPawlitySurface] = useState<'client' | 'partner' | 'admin' | 'web'>('client');

  if (mission.previewType === 'optiscio') {
    const metrics =
      optiscioMode === 'training'
        ? { kcal: '2,840 kcal', carbs: '340g', protein: '175g', fat: '86g', micro: 'Mg 100% • Fe 96% • Vit D 100%' }
        : { kcal: '2,280 kcal', carbs: '205g', protein: '175g', fat: '84g', micro: 'Mg 98% • Zn 100% • Omega-3 100%' };

    return (
      <div className="rounded-xl border border-emerald-500/30 bg-slate-950/90 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-300">
            <Smartphone className="h-3.5 w-3.5" />
            {locale === 'en' ? 'Periodization Simulator' : 'Simulateur de Périodisation'}
          </span>
          <div className="flex rounded-lg border border-slate-800 bg-slate-900 p-0.5 font-mono text-[11px]">
            <button
              type="button"
              onClick={() => setOptiscioMode('training')}
              className={`rounded-md px-2.5 py-1 transition ${
                optiscioMode === 'training' ? 'bg-emerald-400 text-slate-950 font-semibold' : 'text-slate-400'
              }`}
            >
              {locale === 'en' ? 'Training Day' : 'Entraînement'}
            </button>
            <button
              type="button"
              onClick={() => setOptiscioMode('rest')}
              className={`rounded-md px-2.5 py-1 transition ${
                optiscioMode === 'rest' ? 'bg-emerald-400 text-slate-950 font-semibold' : 'text-slate-400'
              }`}
            >
              {locale === 'en' ? 'Recovery Day' : 'Repos'}
            </button>
          </div>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
          <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-2.5">
            <div className="font-mono text-[10px] text-slate-400">ENERGY</div>
            <div className="mt-0.5 font-display text-sm font-bold text-white">{metrics.kcal}</div>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-2.5">
            <div className="font-mono text-[10px] text-slate-400">CARBS</div>
            <div className="mt-0.5 font-display text-sm font-bold text-emerald-300">{metrics.carbs}</div>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-2.5">
            <div className="font-mono text-[10px] text-slate-400">PROTEIN</div>
            <div className="mt-0.5 font-display text-sm font-bold text-sky-300">{metrics.protein}</div>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-2.5">
            <div className="font-mono text-[10px] text-slate-400">FATS</div>
            <div className="mt-0.5 font-display text-sm font-bold text-amber-300">{metrics.fat}</div>
          </div>
        </div>
        <p className="mt-2.5 font-mono text-[11px] text-slate-400">
          {locale === 'en' ? 'Micronutrient Coverage: ' : 'Couverture Micronutriments : '}
          <span className="text-emerald-300">{metrics.micro}</span>
        </p>
      </div>
    );
  }

  if (mission.previewType === 'frugace') {
    const view =
      frugaceMode === 'split'
        ? { total: '46.80 €', saved: '14.40 € (-23.5%)', route: 'Store A (Produce + Dairy) + Store B (Pantry Deals)' }
        : { total: '55.90 €', saved: '5.30 € (-8.6%)', route: 'Single Store Convenience Basket' };

    return (
      <div className="rounded-xl border border-amber-500/30 bg-slate-950/90 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-amber-300">
            <Sparkles className="h-3.5 w-3.5" />
            {locale === 'en' ? 'Basket Deal Solver Preview' : 'Aperçu Solveur de Panier'}
          </span>
          <div className="flex rounded-lg border border-slate-800 bg-slate-900 p-0.5 font-mono text-[11px]">
            <button
              type="button"
              onClick={() => setFrugaceMode('split')}
              className={`rounded-md px-2.5 py-1 transition ${
                frugaceMode === 'split' ? 'bg-amber-400 text-slate-950 font-semibold' : 'text-slate-400'
              }`}
            >
              {locale === 'en' ? 'Optimal Combo' : 'Combo Optimal'}
            </button>
            <button
              type="button"
              onClick={() => setFrugaceMode('single')}
              className={`rounded-md px-2.5 py-1 transition ${
                frugaceMode === 'single' ? 'bg-amber-400 text-slate-950 font-semibold' : 'text-slate-400'
              }`}
            >
              {locale === 'en' ? '1-Store Max' : '1 Enseigne'}
            </button>
          </div>
        </div>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-3">
            <div className="font-mono text-[10px] text-slate-400">
              {locale === 'en' ? 'ESTIMATED BASKET' : 'PANIER ESTIMÉ'}
            </div>
            <div className="mt-0.5 font-display text-lg font-bold text-white">{view.total}</div>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-3">
            <div className="font-mono text-[10px] text-slate-400">
              {locale === 'en' ? 'OPTIMIZED SAVINGS' : 'ÉCONOMIES CALCULÉES'}
            </div>
            <div className="mt-0.5 font-display text-lg font-bold text-amber-300">{view.saved}</div>
          </div>
        </div>
        <p className="mt-2.5 font-mono text-[11px] text-slate-400">{view.route}</p>
      </div>
    );
  }

  const surfaceMeta = {
    client: {
      title: locale === 'en' ? 'Client Mobile App' : 'App Mobile Client',
      scope: 'RLS: user_id = auth.uid() • Bookings, Pet Profiles, Reviews',
    },
    partner: {
      title: locale === 'en' ? 'Partner Portal' : 'Portail Partenaire',
      scope: 'RLS: partner_id = auth.uid() • Availability, Payouts, Services',
    },
    admin: {
      title: locale === 'en' ? 'Admin Back-Office' : 'Back-Office Admin',
      scope: 'RLS: role = admin • Moderation, Verification, Analytics',
    },
    web: {
      title: locale === 'en' ? 'Public Web Surface' : 'Vitrine Web',
      scope: 'RLS: public_listings = true • SEO Discovery & Onboarding',
    },
  };

  return (
    <div className="rounded-xl border border-sky-500/30 bg-slate-950/90 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-sky-300">
          <Layers className="h-3.5 w-3.5" />
          {locale === 'en' ? '4-Surface Unified Core' : 'Cœur Unifié 4 Surfaces'}
        </span>
        <span className="inline-flex items-center gap-1 font-mono text-[10px] text-emerald-400">
          <Shield className="h-3 w-3" /> RLS ACTIVE
        </span>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-1.5 sm:grid-cols-4">
        {(['client', 'partner', 'admin', 'web'] as const).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setPawlitySurface(key)}
            className={`rounded-lg border px-2.5 py-2 font-mono text-[11px] uppercase transition ${
              pawlitySurface === key
                ? 'border-sky-400 bg-sky-400/15 text-sky-200 font-semibold'
                : 'border-slate-800 bg-slate-900/70 text-slate-400 hover:text-slate-200'
            }`}
          >
            {key}
          </button>
        ))}
      </div>
      <div className="mt-3 rounded-lg border border-slate-800 bg-slate-900/70 p-3">
        <div className="font-display text-sm font-semibold text-white">
          {surfaceMeta[pawlitySurface].title}
        </div>
        <div className="mt-1 font-mono text-[11px] text-sky-300">
          {surfaceMeta[pawlitySurface].scope}
        </div>
      </div>
    </div>
  );
}

export function MissionModal({ mission, locale, onClose }: MissionModalProps) {
  if (!mission) return null;
  const copy = UI_COPY[locale].hangar;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="mission-modal-title"
      onClick={onClose}
    >
      <div
        className="hull-panel relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <span className="font-mono text-xs tracking-wider accent-text">{mission.code}</span>
            <h3 id="mission-modal-title" className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
              {mission.name}
            </h3>
            <p className="mt-1 text-sm text-slate-400">{mission.platformLabel}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-700 bg-slate-900 p-2 text-slate-300 transition hover:border-slate-500 hover:text-white"
            aria-label={copy.close}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 space-y-6">
          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400">
              {copy.modalChallenge}
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-slate-200">{mission.challenge[locale]}</p>
          </div>

          <div>
            <h4 className="mb-2 font-mono text-xs uppercase tracking-wider text-slate-400">
              {copy.modalPreview}
            </h4>
            <InteractiveMissionPreview mission={mission} locale={locale} />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
              <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400">
                {copy.modalArchitecture}
              </h4>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-300">
                {mission.architecture[locale].map((line) => (
                  <li key={line} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
              <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400">
                {copy.modalHighlights}
              </h4>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-300">
                {mission.highlights[locale].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400">
              {copy.modalStack}
            </h4>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {mission.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-slate-700/80 bg-slate-900 px-3 py-1 font-mono text-xs text-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
