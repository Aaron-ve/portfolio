import type { ShipNode } from '../data/starshipData';

interface PortalLensProps {
  id: ShipNode['id'];
}

export function PortalLens({ id }: PortalLensProps) {
  if (id === 'shuttlebay') {
    return (
      <img
        src="/images/portal-shuttlebay.jpg"
        alt="Shuttlebay interior"
        className="h-full w-full scale-110 object-cover"
        draggable={false}
      />
    );
  }

  if (id === 'quarters') {
    return (
      <img
        src="/images/portal-quarters.jpg"
        alt="Captain's Quarters interior"
        className="h-full w-full scale-110 object-cover"
        draggable={false}
      />
    );
  }

  if (id === 'holodeck') {
    return (
      <img
        src="/images/holodeck-chamber.jpg"
        alt="Holodeck interior"
        className="h-full w-full scale-125 object-cover"
        draggable={false}
      />
    );
  }

  if (id === 'bridge') {
    // Rich architectural Starfleet Bridge interior SVG matching Image 1 & 4
    return (
      <svg viewBox="0 0 120 120" className="h-full w-full bg-[#030b1a]">
        <defs>
          <radialGradient id="bridgeGlow" cx="50%" cy="42%" r="55%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.65" />
            <stop offset="55%" stopColor="#0c4a6e" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#020617" stopOpacity="1" />
          </radialGradient>
        </defs>
        <rect width="120" height="120" fill="url(#bridgeGlow)" />
        {/* Curved overhead ribs */}
        <path d="M10 38 Q60 12 110 38" fill="none" stroke="#1e3a5f" strokeWidth="4" />
        <path d="M18 46 Q60 24 102 46" fill="none" stroke="#38bdf8" strokeOpacity="0.45" strokeWidth="1.2" />
        {/* Main curved bridge viewscreen & tactical panels */}
        <path d="M22 36 Q60 26 98 36 L94 64 Q60 56 26 64 Z" fill="#061d38" stroke="#38bdf8" strokeWidth="1.4" />
        <circle cx="60" cy="49" r="9" fill="none" stroke="#22d3ee" strokeWidth="1" strokeOpacity="0.8" />
        <circle cx="60" cy="49" r="4.5" fill="#38bdf8" fillOpacity="0.35" />
        <path d="M32 48 h14 M74 48 h14 M34 54 h10 M76 54 h10" stroke="#7dd3fc" strokeWidth="1.2" strokeLinecap="round" />
        {/* Curved lower helm & ops consoles */}
        <path d="M16 82 Q60 66 104 82 L114 108 H6 Z" fill="#081428" stroke="#1d4ed8" strokeWidth="1.2" />
        <path d="M28 84 Q60 73 92 84" fill="none" stroke="#38bdf8" strokeWidth="2.2" strokeOpacity="0.8" />
        <path d="M38 92 Q60 85 82 92" fill="none" stroke="#f59e0b" strokeWidth="1.5" strokeOpacity="0.75" />
        {/* Captain chair silhouette */}
        <rect x="53" y="69" width="14" height="15" rx="3" fill="#0f172a" stroke="#38bdf8" strokeOpacity="0.6" />
      </svg>
    );
  }

  // Engineering Warp Core Reactor interior matching Image 1 & 4
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full bg-[#040717]">
      <defs>
        <radialGradient id="coreHalo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#67e8f9" stopOpacity="0.9" />
          <stop offset="35%" stopColor="#6366f1" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#020617" stopOpacity="1" />
        </radialGradient>
        <linearGradient id="plasmaBeam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="50%" stopColor="#e0f2fe" />
          <stop offset="100%" stopColor="#818cf8" />
        </linearGradient>
      </defs>
      <rect width="120" height="120" fill="url(#coreHalo)" />
      {/* Symmetrical catwalk decks */}
      <path d="M8 22 L46 34 M112 22 L74 34 M6 60 L45 60 M114 60 L75 60 M8 98 L46 86 M112 98 L74 86" stroke="#1e293b" strokeWidth="3.5" />
      <path d="M8 24 L46 35 M112 24 L74 35 M8 96 L46 85 M112 96 L74 85" stroke="#38bdf8" strokeOpacity="0.5" strokeWidth="1" />
      {/* Reactor housing frame */}
      <rect x="46" y="4" width="28" height="112" rx="4" fill="#070d24" stroke="#6366f1" strokeOpacity="0.7" strokeWidth="1.2" />
      {/* Glowing vertical warp plasma core */}
      <rect x="55" y="4" width="10" height="112" fill="url(#plasmaBeam)" />
      {/* Containment rings */}
      {[20, 36, 52, 68, 84, 100].map((y) => (
        <ellipse key={y} cx="60" cy={y} rx="14" ry="3.2" fill="none" stroke="#38bdf8" strokeWidth="1.4" />
      ))}
    </svg>
  );
}
