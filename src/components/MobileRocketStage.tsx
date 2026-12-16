export function MobileRocketBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden bg-[#040915]">
      <svg
        viewBox="0 0 430 932"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#030712" />
            <stop offset="32%" stopColor="#0d172a" />
            <stop offset="56%" stopColor="#1d2438" />
            <stop offset="100%" stopColor="#050b16" />
          </linearGradient>
          <radialGradient id="nebulaWarm" cx="62%" cy="22%" r="42%">
            <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.34" />
            <stop offset="50%" stopColor="#7c2d12" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#040915" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="horizonGlow" cx="50%" cy="44%" r="55%">
            <stop offset="0%" stopColor="#bae6fd" stopOpacity="0.45" />
            <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#040915" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="hullMetal" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#475569" />
            <stop offset="28%" stopColor="#cbd5e1" />
            <stop offset="50%" stopColor="#f1f5f9" />
            <stop offset="72%" stopColor="#94a3b8" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>
          <linearGradient id="finMetal" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="50%" stopColor="#64748b" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
          <linearGradient id="cyanNeon" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#67e8f9" />
            <stop offset="50%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#0284c7" />
          </linearGradient>
        </defs>

        {/* Deep space + nebula + planetary horizon */}
        <rect width="430" height="932" fill="url(#skyGrad)" />
        <rect width="430" height="932" fill="url(#nebulaWarm)" />
        <rect width="430" height="932" fill="url(#horizonGlow)" />

        {/* Orbital city / planet horizon curve */}
        <path d="M-40 390 Q215 340 470 390 L470 932 L-40 932 Z" fill="#0b1322" fillOpacity="0.88" />
        <path d="M-40 390 Q215 340 470 390" fill="none" stroke="#7dd3fc" strokeOpacity="0.45" strokeWidth="2" />

        {/* Futuristic skyline towers & elevated bridges */}
        <g fill="#0f172a" opacity="0.85">
          <rect x="24" y="420" width="22" height="170" />
          <rect x="56" y="455" width="18" height="135" />
          <rect x="335" y="440" width="24" height="150" />
          <rect x="372" y="410" width="28" height="180" />
          <path d="M0 545 Q215 510 430 545" fill="none" stroke="#334155" strokeWidth="6" />
          <path d="M0 605 Q215 570 430 605" fill="none" stroke="#1e293b" strokeWidth="8" />
        </g>

        {/* Launchpad base ring & deck */}
        <ellipse cx="215" cy="790" rx="175" ry="38" fill="#08101e" stroke="#38bdf8" strokeOpacity="0.45" strokeWidth="1.5" />
        <ellipse cx="215" cy="790" rx="115" ry="22" fill="#030712" stroke="#67e8f9" strokeOpacity="0.7" strokeWidth="1.5" />

        {/* Left & Right Booster Fins */}
        <path d="M162 490 L108 755 L146 775 L172 680 Z" fill="url(#finMetal)" stroke="#475569" strokeWidth="1" />
        <path d="M268 490 L322 755 L284 775 L258 680 Z" fill="url(#finMetal)" stroke="#475569" strokeWidth="1" />

        {/* Glowing cyan booster accent strips */}
        <path d="M148 535 L118 745" stroke="url(#cyanNeon)" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M282 535 L312 745" stroke="url(#cyanNeon)" strokeWidth="2.5" strokeLinecap="round" />

        {/* Engine Thruster Nozzles */}
        <rect x="148" y="756" width="24" height="28" rx="4" fill="#0f172a" stroke="#38bdf8" strokeOpacity="0.6" />
        <rect x="203" y="762" width="24" height="32" rx="4" fill="#0f172a" stroke="#38bdf8" strokeOpacity="0.7" />
        <rect x="258" y="756" width="24" height="28" rx="4" fill="#0f172a" stroke="#38bdf8" strokeOpacity="0.6" />

        {/* Main Sleek Vertical Starship Rocket Fuselage */}
        <path
          d="M215 58 C182 115 162 215 160 365 L154 756 L276 756 L270 365 C268 215 248 115 215 58 Z"
          fill="url(#hullMetal)"
          stroke="#64748b"
          strokeWidth="1.2"
        />

        {/* Dark aerodynamic center spine inlay for contrast under portals */}
        <path
          d="M215 95 C195 145 186 245 186 385 L184 745 L246 745 L244 385 C244 245 235 145 215 95 Z"
          fill="#0b1526"
          fillOpacity="0.76"
        />

        {/* Glowing cyan longitudinal hull veins */}
        <path
          d="M215 72 C192 128 176 230 176 380 L176 745"
          fill="none"
          stroke="url(#cyanNeon)"
          strokeWidth="2.2"
          strokeOpacity="0.85"
        />
        <path
          d="M215 72 C238 128 254 230 254 380 L254 745"
          fill="none"
          stroke="url(#cyanNeon)"
          strokeWidth="2.2"
          strokeOpacity="0.85"
        />
      </svg>
    </div>
  );
}
