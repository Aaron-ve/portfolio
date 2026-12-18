export type Locale = 'en' | 'fr';
export type DeckView = 'hub' | 'shuttlebay' | 'bridge' | 'quarters' | 'engineering' | 'holodeck';

export interface ShipNode {
  id: Exclude<DeckView, 'hub'>;
  deckLabel: Record<Locale, string>;
  hoverLabel: Record<Locale, string>;
  xPercent: number;
  yPercent: number;
  subtitle: Record<Locale, string>;
}

export interface EngineeringProject {
  id: string;
  order: string;
  code: string;
  name: string;
  tagline: Record<Locale, string>;
  section: 'mine' | 'client';
  platform: string;
  statusBadge: string;
  accent: 'emerald' | 'amber' | 'sky';
  imageUrl: string;
  description: Record<Locale, string>;
  actionType: 'drag' | 'shuttlebay';
  highlights: Record<Locale, string[]>;
  stack: string[];
}

export interface CareerEntry {
  id: string;
  stardate: string;
  company: string;
  role: Record<Locale, string>;
  status: 'completed' | 'in_progress';
  statusLabel: Record<Locale, string>;
  location: string;
  intro: Record<Locale, string>;
  bullets: { label: string; text: Record<Locale, string> }[];
  stack: string[];
}

export interface OrbitSkill {
  id: string;
  name: string;
  category:
    | 'Data & AI'
    | 'Frontend'
    | 'Backend'
    | 'Workflow'
    | 'Cloud & DevOps'
    | 'Tools'
    | 'Database'
    | 'Design'
    | 'Mobile';
  level: number;
  status: 'mastered' | 'in_progress';
  ring: 1 | 2 | 3;
  angleDeg: number;
  color: string;
  short: string;
}

export const SHIP_NODES: ShipNode[] = [
  {
    id: 'shuttlebay',
    deckLabel: { en: 'SHUTTLEBAY', fr: 'NAVETTE' },
    hoverLabel: { en: 'WORK IN PROGRESS', fr: 'EN COURS' },
    xPercent: 20,
    yPercent: 54,
    subtitle: { en: 'Frugace Live Build', fr: 'Chantier Frugace' },
  },
  {
    id: 'bridge',
    deckLabel: { en: 'BRIDGE', fr: 'PASSERELLE' },
    hoverLabel: { en: 'CONTACT', fr: 'CONTACT' },
    xPercent: 34,
    yPercent: 45,
    subtitle: { en: 'Hailing & Bio', fr: 'Contact & Profil' },
  },
  {
    id: 'quarters',
    deckLabel: { en: 'QUARTERS', fr: 'QUARTIERS' },
    hoverLabel: { en: 'CAREER', fr: 'PARCOURS' },
    xPercent: 49,
    yPercent: 51,
    subtitle: { en: "Captain's Log", fr: 'Journal du Capitaine' },
  },
  {
    id: 'engineering',
    deckLabel: { en: 'ENGINEERING', fr: 'INGÉNIERIE' },
    hoverLabel: { en: 'PROJECTS', fr: 'PROJETS' },
    xPercent: 60,
    yPercent: 33,
    subtitle: {
      en: 'Wollega University, Buna Dating, School, E-Commerce',
      fr: 'Wollega University, Buna Dating, School, E-Commerce',
    },
  },
  {
    id: 'holodeck',
    deckLabel: { en: 'HOLODECK', fr: 'HOLODECK' },
    hoverLabel: { en: 'SKILLS', fr: 'COMPÉTENCES' },
    xPercent: 63,
    yPercent: 58,
    subtitle: { en: 'Orbital Tech Matrix', fr: 'Galaxie de Compétences' },
  },
];

