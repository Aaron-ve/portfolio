export type Locale = 'en' | 'fr';
export type ShipMode = 'standard' | 'tactical' | 'warp';
export type DeckId = 'bridge' | 'hangar' | 'holodeck' | 'quarters' | 'comms';

export interface ProjectMission {
  id: string;
  code: string;
  name: string;
  category: 'Mobile' | 'Full-Stack' | 'Data & AI';
  platformLabel: string;
  tagline: Record<Locale, string>;
  summary: Record<Locale, string>;
  challenge: Record<Locale, string>;
  architecture: Record<Locale, string[]>;
  highlights: Record<Locale, string[]>;
  stack: string[];
  accentColor: string;
  telemetry: {
    label: Record<Locale, string>;
    value: string;
  }[];
  previewType: 'optiscio' | 'frugace' | 'pawlity';
}

export interface SkillDomain {
  id: string;
  title: Record<Locale, string>;
  subtitle: Record<Locale, string>;
  readiness: number;
  items: {
    name: string;
    detail: Record<Locale, string>;
  }[];
}

export interface LogEntry {
  id: string;
  stardate: string;
  period: Record<Locale, string>;
  role: Record<Locale, string>;
  sector: Record<Locale, string>;
  summary: Record<Locale, string>;
  outcomes: Record<Locale, string[]>;
  tags: string[];
}

export interface ServiceModule {
  id: string;
  code: string;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  deliverables: Record<Locale, string[]>;
}

export interface TopologyFlow {
  id: string;
  name: Record<Locale, string>;
  description: Record<Locale, string>;
  nodes: {
    id: string;
    label: string;
    sub: Record<Locale, string>;
  }[];
}

export const SHIP_META = {
  vessel: 'USS FULLSTACK',
  registry: 'NX-SDK-01',
  captain: 'AKLI Massinissa Sadek',
  handle: 'Sadoukas',
  location: {
    en: 'Paris Metro, Île-de-France, France',
    fr: 'Région Parisienne, Île-de-France, France',
  },
  links: {
    website: 'https://www.sadoukas.com/en',
    linktree: 'https://linktr.ee/sadoukas',
    linktreeFull: 'https://linktr.ee/massinissasadekakli',
  },
};

export const UI_COPY: Record<
  Locale,
  {
    nav: Record<DeckId, string>;
    navSub: Record<DeckId, string>;
    commandHint: string;
    modeLabels: Record<ShipMode, string>;
    hero: {
      badge: string;
      headlineTop: string;
      headlineAccent: string;
      subheadline: string;
      primaryCta: string;
      secondaryCta: string;
      tertiaryCta: string;
      telemetryTitle: string;
      telemetryItems: { label: string; value: string; note: string }[];
    };
    hangar: {
      eyebrow: string;
      title: string;
      subtitle: string;
      filters: string[];
      inspectBtn: string;
      modalChallenge: string;
      modalArchitecture: string;
      modalHighlights: string;
      modalStack: string;
      modalPreview: string;
      close: string;
    };
    holodeck: {
      eyebrow: string;
      title: string;
      subtitle: string;
      domainsTab: string;
      terminalTab: string;
      topologyTab: string;
      readinessLabel: string;
      terminalWelcome: string;
      terminalPlaceholder: string;
      runLabel: string;
      topologySelect: string;
    };
    quarters: {
      eyebrow: string;
      title: string;
      subtitle: string;
      logTitle: string;
      servicesTitle: string;
      bioTitle: string;
      bioBody: string;
      availabilityBadge: string;
    };
    comms: {
      eyebrow: string;
      title: string;
      subtitle: string;
      formName: string;
      formEmail: string;
      formSubject: string;
      formMessage: string;
      formSend: string;
      formSentTitle: string;
      formSentDesc: string;
      formReset: string;
      channelsTitle: string;
    };
    footer: {
      note: string;
      builtFor: string;
    };
    palette: {
      title: string;
      placeholder: string;
      empty: string;
      sectionsLabel: string;
      actionsLabel: string;
    };
  }
