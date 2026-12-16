import { AlertCircle, Check, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { useState, type CSSProperties, type FormEvent, type PointerEvent, type ReactNode } from 'react';
import type { Locale } from '../data/starshipData';

interface ProjectIntakeFormProps {
  locale: Locale;
}

interface OptionItem {
  value: string;
  label: Record<Locale, string>;
  description: Record<Locale, string>;
  badge?: Record<Locale, string>;
  badgePopular?: boolean;
  icon: ReactNode;
}

const SCOPE_OPTIONS: OptionItem[] = [
  {
    value: 'Web Application',
    label: { en: 'Web Application', fr: 'Application Web' },
    description: {
      en: 'Full-stack SaaS platforms, customer portals, and interactive dashboards.',
      fr: 'Plateformes SaaS full-stack, portails clients et tableaux de bord interactifs.',
    },
    icon: (
      <svg className="anim-web-screen h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <rect x="3" y="4" width="18" height="12" rx="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M8 20h8M12 16v4" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="6" y1="8" x2="18" y2="8" strokeWidth={1.75} strokeLinecap="round" className="anim-web-beam" />
      </svg>
    ),
  },
  {
    value: 'Design System & UI',
    label: { en: 'Design System & UI', fr: 'Design System & UI' },
    description: {
      en: 'Multi-brand tokens, Figma libraries, and accessible React/HTML kits.',
      fr: 'Tokens multi-marques, bibliothèques Figma et kits React accessibles.',
    },
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <rect x="4" y="4" width="16" height="4" rx="1" className="anim-ds-top" />
        <rect x="4" y="12" width="7" height="8" rx="1" className="anim-ds-left" />
        <rect x="15" y="12" width="5" height="8" rx="1" className="anim-ds-right" />
      </svg>
    ),
  },
  {
    value: 'Mobile Experience',
    label: { en: 'Mobile Experience', fr: 'Expérience Mobile' },
    description: {
      en: 'Native iOS/Android apps or high-craft cross-platform products.',
      fr: 'Applications iOS/Android natives ou produits cross-platform soignés.',
    },
    icon: (
      <svg className="anim-mobile-body h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <rect x="7" y="3" width="10" height="18" rx="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="12" cy="18" r="0.8" fill="currentColor" className="anim-mobile-dot" />
      </svg>
    ),
  },
  {
    value: 'Brand & Marketing Site',
    label: { en: 'Brand & Marketing Site', fr: 'Site Vitrine & Marque' },
    description: {
      en: 'High-converting flagship launches with motion and storytelling.',
      fr: 'Lancements immersifs à forte conversion avec motion design.',
    },
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path
          d="M12 13h7a2 2 0 012 2v2a2 2 0 01-2 2h-9"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="anim-swatch-back"
        />
        <path
          d="M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="anim-swatch-mid"
        />
        <path
          d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4z"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="7" cy="17" r="0.75" fill="currentColor" />
      </svg>
    ),
  },
];

const TIMELINE_OPTIONS: OptionItem[] = [
  {
    value: 'ASAP (2–4 weeks)',
    label: { en: 'ASAP (2–4 weeks)', fr: 'Rapide (2–4 semaines)' },
    description: {
      en: 'Focused design sprint, MVP prototype, or urgent launch.',
      fr: 'Sprint ciblé, prototype MVP ou lancement prioritaire.',
    },
    icon: (
      <svg className="anim-bolt h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    value: '1–2 months',
    label: { en: '1–2 months', fr: '1–2 mois' },
    description: {
      en: 'Standard end-to-end build with weekly stakeholder reviews.',
      fr: 'Développement complet de bout en bout avec points hebdomadaires.',
    },
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <circle cx="12" cy="12" r="9" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5" className="anim-clock-hand" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 12l3 2" />
      </svg>
    ),
  },
  {
    value: '3+ months / Ongoing',
    label: { en: '3+ months / Ongoing', fr: '3+ mois / Continu' },
    description: {
      en: 'Multi-phase product rollout or dedicated engineering partnership.',
      fr: 'Déploiement multi-phases ou accompagnement continu dédié.',
    },
    icon: (
      <svg className="anim-horizon h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 5l7 7-7 7M5 5l7 7-7 7" />
      </svg>
    ),
  },
];

