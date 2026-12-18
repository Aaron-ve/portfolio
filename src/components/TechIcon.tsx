interface TechIconProps {
  id: string;
  className?: string;
}

export function TechIcon({ id, className = 'h-4 w-4' }: TechIconProps) {
  const key = id.toLowerCase();

  if (key.includes('react')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className}>
        <circle cx="12" cy="12" r="2.1" fill="#38bdf8" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#38bdf8" strokeWidth="1.4" />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="3.8"
          stroke="#38bdf8"
          strokeWidth="1.4"
          transform="rotate(60 12 12)"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="3.8"
          stroke="#38bdf8"
          strokeWidth="1.4"
          transform="rotate(120 12 12)"
        />
      </svg>
    );
  }

  if (key === 'ts' || key.includes('typescript')) {
    return (
      <svg viewBox="0 0 24 24" className={className}>
        <rect x="2" y="2" width="20" height="20" rx="3.5" fill="#3178c6" />
        <path
          d="M6.5 11.2h5.2v1.6H9.9V18H8.1v-5.2H6.5v-1.6Zm6.6 5.1c.5.3 1.2.5 1.9.5.8 0 1.2-.3 1.2-.7 0-.5-.4-.7-1.4-1-1.3-.4-2.1-1-2.1-2.2 0-1.3 1-2.2 2.7-2.2.8 0 1.5.2 2 .4l-.4 1.5c-.4-.2-.9-.4-1.6-.4-.7 0-1.1.3-1.1.6 0 .5.4.7 1.5 1 1.4.4 2 1.1 2 2.2 0 1.3-1 2.3-2.9 2.3-.9 0-1.8-.2-2.3-.5l.5-1.5Z"
          fill="#ffffff"
        />
      </svg>
    );
  }

  if (key.includes('python')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className}>
        <path
          d="M11.9 3C8.8 3 9 4.4 9 4.4V6.6h3v.7H7.4S5 7 5 10.1c0 3.1 2.1 3 2.1 3h1.3v-1.5s-.1-2.1 2.1-2.1h3.6s2 0 2-2V4.9S16.4 3 11.9 3Zm-1.4 1.2a.6.6 0 1 1 0 1.2.6.6 0 0 1 0-1.2Z"
          fill="#38bdf8"
        />
        <path
          d="M12.1 21c3.1 0 2.9-1.4 2.9-1.4v-2.2h-3v-.7h4.6s2.4.3 2.4-2.8c0-3.1-2.1-3-2.1-3h-1.3v1.5s.1 2.1-2.1 2.1H9.9s-2 0-2 2v2.6S7.6 21 12.1 21Zm1.4-1.2a.6.6 0 1 1 0-1.2.6.6 0 0 1 0 1.2Z"
          fill="#facc15"
        />
      </svg>
    );
  }

  if (key.includes('flask')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className}>
        <path
          d="M9 3h6M10 3v5.2L5.5 16.5A2.5 2.5 0 0 0 7.7 20h8.6a2.5 2.5 0 0 0 2.2-3.5L14 8.2V3"
          stroke="#e2e8f0"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M7.5 15h9" stroke="#38bdf8" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }

  if (key.includes('django')) {
    return (
      <svg viewBox="0 0 24 24" className={className}>
        <rect x="3" y="3" width="18" height="18" rx="4" fill="#092e20" stroke="#10b981" strokeWidth="1.2" />
        <text x="12" y="15.5" textAnchor="middle" fontSize="9" fontWeight="700" fill="#34d399" fontFamily="monospace">
          dj
        </text>
      </svg>
    );
  }

  if (key.includes('mongo')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className}>
        <path
          d="M12 2.5s5 5.2 5 10.6c0 3.7-2.2 6.3-4.3 7.5L12 22l-.7-1.4C9.2 19.4 7 16.8 7 13.1 7 7.7 12 2.5 12 2.5Z"
          fill="#22c55e"
        />
        <path d="M12 9v12" stroke="#052e16" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    );
  }

  if (key.includes('pytorch')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className}>
        <path
          d="M16.2 7.8a6 6 0 1 1-8.4 0L12 3.6l1.4 1.4-4.2 4.2a4 4 0 1 0 5.6 5.6 4 4 0 0 0 1.4-7Z"
          fill="#fb7185"
        />
        <circle cx="15.5" cy="5.5" r="1.2" fill="#fb7185" />
      </svg>
    );
  }

  if (key.includes('jira')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className}>
        <path d="M12 3l6.5 6.5-3.2 3.2L12 9.4 8.7 12.7 5.5 9.5 12 3Z" fill="#3b82f6" />
        <path d="M12 11.2l4.2 4.2L12 19.6l-4.2-4.2L12 11.2Z" fill="#60a5fa" />
      </svg>
    );
  }

  if (key.includes('tailwind')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className}>
        <path
          d="M12 6c-2.7 0-4.4 1.3-5 4 1-.9 2.1-1.3 3.4-.9.7.2 1.2.7 1.8 1.3 1 1 2.1 2.1 4.8 2.1 2.7 0 4.4-1.3 5-4-1 .9-2.1 1.3-3.4.9-.7-.2-1.2-.7-1.8-1.3C15.8 7.1 14.7 6 12 6ZM7 12c-2.7 0-4.4 1.3-5 4 1-.9 2.1-1.3 3.4-.9.7.2 1.2.7 1.8 1.3 1 1 2.1 2.1 4.8 2.1 2.7 0 4.4-1.3 5-4-1 .9-2.1 1.3-3.4.9-.7-.2-1.2-.7-1.8-1.3-1-1-2.1-2.1-4.8-2.1Z"
          fill="#22d3ee"
        />
      </svg>
    );
  }

  if (key.includes('supabase') || key.includes('rls')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className}>
        <path d="M13.2 21c-.5.6-1.5.3-1.5-.5V13h7.1c1 0 1.6 1.2.9 2L13.2 21Z" fill="#34d399" />
        <path d="M10.8 3c.5-.6 1.5-.3 1.5.5V11H5.2c-1 0-1.6-1.2-.9-2L10.8 3Z" fill="#10b981" />
      </svg>
    );
  }

  if (key.includes('docker')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className}>
        <path
          d="M4 13.5h15.5c.8 0 1.4.7 1.2 1.5-.6 2.8-3 5-6.9 5H9.2C5.7 20 3.5 17.6 3.5 14.2c0-.4.2-.7.5-.7Z"
          fill="#38bdf8"
        />
        <rect x="6" y="10" width="2.5" height="2.3" rx="0.4" fill="#38bdf8" />
        <rect x="9.2" y="10" width="2.5" height="2.3" rx="0.4" fill="#38bdf8" />
        <rect x="12.4" y="10" width="2.5" height="2.3" rx="0.4" fill="#38bdf8" />
        <rect x="9.2" y="7" width="2.5" height="2.3" rx="0.4" fill="#38bdf8" />
      </svg>
    );
  }

  if (key.includes('figma')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className}>
        <circle cx="14.5" cy="12" r="2.5" fill="#1abcfe" />
        <path d="M9.5 4.5h2.5v5H9.5a2.5 2.5 0 0 1 0-5Z" fill="#f24e1e" />
        <path d="M12 4.5h2.5a2.5 2.5 0 0 1 0 5H12v-5Z" fill="#ff7262" />
        <path d="M9.5 9.5H12v5H9.5a2.5 2.5 0 0 1 0-5Z" fill="#a259ff" />
        <path d="M9.5 14.5H12V17a2.5 2.5 0 1 1-2.5-2.5Z" fill="#0acf83" />
      </svg>
    );
  }

  if (key.includes('git')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className}>
        <circle cx="7" cy="6" r="2.2" stroke="#f97316" strokeWidth="1.8" />
        <circle cx="7" cy="18" r="2.2" stroke="#f97316" strokeWidth="1.8" />
        <circle cx="17" cy="10" r="2.2" stroke="#f97316" strokeWidth="1.8" />
        <path d="M7 8.2v7.6M17 12.2c0 2.8-2.5 4.3-10 4.3" stroke="#f97316" strokeWidth="1.8" />
      </svg>
    );
  }

  if (key.includes('node')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className}>
        <path d="M12 2.5 20 7v10l-8 4.5L4 17V7l8-4.5Z" stroke="#4ade80" strokeWidth="1.8" />
        <path d="M9.5 14.5v-5l5 5v-5" stroke="#4ade80" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }

  if (key === 'js' || key.includes('javascript')) {
    return (
      <svg viewBox="0 0 24 24" className={className}>
        <rect x="2" y="2" width="20" height="20" rx="3.5" fill="#facc15" />
        <path
          d="M11 10.5v5.3c0 1.4-.8 2.2-2.2 2.2-.8 0-1.5-.2-2-.6l.7-1.4c.3.3.7.4 1.1.4.5 0 .8-.2.8-.9v-5H11Zm2 5.4c.5.3 1.2.6 2 .6.9 0 1.3-.3 1.3-.8 0-.5-.4-.8-1.4-1.1-1.3-.4-2.1-1-2.1-2.2 0-1.3 1-2.2 2.6-2.2.8 0 1.5.2 2 .5l-.5 1.4c-.4-.2-1-.4-1.5-.4-.7 0-1 .3-1 .7 0 .5.4.7 1.4 1 1.4.5 2.1 1.1 2.1 2.3 0 1.3-1 2.2-2.8 2.2-1 0-1.8-.3-2.3-.6l.2-1.4Z"
          fill="#0f172a"
        />
      </svg>
    );
  }

  if (key.includes('html')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className}>
        <path d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3Z" fill="#e34f26" />
        <path d="M12 4.5v15l5.2-2L18.4 4.5H12Z" fill="#ef652a" />
        <path d="M7.5 7.5h9l-.3 2H9.8l.2 2.2h6l-.6 4.8L12 17.6l-3.4-1.1-.2-2.3h2l.1 1 1.5.5 1.5-.5.2-1.8H8.1L7.5 7.5Z" fill="#ffffff" />
      </svg>
    );
  }

  if (key.includes('css')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className}>
        <path d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3Z" fill="#264de4" />
        <path d="M12 4.5v15l5.2-2L18.4 4.5H12Z" fill="#2965f1" />
        <path d="M7.5 7.5h9l-.3 2H9.8l.2 2.1h5.9l-.6 4.9L12 17.6l-3.4-1.1-.2-2.3h2l.1 1 1.5.5 1.5-.5.2-1.9H8.1l-.6-5.8Z" fill="#ffffff" />
      </svg>
    );
  }

  if (key.includes('express')) {
    return (
      <svg viewBox="0 0 24 24" className={className}>
        <rect x="2.5" y="4" width="19" height="16" rx="4" fill="#0f172a" stroke="#94a3b8" strokeWidth="1.4" />
        <text x="12" y="15" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#f8fafc" fontFamily="monospace">
          ex
        </text>
      </svg>
    );
  }

  if (key.includes('firebase')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className}>
        <path d="M5 18.5 7.8 4.2c.2-.8 1.2-.9 1.6-.2L12 8.8l3.5-5.6c.4-.7 1.4-.5 1.6.3L19 18.5 12 22l-7-3.5Z" fill="#f59e0b" />
        <path d="M5 18.5 15.2 8.4c.5-.5 1.3-.3 1.5.4L19 18.5 12 22l-7-3.5Z" fill="#fbbf24" />
      </svg>
    );
  }

  if (key.includes('mysql') || key === 'sql' || key.includes('sqlite')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className}>
        <ellipse cx="12" cy="6.5" rx="7" ry="2.8" stroke="#38bdf8" strokeWidth="1.6" fill="#082f49" />
        <path d="M5 6.5v11c0 1.6 3.1 2.8 7 2.8s7-1.2 7-2.8v-11" stroke="#38bdf8" strokeWidth="1.6" />
        <path d="M5 12c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8" stroke="#facc15" strokeWidth="1.4" />
      </svg>
    );
  }

  if (key.includes('capacitor')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className}>
        <path d="M12 3 4.5 10.5l3 3L15 6l-3-3ZM19.5 13.5 12 21l-3-3 7.5-7.5 3 3Z" fill="#38bdf8" />
        <path d="M6.5 17.5 17.5 6.5" stroke="#bae6fd" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }

  if (key.includes('tensorflow') || key.includes('tfjs')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className}>
        <path d="M12 3 4 7.5v3.2l5-2.8V21l3-1.7V9.5l3-1.7V13l3-1.7V6.2L12 3Z" fill="#fb923c" />
        <path d="m12 3 8 4.5v3.2l-5-2.8V21l-3-1.7V3Z" fill="#f97316" />
      </svg>
    );
  }

  if (key.includes('websocket') || key === 'ws') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className}>
        <circle cx="12" cy="12" r="8.5" stroke="#22d3ee" strokeWidth="1.5" strokeDasharray="3 2" />
        <path d="M8 10h8l-2.5-2.5M16 14H8l2.5 2.5" stroke="#38bdf8" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (key.includes('rest') || key.includes('api')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className}>
        <path d="M8 6C6.5 6 6 7 6 8.5v2c0 1-.8 1.5-1.8 1.5 1 0 1.8.5 1.8 1.5v2c0 1.5.5 2.5 2 2.5M16 6c1.5 0 2 1 2 2.5v2c0 1 .8 1.5 1.8 1.5-1 0-1.8.5-1.8 1.5v2c0 1.5-.5 2.5-2 2.5" stroke="#38bdf8" strokeWidth="1.7" strokeLinecap="round" />
        <circle cx="12" cy="12" r="1.6" fill="#facc15" />
      </svg>
    );
  }

  if (key.includes('postman')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className}>
        <circle cx="12" cy="12" r="9" fill="#ff6c37" />
        <path d="m9 15 6-6m0 0h-4m4 0v4" stroke="#ffffff" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (key.includes('vscode') || key.includes('vs code')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className}>
        <path d="M16.5 3.5 20 5.2v13.6l-3.5 1.7-8.8-8.5 8.8-8.5Z" fill="#007acc" />
        <path d="m4 8.5 3.7 3.5L4 15.5l1.8 1.5L10.5 12 5.8 7 4 8.5Z" fill="#38bdf8" />
      </svg>
    );
  }

  if (key.includes('flutter') || key.includes('dart')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className}>
        <path d="M13.5 3 5 11.5l2.6 2.6L18.7 3h-5.2ZM13.5 12.2 8.8 16.9l4.7 4.1h5.2l-4.5-4.3 4.5-4.5h-5.2Z" fill="#38bdf8" />
      </svg>
    );
  }

  if (key.includes('php') || key.includes('laravel')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className}>
        <path d="m5 6 5-2 5 2v6l-5 2-5-2V6Zm10 6 4-1.5v5L14 18l-4-1.8" stroke="#f43f5e" strokeWidth="1.7" strokeLinejoin="round" />
      </svg>
    );
  }

  if (key.includes('bootstrap')) {
    return (
      <svg viewBox="0 0 24 24" className={className}>
        <rect x="2.5" y="3" width="19" height="18" rx="4" fill="#7c3aed" />
        <text x="12" y="15.5" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff" fontFamily="sans-serif">
          B
        </text>
      </svg>
    );
  }

  if (key.includes('stripe')) {
    return (
      <svg viewBox="0 0 24 24" className={className}>
        <rect x="2.5" y="3" width="19" height="18" rx="4" fill="#635bff" />
        <path d="M14.8 9.2c-1.1-.5-2.6-.7-3.8-.3-1.4.4-2 1.2-2 2.2 0 2.6 4.4 1.9 4.4 3.4 0 .6-.6.9-1.5.9-1.1 0-2.3-.4-3-.9v1.8c.9.4 2 .7 3 .7 2.2 0 3.6-1 3.6-2.5 0-2.7-4.4-2-4.4-3.4 0-.5.5-.8 1.3-.8 1 0 1.9.3 2.4.6V9.2Z" fill="#ffffff" />
      </svg>
    );
  }

  if (key.includes('placeholder') || key.includes('verify')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className}>
        <rect
          x="3"
          y="3"
          width="18"
          height="18"
          rx="4"
          stroke="#fbbf24"
          strokeWidth="1.6"
          strokeDasharray="3 2.5"
        />
        <path d="m9.5 14.5 5-5M13 8.5l2.5 2.5" stroke="#fbbf24" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }

  if (key.includes('postgres')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className}>
        <ellipse cx="12" cy="7" rx="7" ry="3" stroke="#60a5fa" strokeWidth="1.6" />
        <path d="M5 7v10c0 1.7 3.1 3 7 3s7-1.3 7-3V7" stroke="#60a5fa" strokeWidth="1.6" />
        <path d="M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3" stroke="#60a5fa" strokeWidth="1.4" />
      </svg>
    );
  }

  if (key.includes('next') || key.includes('expo')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className}>
        <circle cx="12" cy="12" r="9" stroke="#f8fafc" strokeWidth="1.6" />
        <path
          d={key.includes('next') ? 'M8.5 16V8l7.5 9.5M15.5 8v5.5' : 'M7.5 16.5L12 7.5l4.5 9'}
          stroke="#f8fafc"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (key.includes('openai') || key.includes('ai') || key.includes('botpress')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className}>
        <circle cx="12" cy="12" r="3" fill="#34d399" />
        <path
          d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"
          stroke="#34d399"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (key.includes('power') || key.includes('workflow') || key.includes('n8n')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className}>
        <path d="M5 6h8l5 6-5 6H5l5-6-5-6Z" stroke="#60a5fa" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
    );
  }

  if (key.includes('vps') || key.includes('railway') || key.includes('gcp') || key.includes('cloud')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className}>
        <path
          d="M7 18h10a4 4 0 0 0 .7-7.9A5.5 5.5 0 0 0 7.1 8.8 3.8 3.8 0 0 0 7 18Z"
          stroke="#facc15"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <polygon
        points="12,3 20,7.5 20,16.5 12,21 4,16.5 4,7.5"
        stroke="#38bdf8"
        strokeWidth="1.6"
      />
      <circle cx="12" cy="12" r="2.2" fill="#38bdf8" />
    </svg>
  );
}