> = {
  en: {
    nav: {
      bridge: 'Bridge',
      hangar: 'Hangar',
      holodeck: 'Holodeck',
      quarters: 'Quarters',
      comms: 'Comms',
    },
    navSub: {
      bridge: 'Command Overview',
      hangar: 'Deployed Builds',
      holodeck: 'Stack & Simulator',
      quarters: "Captain's Log",
      comms: 'Subspace Link',
    },
    commandHint: 'Command Deck',
    modeLabels: {
      standard: 'Standard Ops',
      tactical: 'Tactical Alert',
      warp: 'Warp Core',
    },
    hero: {
      badge: 'USS FULLSTACK • REGISTRY NX-SDK-01 • PARIS SECTOR',
      headlineTop: 'Engineering Web, Mobile & AI Systems',
      headlineAccent: 'From Blueprint to Orbit.',
      subheadline:
        'Portfolio of AKLI Massinissa Sadek (Sadoukas) — Full Stack Developer crafting cross-platform mobile apps, unified cloud backends, business automation, and security-first digital products.',
      primaryCta: 'Enter Hangar',
      secondaryCta: 'Launch Holodeck',
      tertiaryCta: 'Open Subspace Comms',
      telemetryTitle: 'LIVE BRIDGE TELEMETRY',
      telemetryItems: [
        { label: 'Commanding Officer', value: 'AKLI Massinissa Sadek', note: 'Handle: @sadoukas' },
        { label: 'Core Specialization', value: 'Full Stack & Mobile', note: 'React, RN, Python, Cloud' },
        { label: 'Sector Coordinates', value: 'Paris, France', note: 'Remote & On-site Ready' },
        { label: 'Mission Status', value: 'Open to Opportunities', note: 'Apprenticeship & Freelance' },
      ],
    },
    hangar: {
      eyebrow: 'DECK 02 // HANGAR BAY',
      title: 'Featured Engineering Missions',
      subtitle:
        'Production mobile applications, data pipelines, and multi-surface ecosystems engineered from Figma wireframes to deployed cloud infrastructure.',
      filters: ['All', 'Mobile', 'Full-Stack', 'Data & AI'],
      inspectBtn: 'Inspect Blueprint',
      modalChallenge: 'Mission Brief & Objective',
      modalArchitecture: 'System Architecture',
      modalHighlights: 'Key Capabilities',
      modalStack: 'Deployed Technologies',
      modalPreview: 'Interactive Surface Schematic',
      close: 'Close Schematic',
    },
    holodeck: {
      eyebrow: 'DECK 03 // HOLODECK MATRIX',
      title: 'Technical Arsenal & Interactive Lab',
      subtitle:
        'Inspect core engineering capabilities across UX/UI, Front-End, Cloud Back-End, AI Automation, and Security — or run live diagnostics in the Ship Terminal.',
      domainsTab: 'Systems Matrix',
      terminalTab: 'Ship Terminal',
      topologyTab: 'Architecture Flows',
      readinessLabel: 'System Readiness',
      terminalWelcome:
        'USS FULLSTACK TERMINAL v2.6 — Type a command (e.g. `help`, `missions`, `stack`, `log`, `security`, `status`) or click a quick macro below.',
      terminalPlaceholder: 'Enter command (try: help)...',
      runLabel: 'Execute',
      topologySelect: 'Select Telemetry Topology',
    },
    quarters: {
      eyebrow: 'DECK 04 // CAPTAIN’S QUARTERS',
      title: "Captain's Log & Engineering Services",
      subtitle:
        'Chronicle of missions across Parisian enterprise environments and zero-to-one startup engineering.',
      logTitle: "Captain's Logbook",
      servicesTitle: 'Ship Capabilities & Services',
      bioTitle: 'Officer Dossier',
      bioBody:
        'Based near Paris, France, AKLI Massinissa Sadek (Sadoukas) bridges product design, full-stack web & mobile engineering, AI integrations, and cybersecurity hygiene. Whether shipping cross-platform mobile apps from scratch or automating enterprise workflows, every system is engineered for clarity, speed, and resilience.',
      availabilityBadge: 'ACTIVE • OPEN FOR APPRENTICESHIP & SELECT PROJECTS',
    },
    comms: {
      eyebrow: 'DECK 05 // SUBSPACE COMMS',
      title: 'Open a Hailing Frequency',
      subtitle:
        'Have a product, mobile app, automation workflow, or engineering role in mind? Transmit a brief directly from the bridge.',
      formName: 'Your Name / Organization',
      formEmail: 'Return Frequency (Email)',
      formSubject: 'Mission Type',
      formMessage: 'Transmission Payload',
      formSend: 'Transmit Message',
      formSentTitle: 'Subspace Transmission Logged',
      formSentDesc:
        'This redesigned front-end preview formatted your payload locally. Connect via Linktree or sadoukas.com for live delivery.',
      formReset: 'Compose Another Transmission',
      channelsTitle: 'Verified Coordinates',
    },
    footer: {
      note: 'USS Fullstack Redesign Concept • Inspired by sadoukas.com/en',
      builtFor: 'Crafted for AKLI Massinissa Sadek (Sadoukas)',
    },
    palette: {
      title: 'USS Fullstack Command Deck',
      placeholder: 'Jump to deck, inspect a project, or switch ship mode...',
      empty: 'No matching deck or command found.',
      sectionsLabel: 'Ship Decks',
      actionsLabel: 'Quick Actions & Missions',
    },
  },
  fr: {
    nav: {
      bridge: 'Passerelle',
      hangar: 'Hangar',
      holodeck: 'Holodeck',
      quarters: 'Quartiers',
      comms: 'Comms',
    },
    navSub: {
      bridge: 'Centre de Commande',
      hangar: 'Projets Déployés',
      holodeck: 'Stack & Simulateur',
      quarters: 'Journal du Capitaine',
      comms: 'Canal Subspatial',
    },
    commandHint: 'Palette',
    modeLabels: {
      standard: 'Ops Standard',
      tactical: 'Alerte Tactique',
      warp: 'Cœur Warp',
    },
    hero: {
      badge: 'USS FULLSTACK • MATRICULE NX-SDK-01 • SECTEUR PARIS',
      headlineTop: 'Ingénierie Web, Mobile & IA',
      headlineAccent: 'De la Maquette à l’Orbite.',
      subheadline:
        'Portfolio d’AKLI Massinissa Sadek (Sadoukas) — Développeur Full Stack concevant des applications mobiles multiplateformes, backends unifiés, automatisations et systèmes sécurisés.',
      primaryCta: 'Entrer dans le Hangar',
      secondaryCta: 'Lancer le Holodeck',
      tertiaryCta: 'Ouvrir les Comms',
      telemetryTitle: 'TÉLÉMÉTRIE PASSERELLE EN DIRECT',
      telemetryItems: [
        { label: 'Commandant de Bord', value: 'AKLI Massinissa Sadek', note: 'Pseudo : @sadoukas' },
        { label: 'Spécialisation', value: 'Full Stack & Mobile', note: 'React, RN, Python, Cloud' },
        { label: 'Coordonnées', value: 'Paris, France', note: 'Hybride & Distanciel' },
        { label: 'Statut Mission', value: 'Ouvert aux Opportunités', note: 'Alternance & Freelance' },
      ],
    },
    hangar: {
      eyebrow: 'PONT 02 // BAIE DU HANGAR',
      title: 'Missions d’Ingénierie Phares',
      subtitle:
        'Applications mobiles, pipelines de données et écosystèmes multi-surfaces conçus des maquettes Figma jusqu’à l’infrastructure cloud.',
      filters: ['Tout', 'Mobile', 'Full-Stack', 'Data & IA'],
      inspectBtn: 'Inspecter le Plan',
      modalChallenge: 'Brief & Objectif',
      modalArchitecture: 'Architecture Système',
      modalHighlights: 'Capacités Clés',
      modalStack: 'Technologies Déployées',
      modalPreview: 'Schéma d’Interface Interactif',
      close: 'Fermer le Schéma',
    },
    holodeck: {
      eyebrow: 'PONT 03 // MATRICE HOLODECK',
      title: 'Arsenal Technique & Labo Interactif',
      subtitle:
        'Explorez la maîtrise technique en UX/UI, Front-End, Cloud Back-End, IA & Automatisation et Cybersécurité — ou testez le Terminal du vaisseau.',
      domainsTab: 'Matrice Systèmes',
      terminalTab: 'Terminal Vaisseau',
      topologyTab: 'Flux d’Architecture',
      readinessLabel: 'Niveau Opérationnel',
      terminalWelcome:
        'TERMINAL USS FULLSTACK v2.6 — Saisissez une commande (`help`, `missions`, `stack`, `log`, `security`, `status`) ou cliquez un raccourci.',
      terminalPlaceholder: 'Entrer une commande (ex: help)...',
      runLabel: 'Exécuter',
      topologySelect: 'Choisir une Topologie',
    },
    quarters: {
      eyebrow: 'PONT 04 // QUARTIERS DU CAPITAINE',
      title: 'Journal du Capitaine & Services',
      subtitle:
        'Parcours entre alternance en entreprise parisienne et création d’applications mobiles en startup.',
      logTitle: 'Journal de Bord',
      servicesTitle: 'Capacités & Services',
      bioTitle: 'Dossier d’Officier',
      bioBody:
        'Basé en région parisienne, AKLI Massinissa Sadek (Sadoukas) relie design produit, développement full-stack web & mobile, intégrations IA et bonnes pratiques de cybersécurité pour livrer des produits rapides, fiables et évolutifs.',
      availabilityBadge: 'ACTIF • OUVERT ALTERNANCE & PROJETS',
    },
    comms: {
      eyebrow: 'PONT 05 // CANAL SUBSPATIAL',
      title: 'Ouvrir une Fréquence',
      subtitle:
        'Un projet web, mobile, une automatisation IA ou une opportunité d’alternance ? Envoyez votre brief directement depuis la passerelle.',
      formName: 'Nom / Organisation',
      formEmail: 'Fréquence de Retour (Email)',
      formSubject: 'Type de Mission',
      formMessage: 'Contenu de la Transmission',
      formSend: 'Transmettre',
      formSentTitle: 'Transmission Enregistrée',
      formSentDesc:
        'Ce prototype front-end a validé votre message localement. Utilisez Linktree ou sadoukas.com pour un envoi réel.',
      formReset: 'Nouvelle Transmission',
      channelsTitle: 'Coordonnées Vérifiées',
    },
    footer: {
      note: 'Concept de Refonte USS Fullstack • Inspiré de sadoukas.com/en',
      builtFor: 'Conçu pour AKLI Massinissa Sadek (Sadoukas)',
    },
    palette: {
      title: 'Console de Commande USS Fullstack',
      placeholder: 'Aller vers un pont, un projet ou changer de mode...',
      empty: 'Aucun pont ou commande correspondant.',
      sectionsLabel: 'Ponts du Vaisseau',
      actionsLabel: 'Actions Rapides & Missions',
    },
  },
};