export const ENGINEERING_PROJECTS: EngineeringProject[] = [
  {
    id: 'wollega-internship',
    order: '01',
    code: '01 — WOLLEGA UNIVERSITY',
    name: 'Wollega University',
    tagline: {
      en: 'Internship Management System',
      fr: 'Système de Gestion des Stages',
    },
    section: 'mine',
    platform: 'Web Application',
    statusBadge: '2026 · LIVE SYSTEM',
    accent: 'sky',
    imageUrl:
      'https://images.openai.com/static-rsc-4/fJ6cdquRZYp1jq4EUWfWBl-mcCZAf3JHG99SKmY7mT1Oy4VmqqLKplfSPjY903wbwQqGN1ByZr6XWtA8C-wq3LbxIy-YEB5D1GH_Z3NrXdg0FlhNIE-7jDu59EsMBq2cWNOMQUPVDZmIw_Ds0fd1xpTUKtkezqee6noHyxgchYQ?purpose=inline',
    description: {
      en: 'End-to-end university internship placement, supervisor tracking, attendance logs, and evaluation workflow for Wollega University.',
      fr: 'Plateforme complète de placement en stage universitaire, suivi des encadrants et évaluations pour Wollega University.',
    },
    actionType: 'drag',
    highlights: {
      en: [
        'Student placement matching across host organizations',
        'Real-time advisor & company supervisor evaluations',
        'Automated digital logbooks & completion reports',
      ],
      fr: [
        'Mise en relation des étudiants et entreprises d’accueil',
        'Évaluations en temps réel des tuteurs et encadrants',
        'Carnets de suivi numériques et rapports automatisés',
      ],
    },
    stack: ['React', 'TypeScript', 'Node.js', 'Tailwind CSS', 'PostgreSQL'],
  },
  {
    id: 'buna-dating',
    order: '02',
    code: '02 — BUNA DATING',
    name: 'Buna Dating',
    tagline: {
      en: 'AI-Powered Social Dating',
      fr: 'Rencontres Sociales Propulsées par l’IA',
    },
    section: 'mine',
    platform: 'Mobile-First Platform',
    statusBadge: '2026 · AI MATCHING',
    accent: 'amber',
    imageUrl:
      'https://images.openai.com/static-rsc-4/4Lc3ROpOXCvvoxviP2WNYT0pPlSoZFYLJUfixB_0MPUArEqddptVRKf37uB02831QBAq52F9WA9PxN8uBk4ySHO2B58fi_6p5Fsk0tcy98pb30BDKPjRefuBhBEi-C2533S-uRYG_0faIshMTOqc_ft_i9ZCnVq-sWYfo82DbGo?purpose=inline',
    description: {
      en: 'AI-powered social dating platform crafted mobile-first with cultural compatibility matching, live chat, and verified profiles.',
      fr: 'Plateforme sociale de rencontre mobile-first avec matching IA culturel, messagerie temps réel et profils vérifiés.',
    },
    actionType: 'drag',
    highlights: {
      en: [
        'AI compatibility scoring & smart icebreaker prompts',
        'Touch-first swipe cards & real-time WebSocket messaging',
        'Privacy controls & multi-step profile verification',
      ],
      fr: [
        'Score de compatibilité IA et amorces de conversation',
        'Cartes tactiles fluides et messagerie WebSocket temps réel',
        'Contrôles de confidentialité et vérification des profils',
      ],
    },
    stack: ['React Native', 'TypeScript', 'AI Matching', 'Node.js', 'WebSockets'],
  },
  {
    id: 'school-management',
    order: '03',
    code: '03 — SCHOOL MANAGEMENT',
    name: 'School Management',
    tagline: {
      en: 'Academic Management Portal',
      fr: 'Portail de Gestion Académique',
    },
    section: 'mine',
    platform: 'Web Application',
    statusBadge: '2026 · ADMIN SUITE',
    accent: 'emerald',
    imageUrl:
      'https://images.openai.com/static-rsc-4/QKCfIH8qCA0fELHwqzRlZIhW_Xlr6neLWm_dd63YofxQ6m0o8FAQBGkYyQ3ubsRItuZoC2GCyCdm_yADbr3uVQKLlhGKuXqTCkXb9SOb5O0XsfVVzwaDYDjKFou2-0DUCq7WwZPIHW7cUegDrEj7BG2Osa0pS6gF6hUJevvKwDc?purpose=inline',
    description: {
      en: 'Unified academic management portal uniting student enrollment, gradebooks, attendance analytics, timetables, and parent communications.',
      fr: 'Portail académique unifié centralisant inscriptions, bulletins, assiduité, emplois du temps et suivi parental.',
    },
    actionType: 'drag',
    highlights: {
      en: [
        'Role-based dashboards for admins, teachers, and students',
        'Automated GPA calculation, transcripts & attendance metrics',
        'Fee billing schedules & instant class timetable updates',
      ],
      fr: [
        'Tableaux de bord dédiés direction, enseignants et élèves',
        'Calcul automatique des moyennes, bulletins et absences',
        'Suivi des frais scolaires et emplois du temps dynamiques',
      ],
    },
    stack: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'REST API'],
  },
  {
    id: 'ecommerce-platform',
    order: '04',
    code: '04 — E-COMMERCE',
    name: 'E-Commerce',
    tagline: {
      en: 'Online Shopping Platform',
      fr: 'Plateforme E-Commerce Moderne',
    },
    section: 'mine',
    platform: 'Digital Commerce',
    statusBadge: '2026 · COMMERCE',
    accent: 'sky',
    imageUrl:
      'https://images.openai.com/static-rsc-4/bloez6Qdt2kx3w_ZnpTH9ToOSJSLMPXVZUTglJ2zbEcR-N7RWfNNou8Y8_3zcI7_bNzz2UH_o3cIQgLoQkBPaMdQSp0kob9RLGGZFTVIJfStWOPfGgRbamJb9WQ_vFu5VrkPZkj_wYEQfpn4vQzkUKhjpeDRdocbwWCtouQYDwg?purpose=inline',
    description: {
      en: 'High-converting online shopping platform with curated storefronts, smart catalog filtering, instant cart checkout, and merchant analytics.',
      fr: 'Plateforme e-commerce haute conversion avec vitrines soignées, filtres intelligents, panier rapide et analytique marchand.',
    },
    actionType: 'drag',
    highlights: {
      en: [
        'Responsive storefront builder & multi-variant inventory UI',
        'Fast slide-over cart, promo engine & order tracking',
        'Merchant dashboard for revenue, stock & conversion funnels',
      ],
      fr: [
        'Vitrine responsive et gestion multi-variantes des stocks',
        'Panier instantané, promotions et suivi des commandes',
        'Console marchand pour ventes, stocks et conversions',
      ],
    },
    stack: ['React', 'TypeScript', 'Node.js', 'Stripe', 'Tailwind CSS'],
  },
];