const BUDGET_OPTIONS: OptionItem[] = [
  {
    value: '$5k – $15k',
    label: { en: '$5k – $15k', fr: '5 k$ – 15 k$' },
    badge: { en: 'Starter', fr: 'Essentiel' },
    description: {
      en: 'Targeted sprint, audit, or single-product UI refresh.',
      fr: 'Sprint ciblé, audit ou refonte UI complète d’un produit.',
    },
    icon: (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
        <line x1="6" y1="20" x2="6" y2="14" strokeLinecap="round" className="anim-bar-1" />
        <line x1="12" y1="20" x2="12" y2="16" strokeLinecap="round" className="opacity-35" />
        <line x1="18" y1="20" x2="18" y2="16" strokeLinecap="round" className="opacity-35" />
      </svg>
    ),
  },
  {
    value: '$15k – $40k',
    label: { en: '$15k – $40k', fr: '15 k$ – 40 k$' },
    badge: { en: 'Popular', fr: 'Populaire' },
    badgePopular: true,
    description: {
      en: 'Full-featured web app or complete multi-platform design system.',
      fr: 'Application web complète ou design system multi-plateformes.',
    },
    icon: (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
        <line x1="6" y1="20" x2="6" y2="14" strokeLinecap="round" className="anim-bar-1" />
        <line x1="12" y1="20" x2="12" y2="10" strokeLinecap="round" className="anim-bar-2" />
        <line x1="18" y1="20" x2="18" y2="16" strokeLinecap="round" className="opacity-35" />
      </svg>
    ),
  },
  {
    value: '$40k+',
    label: { en: '$40k+', fr: '40 k$+' },
    badge: { en: 'Scale', fr: 'Échelle' },
    description: {
      en: 'Complex custom architecture, integrations, and dedicated pod.',
      fr: 'Architecture sur mesure complexe, intégrations et suivi dédié.',
    },
    icon: (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
        <line x1="6" y1="20" x2="6" y2="14" strokeLinecap="round" className="anim-bar-1" />
        <line x1="12" y1="20" x2="12" y2="10" strokeLinecap="round" className="anim-bar-2" />
        <line x1="18" y1="20" x2="18" y2="6" strokeLinecap="round" className="anim-bar-3" />
      </svg>
    ),
  },
];

const STEP_LABELS: { short: Record<Locale, string>; full: Record<Locale, string> }[] = [
  { short: { en: '1. Scope', fr: '1. Périmètre' }, full: { en: 'Project Type', fr: 'Type de Projet' } },
  { short: { en: '2. Timeline', fr: '2. Délai' }, full: { en: 'Timeline', fr: 'Calendrier' } },
  { short: { en: '3. Budget', fr: '3. Budget' }, full: { en: 'Budget', fr: 'Budget' } },
  { short: { en: '4. Details', fr: '4. Détails' }, full: { en: 'Details', fr: 'Détails' } },
];

