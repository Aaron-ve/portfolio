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

export type TechCategoryKey =
  | 'languages'
  | 'frontend'
  | 'backend'
  | 'database'
  | 'integrations'
  | 'tools';

export interface TechStackItem {
  id: string;
  name: string;
  description: Record<Locale, string>;
  confirmed: boolean;
}

export interface EngineeringProject {
  id: string;
  order: string;
  code: string;
  name: string;
  tagline: Record<Locale, string>;
  category: Record<Locale, string>;
  industry: Record<Locale, string>;
  section: 'mine' | 'client';
  platform: string;
  statusBadge: string;
  accent: 'emerald' | 'amber' | 'sky';
  imageUrl: string;
  uiScreens?: { label: string; src: string }[];
  stackVerification: 'verified' | 'editable-placeholder';
  verificationSource: Record<Locale, string>;
  overview: Record<Locale, string>;
  objectives: Record<Locale, string[]>;
  problem: Record<Locale, string>;
  solution: Record<Locale, string>;
  description: Record<Locale, string>;
  actionType: 'drag' | 'shuttlebay';
  highlights: Record<Locale, string[]>;
  techGroups: Record<TechCategoryKey, TechStackItem[]>;
  candidateOptions?: Record<TechCategoryKey, TechStackItem[]>;
  stack: string[];
  liveDemoUrl?: string;
  githubUrl?: string;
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

export const TECH_GROUP_LABELS: Record<TechCategoryKey, Record<Locale, string>> = {
  languages: { en: 'Programming Languages', fr: 'Langages de Programmation' },
  frontend: { en: 'Frontend & Mobile', fr: 'Frontend & Mobile' },
  backend: { en: 'Backend Technologies', fr: 'Technologies Backend' },
  database: { en: 'Database Technologies', fr: 'Bases de Données' },
  integrations: { en: 'AI & Integrations', fr: 'IA & Intégrations' },
  tools: { en: 'Development Tools', fr: 'Outils de Développement' },
};

const placeholderItem = (
  id: string,
  name: string,
  enDesc: string,
  frDesc: string
): TechStackItem => ({
  id,
  name,
  description: { en: enDesc, fr: frDesc },
  confirmed: false,
});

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
    category: { en: 'Full-Stack Web Application', fr: 'Application Web Full-Stack' },
    industry: { en: 'Education Technology', fr: 'EdTech / Enseignement Supérieur' },
    section: 'mine',
    platform: 'Web Application · React + Node.js + MySQL',
    statusBadge: '2026 · WEB PORTAL',
    accent: 'sky',
    imageUrl:
      'https://images.openai.com/static-rsc-4/fJ6cdquRZYp1jq4EUWfWBl-mcCZAf3JHG99SKmY7mT1Oy4VmqqLKplfSPjY903wbwQqGN1ByZr6XWtA8C-wq3LbxIy-YEB5D1GH_Z3NrXdg0FlhNIE-7jDu59EsMBq2cWNOMQUPVDZmIw_Ds0fd1xpTUKtkezqee6noHyxgchYQ?purpose=inline',
    stackVerification: 'editable-placeholder',
    verificationSource: {
      en: 'Tailored web portal stack (JavaScript, HTML5, CSS3, SQL, React, Express, MySQL) — customizable via Case Study.',
      fr: 'Stack portail web adaptée (JavaScript, HTML5, CSS3, SQL, React, Express, MySQL) — modifiable dans l’étude.',
    },
    overview: {
      en: 'Centralized academic internship management portal built for Wollega University to coordinate student applications, supervisor assignments, placement approvals, and final evaluations.',
      fr: 'Portail centralisé de gestion des stages conçu pour Wollega University afin de coordonner candidatures, encadrement, affectations et évaluations.',
    },
    objectives: {
      en: [
        'Digitize student internship applications and advisor approval workflows',
        'Eliminate manual paper logbooks with structured weekly progress tracking',
        'Unify university coordinators, industry supervisors, and administrators in one portal',
      ],
      fr: [
        'Numériser les candidatures et circuits de validation académique',
        'Remplacer les carnets papier par un suivi hebdomadaire structuré',
        'Réunir coordinateurs, maîtres de stage et administration sur un portail unique',
      ],
    },
    problem: {
      en: 'University internship placement relied on fragmented spreadsheets and paper forms, causing delayed advisor sign-offs and inconsistent student tracking.',
      fr: 'Le placement en stage reposait sur des tableurs dispersés et fiches papier, entraînant des retards de validation.',
    },
    solution: {
      en: 'Designed a structured role-based web portal automating applications, company placement matching, progress logs, and final grading sheets.',
      fr: 'Conception d’un portail web par rôles automatisant candidatures, affectations, suivis et grilles d’évaluation.',
    },
    description: {
      en: 'End-to-end university internship placement, supervisor tracking, attendance logs, and evaluation workflow for Wollega University.',
      fr: 'Plateforme complète de placement en stage universitaire, suivi des encadrants et évaluations pour Wollega University.',
    },
    actionType: 'drag',
    highlights: {
      en: [
        'Student management & internship application portal',
        'Supervisor assignment & placement matching',
        'Progress tracking, reports & final evaluations',
        'Administrative oversight dashboard',
      ],
      fr: [
        'Gestion des étudiants et candidatures aux stages',
        'Affectation des tuteurs et placement en entreprise',
        'Suivi de progression, rapports et évaluations finales',
        'Tableau de bord administratif',
      ],
    },
    techGroups: {
      languages: [
        {
          id: 'javascript',
          name: 'JavaScript',
          description: {
            en: 'Client workflows & Node.js server validation logic.',
            fr: 'Logique frontend et serveur Node.js.',
          },
          confirmed: true,
        },
        {
          id: 'html',
          name: 'HTML5',
          description: {
            en: 'Semantic academic forms, tables & application markup.',
            fr: 'Formulaires académiques et tableaux sémantiques HTML5.',
          },
          confirmed: true,
        },
        {
          id: 'css',
          name: 'CSS3',
          description: {
            en: 'Responsive dashboard layout & print-ready evaluation styles.',
            fr: 'Mise en page responsive et feuilles d’évaluation CSS3.',
          },
          confirmed: true,
        },
        {
          id: 'sql',
          name: 'SQL',
          description: {
            en: 'Relational queries for students, placements & supervisor grading.',
            fr: 'Requêtes SQL pour étudiants, stages et évaluations.',
          },
          confirmed: true,
        },
      ],
      frontend: [
        {
          id: 'react',
          name: 'React.js',
          description: {
            en: 'Role-based UI for students, advisors & host supervisors.',
            fr: 'Interface React par rôle pour étudiants, tuteurs et entreprises.',
          },
          confirmed: true,
        },
        {
          id: 'tailwind',
          name: 'Tailwind CSS',
          description: {
            en: 'Clean utility styling across placement tables & progress forms.',
            fr: 'Design utilitaire responsive pour suivis et formulaires.',
          },
          confirmed: true,
        },
        {
          id: 'bootstrap',
          name: 'Bootstrap',
          description: {
            en: 'Structured grid layout & accessible academic modal controls.',
            fr: 'Grille et composants d’administration Bootstrap.',
          },
          confirmed: true,
        },
      ],
      backend: [
        {
          id: 'node',
          name: 'Node.js',
          description: {
            en: 'Server runtime managing internship approvals & reports.',
            fr: 'Serveur Node.js gérant validations et rapports de stage.',
          },
          confirmed: true,
        },
        {
          id: 'express',
          name: 'Express.js',
          description: {
            en: 'Structured REST routes for applications & evaluations.',
            fr: 'Routes REST Express.js pour candidatures et notations.',
          },
          confirmed: true,
        },
        {
          id: 'rest',
          name: 'REST API',
          description: {
            en: 'Role-guarded JSON endpoints across departments.',
            fr: 'Endpoints JSON sécurisés par département.',
          },
          confirmed: true,
        },
      ],
      database: [
        {
          id: 'mysql',
          name: 'MySQL',
          description: {
            en: 'Relational storage for student cohorts, placements & logbooks.',
            fr: 'Base relationnelle MySQL pour cohortes, stages et carnets.',
          },
          confirmed: true,
        },
      ],
      integrations: [],
      tools: [
        {
          id: 'git',
          name: 'Git & GitHub',
          description: {
            en: 'Version control & collaborative repository workflow.',
            fr: 'Gestion de version Git et dépôt GitHub.',
          },
          confirmed: true,
        },
        {
          id: 'vscode',
          name: 'VS Code',
          description: {
            en: 'Full-stack JavaScript & SQL development IDE.',
            fr: 'IDE principal pour développement web et SQL.',
          },
          confirmed: true,
        },
        {
          id: 'postman',
          name: 'Postman',
          description: {
            en: 'REST endpoint testing for student & supervisor roles.',
            fr: 'Tests d’API REST par rôle sous Postman.',
          },
          confirmed: true,
        },
      ],
    },
    candidateOptions: {
      languages: [
        placeholderItem('javascript', 'JavaScript', 'Client & server application scripting.', 'Langage applicatif client et serveur.'),
        placeholderItem('typescript', 'TypeScript', 'Typed interfaces for academic & placement models.', 'Typage statique des modèles académiques.'),
        placeholderItem('html', 'HTML5', 'Semantic web document structure.', 'Structure sémantique HTML5.'),
        placeholderItem('css', 'CSS3', 'Responsive dashboard styling & layout.', 'Mise en page CSS3 responsive.'),
        placeholderItem('sql', 'SQL', 'Relational queries for student & placement tables.', 'Requêtes SQL relationnelles.'),
      ],
      frontend: [
        placeholderItem('react', 'React.js', 'Component-based university portal UI.', 'Interface modulaire en React.js.'),
        placeholderItem('tailwind', 'Tailwind CSS', 'Utility-first responsive UI components.', 'Styles utilitaires responsives Tailwind.'),
        placeholderItem('bootstrap', 'Bootstrap', 'Grid system and prebuilt admin UI widgets.', 'Grille et composants UI Bootstrap.'),
      ],
      backend: [
        placeholderItem('node', 'Node.js', 'Asynchronous server runtime environment.', 'Environnement d’exécution serveur Node.js.'),
        placeholderItem('express', 'Express.js', 'Structured REST API router & middleware.', 'Routeur et middlewares Express.js.'),
        placeholderItem('rest', 'REST API', 'JSON endpoints for applications & evaluations.', 'Points d’accès REST JSON.'),
      ],
      database: [
        placeholderItem('mysql', 'MySQL', 'Relational database for student & grade records.', 'Base relationnelle MySQL.'),
        placeholderItem('mongo', 'MongoDB', 'NoSQL document storage for internship logs.', 'Base documentaire MongoDB.'),
      ],
      integrations: [],
      tools: [
        placeholderItem('git', 'Git / GitHub', 'Version control and collaborative repository hosting.', 'Gestion de versions Git & GitHub.'),
        placeholderItem('vscode', 'VS Code', 'Primary full-stack code editor.', 'Éditeur principal VS Code.'),
        placeholderItem('postman', 'Postman', 'REST API endpoint testing & collections.', 'Tests et collections d’API Postman.'),
      ],
    },
    stack: ['JavaScript', 'React.js', 'Tailwind CSS', 'Node.js', 'Express.js', 'MySQL'],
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
    category: { en: 'AI-Powered Dating & Social Discovery', fr: 'Rencontres IA & Découverte Sociale' },
    industry: { en: 'Social Technology', fr: 'Technologie Sociale' },
    section: 'mine',
    platform: 'React PWA + Android (Capacitor) + Node.js API',
    statusBadge: 'VERIFIED FROM REPO · 2026',
    accent: 'amber',
    imageUrl: '/images/buna-feed.jpg',
    uiScreens: [
      { label: 'Welcome', src: '/images/buna-welcome.jpg' },
      { label: 'Discover Feed', src: '/images/buna-feed.jpg' },
      { label: 'Onboarding', src: '/images/buna-onboarding.jpg' },
      { label: 'Sign In', src: '/images/buna-signin.jpg' },
    ],
    stackVerification: 'verified',
    verificationSource: {
      en: 'Confirmed via Buna_dating_github/backend/package.json, mobile/package.json & source routes.',
      fr: 'Confirmé via Buna_dating_github/backend/package.json, mobile/package.json et routes sources.',
    },
    overview: {
      en: 'Culturally grounded AI dating and social discovery platform built for the Ethiopian & Habesha diaspora community—combining compatibility matching, biometric selfie verification, short-form reels, social feeds, stories, real-time WebSocket chat, and calling.',
      fr: 'Plateforme sociale de rencontres ancrée dans la culture éthiopienne et la diaspora — combinant matching IA, vérification faciale biométrique, reels, stories, messagerie WebSocket et appels.',
    },
    objectives: {
      en: [
        'Deliver mobile-first swipe discovery with cultural heritage & compatibility scoring',
        'Prevent fake or duplicate accounts using automated TensorFlow.js & Face-API biometric verification',
        'Foster authentic conversations via WebSocket chat, icebreakers, Reels, Stories, and voice/video calls',
      ],
      fr: [
        'Offrir une découverte mobile-first avec compatibilité culturelle',
        'Bloquer les faux profils via vérification biométrique TensorFlow.js & Face-API',
        'Fluidifier les échanges avec WebSockets, amorces IA, Reels, Stories et appels audio/vidéo',
      ],
    },
    problem: {
      en: 'Mainstream dating apps lack cultural alignment filters, verified identity safety, and organic community formats for Ethiopian singles worldwide.',
      fr: 'Les applications classiques manquent de filtres culturels, de vérification d’identité fiable et de formats communautaires adaptés.',
    },
    solution: {
      en: 'Engineered a dual React + Capacitor mobile app backed by a Node.js 22 / Express 5 REST + WebSocket API, MySQL relational & encrypted biometric databases, Firebase services, and on-server Face-API/TensorFlow verification.',
      fr: 'Architecture React + Capacitor appuyée par une API Node.js 22 / Express 5 + WebSockets, MySQL avec coffre biométrique chiffré, Firebase et vérification faciale TensorFlow.js.',
    },
    description: {
      en: 'Verified production stack: Node.js + Express 5 + MySQL + Firebase + WebSockets + React 19 + TypeScript + Capacitor Android + TensorFlow.js Face Verification.',
      fr: 'Stack vérifiée : Node.js + Express 5 + MySQL + Firebase + WebSockets + React 19 + TypeScript + Capacitor Android + Vérification faciale TensorFlow.js.',
    },
    actionType: 'drag',
    highlights: {
      en: [
        'AI compatibility scoring, Top Picks & smart conversation starters',
        'Biometric face liveness verification (@vladmandic/human & TFJS)',
        'Stories, Social Feed & short-form Reels creator flow',
        'Real-time WebSocket chat & audio/video call signaling',
      ],
      fr: [
        'Score de compatibilité IA, Top Picks et amorces de discussion',
        'Vérification biométrique faciale (@vladmandic/human & TFJS)',
        'Stories, Fil social et Reels vidéo courts',
        'Chat WebSocket temps réel et appels audio/vidéo',
      ],
    },
    techGroups: {
      languages: [
        {
          id: 'javascript',
          name: 'JavaScript',
          description: {
            en: 'Node.js 22 ESM backend server, routes, AI libs & integration test suite.',
            fr: 'Serveur backend Node.js 22, routes API, modules IA et tests.',
          },
          confirmed: true,
        },
        {
          id: 'typescript',
          name: 'TypeScript',
          description: {
            en: 'Strictly typed React mobile/PWA UI, auth contexts & API client.',
            fr: 'Typage strict du client mobile React, contextes et appels API.',
          },
          confirmed: true,
        },
        {
          id: 'html',
          name: 'HTML5',
          description: {
            en: 'Mobile PWA & Admin web entry shell documents.',
            fr: 'Structure HTML5 PWA mobile et console d’administration.',
          },
          confirmed: true,
        },
        {
          id: 'css',
          name: 'CSS3',
          description: {
            en: 'Custom Buna Heritage Editorial design tokens and animations.',
            fr: 'Design system éditorial Buna Heritage et animations CSS3.',
          },
          confirmed: true,
        },
        {
          id: 'sql',
          name: 'SQL',
          description: {
            en: 'Relational migrations, parameterized queries & encrypted biometric schema.',
            fr: 'Migrations SQL, requêtes paramétrées et schéma biométrique chiffré.',
          },
          confirmed: true,
        },
      ],
      frontend: [
        {
          id: 'react',
          name: 'React 19',
          description: {
            en: 'Mobile-first UI, feed, explore, reels, chat & video call pages.',
            fr: 'Interface mobile-first (feed, reels, chat et appels vidéo).',
          },
          confirmed: true,
        },
        {
          id: 'tailwind',
          name: 'Tailwind CSS',
          description: {
            en: 'Responsive design system utilities & editorial dark/warm surfaces.',
            fr: 'Système utilitaire responsive Tailwind CSS.',
          },
          confirmed: true,
        },
        {
          id: 'capacitor',
          name: 'Capacitor Android',
          description: {
            en: 'Native Android APK packaging with status bar & splash plugins.',
            fr: 'Empaquetage APK Android natif via Capacitor 6.',
          },
          confirmed: true,
        },
      ],
      backend: [
        {
          id: 'node',
          name: 'Node.js 22',
          description: {
            en: 'Backend API runtime with native test runner & sharp media processing.',
            fr: 'Runtime backend Node.js 22 avec traitement d’images Sharp.',
          },
          confirmed: true,
        },
        {
          id: 'express',
          name: 'Express 5',
          description: {
            en: 'REST API with Zod validation, JWT auth, Helmet & rate limiting.',
            fr: 'API REST Express 5 avec validation Zod, JWT, Helmet et rate-limit.',
          },
          confirmed: true,
        },
        {
          id: 'websocket',
          name: 'WebSockets (ws)',
          description: {
            en: 'Low-latency real-time messaging, online presence & call signaling.',
            fr: 'Messagerie temps réel, présence et signalisation WebSocket.',
          },
          confirmed: true,
        },
        {
          id: 'rest',
          name: 'REST APIs',
          description: {
            en: '20+ authenticated endpoints for discovery, swipes, matches, reels & dates.',
            fr: 'Plus de 20 endpoints sécurisés (découverte, swipes, matchs, reels).',
          },
          confirmed: true,
        },
      ],
      database: [
        {
          id: 'mysql',
          name: 'MySQL 8 (mysql2)',
          description: {
            en: 'Primary relational database + isolated encrypted biometric DB.',
            fr: 'Base relationnelle MySQL 8 + base biométrique isolée chiffrée.',
          },
          confirmed: true,
        },
        {
          id: 'firebase',
          name: 'Firebase',
          description: {
            en: 'Phone/Email/OAuth Auth, Cloud Storage media & FCM push notifications.',
            fr: 'Authentification Firebase, Storage média et notifications FCM.',
          },
          confirmed: true,
        },
        {
          id: 'sql',
          name: 'sql.js',
          description: {
            en: 'Lightweight local SQL engine for isolated development testing.',
            fr: 'Moteur SQL léger pour tests et développement local.',
          },
          confirmed: true,
        },
      ],
      integrations: [
        {
          id: 'tensorflow',
          name: 'TensorFlow.js + Face-API',
          description: {
            en: 'Automated selfie liveness, photo-match & duplicate detection on server.',
            fr: 'Vérification biométrique faciale et détection anti-doublons TensorFlow.js.',
          },
          confirmed: true,
        },
        {
          id: 'ai',
          name: 'Compatibility & AI Chat',
          description: {
            en: 'Cultural compatibility weighting, conversation starters & timing AI.',
            fr: 'Score de compatibilité culturelle, amorces et assistant de chat IA.',
          },
          confirmed: true,
        },
      ],
      tools: [
        {
          id: 'git',
          name: 'Git & GitHub Actions',
          description: {
            en: 'CI pipelines for MySQL integration tests & Android APK builds.',
            fr: 'CI GitHub Actions (tests MySQL et builds Android APK).',
          },
          confirmed: true,
        },
        {
          id: 'docker',
          name: 'Docker Compose',
          description: {
            en: 'Containerized local API + MySQL orchestration & production Dockerfile.',
            fr: 'Conteneurisation API + MySQL via Docker Compose.',
          },
          confirmed: true,
        },
      ],
    },
    stack: ['TypeScript', 'React', 'Node.js', 'Express.js', 'MySQL', 'Firebase', 'WebSockets'],
    githubUrl: 'https://github.com/Aaron-ve/dating',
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
    category: { en: 'Full-Stack Web Application', fr: 'Application Web Full-Stack' },
    industry: { en: 'Education Technology', fr: 'EdTech / Gestion Scolaire' },
    section: 'mine',
    platform: 'Web Application · React + Django + PostgreSQL',
    statusBadge: '2026 · ACADEMIC ERP',
    accent: 'emerald',
    imageUrl:
      'https://images.openai.com/static-rsc-4/QKCfIH8qCA0fELHwqzRlZIhW_Xlr6neLWm_dd63YofxQ6m0o8FAQBGkYyQ3ubsRItuZoC2GCyCdm_yADbr3uVQKLlhGKuXqTCkXb9SOb5O0XsfVVzwaDYDjKFou2-0DUCq7WwZPIHW7cUegDrEj7BG2Osa0pS6gF6hUJevvKwDc?purpose=inline',
    stackVerification: 'editable-placeholder',
    verificationSource: {
      en: 'Tailored academic portal stack (TypeScript, Python, SQL, React, Django, PostgreSQL) — editable in Case Study.',
      fr: 'Stack portail académique (TypeScript, Python, SQL, React, Django, PostgreSQL) — modifiable dans l’étude.',
    },
    overview: {
      en: 'Comprehensive academic management portal uniting school administrators, teachers, students, and parents with live attendance, exams & grading, class timetables, and institutional notifications.',
      fr: 'Portail académique complet réunissant direction, enseignants, élèves et parents pour la gestion des présences, examens, emplois du temps et notifications.',
    },
    objectives: {
      en: [
        'Centralize student records, faculty assignments, and parent access under role-based controls',
        'Automate attendance roll-calls, exam grading calculations, and term transcripts',
        'Keep schedules, announcements, and academic reporting transparent in real time',
      ],
      fr: [
        'Centraliser dossiers scolaires, enseignants et portail parents par rôles',
        'Automatiser les appels, calculs de notes et bulletins trimestriels',
        'Assurer la transparence temps réel des emplois du temps et alertes',
      ],
    },
    problem: {
      en: 'Administrators and teachers struggled with disconnected attendance sheets, manual grade compilation, and slow parent communication.',
      fr: 'L’administration et les enseignants jonglaient avec des feuilles de présence isolées et une saisie manuelle des notes.',
    },
    solution: {
      en: 'Unified school operations into a single responsive web dashboard with dedicated Admin, Teacher, Student, and Parent workflows.',
      fr: 'Centralisation de la vie scolaire dans un tableau de bord responsive avec espaces Direction, Enseignants, Élèves et Parents.',
    },
    description: {
      en: 'Unified academic management portal uniting student enrollment, gradebooks, attendance analytics, timetables, and parent communications.',
      fr: 'Portail académique unifié centralisant inscriptions, bulletins, assiduité, emplois du temps et suivi parental.',
    },
    actionType: 'drag',
    highlights: {
      en: [
        'Admin dashboard, teacher & student management',
        'Parent portal & real-time notifications',
        'Attendance tracking, examination & grading engine',
        'Class timetables & automated academic reports',
      ],
      fr: [
        'Tableau de bord admin, gestion professeurs et élèves',
        'Portail parents et notifications en temps réel',
        'Gestion des absences, examens et relevés de notes',
        'Emplois du temps et rapports académiques',
      ],
    },
    techGroups: {
      languages: [
        {
          id: 'typescript',
          name: 'TypeScript',
          description: {
            en: 'Type-safe dashboards for students, teachers & parent portals.',
            fr: 'Tableaux de bord typés pour élèves, professeurs et parents.',
          },
          confirmed: true,
        },
        {
          id: 'python',
          name: 'Python',
          description: {
            en: 'Backend academic services, GPA computation & PDF report export.',
            fr: 'Services backend Python, calcul des moyennes et exports.',
          },
          confirmed: true,
        },
        {
          id: 'html',
          name: 'HTML5',
          description: {
            en: 'Accessible semantic tables for schedules & transcripts.',
            fr: 'Tableaux sémantiques HTML5 pour emplois du temps et relevés.',
          },
          confirmed: true,
        },
        {
          id: 'css',
          name: 'CSS3',
          description: {
            en: 'Responsive layout & print stylesheets for academic report cards.',
            fr: 'Mise en page responsive et feuilles d’impression CSS3.',
          },
          confirmed: true,
        },
        {
          id: 'sql',
          name: 'SQL',
          description: {
            en: 'Complex relational joins across classes, exams & attendance.',
            fr: 'Requêtes SQL complexes sur classes, examens et présences.',
          },
          confirmed: true,
        },
      ],
      frontend: [
        {
          id: 'react',
          name: 'React.js',
          description: {
            en: 'Interactive portal views for admins, faculty & guardians.',
            fr: 'Vues interactives React.js pour direction, professeurs et parents.',
          },
          confirmed: true,
        },
        {
          id: 'tailwind',
          name: 'Tailwind CSS',
          description: {
            en: 'Compact telemetry tables, timetables & notification cards.',
            fr: 'Tableaux compacts, emplois du temps et alertes Tailwind.',
          },
          confirmed: true,
        },
      ],
      backend: [
        {
          id: 'django',
          name: 'Django',
          description: {
            en: 'Python web backend with role permissions, ORM & admin engine.',
            fr: 'Backend Python Django avec permissions par rôle et ORM.',
          },
          confirmed: true,
        },
        {
          id: 'rest',
          name: 'REST API',
          description: {
            en: 'Structured endpoints for attendance, exams & parent alerts.',
            fr: 'API REST pour présences, examens et notifications parents.',
          },
          confirmed: true,
        },
      ],
      database: [
        {
          id: 'postgres',
          name: 'PostgreSQL',
          description: {
            en: 'ACID relational database for academic records & reporting.',
            fr: 'Base relationnelle PostgreSQL pour dossiers et rapports.',
          },
          confirmed: true,
        },
      ],
      integrations: [],
      tools: [
        {
          id: 'git',
          name: 'Git & GitHub',
          description: {
            en: 'Source version control & issue tracking.',
            fr: 'Contrôle de version Git & GitHub.',
          },
          confirmed: true,
        },
        {
          id: 'postman',
          name: 'Postman',
          description: {
            en: 'Automated API testing for multi-role school workflows.',
            fr: 'Tests des endpoints multi-rôles sous Postman.',
          },
          confirmed: true,
        },
        {
          id: 'vscode',
          name: 'VS Code',
          description: {
            en: 'Unified TypeScript + Python IDE setup.',
            fr: 'Environnement unifié TypeScript & Python dans VS Code.',
          },
          confirmed: true,
        },
      ],
    },
    candidateOptions: {
      languages: [
        placeholderItem('javascript', 'JavaScript', 'Dynamic browser & dashboard interactivity.', 'Interactivité web JavaScript.'),
        placeholderItem('typescript', 'TypeScript', 'Type-safe academic entities & API responses.', 'Modèles typés TypeScript.'),
        placeholderItem('python', 'Python', 'Optional Django backend & report scripting.', 'Backend Python / génération de rapports.'),
        placeholderItem('html', 'HTML5', 'Accessible semantic portal markup.', 'Structure HTML5 accessible.'),
        placeholderItem('css', 'CSS3', 'Print-ready transcripts & responsive grid CSS3.', 'Mise en page CSS3 et impressions bulletins.'),
        placeholderItem('sql', 'SQL', 'Normalized tables for courses, grades & attendance.', 'Requêtes SQL normalisées.'),
      ],
      frontend: [
        placeholderItem('react', 'React.js', 'Modular portal views for roles & gradebooks.', 'Composants React.js par rôle.'),
        placeholderItem('tailwind', 'Tailwind CSS', 'Utility styling for compact tables & analytics.', 'Styles utilitaires Tailwind CSS.'),
        placeholderItem('bootstrap', 'Bootstrap', 'Structured form layouts & admin modals.', 'Composants d’administration Bootstrap.'),
      ],
      backend: [
        placeholderItem('node', 'Node.js', 'Event-driven backend API server.', 'Serveur API Node.js.'),
        placeholderItem('express', 'Express.js', 'Role-guarded REST controllers.', 'Contrôleurs REST Express.js.'),
        placeholderItem('django', 'Django', 'Python web framework with ORM & admin.', 'Framework Python Django avec ORM.'),
        placeholderItem('rest', 'REST API', 'Unified endpoints for attendance & grades.', 'Endpoints REST pour notes et absences.'),
      ],
      database: [
        placeholderItem('mysql', 'MySQL', 'Relational academic schema.', 'Base relationnelle MySQL.'),
        placeholderItem('postgres', 'PostgreSQL', 'ACID-compliant school records & reporting.', 'PostgreSQL pour dossiers académiques.'),
        placeholderItem('mongo', 'MongoDB', 'Flexible document store for logs & alerts.', 'MongoDB pour journaux et alertes.'),
      ],
      integrations: [],
      tools: [
        placeholderItem('git', 'Git / GitHub', 'Source versioning and release tracking.', 'Versioning Git & GitHub.'),
        placeholderItem('vscode', 'VS Code', 'Primary full-stack IDE.', 'Environnement de développement VS Code.'),
        placeholderItem('postman', 'Postman', 'API contract verification.', 'Vérification des endpoints Postman.'),
      ],
    },
    stack: ['TypeScript', 'React', 'Node.js', 'Express.js', 'MySQL', 'Firebase', 'WebSockets'],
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
    category: { en: 'Full-Stack E-Commerce Platform', fr: 'Plateforme E-Commerce Full-Stack' },
    industry: { en: 'Digital Commerce', fr: 'Commerce Numérique' },
    section: 'mine',
    platform: 'Digital Commerce · Next.js + Node.js + MongoDB',
    statusBadge: '2026 · COMMERCE',
    accent: 'sky',
    imageUrl:
      'https://images.openai.com/static-rsc-4/bloez6Qdt2kx3w_ZnpTH9ToOSJSLMPXVZUTglJ2zbEcR-N7RWfNNou8Y8_3zcI7_bNzz2UH_o3cIQgLoQkBPaMdQSp0kob9RLGGZFTVIJfStWOPfGgRbamJb9WQ_vFu5VrkPZkj_wYEQfpn4vQzkUKhjpeDRdocbwWCtouQYDwg?purpose=inline',
    stackVerification: 'editable-placeholder',
    verificationSource: {
      en: 'Tailored digital commerce stack (TypeScript, Next.js, Node.js, MongoDB, Stripe) — editable in Case Study.',
      fr: 'Stack e-commerce adaptée (TypeScript, Next.js, Node.js, MongoDB, Stripe) — modifiable dans l’étude.',
    },
    overview: {
      en: 'Full-stack digital commerce platform engineered for fast product discovery, persistent carts & wishlists, customer accounts, streamlined checkout, payment gateway integration, and merchant inventory operations.',
      fr: 'Plateforme e-commerce conçue pour une recherche produit rapide, panier et liste d’envies persistants, tunnel de paiement et gestion complète des stocks.',
    },
    objectives: {
      en: [
        'Deliver sub-second catalog browsing, attribute filtering, and mobile checkout conversion',
        'Synchronize customer orders, payment webhooks, and real-time inventory stock counts',
        'Provide an administrative merchant dashboard for catalog, pricing, and delivery tracking',
      ],
      fr: [
        'Offrir une navigation catalogue instantanée et un tunnel de commande fluide sur mobile',
        'Synchroniser commandes, paiements et état des stocks en temps réel',
        'Outiller le marchand pour la gestion catalogue, promotions et expéditions',
      ],
    },
    problem: {
      en: 'Online retailers often lose mobile conversions due to slow catalog filters, disconnected stock counts, and multi-page checkout friction.',
      fr: 'Les boutiques en ligne perdent des conversions mobiles face aux filtres lents et aux ruptures de stock non synchronisées.',
    },
    solution: {
      en: 'Architected a streamlined catalog, stateful cart/wishlist flow, secure customer auth, verified payment workflow, and merchant order fulfillment console.',
      fr: 'Architecture fluide combinant catalogue filtré, panier/favoris réactifs, authentification sécurisée et console de suivi des livraisons.',
    },
    description: {
      en: 'High-converting online shopping platform with curated storefronts, smart catalog filtering, instant cart checkout, and merchant analytics.',
      fr: 'Plateforme e-commerce haute conversion avec vitrines soignées, filtres intelligents, panier rapide et analytique marchand.',
    },
    actionType: 'drag',
    highlights: {
      en: [
        'Product catalog, smart search, filtering & wishlist',
        'Shopping cart, customer accounts & payment checkout',
        'Order processing, delivery tracking & fulfillment',
        'Admin dashboard & real-time inventory control',
      ],
      fr: [
        'Catalogue produits, recherche filtrée et liste d’envies',
        'Panier, comptes clients et paiement sécurisé',
        'Traitement des commandes et suivi de livraison',
        'Console administrateur et gestion des stocks',
      ],
    },
    techGroups: {
      languages: [
        {
          id: 'typescript',
          name: 'TypeScript',
          description: {
            en: 'End-to-end typed product catalog, cart & checkout schemas.',
            fr: 'Typage bout-en-bout du catalogue, panier et tunnel d’achat.',
          },
          confirmed: true,
        },
        {
          id: 'javascript',
          name: 'JavaScript',
          description: {
            en: 'Dynamic storefront filtering & Express commerce middleware.',
            fr: 'Filtrage dynamique boutique et middlewares serveur.',
          },
          confirmed: true,
        },
        {
          id: 'html',
          name: 'HTML5',
          description: {
            en: 'SEO-structured product pages & semantic checkout forms.',
            fr: 'Pages produits optimisées SEO et formulaires HTML5.',
          },
          confirmed: true,
        },
        {
          id: 'css',
          name: 'CSS3',
          description: {
            en: 'Responsive product grids, gallery transitions & badge styling.',
            fr: 'Grilles produits responsives et transitions CSS3.',
          },
          confirmed: true,
        },
      ],
      frontend: [
        {
          id: 'next',
          name: 'Next.js',
          description: {
            en: 'Fast SSR/ISR storefront rendering for high search ranking.',
            fr: 'Rendu SSR/ISR rapide pour vitrines et fiches produits.',
          },
          confirmed: true,
        },
        {
          id: 'react',
          name: 'React.js',
          description: {
            en: 'Interactive slide-over cart, wishlist & merchant admin UI.',
            fr: 'Panier instantané, favoris et console marchand React.',
          },
          confirmed: true,
        },
        {
          id: 'tailwind',
          name: 'Tailwind CSS',
          description: {
            en: 'Mobile-first responsive product cards & checkout layout.',
            fr: 'Cartes produits et tunnel d’achat mobile-first Tailwind.',
          },
          confirmed: true,
        },
      ],
      backend: [
        {
          id: 'node',
          name: 'Node.js',
          description: {
            en: 'Order processing, webhook handler & inventory service.',
            fr: 'Traitement des commandes, webhooks et gestion des stocks.',
          },
          confirmed: true,
        },
        {
          id: 'express',
          name: 'Express.js',
          description: {
            en: 'REST API router for products, users & fulfillment tracking.',
            fr: 'Routeur REST pour catalogue, clients et expéditions.',
          },
          confirmed: true,
        },
        {
          id: 'rest',
          name: 'REST API',
          description: {
            en: 'Catalog search, cart sync & order status endpoints.',
            fr: 'API de recherche catalogue, panier et suivi commandes.',
          },
          confirmed: true,
        },
      ],
      database: [
        {
          id: 'mongo',
          name: 'MongoDB',
          description: {
            en: 'Flexible multi-variant product attributes, carts & orders.',
            fr: 'Catalogue documentaire multi-variantes, paniers et commandes.',
          },
          confirmed: true,
        },
      ],
      integrations: [
        {
          id: 'stripe',
          name: 'Payment Gateway & Auth',
          description: {
            en: 'Checkout sessions, order processing, inventory control & delivery tracking.',
            fr: 'Tunnel de paiement, gestion des commandes, stocks et suivi livraison.',
          },
          confirmed: true,
        },
      ],
      tools: [
        {
          id: 'git',
          name: 'Git & GitHub',
          description: {
            en: 'Version control & release branching.',
            fr: 'Contrôle de version Git & GitHub.',
          },
          confirmed: true,
        },
        {
          id: 'postman',
          name: 'Postman',
          description: {
            en: 'Checkout & payment webhook endpoint testing.',
            fr: 'Tests des endpoints commande et webhooks paiement.',
          },
          confirmed: true,
        },
        {
          id: 'vscode',
          name: 'VS Code',
          description: {
            en: 'Primary full-stack commerce editor.',
            fr: 'Éditeur principal pour le développement e-commerce.',
          },
          confirmed: true,
        },
      ],
    },
    candidateOptions: {
      languages: [
        placeholderItem('javascript', 'JavaScript', 'Dynamic storefront interactions & API logic.', 'Interactions boutique et logique API.'),
        placeholderItem('typescript', 'TypeScript', 'Typed product, cart & checkout schemas.', 'Schémas typés produits, panier et commandes.'),
        placeholderItem('php', 'PHP', 'Server-side commerce logic (if Laravel used).', 'Logique serveur PHP / Laravel.'),
        placeholderItem('dart', 'Dart', 'Cross-platform mobile shopping app (if Flutter used).', 'Application mobile Dart / Flutter.'),
        placeholderItem('html', 'HTML5', 'SEO-friendly semantic product markup.', 'Structure SEO HTML5.'),
        placeholderItem('css', 'CSS3', 'Responsive storefront grid & animations.', 'Styles storefront responsives CSS3.'),
        placeholderItem('sql', 'SQL', 'Transactional inventory & order tables.', 'Requêtes SQL transactionnelles.'),
      ],
      frontend: [
        placeholderItem('react', 'React.js', 'Reactive catalog, cart & merchant UI.', 'Catalogue réactif et console marchand React.'),
        placeholderItem('next', 'Next.js', 'SSR/ISR product pages for fast SEO loads.', 'Pages produits SSR Next.js rapides.'),
        placeholderItem('flutter', 'Flutter', 'Optional cross-platform shopping app.', 'Application mobile Flutter.'),
        placeholderItem('tailwind', 'Tailwind CSS', 'Clean utility-styled commerce cards.', 'Cartes produits Tailwind CSS.'),
      ],
      backend: [
        placeholderItem('node', 'Node.js', 'Order & webhook API runtime.', 'Runtime backend Node.js.'),
        placeholderItem('express', 'Express.js', 'REST API routing for cart & orders.', 'API REST panier et commandes Express.js.'),
        placeholderItem('laravel', 'Laravel', 'PHP backend framework for commerce ops.', 'Backend PHP Laravel.'),
        placeholderItem('rest', 'REST API', 'Product, inventory & fulfillment endpoints.', 'API REST catalogue et expéditions.'),
      ],
      database: [
        placeholderItem('mongo', 'MongoDB', 'Flexible nested product attributes catalog.', 'Catalogue documentaire MongoDB.'),
        placeholderItem('mysql', 'MySQL', 'ACID transactions for orders & invoices.', 'Transactions MySQL pour commandes.'),
        placeholderItem('postgres', 'PostgreSQL', 'Relational catalog, stock & analytics DB.', 'Base relationnelle PostgreSQL.'),
        placeholderItem('firebase', 'Firebase', 'Auth & real-time order status sync.', 'Auth et suivi temps réel Firebase.'),
      ],
      integrations: [
        placeholderItem('stripe', 'Payment Gateway', 'Secure checkout session & webhook verification.', 'Passerelle de paiement et webhooks.'),
        placeholderItem('rest-delivery', 'Delivery & Inventory API', 'Live stock deduction & shipment status.', 'API stocks et suivi de livraison.'),
      ],
      tools: [
        placeholderItem('git', 'Git / GitHub', 'Version control & release workflow.', 'Contrôle de version Git & GitHub.'),
        placeholderItem('vscode', 'VS Code', 'Primary commerce codebase editor.', 'Éditeur VS Code.'),
        placeholderItem('postman', 'Postman', 'Checkout & payment webhook API testing.', 'Tests API et webhooks Postman.'),
      ],
    },
    stack: ['TypeScript', 'React', 'Node.js', 'Express.js', 'MySQL', 'Firebase', 'WebSockets'],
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
