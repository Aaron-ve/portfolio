import type { DeckView } from '../data/starshipData';

interface WarpOverlayProps {
  targetDeck: DeckView | null;
}

export function WarpOverlay({ targetDeck }: WarpOverlayProps) {
  if (!targetDeck) return null;

  if (targetDeck === 'holodeck') {
    return (
      <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden bg-[#02050d]">
        <img
          src="/images/holodeck-chamber.jpg"
          alt=""
          className="h-full w-full object-cover animate-holodeck-zoom"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.18)_0%,rgba(2,5,13,0.75)_72%)]"
        />
      </div>
    );
  }

  return (
    <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center bg-sky-950/30 backdrop-blur-sm animate-warp-streak">
      <div className="h-0.5 w-2/3 max-w-md bg-gradient-to-r from-transparent via-sky-300 to-transparent shadow-[0_0_24px_#38bdf8]" />
    </div>
  );
}