export const CAREER_ENTRIES: CareerEntry[] = [
  {
    id: 'itransform-1',
    stardate: 'Jan. 2024 — Nov. 2025',
    company: 'itransform',
    role: {
      en: 'Full Stack Developer — Apprenticeship',
      fr: 'Développeur Full Stack — Alternance',
    },
    status: 'completed',
    statusLabel: { en: 'MISSION COMPLETED', fr: 'MISSION ACCOMPLIE' },
    location: 'COURBEVOIE',
    intro: {
      en: 'Apprenticeship at a Parisian SASU where I worked across the board: UI design, full stack web development, business process automation and AI integration. A broad experience that gave me a complete product vision.',
      fr: 'Alternance au sein d’une SASU parisienne sur tout le spectre produit : design UI, développement web full stack, automatisation de processus métier et intégration IA.',
    },
    bullets: [
      {
        label: 'UX/UI Design',
        text: {
          en: 'wireframes and interactive prototypes in Figma, Material Design system principles.',
          fr: 'wireframes et prototypes interactifs sous Figma, principes Material Design.',
        },
      },
      {
        label: 'Front-End',
        text: {
          en: 'dynamic, performant interfaces in React with modular components and responsive design.',
          fr: 'interfaces React dynamiques et modulaires avec design responsive.',
        },
      },
      {
        label: 'Back-End',
        text: {
          en: 'features with Python, Flask and Django, API management and database integration.',
          fr: 'fonctionnalités Python, Flask et Django, gestion d’APIs et bases de données.',
        },
      },
      {
        label: 'Automation',
        text: {
          en: 'algorithm design to automate internal processes with Power Automate.',
          fr: 'conception de flux d’automatisation interne avec Power Automate.',
        },
      },
      {
        label: 'AI',
        text: {
          en: 'ChatGPT API integration for internal projects, AI solutions for data analysis.',
          fr: 'intégration de l’API ChatGPT et solutions IA pour l’analyse de données.',
        },
      },
      {
        label: 'Cybersecurity',
        text: {
          en: 'security audits, best practices awareness and application compliance checks.',
          fr: 'audits de sécurité, sensibilisation et conformité applicative.',
        },
      },
    ],
    stack: ['Figma', 'React', 'Python', 'Flask', 'Django', 'Power Automate', 'OpenAI API'],
  },
  {
    id: 'itransform-2',
    stardate: 'Nov. 2026 — Present',
    company: 'itransform',
    role: {
      en: 'Agentic Developer — Apprenticeship',
      fr: 'Développeur Agentique — Alternance',
    },
    status: 'in_progress',
    statusLabel: { en: 'MISSION IN PROGRESS', fr: 'MISSION EN COURS' },
    location: 'COURBEVOIE',
    intro: {
      en: 'Back at itransform, this time in agentic development: I design AI-driven automations and embed AI at the heart of business processes, from prototype to production.',
      fr: 'De retour chez itransform en développement agentique : je conçois des automatisations pilotées par l’IA et j’intègre l’IA au cœur des processus métier, du prototype à la production.',
    },
    bullets: [
      {
        label: 'AI Automation',
        text: {
          en: 'design and rollout of AI-driven automations for internal processes.',
          fr: 'conception et déploiement d’automatisations IA pour les processus internes.',
        },
      },
      {
        label: 'Data Pipelines',
        text: {
          en: 'design, development and operation of data pipelines.',
          fr: 'conception, développement et exploitation de pipelines de données.',
        },
      },
      {
        label: 'AI in Business Processes',
        text: {
          en: 'embedding AI at the heart of existing business processes.',
          fr: 'intégration de l’IA au cœur des processus métier existants.',
        },
      },
      {
        label: 'Deployment & Maintenance',
        text: {
          en: 'production releases, monitoring and long-term maintenance.',
          fr: 'mises en production, monitoring et maintenance continue.',
        },
      },
    ],
    stack: ['Agentic AI', 'Python', 'Data Pipelines', 'LLM Ops', 'Cloud', 'Automation'],
  },
];