export function ProjectIntakeForm({ locale }: ProjectIntakeFormProps) {
  const [step, setStep] = useState(0); // 0..3 form steps, 4 confirmation
  const [highestStep, setHighestStep] = useState(0);
  const [animKey, setAnimKey] = useState(0);

  const [projectType, setProjectType] = useState('');
  const [timeline, setTimeline] = useState('');
  const [budget, setBudget] = useState('');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [refCode, setRefCode] = useState('REF-#0000');

  const isConfirmation = step === 4;
  const pct = isConfirmation ? 100 : Math.round(((step + 1) / 4) * 100);

  const handleCardSpotlight = (e: PointerEvent<HTMLLabelElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  const goToStep = (target: number) => {
    setError('');
    setStep(target);
    if (target > highestStep && target < 4) {
      setHighestStep(target);
    }
    setAnimKey((k) => k + 1);
  };

  const validateCurrentStep = () => {
    if (step === 0 && !projectType) {
      setError(
        locale === 'en'
          ? 'Please select a project type option to proceed.'
          : 'Veuillez sélectionner un type de projet pour continuer.'
      );
      return false;
    }
    if (step === 1 && !timeline) {
      setError(
        locale === 'en'
          ? 'Please select a target timeline option to proceed.'
          : 'Veuillez sélectionner un calendrier pour continuer.'
      );
      return false;
    }
    if (step === 2 && !budget) {
      setError(
        locale === 'en'
          ? 'Please select an estimated budget range to proceed.'
          : 'Veuillez sélectionner une fourchette budgétaire pour continuer.'
      );
      return false;
    }
    if (step === 3) {
      const trimmedName = fullName.trim();
      const trimmedEmail = email.trim();
      const trimmedNotes = notes.trim();
      if (trimmedName.length < 2) {
        setError(
          locale === 'en'
            ? 'Please enter your name (at least 2 characters).'
            : 'Veuillez saisir votre nom (au moins 2 caractères).'
        );
        return false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
        setError(
          locale === 'en'
            ? 'Please enter a valid work email address.'
            : 'Veuillez saisir une adresse e-mail valide.'
        );
        return false;
      }
      if (trimmedNotes.length < 10) {
        setError(
          locale === 'en'
            ? 'Please share a bit more detail on your project goals (at least 10 characters).'
            : 'Veuillez préciser vos objectifs (au moins 10 caractères).'
        );
        return false;
      }
    }
    setError('');
    return true;
  };

  const handleNext = () => {
    if (validateCurrentStep() && step < 3) {
      goToStep(step + 1);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validateCurrentStep()) return;
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setRefCode(`REF-#${randomCode}`);
    goToStep(4);
  };

  const handleReset = () => {
    setProjectType('');
    setTimeline('');
    setBudget('');
    setFullName('');
    setEmail('');
    setCompany('');
    setNotes('');
    setHighestStep(0);
    goToStep(0);
  };

  return (
    <div className="mt-14 overflow-hidden rounded-2xl border border-sky-400/20 bg-[#071124]/85 shadow-2xl shadow-black/60 backdrop-blur-xl">
      {/* Header & Progress Indicator */}
      <div className="border-b border-sky-400/15 bg-[#060e1f]/90 px-6 pb-6 pt-6 sm:px-9 sm:pt-8">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-sky-400">
            {isConfirmation
              ? locale === 'en'
                ? 'COMPLETED • BRIEF SUBMITTED'
                : 'TERMINÉ • DEMANDE ENVOYÉE'
              : `${locale === 'en' ? 'STEP' : 'ÉTAPE'} ${step + 1} ${locale === 'en' ? 'OF' : 'SUR'} 4 • ${STEP_LABELS[step].full[locale].toUpperCase()}`}
          </span>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-950/35 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              <span>{locale === 'en' ? 'Booking Projects' : 'Disponible'}</span>
            </span>
            <span className="font-mono text-xs text-slate-400">{pct}%</span>
          </div>
        </div>

        <h2 className="mb-5 font-editorial text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          {locale === 'en' ? 'Start a Project' : 'Démarrer un Projet'}
        </h2>

        {/* Step Breadcrumb Pills */}
        <nav aria-label="Form progress steps" className="mb-4 hidden grid-cols-4 gap-2 sm:grid">
          {STEP_LABELS.map((item, idx) => {
            const isCurrent = idx === step;
            const isUnlocked = idx <= highestStep && !isConfirmation;
            return (
              <button
                key={item.short.en}
                type="button"
                disabled={!isUnlocked}
                onClick={() => isUnlocked && goToStep(idx)}
                className={`rounded-lg px-3 py-2 text-left font-mono text-[11px] transition-all ${
                  isCurrent
                    ? 'cursor-pointer border border-sky-400 bg-[#0b1b36] font-semibold text-white shadow-[0_0_16px_rgba(56,189,248,0.18)]'
                    : isUnlocked
                    ? 'cursor-pointer border border-slate-700/80 bg-[#09152b] text-slate-300 hover:border-sky-400/50'
                    : 'cursor-not-allowed border border-transparent bg-[#060d1c]/60 text-slate-600'
                }`}
              >
                {item.short[locale]}
              </button>
            );
          })}
        </nav>

        {/* Smooth Progress Track */}
        <div
          className="h-1.5 w-full overflow-hidden rounded-full bg-[#0c1830]"
          role="progressbar"
          aria-valuemin={1}
          aria-valuemax={5}
          aria-valuenow={step + 1}
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-sky-400 to-cyan-300 transition-all duration-300 ease-out"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {/* Form Body */}
      <form onSubmit={handleSubmit} noValidate className="p-6 sm:p-9">
        {/* STEP 1: Project Scope */}
        {step === 0 && (
          <fieldset key={`step-0-${animKey}`} className="intake-step-enter">
            <legend className="mb-1.5 font-editorial text-2xl font-semibold text-white sm:text-3xl">
              {locale === 'en' ? 'What are we building together?' : 'Que construisons-nous ensemble ?'}
            </legend>
            <p className="mb-6 text-sm text-slate-400">
              {locale === 'en'
                ? 'Select the primary discipline that best matches your upcoming initiative.'
                : 'Sélectionnez le domaine principal correspondant à votre projet.'}
            </p>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
              {SCOPE_OPTIONS.map((opt, idx) => {
                const selected = projectType === opt.value;
                return (
                  <label
                    key={opt.value}
                    onPointerMove={handleCardSpotlight}
                    style={{ '--stagger': idx } as CSSProperties}
                    className={`intake-option-card group relative flex cursor-pointer select-none flex-col justify-between rounded-xl border p-5 ${
                      selected
                        ? 'is-selected border-sky-400 bg-sky-400/10 ring-1 ring-sky-400/70'
                        : 'border-slate-800 bg-[#0a162c] hover:border-sky-400/60'
                    }`}
                  >
                    <input
                      type="radio"
                      name="projectType"
                      value={opt.value}
                      checked={selected}
                      onChange={() => {
                        setProjectType(opt.value);
                        setError('');
                      }}
                      className="sr-only"
                    />
                    <div className="mb-3 flex items-start justify-between gap-3">
                      <div className="intake-icon-badge flex h-10 w-10 items-center justify-center overflow-hidden rounded-lg bg-sky-400/15 text-sky-300">
                        {opt.icon}
                      </div>
                      <span
                        className={`intake-radio-indicator flex h-5 w-5 items-center justify-center rounded-full border-2 ${
                          selected ? 'border-sky-400' : 'border-slate-700'
                        }`}
                      >
                        <span
                          className={`intake-radio-dot h-2.5 w-2.5 rounded-full bg-sky-400 ${
                            selected ? 'scale-100' : 'scale-0'
                          }`}
                        />
                      </span>
                    </div>
                    <div>
                      <span className="mb-1 block text-base font-semibold text-white">
                        {opt.label[locale]}
                      </span>
                      <span className="block text-xs leading-relaxed text-slate-400 sm:text-sm">
                        {opt.description[locale]}
                      </span>
                    </div>
                  </label>
                );
              })}
            </div>
          </fieldset>
        )}

        {/* STEP 2: Target Timeline */}
        {step === 1 && (
          <fieldset key={`step-1-${animKey}`} className="intake-step-enter">
            <legend className="mb-1.5 font-editorial text-2xl font-semibold text-white sm:text-3xl">
              {locale === 'en' ? 'What is your target timeline?' : 'Quel est votre délai cible ?'}
            </legend>
            <p className="mb-6 text-sm text-slate-400">
              {locale === 'en'
                ? 'Helps align engineering availability and milestone cadence.'
                : 'Permet d’aligner la disponibilité technique et les jalons de livraison.'}
            </p>

            <div className="grid grid-cols-1 gap-3.5">
              {TIMELINE_OPTIONS.map((opt, idx) => {
                const selected = timeline === opt.value;
                return (
                  <label
                    key={opt.value}
                    onPointerMove={handleCardSpotlight}
                    style={{ '--stagger': idx } as CSSProperties}
                    className={`intake-option-card group flex cursor-pointer select-none items-center justify-between gap-4 rounded-xl border p-5 ${
                      selected
                        ? 'is-selected border-sky-400 bg-sky-400/10 ring-1 ring-sky-400/70'
                        : 'border-slate-800 bg-[#0a162c] hover:border-sky-400/60'
                    }`}
                  >
                    <input
                      type="radio"
                      name="timeline"
                      value={opt.value}
                      checked={selected}
                      onChange={() => {
                        setTimeline(opt.value);
                        setError('');
                      }}
                      className="sr-only"
                    />
                    <div className="flex items-center gap-4">
                      <div className="intake-icon-badge flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-400/15 text-sky-300">
                        {opt.icon}
                      </div>
                      <div>
                        <span className="block text-base font-semibold text-white">
                          {opt.label[locale]}
                        </span>
                        <span className="block text-xs text-slate-400 sm:text-sm">
                          {opt.description[locale]}
                        </span>
                      </div>
                    </div>
                    <span
                      className={`intake-radio-indicator flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
                        selected ? 'border-sky-400' : 'border-slate-700'
                      }`}
                    >
                      <span
                        className={`intake-radio-dot h-2.5 w-2.5 rounded-full bg-sky-400 ${
                          selected ? 'scale-100' : 'scale-0'
                        }`}
                      />
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        )}

        {/* STEP 3: Budget Range */}
        {step === 2 && (
          <fieldset key={`step-2-${animKey}`} className="intake-step-enter">
            <legend className="mb-1.5 font-editorial text-2xl font-semibold text-white sm:text-3xl">
              {locale === 'en' ? 'Estimated budget range?' : 'Budget estimé ?'}
            </legend>
            <p className="mb-6 text-sm text-slate-400">
              {locale === 'en'
                ? 'Transparent ranges allow proposing the right architecture and design depth.'
                : 'Des fourchettes claires permettent d’adapter l’architecture et le design.'}
            </p>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3 sm:gap-4">
              {BUDGET_OPTIONS.map((opt, idx) => {
                const selected = budget === opt.value;
                return (
                  <label
                    key={opt.value}
                    onPointerMove={handleCardSpotlight}
                    style={{ '--stagger': idx } as CSSProperties}
                    className={`intake-option-card group flex cursor-pointer select-none flex-col justify-between rounded-xl border p-5 ${
                      selected
                        ? 'is-selected border-sky-400 bg-sky-400/10 ring-1 ring-sky-400/70'
                        : 'border-slate-800 bg-[#0a162c] hover:border-sky-400/60'
                    }`}
                  >
                    <input
                      type="radio"
                      name="budget"
                      value={opt.value}
                      checked={selected}
                      onChange={() => {
                        setBudget(opt.value);
                        setError('');
                      }}
                      className="sr-only"
                    />
                    <div className="mb-4 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="intake-icon-badge flex h-8 w-8 items-center justify-center rounded-lg bg-sky-400/15 text-sky-300">
                          {opt.icon}
                        </div>
                        {opt.badge && (
                          <span
                            className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${
                              opt.badgePopular
                                ? 'border-sky-400/40 bg-sky-400/20 text-sky-200'
                                : 'border-slate-700 bg-[#060e1e] text-slate-400'
                            }`}
                          >
                            {opt.badge[locale]}
                          </span>
                        )}
                      </div>
                      <span
                        className={`intake-radio-indicator flex h-5 w-5 items-center justify-center rounded-full border-2 ${
                          selected ? 'border-sky-400' : 'border-slate-700'
                        }`}
                      >
                        <span
                          className={`intake-radio-dot h-2.5 w-2.5 rounded-full bg-sky-400 ${
                            selected ? 'scale-100' : 'scale-0'
                          }`}
                        />
                      </span>
                    </div>
                    <div>
                      <span className="mb-1.5 block text-xl font-bold text-white">
                        {opt.label[locale]}
                      </span>
                      <span className="block text-xs leading-relaxed text-slate-400">
                        {opt.description[locale]}
                      </span>
                    </div>
                  </label>
                );
              })}
            </div>
          </fieldset>
        )}

        {/* STEP 4: Contact & Project Details */}
        {step === 3 && (
          <fieldset key={`step-3-${animKey}`} className="intake-step-enter">
            <legend className="mb-1.5 font-editorial text-2xl font-semibold text-white sm:text-3xl">
              {locale === 'en'
                ? 'Share your contact & project details'
                : 'Vos coordonnées et objectifs'}
            </legend>
            <p className="mb-6 text-sm text-slate-400">
              {locale === 'en'
                ? 'We will review your brief and respond within one business day.'
                : 'Votre demande sera étudiée avec réponse sous 24 heures ouvrées.'}
            </p>

            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="intake-full-name"
                    className="mb-1.5 block font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400"
                  >
                    {locale === 'en' ? 'Your Name' : 'Votre Nom'} <span className="text-sky-400">*</span>
                  </label>
                  <input
                    id="intake-full-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="Alex Morgan"
                    className="w-full rounded-xl border border-slate-800 bg-[#050b17] px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="intake-email"
                    className="mb-1.5 block font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400"
                  >
                    {locale === 'en' ? 'Work Email' : 'E-mail Professionnel'}{' '}
                    <span className="text-sky-400">*</span>
                  </label>
                  <input
                    id="intake-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="alex@company.com"
                    className="w-full rounded-xl border border-slate-800 bg-[#050b17] px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/20"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="intake-company"
                  className="mb-1.5 block font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400"
                >
                  {locale === 'en' ? 'Company / Organization' : 'Entreprise / Organisation'}{' '}
                  <span className="font-normal text-slate-500">
                    ({locale === 'en' ? 'Optional' : 'Optionnel'})
                  </span>
                </label>
                <input
                  id="intake-company"
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Acme Labs"
                  className="w-full rounded-xl border border-slate-800 bg-[#050b17] px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/20"
                />
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label
                    htmlFor="intake-notes"
                    className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400"
                  >
                    {locale === 'en'
                      ? 'Project Goals & Key Requirements'
                      : 'Objectifs & Besoins Clés'}{' '}
                    <span className="text-sky-400">*</span>
                  </label>
                  <span className="font-mono text-xs text-slate-400">{notes.length} / 500</span>
                </div>
                <textarea
                  id="intake-notes"
                  rows={4}
                  maxLength={500}
                  value={notes}
                  onChange={(e) => {
                    setNotes(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder={
                    locale === 'en'
                      ? 'Describe your product vision, target users, or links to existing specs...'
                      : 'Décrivez votre vision produit, vos utilisateurs cibles ou vos spécifications...'
                  }
                  className="w-full resize-y rounded-xl border border-slate-800 bg-[#050b17] px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/20"
                />
              </div>
            </div>
          </fieldset>
        )}

        {/* STEP 5: Confirmation Summary */}
        {isConfirmation && (
          <section aria-live="polite">
            <div className="mb-6 flex flex-col items-center text-center">
              <div className="confirm-badge-pop mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-400/35 bg-emerald-500/15 text-emerald-300 shadow-lg shadow-emerald-500/15">
                <Check className="h-7 w-7" />
              </div>
              <h3 className="mb-2 font-editorial text-2xl font-semibold text-white sm:text-3xl">
                {locale === 'en' ? 'Project Brief Received' : 'Demande de Projet Enregistrée'}
              </h3>
              <p className="max-w-md text-sm text-slate-300">
                {locale === 'en'
                  ? 'Thank you! Your mission brief has been logged locally on the Bridge and is ready for review.'
                  : 'Merci ! Votre dossier a été enregistré localement sur la Passerelle.'}
              </p>
            </div>

            <div className="mb-6 overflow-hidden rounded-xl border border-slate-800 bg-[#0a162c]">
              <div className="flex items-center justify-between border-b border-slate-800 bg-[#050c19] px-5 py-3.5">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  {locale === 'en' ? 'Submission Summary' : 'Récapitulatif'}
                </span>
                <span className="rounded-md border border-sky-400/30 bg-sky-400/15 px-2.5 py-0.5 font-mono text-xs text-sky-300">
                  {refCode}
                </span>
              </div>
              <dl className="divide-y divide-slate-800/80 text-sm">
                {[
                  [locale === 'en' ? 'Project Scope' : 'Périmètre', projectType],
                  [locale === 'en' ? 'Target Timeline' : 'Délai Cible', timeline],
                  [locale === 'en' ? 'Budget Range' : 'Budget Estimé', budget],
                  [locale === 'en' ? 'Contact Name' : 'Contact', fullName],
                  [locale === 'en' ? 'Work Email' : 'E-mail', email],
                  [locale === 'en' ? 'Organization' : 'Entreprise', company.trim() || '—'],
                  [locale === 'en' ? 'Project Brief' : 'Objectifs', notes],
                ].map(([label, val]) => (
                  <div
                    key={label}
                    className="flex flex-col gap-1 px-5 py-3.5 sm:flex-row sm:justify-between sm:gap-6"
                  >
                    <dt className="shrink-0 font-medium text-slate-400">{label}</dt>
                    <dd className="break-words font-semibold text-white sm:text-right">{val}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="flex justify-center">
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-sky-400/40 bg-sky-400/15 px-6 py-3 font-mono text-xs font-semibold tracking-[0.18em] text-sky-200 transition hover:bg-sky-400 hover:text-slate-950"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>{locale === 'en' ? 'START ANOTHER INQUIRY' : 'NOUVELLE DEMANDE'}</span>
              </button>
            </div>
          </section>
        )}

        {/* Inline Validation Error Banner */}
        {error && (
          <div
            role="alert"
            className="mt-5 flex items-center gap-2.5 rounded-xl border border-red-400/35 bg-red-500/10 p-3.5 text-xs text-red-200 sm:text-sm"
          >
            <AlertCircle className="h-4 w-4 shrink-0 text-red-400" />
            <span>{error}</span>
          </div>
        )}

        {/* Step Navigation Footer */}
        {!isConfirmation && (
          <div className="mt-8 flex items-center justify-between gap-3 border-t border-sky-400/15 pt-6">
            <button
              type="button"
              disabled={step === 0}
              onClick={() => goToStep(step - 1)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-700 bg-[#0a162c] px-5 py-2.5 font-mono text-xs font-medium tracking-wider text-slate-200 transition hover:border-sky-400/50 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>{locale === 'en' ? 'BACK' : 'RETOUR'}</span>
            </button>

            {step < 3 ? (
              <button
                type="button"
                onClick={handleNext}
                className="ml-auto inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-sky-400/50 bg-sky-400 px-6 py-2.5 font-mono text-xs font-semibold tracking-[0.18em] text-slate-950 shadow-[0_0_24px_rgba(56,189,248,0.28)] transition hover:bg-sky-300"
              >
                <span>{locale === 'en' ? 'CONTINUE' : 'CONTINUER'}</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="submit"
                className="ml-auto inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-sky-400/50 bg-sky-400 px-6 py-2.5 font-mono text-xs font-semibold tracking-[0.18em] text-slate-950 shadow-[0_0_24px_rgba(56,189,248,0.28)] transition hover:bg-sky-300"
              >
                <span>{locale === 'en' ? 'SUBMIT PROJECT BRIEF' : 'ENVOYER LE DOSSIER'}</span>
                <Check className="h-4 w-4" />
              </button>
            )}
          </div>
        )}
      </form>
    </div>
  );
}
