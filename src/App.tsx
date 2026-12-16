import { useEffect, useState } from 'react';
import { BridgeDeck } from './components/BridgeDeck';
import { CommandPalette } from './components/CommandPalette';
import { EngineeringDeck } from './components/EngineeringDeck';
import { EthiopianWaveBackdrop } from './components/EthiopianWaveBackdrop';
import { HolodeckDeck } from './components/HolodeckDeck';
import { LegalModal } from './components/LegalModal';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { QuartersDeck } from './components/QuartersDeck';
import { ShuttlebayDeck } from './components/ShuttlebayDeck';
import { StarfieldCanvas } from './components/StarfieldCanvas';
import { StarshipHub } from './components/StarshipHub';
import { TopHudBar } from './components/TopHudBar';
import { WarpOverlay } from './components/WarpOverlay';
import type { DeckView, EngineeringProject, Locale } from './data/starshipData';
import { playWarpTransition } from './utils/soundFx';

export default function App() {
  const [activeDeck, setActiveDeck] = useState<DeckView>('hub');
  const [warpTarget, setWarpTarget] = useState<DeckView | null>(null);
  const [locale, setLocale] = useState<Locale>('en');
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [highContrast, setHighContrast] = useState(false);
  const [selectedProject, setSelectedProject] = useState<EngineeringProject | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [legalOpen, setLegalOpen] = useState(false);
  const [flagActive, setFlagActive] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFlagActive(false);
    }, 10000);
    return () => clearTimeout(timer);
  }, []);

  const navigateWithWarp = (target: DeckView, skipOverlay = false) => {
    if (target === activeDeck) return;
    if (skipOverlay) {
      setActiveDeck(target);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      return;
    }

    playWarpTransition(soundEnabled);
    setWarpTarget(target);

    const delay = target === 'holodeck' ? 680 : 280;
    const clearDelay = target === 'holodeck' ? 920 : 520;

    setTimeout(() => {
      setActiveDeck(target);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }, delay);

    setTimeout(() => {
      setWarpTarget(null);
    }, clearDelay);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setPaletteOpen(false);
        setSelectedProject(null);
        setLegalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div
      className={`relative min-h-screen bg-[#02050d] text-slate-100 ${
        highContrast ? 'brightness-110 contrast-105' : ''
      }`}
    >
      {/* Animated waving Ethiopian flag curves + subtle edge tricolor rail */}
      <EthiopianWaveBackdrop subtle={activeDeck !== 'hub'} />
      {activeDeck !== 'hub' && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed left-0 top-0 bottom-0 z-30 w-[3px] tricolor-rail opacity-80"
        />
      )}

      {/* Waving Ethiopian flag fades out smoothly after 10s to original stars */}
      <EthiopianWaveBackdrop active={flagActive} subtle={activeDeck !== 'hub'} />
      {activeDeck !== 'hub' && (
        <div
          aria-hidden="true"
          className={`pointer-events-none fixed left-0 top-0 bottom-0 z-30 w-[3px] tricolor-rail transition-opacity duration-1000 ${
            flagActive ? 'opacity-80' : 'opacity-0'
          }`}
        />
      )}

      <StarfieldCanvas
        warpActive={warpTarget !== null}
        horizontalStreaks={activeDeck === 'hub'}
        flagActive={flagActive}
      />

      <TopHudBar
        activeDeck={activeDeck}
        locale={locale}
        soundEnabled={soundEnabled}
        highContrast={highContrast}
        onBackToShip={() => navigateWithWarp('hub')}
        onSelectDeck={navigateWithWarp}
        onToggleLocale={() => setLocale((prev) => (prev === 'en' ? 'fr' : 'en'))}
        onToggleSound={() => setSoundEnabled((prev) => !prev)}
        onToggleContrast={() => setHighContrast((prev) => !prev)}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <main className="relative z-10">
        {activeDeck === 'hub' && (
          <StarshipHub
            locale={locale}
            soundEnabled={soundEnabled}
            flagActive={flagActive}
            onSelectDeck={navigateWithWarp}
            onOpenLegal={() => setLegalOpen(true)}
          />
        )}
        {activeDeck === 'engineering' && (
          <EngineeringDeck
            locale={locale}
            onSelectDeck={navigateWithWarp}
            onOpenProjectDetail={setSelectedProject}
          />
        )}
        {activeDeck === 'shuttlebay' && (
          <ShuttlebayDeck
            locale={locale}
            onSelectDeck={navigateWithWarp}
            onOpenProjectDetail={setSelectedProject}
          />
        )}
        {activeDeck === 'quarters' && <QuartersDeck locale={locale} />}
        {activeDeck === 'bridge' && <BridgeDeck locale={locale} />}
        {activeDeck === 'holodeck' && (
          <HolodeckDeck locale={locale} soundEnabled={soundEnabled} />
        )}
      </main>

      <WarpOverlay targetDeck={warpTarget} />

      <ProjectDetailModal
        project={selectedProject}
        locale={locale}
        onClose={() => setSelectedProject(null)}
      />

      <CommandPalette
        open={paletteOpen}
        locale={locale}
        onClose={() => setPaletteOpen(false)}
        onSelectDeck={navigateWithWarp}
        onOpenProject={setSelectedProject}
        onToggleLocale={() => setLocale((prev) => (prev === 'en' ? 'fr' : 'en'))}
      />

      <LegalModal open={legalOpen} locale={locale} onClose={() => setLegalOpen(false)} />
    </div>
  );
}