export const SHUTTLEBAY_STEPS = [
  {
    step: 1,
    title: { en: 'Data', fr: 'Données' },
    status: 'done' as const,
    statusText: { en: 'Done', fr: 'Terminé' },
    detail: {
      en: 'Automated ingestion pipeline collecting & normalizing 140,000+ products across 7 major French retailers.',
      fr: 'Pipeline d’ingestion automatisé collectant et normalisant plus de 140 000 produits sur 7 grandes enseignes.',
    },
  },
  {
    step: 2,
    title: { en: 'Calculation engine', fr: 'Moteur de calcul' },
    status: 'active' as const,
    statusText: { en: 'In progress', fr: 'En cours' },
    detail: {
      en: 'Building the optimization brain that evaluates your grocery list and finds the highest-savings mix of stores and deals.',
      fr: 'Construction du moteur d’optimisation évaluant votre liste de courses pour trouver la meilleure combinaison d’enseignes et d’offres.',
    },
  },
  {
    step: 3,
    title: { en: 'Mobile app', fr: 'App mobile' },
    status: 'upcoming' as const,
    statusText: { en: 'Upcoming', fr: 'À venir' },
    detail: {
      en: 'Cross-platform React Native + Expo client for scanning, building baskets, and instant route savings.',
      fr: 'Application React Native + Expo pour créer vos paniers et visualiser les économies instantanément.',
    },
  },
  {
    step: 4,
    title: { en: 'Beta', fr: 'Bêta' },
    status: 'upcoming' as const,
    statusText: { en: 'Upcoming', fr: 'À venir' },
    detail: {
      en: 'Closed early-access cohort testing real household grocery lists and multi-store optimization accuracy.',
      fr: 'Bêta fermée testant de vraies listes de courses et la précision de l’optimisation multi-enseignes.',
    },
  },
  {
    step: 5,
    title: { en: 'Launch', fr: 'Lancement' },
    status: 'upcoming' as const,
    statusText: { en: 'Upcoming', fr: 'À venir' },
    detail: {
      en: 'Public iOS, Android, and web rollout via frugace.com.',
      fr: 'Lancement public iOS, Android et web sur frugace.com.',
    },
  },
];