export const MISSIONS: ProjectMission[] = [
  {
    id: 'optiscio',
    code: 'MSN-01 // OPTISCIO',
    name: 'Optiscio',
    category: 'Mobile',
    platformLabel: 'iOS & Android Mobile App',
    tagline: {
      en: 'Personalized nutrition planning engineered around macros, micronutrients, and training-day periodization.',
      fr: 'Application mobile de planification nutritionnelle personnalisée : macros, micronutriments et périodisation.',
    },
    summary: {
      en: 'Optiscio turns complex athletic nutrition science into an intuitive mobile experience—dynamically calibrating daily calorie, macronutrient, and micronutrient targets across training and recovery cycles.',
      fr: 'Optiscio transforme la nutrition sportive en expérience mobile fluide : calcul dynamique des apports en macros, micronutriments et ajustement selon les jours d’entraînement.',
    },
    challenge: {
      en: 'Standard calorie trackers ignore periodized training intensity and micronutrient balance. Optiscio needed a crisp, responsive mobile UX capable of adapting meal plans dynamically without overwhelming the athlete.',
      fr: 'Les trackers classiques ignorent la périodisation de l’entraînement et les micronutriments. Optiscio devait offrir une interface mobile claire et réactive pour ajuster les plans automatiquement.',
    },
    architecture: {
      en: [
        'Cross-platform React Native + Expo client with fluid state transitions',
        'Periodization engine adjusting targets by training load & recovery day',
        'Structured relational schema tracking macro & micronutrient breakdowns',
      ],
      fr: [
        'Client multiplateforme React Native + Expo à haute réactivité',
        'Moteur de périodisation ajustant les cibles selon la charge d’entraînement',
        'Base structurée pour le suivi granulaire des macro et micronutriments',
      ],
    },
    highlights: {
      en: [
        'Macro & micronutrient precision tracking',
        'Training-day vs. rest-day periodization',
        'Mobile-first visual feedback and clear daily progression',
      ],
      fr: [
        'Suivi précis des macro et micronutriments',
        'Périodisation jours d’entraînement vs repos',
        'Visualisation mobile claire de la progression quotidienne',
      ],
    },
    stack: ['React Native', 'Expo', 'TypeScript', 'Figma', 'REST API', 'Cloud DB'],
    accentColor: '#34d399',
    telemetry: [
      { label: { en: 'Targets', fr: 'Cibles' }, value: 'Macros + Micros' },
      { label: { en: 'Cycle', fr: 'Cycle' }, value: 'Periodized' },
      { label: { en: 'Surface', fr: 'Surface' }, value: 'iOS / Android' },
    ],
    previewType: 'optiscio',
  },
  {
    id: 'frugace',
    code: 'MSN-02 // FRUGACE',
    name: 'Frugace',
    category: 'Data & AI',
    platformLabel: 'Mobile Data Pipeline & Optimizer',
    tagline: {
      en: 'Grocery budget optimization app computing the smartest combination of stores and deals.',
      fr: 'Application d’optimisation du budget courses calculant la meilleure combinaison magasins et promotions.',
    },
    summary: {
      en: 'Frugace pairs a mobile data pipeline with basket-optimization logic to help shoppers slash grocery bills—evaluating prices, promos, and multi-store trade-offs automatically.',
      fr: 'Frugace combine un pipeline de données mobile et un algorithme d’optimisation de panier pour identifier automatiquement les meilleurs prix et promotions multi-enseignes.',
    },
    challenge: {
      en: 'Comparing fragmented grocery promotions across multiple supermarkets manually is tedious and error-prone. Frugace needed automated data ingestion and fast combinatorial basket scoring.',
      fr: 'Comparer manuellement des promotions fragmentées entre enseignes est fastidieux. Frugace devait automatiser l’ingestion des données et optimiser les paniers rapidement.',
    },
    architecture: {
      en: [
        'Automated data pipeline normalizing catalog & promotional pricing feeds',
        'Optimization solver calculating best single-store or split-store combinations',
        'Cross-platform mobile UI surfacing instant savings and shopping checklists',
      ],
      fr: [
        'Pipeline de données normalisant catalogues et offres promotionnelles',
        'Solveur calculant la combinaison optimale d’enseignes et de remises',
        'Interface mobile affichant les économies estimées et listes optimisées',
      ],
    },
    highlights: {
      en: [
        'Multi-store & deal combination optimizer',
        'Automated catalog data pipeline',
        'Actionable budget-saving recommendations on mobile',
      ],
      fr: [
        'Optimisation multi-enseignes et promotions',
        'Pipeline automatisé d’ingestion de données',
        'Recommandations concrètes d’économies sur mobile',
      ],
    },
    stack: ['React Native', 'Python', 'Data Pipeline', 'Optimization', 'GCP / Cloud'],
    accentColor: '#f59e0b',
    telemetry: [
      { label: { en: 'Engine', fr: 'Moteur' }, value: 'Deal Solver' },
      { label: { en: 'Pipeline', fr: 'Pipeline' }, value: 'Automated' },
      { label: { en: 'Surface', fr: 'Surface' }, value: 'iOS / Android' },
    ],
    previewType: 'frugace',
  },
  {
    id: 'pawlity',
    code: 'MSN-03 // PAWLITY',
    name: 'Pawlity',
    category: 'Full-Stack',
    platformLabel: 'Multi-Surface Marketplace Ecosystem',
    tagline: {
      en: 'Pet services marketplace uniting a client app, partner portal, admin back-office, and website on one unified backend.',
      fr: 'Marketplace de services animaliers unifiant app client, portail partenaire, back-office admin et site web sur un backend unique.',
    },
    summary: {
      en: 'Pawlity is an end-to-end multi-surface platform connecting pet owners with trusted service providers—engineered around a single source of truth with strict role-based security.',
      fr: 'Pawlity est une plateforme multi-surfaces complète reliant propriétaires d’animaux et prestataires autour d’un backend unifié et d’une sécurité par rôles stricte.',
    },
    challenge: {
      en: 'Synchronizing bookings, provider availability, moderation, and web discovery across four distinct interfaces without data drift or security leaks between user roles.',
      fr: 'Synchroniser réservations, disponibilités prestataires, modération et vitrine web sur quatre interfaces sans duplication ni faille d’accès entre rôles.',
    },
    architecture: {
      en: [
        'Four coordinated surfaces: Client Mobile App, Partner Portal, Admin Back-Office, Web',
        'Unified backend with Row Level Security (RLS) isolating client, partner, and admin scopes',
        'Serverless / Edge Functions handling real-time state updates and marketplace workflows',
      ],
      fr: [
        'Quatre surfaces coordonnées : App Client, Portail Partenaire, Back-Office Admin, Web',
        'Backend unifié avec politiques Row Level Security (RLS) par rôle',
        'Fonctions Serverless / Edge orchestrant réservations et workflows',
      ],
    },
    highlights: {
      en: [
        '4 synchronized surfaces sharing 1 unified backend',
        'Role-isolated RLS security policies',
        'End-to-end UX/UI from Figma prototypes to production deployment',
      ],
      fr: [
        '4 surfaces synchronisées sur 1 backend unifié',
        'Sécurité stricte par politiques RLS',
        'Conception complète de Figma jusqu’à la mise en production',
      ],
    },
    stack: ['React', 'React Native', 'TypeScript', 'Supabase', 'RLS', 'Edge Functions'],
    accentColor: '#38bdf8',
    telemetry: [
      { label: { en: 'Surfaces', fr: 'Surfaces' }, value: '4 Unified' },
      { label: { en: 'Security', fr: 'Sécurité' }, value: 'RLS Enforced' },
      { label: { en: 'Backend', fr: 'Backend' }, value: 'Single Core' },
    ],
    previewType: 'pawlity',
  },
];

