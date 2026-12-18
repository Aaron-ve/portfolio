import { CheckCircle2, Layers, Move, Shield, Smartphone, Sparkles, X } from 'lucide-react';
import { useState } from 'react';
import type { EngineeringProject, Locale } from '../data/starshipData';
import { ThreeProjectCanvas } from './ThreeProjectCanvas';

interface ProjectDetailModalProps {
  project: EngineeringProject | null;
  locale: Locale;
  onClose: () => void;
}

export function ProjectDetailModal({ project, locale, onClose }: ProjectDetailModalProps) {
  const [optiscioMode, setOptiscioMode] = useState<'training' | 'rest'>('training');
  const [frugaceSplit, setFrugaceSplit] = useState(true);
  const [pawlitySurface, setPawlitySurface] = useState<'client' | 'partner' | 'admin' | 'web'>('client');

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="hud-glass max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-6 sm:p-8 animate-deck-enter"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <span className="font-mono text-xs tracking-wider text-sky-400">{project.code}</span>
            <h3 className="mt-1 font-editorial text-3xl font-semibold text-white">
              {project.name}
            </h3>
            <p className="mt-0.5 font-mono text-xs text-slate-400">{project.platform}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-700 bg-slate-900 p-2 text-slate-300 hover:text-white"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Live 3D Model Inspector inside Modal */}
        <div className="relative mt-4 h-56 overflow-hidden rounded-xl border border-slate-800 bg-[#030712]">
          <ThreeProjectCanvas projectId={project.id as 'optiscio' | 'frugace' | 'pawlity'} />
          <span className="pointer-events-none absolute bottom-2.5 left-3 inline-flex items-center gap-1 font-mono text-[10px] text-slate-400">
            <Move className="h-3 w-3 text-sky-400" />
            {locale === 'en' ? 'DRAG 3D OBJECT' : 'GLISSER EN 3D'}
          </span>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-slate-200">{project.description[locale]}</p>

        <div className="mt-5 rounded-xl border border-slate-800 bg-[#040915] p-4">
          {project.id === 'optiscio' && (
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-300">
                  <Smartphone className="h-3.5 w-3.5" />
                  Periodization Live Preview
                </span>
                <div className="flex gap-1 font-mono text-[10px]">
                  <button
                    type="button"
                    onClick={() => setOptiscioMode('training')}
                    className={`rounded px-2 py-1 ${
                      optiscioMode === 'training'
                        ? 'bg-emerald-400 font-bold text-slate-950'
                        : 'bg-slate-900 text-slate-400'
                    }`}
                  >
                    Training Day
                  </button>
                  <button
                    type="button"
                    onClick={() => setOptiscioMode('rest')}
                    className={`rounded px-2 py-1 ${
                      optiscioMode === 'rest'
                        ? 'bg-emerald-400 font-bold text-slate-950'
                        : 'bg-slate-900 text-slate-400'
                    }`}
                  >
                    Rest Day
                  </button>
                </div>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2 font-mono text-xs sm:grid-cols-4">
                <div className="rounded bg-slate-900 p-2.5 text-white">
                  {optiscioMode === 'training' ? '2,840 kcal' : '2,280 kcal'}
                </div>
                <div className="rounded bg-slate-900 p-2.5 text-emerald-300">P: 175g</div>
                <div className="rounded bg-slate-900 p-2.5 text-sky-300">
                  C: {optiscioMode === 'training' ? '340g' : '205g'}
                </div>
                <div className="rounded bg-slate-900 p-2.5 text-amber-300">F: 85g</div>
              </div>
            </div>
          )}

          {project.id === 'frugace' && (
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-amber-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  Basket Optimizer Preview
                </span>
                <button
                  type="button"
                  onClick={() => setFrugaceSplit((p) => !p)}
                  className="rounded bg-amber-400/20 px-2.5 py-1 font-mono text-[10px] text-amber-200"
                >
                  {frugaceSplit ? 'Mode: Multi-Store Combo' : 'Mode: Single Store'}
                </button>
              </div>
              <div className="mt-3 flex items-center justify-between font-mono text-sm">
                <span className="text-slate-300">
                  Total:{' '}
                  <strong className="text-white">{frugaceSplit ? '46.80 €' : '55.90 €'}</strong>
                </span>
                <span className="text-amber-300">
                  {frugaceSplit ? 'Saved 14.40 € (-23.5%)' : 'Saved 5.30 € (-8.6%)'}
                </span>
              </div>
            </div>
          )}

          {project.id === 'pawlity' && (
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-sky-300">
                  <Layers className="h-3.5 w-3.5" />
                  Unified 4-Surface Architecture
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[10px] text-emerald-400">
                  <Shield className="h-3 w-3" /> RLS Guarded
                </span>
              </div>
              <div className="mt-3 grid grid-cols-4 gap-1.5 font-mono text-[10px]">
                {(['client', 'partner', 'admin', 'web'] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setPawlitySurface(s)}
                    className={`rounded border py-1.5 uppercase ${
                      pawlitySurface === s
                        ? 'border-sky-400 bg-sky-400/15 text-sky-200'
                        : 'border-slate-800 bg-slate-900 text-slate-400'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <p className="mt-2.5 font-mono text-[11px] text-slate-300">
                Active surface: <span className="uppercase text-sky-300">{pawlitySurface}</span> →
                unified Postgres + Edge API
              </p>
            </div>
          )}
        </div>

        <ul className="mt-5 space-y-2 text-sm text-slate-300">
          {project.highlights[locale].map((h) => (
            <li key={h} className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              <span>{h}</span>
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-slate-800 bg-slate-900 px-2.5 py-1 font-mono text-xs text-slate-200"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
