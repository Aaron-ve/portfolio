import { ArrowRight, Compass, Globe, Rocket, Search, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  ENGINEERING_PROJECTS,
  SHIP_NODES,
  type DeckView,
  type EngineeringProject,
  type Locale,
} from '../data/starshipData';

interface CommandPaletteProps {
  open: boolean;
  locale: Locale;
  onClose: () => void;
  onSelectDeck: (deck: DeckView) => void;
  onOpenProject: (project: EngineeringProject) => void;
  onToggleLocale: () => void;
}

export function CommandPalette({
  open,
  locale,
  onClose,
  onSelectDeck,
  onOpenProject,
  onToggleLocale,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) setQuery('');
  }, [open]);

  if (!open) return null;

  const q = query.trim().toLowerCase();

  const matchingDecks = SHIP_NODES.filter(
    (n) =>
      n.deckLabel[locale].toLowerCase().includes(q) ||
      n.hoverLabel[locale].toLowerCase().includes(q) ||
      n.subtitle[locale].toLowerCase().includes(q) ||
      !q
  );

  const matchingProjects = ENGINEERING_PROJECTS.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.stack.some((s) => s.toLowerCase().includes(q)) ||
      !q
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 p-4 pt-20 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="hud-glass w-full max-w-xl overflow-hidden rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-slate-800 px-4 py-3">
          <Search className="h-4 w-4 text-sky-400" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              locale === 'en'
                ? 'Jump to deck (Bridge, Shuttlebay, Holodeck...) or project...'
                : 'Aller vers un pont ou un projet...'
            }
            className="flex-1 bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-96 space-y-4 overflow-y-auto p-4">
          <button
            type="button"
            onClick={() => {
              onSelectDeck('hub');
              onClose();
            }}
            className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm text-slate-200 hover:bg-slate-800/80"
          >
            <span className="flex items-center gap-2.5">
              <Rocket className="h-4 w-4 text-sky-400" />
              <span className="font-semibold">ETHIOPIAN FULL STACK DEVELOPER</span>
              <span className="font-mono text-xs text-slate-400">Main Starship Hub</span>
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-slate-500" />
          </button>

          {matchingDecks.length > 0 && (
            <div>
              <p className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                {locale === 'en' ? 'Ship Decks' : 'Ponts du Vaisseau'}
              </p>
              <div className="space-y-1">
                {matchingDecks.map((node) => (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => {
                      onSelectDeck(node.id);
                      onClose();
                    }}
                    className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm text-slate-200 hover:bg-slate-800/80"
                  >
                    <span className="flex items-center gap-2.5">
                      <Compass className="h-4 w-4 text-sky-400" />
                      <span className="font-medium">{node.deckLabel[locale]}</span>
                      <span className="font-mono text-xs text-sky-300">
                        {node.hoverLabel[locale]}
                      </span>
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-slate-500" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {matchingProjects.length > 0 && (
            <div>
              <p className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                {locale === 'en' ? 'Engineering Builds' : 'Projets'}
              </p>
              <div className="space-y-1">
                {matchingProjects.map((project) => (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => {
                      onSelectDeck('engineering');
                      onOpenProject(project);
                      onClose();
                    }}
                    className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm text-slate-200 hover:bg-slate-800/80"
                  >
                    <span>
                      <span className="font-semibold text-white">{project.name}</span>
                      <span className="ml-2 font-mono text-xs text-slate-400">
                        {project.platform}
                      </span>
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-slate-500" />
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="border-t border-slate-800 pt-3">
            <button
              type="button"
              onClick={() => {
                onToggleLocale();
                onClose();
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 font-mono text-xs text-slate-200 hover:border-sky-400/50"
            >
              <Globe className="h-3.5 w-3.5 text-sky-400" />
              <span>Switch to {locale === 'en' ? 'FR' : 'EN'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