export const SKILL_DOMAINS: SkillDomain[] = [
  {
    id: 'ux-ui',
    title: { en: 'UX/UI & Product Design', fr: 'Design UX/UI & Produit' },
    subtitle: {
      en: 'Wireframes, design systems, and interactive prototypes built before a single line of code ships.',
      fr: 'Wireframes, systèmes de design et prototypes interactifs pensés avant le code.',
    },
    readiness: 94,
    items: [
      { name: 'Figma', detail: { en: 'Component systems & interactive flows', fr: 'Design systems & prototypes interactifs' } },
      { name: 'Material Design', detail: { en: 'Accessible hierarchy & mobile ergonomics', fr: 'Hiérarchie accessible & ergonomie mobile' } },
      { name: 'Wireframing', detail: { en: 'Rapid product architecture & user journeys', fr: 'Architecture produit & parcours utilisateurs' } },
    ],
  },
  {
    id: 'frontend',
    title: { en: 'Front-End & Mobile', fr: 'Front-End & Mobile' },
    subtitle: {
      en: 'High-contrast, responsive web interfaces and cross-platform iOS/Android mobile applications.',
      fr: 'Interfaces web réactives et applications mobiles multiplateformes iOS/Android.',
    },
    readiness: 96,
    items: [
      { name: 'React & TypeScript', detail: { en: 'Modular SPAs, portals & admin back-offices', fr: 'SPA modulaires, portails & back-offices' } },
      { name: 'React Native & Expo', detail: { en: 'Cross-platform mobile apps from scratch', fr: 'Apps mobiles multiplateformes de zéro' } },
      { name: 'Responsive Systems', detail: { en: 'Adaptive layouts across desktop & mobile', fr: 'Layouts adaptatifs desktop & mobile' } },
    ],
  },
  {
    id: 'backend',
    title: { en: 'Back-End & Cloud', fr: 'Back-End & Cloud' },
    subtitle: {
      en: 'Unified APIs, serverless functions, relational data modeling, and cloud deployment.',
      fr: 'APIs unifiées, fonctions serverless, modélisation relationnelle et déploiement cloud.',
    },
    readiness: 92,
    items: [
      { name: 'Python (Flask / Django)', detail: { en: 'APIs, data pipelines & backend services', fr: 'APIs, pipelines de données & services' } },
      { name: 'Node.js & Edge Functions', detail: { en: 'Serverless logic & event-driven webhooks', fr: 'Logique serverless & webhooks réactifs' } },
      { name: 'Supabase & GCP', detail: { en: 'Unified Postgres backends & cloud infrastructure', fr: 'Backends Postgres unifiés & infra Google Cloud' } },
    ],
  },
  {
    id: 'ai-auto',
    title: { en: 'AI & Business Automation', fr: 'IA & Automatisation' },
    subtitle: {
      en: 'Conversational AI assistants and enterprise workflow synchronization that eliminate manual friction.',
      fr: 'Agents IA conversationnels et synchronisation de processus métier sans friction.',
    },
    readiness: 90,
    items: [
      { name: 'ChatGPT / LLM APIs', detail: { en: 'Custom prompt pipelines & intelligent assistants', fr: 'Intégration d’APIs LLM & assistants métier' } },
      { name: 'Botpress', detail: { en: 'Conversational AI agents & guided workflows', fr: 'Agents IA conversationnels & scénarios' } },
      { name: 'Power Automate', detail: { en: 'Enterprise process automation & data sync', fr: 'Automatisation de processus & synchro SI' } },
    ],
  },
  {
    id: 'security',
    title: { en: 'Security & Data Governance', fr: 'Sécurité & Données' },
    subtitle: {
      en: 'Security-by-design schemas, strict tenant isolation, and proactive vulnerability awareness.',
      fr: 'Schémas sécurisés dès la conception, isolation stricte et sensibilisation cybersécurité.',
    },
    readiness: 89,
    items: [
      { name: 'Row Level Security (RLS)', detail: { en: 'Fine-grained role & tenant access enforcement', fr: 'Contrôle d’accès granulaire par rôle' } },
      { name: 'Database Structuring', detail: { en: 'Normalized relational modeling & integrity', fr: 'Modélisation relationnelle & intégrité' } },
      { name: 'Cybersecurity Audits', detail: { en: 'OWASP awareness, auth hardening & least privilege', fr: 'Bonnes pratiques OWASP & moindre privilège' } },
    ],
  },
];

