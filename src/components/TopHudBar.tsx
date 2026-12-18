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

        {/* Right: Touch-friendly Minimal Controls matching top-right */}
        <div className="pointer-events-auto flex items-center gap-1 px-1 py-0.5 text-slate-300 sm:gap-1.5">
          <button
            type="button"
            onClick={onToggleContrast}
            aria-pressed={highContrast}
            aria-label={highContrast ? 'Switch to standard lighting' : 'Switch to tactical lighting'}
            title={highContrast ? 'Standard Lighting' : 'Tactical Lighting'}
            className="flex h-9 w-9 touch-manipulation items-center justify-center rounded-full transition hover:bg-slate-800/70 hover:text-amber-300 sm:h-8 sm:w-8"
          >
            <SunMoon className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
          </button>

          <button
            type="button"
            onClick={onToggleLocale}
            aria-label={`Switch language, currently ${locale.toUpperCase()}`}
            title="Switch Language (EN / FR)"
            className="inline-flex h-9 touch-manipulation items-center gap-1 rounded-full px-2 font-mono text-[11px] font-semibold text-slate-200 transition hover:bg-slate-800/70 hover:text-sky-300 sm:h-8 sm:px-2"
          >
            <Globe className="h-4 w-4 text-sky-400 sm:h-3.5 sm:w-3.5" />
            <span>{locale.toUpperCase()}</span>
          </button>

          <button
            type="button"
            onClick={onToggleSound}
            aria-pressed={soundEnabled}
            aria-label={soundEnabled ? 'Mute ship audio' : 'Enable ship audio'}
            title={soundEnabled ? 'Mute Ship Audio' : 'Enable Ship Audio'}
            className="flex h-9 w-9 touch-manipulation items-center justify-center rounded-full transition hover:bg-slate-800/70 hover:text-sky-300 sm:h-8 sm:w-8"
          >
            {soundEnabled ? (
              <Volume2 className="h-4 w-4 text-sky-400 sm:h-3.5 sm:w-3.5" />
            ) : (
              <VolumeX className="h-4 w-4 text-slate-400 sm:h-3.5 sm:w-3.5" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open navigation menu"
            title="Command Deck (⌘K)"
            className="flex h-9 w-9 touch-manipulation items-center justify-center rounded-full transition hover:bg-slate-800/70 hover:text-white sm:h-8 sm:w-auto sm:gap-1 sm:px-2"
          >
            <Menu className="h-4 w-4 sm:hidden" />
            <Command className="hidden h-3 w-3 text-sky-400 sm:inline" />
            <span className="hidden font-mono text-[10px] sm:inline">⌘K</span>
          </button>
        </div>
      </div>

      {/* Subtle mobile/tablet deck quick-switcher pill strip */}
      {!isHub && (
        <nav
          aria-label="Mobile deck navigation"
          className="no-scrollbar pointer-events-auto mt-2.5 flex justify-start gap-2 overflow-x-auto pb-1 sm:justify-center lg:hidden"
        >
          {SHIP_NODES.map((node) => {
            const active = activeDeck === node.id;
            return (
              <button
                key={node.id}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => onSelectDeck(node.id)}
                className={`inline-flex min-h-[36px] shrink-0 touch-manipulation items-center rounded-full border px-3.5 py-1.5 font-mono text-[10px] tracking-wider backdrop-blur-md transition ${
                  active
                    ? 'border-sky-300 bg-sky-400 font-semibold text-slate-950'
                    : 'border-slate-800 bg-[#060d1d]/85 text-slate-300 hover:border-sky-400/50 hover:text-white'
                }`}
              >
                {node.hoverLabel[locale]}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}
