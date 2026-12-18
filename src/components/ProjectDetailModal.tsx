import { CheckCircle2, GraduationCap, Heart, Layers, ShoppingBag, Sparkles, X } from 'lucide-react';
import { useState } from 'react';
import type { EngineeringProject, Locale } from '../data/starshipData';

interface ProjectDetailModalProps {
  project: EngineeringProject | null;
  locale: Locale;
  onClose: () => void;
}

export function ProjectDetailModal({ project, locale, onClose }: ProjectDetailModalProps) {
  const [internshipView, setInternshipView] = useState<'students' | 'supervisors'>('students');
  const [datingMode, setDatingMode] = useState<'ai' | 'explore'>('ai');
  const [schoolView, setSchoolView] = useState<'academics' | 'attendance'>('academics');
  const [shopTier, setShopTier] = useState<'storefront' | 'checkout'>('storefront');

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={project.name}
      onClick={onClose}
    >
      <div
        className="hud-glass max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-2xl p-5 sm:p-8 animate-deck-enter"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <span className="font-mono text-xs tracking-wider text-sky-400">{project.code}</span>
            <h3 className="mt-1 font-editorial text-3xl font-semibold text-white">
              {project.name}
            </h3>
            <p className="mt-0.5 font-mono text-xs text-slate-300">
              {project.tagline[locale]} · <span className="text-sky-300">{project.platform}</span>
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

        {/* High-res Project Preview Banner */}
        <div className="relative mt-4 aspect-[16/9] overflow-hidden rounded-xl border border-slate-800 bg-[#030712]">
          <img
            src={project.imageUrl}
            alt={`${project.name} preview`}
            className="h-full w-full object-cover object-top"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030712]/70 via-transparent to-transparent"
          />
          <span className="pointer-events-none absolute bottom-3 left-3 rounded-md border border-slate-700/80 bg-[#050a16]/85 px-2.5 py-1 font-mono text-[10px] tracking-wider text-sky-200 backdrop-blur-sm">
            {project.statusBadge}
          </span>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-slate-200">{project.description[locale]}</p>

        {/* Interactive Module Preview per Product */}
        <div className="mt-5 rounded-xl border border-slate-800 bg-[#040915] p-4">
          {project.id === 'wollega-internship' && (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-sky-300">
                  <GraduationCap className="h-3.5 w-3.5" />
                  Wollega Internship Portal
                </span>
                <div className="flex gap-1 font-mono text-[10px]">
                  <button
                    type="button"
                    onClick={() => setInternshipView('students')}
                    className={`min-h-[30px] touch-manipulation rounded px-2.5 py-1 ${
                      internshipView === 'students'
                        ? 'bg-sky-400 font-bold text-slate-950'
                        : 'bg-slate-900 text-slate-400'
                    }`}
                  >
                    Student View
                  </button>
                  <button
                    type="button"
                    onClick={() => setInternshipView('supervisors')}
                    className={`min-h-[30px] touch-manipulation rounded px-2.5 py-1 ${
                      internshipView === 'supervisors'
                        ? 'bg-sky-400 font-bold text-slate-950'
                        : 'bg-slate-900 text-slate-400'
                    }`}
                  >
                    Supervisor View
                  </button>
                </div>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2 font-mono text-xs sm:grid-cols-3">
                <div className="rounded bg-slate-900 p-2.5 text-white">
                  {internshipView === 'students' ? 'Weekly Logbooks' : 'Approval Queue'}
                </div>
                <div className="rounded bg-slate-900 p-2.5 text-sky-300">
                  {internshipView === 'students' ? 'Host Placement' : 'Company Rating'}
                </div>
                <div className="col-span-2 rounded bg-slate-900 p-2.5 text-emerald-300 sm:col-span-1">
                  {internshipView === 'students' ? 'Advisor Sign-off' : 'Final Transcript'}
                </div>
              </div>
            </div>
          )}

          {project.id === 'buna-dating' && (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-amber-300">
                  <Heart className="h-3.5 w-3.5" />
                  Buna AI Match Engine
                </span>
                <button
                  type="button"
                  onClick={() => setDatingMode((m) => (m === 'ai' ? 'explore' : 'ai'))}
                  className="min-h-[30px] touch-manipulation rounded bg-amber-400/20 px-2.5 py-1 font-mono text-[10px] text-amber-200"
                >
                  {datingMode === 'ai' ? 'Mode: AI Compatibility' : 'Mode: Social Feed'}
                </button>
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-xs sm:text-sm">
                <span className="text-slate-300">
                  Match Signal:{' '}
                  <strong className="text-white">
                    {datingMode === 'ai' ? '96% Interest Alignment' : 'Nearby Verified Profiles'}
                  </strong>
                </span>
                <span className="text-amber-300">
                  {datingMode === 'ai' ? 'Smart Icebreakers Ready' : 'Real-Time Chat Online'}
                </span>
              </div>
            </div>
          )}

          {project.id === 'school-management' && (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-300">
                  <Layers className="h-3.5 w-3.5" />
                  Academic Portal Modules
                </span>
                <div className="flex gap-1 font-mono text-[10px]">
                  <button
                    type="button"
                    onClick={() => setSchoolView('academics')}
                    className={`min-h-[30px] touch-manipulation rounded px-2.5 py-1 ${
                      schoolView === 'academics'
                        ? 'bg-emerald-400 font-bold text-slate-950'
                        : 'bg-slate-900 text-slate-400'
                    }`}
                  >
                    Gradebook
                  </button>
                  <button
                    type="button"
                    onClick={() => setSchoolView('attendance')}
                    className={`min-h-[30px] touch-manipulation rounded px-2.5 py-1 ${
                      schoolView === 'attendance'
                        ? 'bg-emerald-400 font-bold text-slate-950'
                        : 'bg-slate-900 text-slate-400'
                    }`}
                  >
                    Attendance
                  </button>
                </div>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2 font-mono text-xs sm:grid-cols-3">
                <div className="rounded bg-slate-900 p-2.5 text-white">
                  {schoolView === 'academics' ? 'GPA & Transcripts' : '97.4% Present'}
                </div>
                <div className="rounded bg-slate-900 p-2.5 text-emerald-300">
                  {schoolView === 'academics' ? 'Class Timetables' : 'Daily Roll Call'}
                </div>
                <div className="col-span-2 rounded bg-slate-900 p-2.5 text-sky-300 sm:col-span-1">
                  {schoolView === 'academics' ? 'Parent Portal' : 'Instant Alerts'}
                </div>
              </div>
            </div>
          )}

          {project.id === 'ecommerce-platform' && (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-sky-300">
                  <ShoppingBag className="h-3.5 w-3.5" />
                  Digital Commerce Architecture
                </span>
                <div className="flex gap-1 font-mono text-[10px]">
                  <button
                    type="button"
                    onClick={() => setShopTier('storefront')}
                    className={`min-h-[30px] touch-manipulation rounded px-2.5 py-1 ${
                      shopTier === 'storefront'
                        ? 'bg-sky-400 font-bold text-slate-950'
                        : 'bg-slate-900 text-slate-400'
                    }`}
                  >
                    Storefront
                  </button>
                  <button
                    type="button"
                    onClick={() => setShopTier('checkout')}
                    className={`min-h-[30px] touch-manipulation rounded px-2.5 py-1 ${
                      shopTier === 'checkout'
                        ? 'bg-sky-400 font-bold text-slate-950'
                        : 'bg-slate-900 text-slate-400'
                    }`}
                  >
                    Checkout & Ops
                  </button>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-xs sm:text-sm">
                <span className="text-slate-300">
                  Surface:{' '}
                  <strong className="text-white">
                    {shopTier === 'storefront'
                      ? 'Smart Filters & Multi-Variant Catalog'
                      : 'Express Cart, Coupons & Fulfillment'}
                  </strong>
                </span>
                <span className="inline-flex items-center gap-1 text-emerald-300">
                  <Sparkles className="h-3.5 w-3.5" /> Mobile-Ready
                </span>
              </div>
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