export const LOG_ENTRIES: LogEntry[] = [
  {
    id: 'paris-apprenticeship',
    stardate: 'LOG 01 // ENTERPRISE SECTOR',
    period: { en: 'Parisian Company • Apprenticeship', fr: 'Entreprise Parisienne • Alternance' },
    role: { en: 'Full Stack Developer & Automation Engineer', fr: 'Développeur Full Stack & Automatisation' },
    sector: { en: 'Paris, France', fr: 'Paris, France' },
    summary: {
      en: 'Engineered full-stack web solutions, designed UI workflows, automated internal business processes, and integrated conversational AI capabilities into live operations.',
      fr: 'Développement web full-stack, conception UI, automatisation des processus métier et intégration de solutions d’intelligence artificielle conversationnelle.',
    },
    outcomes: {
      en: [
        'Designed and shipped responsive web interfaces from UX wireframes',
        'Connected Microsoft Power Automate flows with enterprise data sources',
        'Integrated ChatGPT API & Botpress conversational agents into workflows',
      ],
      fr: [
        'Conception et déploiement d’interfaces web depuis les maquettes UX',
        'Automatisation de flux métier via Microsoft Power Automate',
        'Intégration d’agents Botpress et API ChatGPT en environnement réel',
      ],
    },
    tags: ['Full Stack Web', 'UI Design', 'Power Automate', 'Botpress', 'ChatGPT API'],
  },
  {
    id: 'startup-mobile',
    stardate: 'LOG 02 // STARTUP FOUNDRY',
    period: { en: 'Startup Environment • Zero-to-One', fr: 'Environnement Startup • De Zéro à Production' },
    role: { en: 'Mobile & Full Stack Product Engineer', fr: 'Ingénieur Produit Mobile & Full Stack' },
    sector: { en: 'Paris Metro', fr: 'Région Parisienne' },
    summary: {
      en: 'Architected cross-platform mobile applications and multi-surface ecosystems from scratch—owning Figma design, React Native builds, cloud backends, and RLS security.',
      fr: 'Architecture d’applications mobiles multiplateformes et d’écosystèmes multi-surfaces de zéro : design Figma, React Native, backend cloud et sécurité RLS.',
    },
    outcomes: {
      en: [
        'Built iOS/Android mobile apps with React Native, Expo, and TypeScript',
        'Unified web, partner, admin, and mobile clients under one backend',
        'Structured databases with Row Level Security and serverless Edge Functions',
      ],
      fr: [
        'Développement d’apps iOS/Android avec React Native, Expo et TypeScript',
        'Unification web, portail partenaire, admin et mobile sur un backend unique',
        'Structuration BDD avec Row Level Security et fonctions Edge serverless',
      ],
    },
    tags: ['React Native', 'Expo', 'Supabase', 'RLS', 'Multi-Surface'],
  },
  {
    id: 'independent-labs',
    stardate: 'LOG 03 // SADOUKAS LABS',
    period: { en: 'Independent Engineering • Ongoing', fr: 'Ingénierie Indépendante • Continu' },
    role: { en: 'Full Stack Architect & Creator (Sadoukas)', fr: 'Architecte Full Stack & Créateur (Sadoukas)' },
    sector: { en: 'Île-de-France / Global', fr: 'Île-de-France / International' },
    summary: {
      en: 'Designing bespoke websites, mobile apps, data pipelines, and AI-enabled tools like Optiscio and Frugace—bridging sharp UI craft with measurable real-world utility.',
      fr: 'Création de sites sur-mesure, apps mobiles, pipelines de données et outils IA comme Optiscio et Frugace, alliant design soigné et utilité concrète.',
    },
    outcomes: {
      en: [
        'Custom web platforms & brand-forward interactive portfolios',
        'Data optimization engines and nutrition/budget mobile products',
        'End-to-end delivery from architecture discovery to cloud deployment',
      ],
      fr: [
        'Plateformes web sur-mesure et portfolios interactifs à forte identité',
        'Moteurs d’optimisation de données et applications mobiles utiles',
        'Livraison complète de l’architecture jusqu’au déploiement cloud',
      ],
    },
    tags: ['Python', 'React', 'GCP', 'Product Strategy', 'Cybersecurity'],
  },
];

