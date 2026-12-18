import { useCallback, useEffect, useState } from 'react';
import { BackgroundMusicPlayer } from './components/BackgroundMusicPlayer';
import { BridgeDeck } from './components/BridgeDeck';
import { CommandPalette } from './components/CommandPalette';
import { EngineeringDeck } from './components/EngineeringDeck';
import { FireworksOverlay } from './components/FireworksOverlay';
import { FlagIntroLoader } from './components/FlagIntroLoader';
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
  const [showIntro, setShowIntro] = useState(true);
  const [hubStreaksDone, setHubStreaksDone] = useState(false);

  const [activeDeck, setActiveDeck] = useState<DeckView>('hub');
  const [warpTarget, setWarpTarget] = useState<DeckView | null>(null);
  const [locale, setLocale] = useState<Locale>('en');
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [highContrast, setHighContrast] = useState(false);
  const [selectedProject, setSelectedProject] = useState<EngineeringProject | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [legalOpen, setLegalOpen] = useState(false);
  const [fireworksKey, setFireworksKey] = useState(0);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
    setHubStreaksDone(false);
  }, []);

  // On Starship Hub: finish the star-like light pass within 5s and immediately launch Green/Red/Yellow Fireworks
  useEffect(() => {
    if (showIntro || activeDeck !== 'hub') return undefined;
    setHubStreaksDone(false);
    const timer = window.setTimeout(() => {
      setHubStreaksDone(true);
      setFireworksKey((k) => k + 1);
    }, 5000);
    return () => clearTimeout(timer);
  }, [showIntro, activeDeck]);

  const navigateWithWarp = useCallback(
    (target: DeckView, skipOverlay = false, triggerFireworks = false) => {
      if (target === activeDeck) return;
      if (skipOverlay) {
        setActiveDeck(target);
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
        if (triggerFireworks) {
          setFireworksKey((k) => k + 1);
        }
        return;
      }

      playWarpTransition(soundEnabled);
      setWarpTarget(target);

      const delay = target === 'holodeck' ? 980 : 620;
      const clearDelay = target === 'holodeck' ? 1400 : 1120;

      setTimeout(() => {
        setActiveDeck(target);
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      }, delay);

      setTimeout(() => {
        setWarpTarget(null);
        if (target !== 'hub') {
          setFireworksKey((k) => k + 1);
        }
      }, clearDelay);
    },
    [activeDeck, soundEnabled]
  );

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
      className={`relative min-h-[100dvh] overflow-x-clip bg-[#02050d] text-slate-100 ${
        highContrast ? 'brightness-110 contrast-105' : ''
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:border focus:border-sky-400 focus:bg-[#050d1f] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-white"
      >
        {locale === 'en' ? 'Skip to main content' : 'Aller au contenu principal'}
      </a>
      {/* 5-Second Opening Waving Flag Loader (plays ONLY on initial portfolio load) */}
      {showIntro && <FlagIntroLoader locale={locale} onComplete={handleIntroComplete} />}

      {/* Starfield & Light Streaks (finishes within 5s on Hub, then fires Green/Red/Yellow Fireworks) */}
      {!showIntro && (
        <StarfieldCanvas
          warpActive={warpTarget !== null}
          horizontalStreaks={activeDeck === 'hub'}
          streaksSettled={activeDeck === 'hub' && hubStreaksDone}
          flagActive={false}
        />
      )}

      {!showIntro && (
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
      )}

      <main id="main-content" className="relative z-10 overflow-x-clip">
        {activeDeck === 'hub' && !showIntro && (
          <StarshipHub
            locale={locale}
            soundEnabled={soundEnabled}
            flagActive={false}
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

      <FireworksOverlay
        triggerKey={fireworksKey}
        soundEnabled={soundEnabled}
        active={!showIntro && warpTarget === null && (activeDeck !== 'hub' || hubStreaksDone)}
        loopBreakMs={2000}
        zClass={activeDeck === 'hub' ? 'z-[18]' : 'z-40'}
      />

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

      <BackgroundMusicPlayer soundEnabled={soundEnabled} locale={locale} visible={!showIntro} />
    </div>
  );
}
