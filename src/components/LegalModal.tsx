import { Shield, X } from 'lucide-react';
import type { Locale } from '../data/starshipData';

interface LegalModalProps {
  open: boolean;
  locale: Locale;
  onClose: () => void;
}

export function LegalModal({ open, locale, onClose }: LegalModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="hud-glass w-full max-w-lg rounded-2xl p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Shield className="h-4 w-4 text-sky-400" />
            <h3 className="font-mono text-xs font-semibold tracking-widest text-white">
              {locale === 'en' ? 'LEGAL NOTICES' : 'MENTIONS LÉGALES'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 space-y-3 text-xs leading-relaxed text-slate-300">
          <p>
            <strong className="text-white">Ethiopian Full Stack Developer — Portfolio Redesign</strong>
          </p>
          <p>
            {locale === 'en'
              ? 'Publisher: AKLI Massinissa Sadek (Sadoukas) — Full Stack & Agentic Developer, Paris Region, France.'
              : 'Éditeur : AKLI Massinissa Sadek (Sadoukas) — Développeur Full Stack & Agentique, Région Parisienne, France.'}
          </p>
          <p className="text-slate-400">
            {locale === 'en'
              ? 'This local build is an interactive UI/UX redesign concept inspired by sadoukas.com/en. Contact form transmissions run locally in preview mode.'
              : 'Cette version locale est un concept de refonte UI/UX inspiré de sadoukas.com/en. Le formulaire fonctionne en aperçu local.'}
          </p>
        </div>
      </div>
    </div>
  );
}