export const ORBIT_SKILLS: OrbitSkill[] = [
  // Inner Ring (Core & Daily Stack)
  { id: 'react', name: 'React', category: 'Frontend', level: 95, status: 'mastered', ring: 1, angleDeg: 18, color: '#38bdf8', short: 'Re' },
  { id: 'ts', name: 'TypeScript', category: 'Frontend', level: 92, status: 'mastered', ring: 1, angleDeg: 62, color: '#60a5fa', short: 'TS' },
  { id: 'python', name: 'Python', category: 'Backend', level: 94, status: 'mastered', ring: 1, angleDeg: 108, color: '#facc15', short: 'Py' },
  { id: 'postgres', name: 'PostgreSQL', category: 'Database', level: 90, status: 'mastered', ring: 1, angleDeg: 155, color: '#38bdf8', short: 'PG' },
  { id: 'supabase', name: 'Supabase', category: 'Database', level: 92, status: 'mastered', ring: 1, angleDeg: 205, color: '#34d399', short: 'Sb' },
  { id: 'figma', name: 'Figma', category: 'Design', level: 94, status: 'mastered', ring: 1, angleDeg: 255, color: '#f472b6', short: 'Fg' },
  { id: 'git', name: 'Git / GitHub', category: 'Tools', level: 96, status: 'mastered', ring: 1, angleDeg: 305, color: '#e2e8f0', short: 'Gt' },

  // Middle Ring
  { id: 'nextjs', name: 'Next.js', category: 'Frontend', level: 85, status: 'in_progress', ring: 2, angleDeg: 10, color: '#f8fafc', short: 'Nx' },
  { id: 'tailwind', name: 'Tailwind CSS', category: 'Frontend', level: 95, status: 'mastered', ring: 2, angleDeg: 42, color: '#22d3ee', short: 'Tw' },
  { id: 'flask', name: 'Flask', category: 'Backend', level: 80, status: 'in_progress', ring: 2, angleDeg: 78, color: '#cbd5e1', short: 'Fl' },
  { id: 'django', name: 'Django', category: 'Backend', level: 82, status: 'in_progress', ring: 2, angleDeg: 112, color: '#10b981', short: 'Dj' },
  { id: 'node', name: 'Node.js', category: 'Backend', level: 86, status: 'in_progress', ring: 2, angleDeg: 146, color: '#4ade80', short: 'Nd' },
  { id: 'mongo', name: 'MongoDB Atlas', category: 'Database', level: 60, status: 'in_progress', ring: 2, angleDeg: 180, color: '#22c55e', short: 'Mg' },
  { id: 'rn', name: 'React Native', category: 'Mobile', level: 70, status: 'in_progress', ring: 2, angleDeg: 214, color: '#38bdf8', short: 'RN' },
  { id: 'expo', name: 'Expo', category: 'Mobile', level: 75, status: 'in_progress', ring: 2, angleDeg: 246, color: '#f1f5f9', short: 'Ex' },
  { id: 'jira', name: 'Jira', category: 'Tools', level: 100, status: 'mastered', ring: 2, angleDeg: 280, color: '#3b82f6', short: 'Jr' },
  { id: 'openai', name: 'OpenAI / ChatGPT API', category: 'Data & AI', level: 92, status: 'mastered', ring: 2, angleDeg: 318, color: '#34d399', short: 'AI' },
  { id: 'powerauto', name: 'Power Automate', category: 'Workflow', level: 90, status: 'mastered', ring: 2, angleDeg: 346, color: '#60a5fa', short: 'PA' },

  // Outer Ring
  { id: 'pytorch', name: 'PyTorch', category: 'Data & AI', level: 65, status: 'in_progress', ring: 3, angleDeg: 30, color: '#fb7185', short: 'PT' },
  { id: 'botpress', name: 'Botpress', category: 'Data & AI', level: 88, status: 'mastered', ring: 3, angleDeg: 68, color: '#818cf8', short: 'Bp' },
  { id: 'n8n', name: 'Agentic Workflows', category: 'Workflow', level: 84, status: 'in_progress', ring: 3, angleDeg: 106, color: '#fb923c', short: 'Ag' },
  { id: 'docker', name: 'Docker', category: 'Cloud & DevOps', level: 82, status: 'in_progress', ring: 3, angleDeg: 145, color: '#38bdf8', short: 'Dk' },
  { id: 'vps', name: 'VPS / Linux', category: 'Cloud & DevOps', level: 80, status: 'in_progress', ring: 3, angleDeg: 186, color: '#94a3b8', short: 'VP' },
  { id: 'railway', name: 'Railway', category: 'Cloud & DevOps', level: 60, status: 'in_progress', ring: 3, angleDeg: 226, color: '#e2e8f0', short: 'Rw' },
  { id: 'gcp', name: 'Google Cloud', category: 'Cloud & DevOps', level: 78, status: 'in_progress', ring: 3, angleDeg: 266, color: '#facc15', short: 'GC' },
  { id: 'material', name: 'Material Design', category: 'Design', level: 90, status: 'mastered', ring: 3, angleDeg: 308, color: '#a78bfa', short: 'MD' },
  { id: 'rls', name: 'RLS & Security Audits', category: 'Database', level: 88, status: 'mastered', ring: 3, angleDeg: 344, color: '#f59e0b', short: 'RL' },
];

export const ORBIT_CATEGORY_LABELS: {
  name: OrbitSkill['category'];
  angleDeg: number;
  color: string;
}[] = [
  { name: 'Frontend', angleDeg: 25, color: '#38bdf8' },
  { name: 'Data & AI', angleDeg: 65, color: '#fb7185' },
  { name: 'Backend', angleDeg: 112, color: '#4ade80' },
  { name: 'Database', angleDeg: 168, color: '#34d399' },
  { name: 'Cloud & DevOps', angleDeg: 215, color: '#facc15' },
  { name: 'Mobile', angleDeg: 248, color: '#60a5fa' },
  { name: 'Tools', angleDeg: 288, color: '#93c5fd' },
  { name: 'Design', angleDeg: 318, color: '#f472b6' },
  { name: 'Workflow', angleDeg: 350, color: '#fb923c' },
];
