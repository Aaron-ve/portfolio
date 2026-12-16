import { ArrowLeft, Command, Globe, Menu, SunMoon, Volume2, VolumeX } from 'lucide-react';
import { SHIP_NODES, type DeckView, type Locale } from '../data/starshipData';
import { CrystalSEmblem } from './StarshipHub';

interface TopHudBarProps {
  activeDeck: DeckView;
  locale: Locale;
  soundEnabled: boolean;
  highContrast: boolean;
  onBackToShip: () => void;
  onSelectDeck: (deck: DeckView) => void;
  onToggleLocale: () => void;
  onToggleSound: () => void;
  onToggleContrast: () => void;
  onOpenPalette: () => void;
}

export function TopHudBar({
  activeDeck,
  locale,
  soundEnabled,
  highContrast,
  onBackToShip,
  onSelectDeck,
  onToggleLocale,
  onToggleSound,
  onToggleContrast,
  onOpenPalette,
}: TopHudBarProps) {
  const isHub = activeDeck === 'hub';

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 px-4 py-3.5 sm:px-6">
      <div className="relative flex items-center justify-between gap-2">
        {/* Left: Minimal back arrow on interior decks */}
        <div className="pointer-events-auto flex items-center">
          {!isHub && (
            <button
              type="button"
              onClick={onBackToShip}
              className="group inline-flex items-center gap-1.5 rounded-full border border-sky-400/25 bg-[#060d1d]/80 px-3 py-1.5 text-xs font-medium text-slate-200 backdrop-blur-xl transition hover:border-sky-400/70 hover:text-white"
              title={locale === 'en' ? 'Return to Ethiopian Full Stack Developer' : 'Retour au vaisseau'}
            >
              <ArrowLeft className="h-3.5 w-3.5 text-sky-400 transition-transform group-hover:-translate-x-0.5" />
              <span className="hidden font-mono text-[10px] tracking-wider sm:inline">
                ETHIOPIAN FULL STACK DEVELOPER
              </span>
            </button>
          )}
        </div>

        {/* Center: Iconic Floating Crystal "S" Emblem on interior decks matching video 00:23–01:05 */}
        {!isHub && (
          <button
            type="button"
            onClick={onBackToShip}
            aria-label="Return to Ethiopian Full Stack Developer"
            className="pointer-events-auto absolute left-1/2 top-0 -translate-x-1/2 transition hover:scale-110"
            title={locale === 'en' ? 'Return to Starship Hub' : 'Retour au vaisseau'}
          >
            <CrystalSEmblem className="h-8 w-8 drop-shadow-[0_0_16px_rgba(56,189,248,0.9)]" />
          </button>
        )}

        {/* Right: Minimal Icons matching video top-right */}
        <div className="pointer-events-auto flex items-center gap-1.5 px-1 py-1 text-slate-300">
          <button
            type="button"
            onClick={onToggleContrast}
            title={highContrast ? 'Standard Lighting' : 'Tactical Lighting'}
            className="flex h-7 w-7 items-center justify-center rounded-full transition hover:bg-slate-800/70 hover:text-amber-300"
          >
            <SunMoon className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={onToggleLocale}
            title="Switch Language (EN / FR)"
            className="inline-flex h-7 items-center gap-1 rounded-full px-1.5 font-mono text-[11px] font-semibold text-slate-200 transition hover:bg-slate-800/70 hover:text-sky-300"
          >
            <Globe className="h-3.5 w-3.5 text-sky-400" />
            <span>{locale.toUpperCase()}</span>
          </button>

          <button
            type="button"
            onClick={onToggleSound}
            title={soundEnabled ? 'Mute Ship Audio' : 'Enable Ship Audio'}
            className="flex h-7 w-7 items-center justify-center rounded-full transition hover:bg-slate-800/70 hover:text-sky-300"
          >
            {soundEnabled ? (
              <Volume2 className="h-3.5 w-3.5 text-sky-400" />
            ) : (
              <VolumeX className="h-3.5 w-3.5 text-slate-400" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenPalette}
            title="Command Deck (⌘K)"
            className="flex h-7 w-7 items-center justify-center rounded-full transition hover:bg-slate-800/70 hover:text-white sm:w-auto sm:gap-1 sm:px-2"
          >
            <Menu className="h-4 w-4 sm:hidden" />
            <Command className="hidden h-3 w-3 text-sky-400 sm:inline" />
            <span className="hidden font-mono text-[10px] sm:inline">⌘K</span>
          </button>
        </div>
      </div>

      {/* Subtle mobile/tablet deck quick-switcher pill strip */}
      {!isHub && (
        <div className="pointer-events-auto mt-3 flex justify-start gap-1.5 overflow-x-auto pb-1 sm:justify-center lg:hidden">
          {SHIP_NODES.map((node) => {
            const active = activeDeck === node.id;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => onSelectDeck(node.id)}
                className={`shrink-0 rounded-full border px-3 py-1 font-mono text-[10px] tracking-wider backdrop-blur-md transition ${
                  active
                    ? 'border-sky-300 bg-sky-400 font-semibold text-slate-950'
                    : 'border-slate-800 bg-[#060d1d]/85 text-slate-300'
                }`}
              >
                {node.hoverLabel[locale]}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
}