export const SERVICE_MODULES: ServiceModule[] = [
  {
    id: 'web-platforms',
    code: 'MOD-01',
    title: { en: 'Custom Websites & Web Apps', fr: 'Sites & Applications Web Sur-Mesure' },
    description: {
      en: 'High-impact responsive web applications, SaaS dashboards, and portals crafted with React, TypeScript, and modern UI craft.',
      fr: 'Applications web réactives, tableaux de bord SaaS et portails conçus avec React, TypeScript et un design moderne.',
    },
    deliverables: {
      en: ['Figma UX/UI prototype', 'Responsive React / TS build', 'SEO & performance tuning'],
      fr: ['Prototype UX/UI Figma', 'Code React / TS réactif', 'Optimisation SEO & perfs'],
    },
  },
  {
    id: 'mobile-apps',
    code: 'MOD-02',
    title: { en: 'Cross-Platform Mobile Apps', fr: 'Applications Mobiles Multiplateformes' },
    description: {
      en: 'Native-feeling iOS & Android applications built with React Native and Expo, backed by scalable cloud APIs.',
      fr: 'Applications iOS & Android fluides sous React Native et Expo, connectées à des APIs cloud évolutives.',
    },
    deliverables: {
      en: ['iOS & Android shared codebase', 'Offline-aware state & UX', 'Store-ready architecture'],
      fr: ['Base de code iOS & Android', 'UX fluide & gestion d’état', 'Architecture prête pour les stores'],
    },
  },
  {
    id: 'ai-automation',
    code: 'MOD-03',
    title: { en: 'AI Integration & Automation', fr: 'Intégration IA & Automatisation' },
    description: {
      en: 'Conversational AI assistants (ChatGPT API, Botpress) and workflow automation (Power Automate) tailored to your business rules.',
      fr: 'Assistants IA conversationnels (API ChatGPT, Botpress) et automatisation métier (Power Automate) adaptés à vos règles.',
    },
    deliverables: {
      en: ['LLM / Botpress agent setup', 'Power Automate connectors', 'API orchestration'],
      fr: ['Agents LLM / Botpress', 'Connecteurs Power Automate', 'Orchestration d’APIs'],
    },
  },
  {
    id: 'cloud-security',
    code: 'MOD-04',
    title: { en: 'Unified Backends & Security', fr: 'Backends Unifiés & Sécurité' },
    description: {
      en: 'Clean relational schemas, Supabase/Python/Node backends, Edge Functions, and Row Level Security policies built for multi-role apps.',
      fr: 'Schémas relationnels propres, backends Supabase/Python/Node, Edge Functions et politiques RLS pour apps multi-rôles.',
    },
    deliverables: {
      en: ['Database & RLS architecture', 'REST & Serverless APIs', 'Security hygiene review'],
      fr: ['Architecture BDD & RLS', 'APIs REST & Serverless', 'Revue de sécurité'],
    },
  },
];

