import { Command, Globe, Menu, Radio, Rocket, ShieldAlert, Sparkles, X } from 'lucide-react';
import { useState } from 'react';
import { SHIP_META, UI_COPY, type DeckId, type Locale, type ShipMode } from '../data/portfolioData';

interface NavbarProps {
  locale: Locale;
  onToggleLocale: () => void;
  shipMode: ShipMode;
  onChangeMode: (mode: ShipMode) => void;
  activeDeck: DeckId;
  onNavigate: (deck: DeckId) => void;
  onOpenPalette: () => void;
}

const DECK_ORDER: DeckId[] = ['bridge', 'hangar', 'holodeck', 'quarters', 'comms'];

export function Navbar({
  locale,
  onToggleLocale,
  shipMode,
  onChangeMode,
  activeDeck,
  onNavigate,
  onOpenPalette,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const copy = UI_COPY[locale];

  const cycleMode = () => {
    const order: ShipMode[] = ['standard', 'warp', 'tactical'];
    const next = order[(order.indexOf(shipMode) + 1) % order.length];
    onChangeMode(next);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#05070d]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => onNavigate('bridge')}
          className="group flex items-center gap-3 text-left"
        >
          <div className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900/90 transition-colors group-hover:border-sky-400/60">
            <Rocket className="h-4 w-4 accent-text" />
            <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-[#05070d]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display text-sm font-bold tracking-wider text-white">
                {SHIP_META.vessel}
              </span>
              <span className="hidden rounded border border-slate-700/80 bg-slate-900/80 px-1.5 py-0.5 font-mono text-[10px] text-slate-400 sm:inline-block">
                {SHIP_META.registry}
              </span>
            </div>
            <p className="font-mono text-[11px] text-slate-400">
              {SHIP_META.handle} • {copy.navSub[activeDeck]}
            </p>
          </div>
        </button>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {DECK_ORDER.map((deck, idx) => {
            const active = activeDeck === deck;
            return (
              <button
                key={deck}
                type="button"
                onClick={() => onNavigate(deck)}
                className={`group flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                  active
                    ? 'accent-bg-soft accent-text border accent-border'
                    : 'border border-transparent text-slate-400 hover:bg-slate-800/60 hover:text-slate-100'
                }`}
              >
                <span className="font-mono text-[10px] opacity-60">0{idx + 1}</span>
                <span>{copy.nav[deck]}</span>
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={cycleMode}
            title="Cycle Ship Mode"
            className="hidden items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/80 px-2.5 py-1.5 font-mono text-[11px] text-slate-300 transition hover:border-slate-600 hover:text-white sm:inline-flex"
          >
            {shipMode === 'tactical' ? (
              <ShieldAlert className="h-3.5 w-3.5 text-rose-400" />
            ) : shipMode === 'warp' ? (
              <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
            ) : (
              <Radio className="h-3.5 w-3.5 text-sky-400" />
            )}
            <span>{copy.modeLabels[shipMode]}</span>
          </button>

          <button
            type="button"
            onClick={onToggleLocale}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/80 px-2.5 py-1.5 font-mono text-[11px] font-medium text-slate-200 transition hover:border-slate-600"
            aria-label="Switch language"
          >
            <Globe className="h-3.5 w-3.5 accent-text" />
            <span>{locale.toUpperCase()}</span>
          </button>

          <button
            type="button"
            onClick={onOpenPalette}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/90 px-2.5 py-1.5 font-mono text-[11px] text-slate-300 transition hover:border-sky-400/50 hover:text-white"
          >
            <Command className="h-3.5 w-3.5 accent-text" />
            <span className="hidden md:inline">{copy.commandHint}</span>
            <kbd className="hidden rounded bg-slate-800 px-1 py-0.5 text-[10px] text-slate-400 sm:inline">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg border border-slate-800 bg-slate-900/80 p-2 text-slate-300 lg:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-800/80 bg-[#070b15]/95 px-4 py-3 lg:hidden">
          <div className="grid grid-cols-2 gap-2">
            {DECK_ORDER.map((deck, idx) => (
              <button
                key={deck}
                type="button"
                onClick={() => {
                  onNavigate(deck);
                  setMobileOpen(false);
                }}
                className={`flex items-center justify-between rounded-lg border px-3 py-2 text-left text-xs font-medium ${
                  activeDeck === deck
                    ? 'accent-bg-soft accent-text accent-border'
                    : 'border-slate-800 bg-slate-900/60 text-slate-300'
                }`}
              >
                <span>{copy.nav[deck]}</span>
                <span className="font-mono text-[10px] opacity-60">0{idx + 1}</span>
              </button>
            ))}
          </div>
          <div className="mt-2 flex items-center justify-between gap-2 pt-2">
            <button
              type="button"
              onClick={cycleMode}
              className="flex-1 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-2 font-mono text-xs text-slate-300"
            >
              Mode: {copy.modeLabels[shipMode]}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