export const TOPOLOGY_FLOWS: TopologyFlow[] = [
  {
    id: 'multi-surface',
    name: { en: 'Unified Multi-Surface Core (Pawlity Pattern)', fr: 'Cœur Multi-Surfaces Unifié (Modèle Pawlity)' },
    description: {
      en: 'Four independent client surfaces communicating securely with a single source-of-truth backend guarded by RLS.',
      fr: 'Quatre surfaces clientes communiquant de façon sécurisée avec un backend unique protégé par RLS.',
    },
    nodes: [
      { id: 'n1', label: 'Client + Partner + Admin + Web', sub: { en: 'React / React Native Surfaces', fr: 'Surfaces React / React Native' } },
      { id: 'n2', label: 'Auth & Edge Gateway', sub: { en: 'JWT + Role Claims', fr: 'JWT + Rôles' } },
      { id: 'n3', label: 'Postgres + RLS Policies', sub: { en: 'Row-Level Isolation', fr: 'Isolation par Ligne' } },
      { id: 'n4', label: 'Realtime & Webhooks', sub: { en: 'Synced Marketplace State', fr: 'État Synchronisé' } },
    ],
  },
  {
    id: 'ai-automation',
    name: { en: 'AI + Enterprise Automation Pipeline', fr: 'Pipeline IA & Automatisation Entreprise' },
    description: {
      en: 'Conversational intake enriched by LLM reasoning and dispatched automatically into business tools.',
      fr: 'Collecte conversationnelle enrichie par LLM et synchronisée automatiquement vers les outils métier.',
    },
    nodes: [
      { id: 'n1', label: 'Botpress / Web UI', sub: { en: 'Conversational Capture', fr: 'Interface Conversationnelle' } },
      { id: 'n2', label: 'ChatGPT / LLM API', sub: { en: 'Intent & Structured JSON', fr: 'Intention & JSON Structuré' } },
      { id: 'n3', label: 'Power Automate / Edge', sub: { en: 'Business Rule Routing', fr: 'Routage Métier' } },
      { id: 'n4', label: 'CRM / Cloud Store', sub: { en: 'Audited Sync Output', fr: 'Synchronisation Auditée' } },
    ],
  },
  {
    id: 'data-optimizer',
    name: { en: 'Mobile Data Optimizer (Frugace Pattern)', fr: 'Optimiseur de Données Mobile (Modèle Frugace)' },
    description: {
      en: 'Automated ingestion pipeline normalizing store pricing feeds into fast mobile basket recommendations.',
      fr: 'Pipeline d’ingestion normalisant les prix pour calculer rapidement le panier optimal sur mobile.',
    },
    nodes: [
      { id: 'n1', label: 'Store & Promo Feeds', sub: { en: 'Raw Catalog Ingestion', fr: 'Ingestion Catalogues' } },
      { id: 'n2', label: 'Python Normalization', sub: { en: 'Cleaning & Unit Matching', fr: 'Nettoyage & Unités' } },
      { id: 'n3', label: 'Basket Solver API', sub: { en: 'Deal Combination Engine', fr: 'Moteur de Combinaisons' } },
      { id: 'n4', label: 'Expo Mobile Client', sub: { en: 'Instant Savings View', fr: 'Vue Économies Instantanée' } },
    ],
  },
];
