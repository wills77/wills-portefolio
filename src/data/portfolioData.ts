export interface ProjectItem {
  id: string;
  name: string;
  category: 'IA & Business' | 'E-Commerce & Web';
  stack: string;
  year: string;
  summary: string;
  analysisImpact: string;
  vercelUrl: string;
  githubUrl: string;
  image?: string;
  featured?: boolean;
  highlights: string[];
}

export interface FormationItem {
  period: string;
  degree: string;
  level: string;
  focus: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  context: string;
  summary: string;
  deliverables: string[];
}

export interface SkillGroup {
  index: string;
  title: string;
  description: string;
  items: string[];
}

export interface VibeCodingPillar {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  workflowSteps: { step: string; detail: string }[];
  deliverable: string;
}

export const PROFILE = {
  lastName: 'BOUSSAMBA B',
  firstName: 'Wills Angelo Dieufort',
  fullName: 'Wills Angelo Dieufort BOUSSAMBA B',
  shortMark: 'BOUSSAMBA B.',
  title: 'Business Analyste Data & IA junior',
  status: 'Freelance · Étudiant en Master 2 Big Data et Intelligence Artificielle',
  diploma: 'Master Big Data, Intelligence Artificielle',
  address: '126 boulevard la Gironde - Casablanca, Maroc',
  city: 'Casablanca, Maroc',
  email: 'willsangeloboussamba@gmail.com',
  githubUsername: 'wills77',
  githubUrl: 'https://github.com/wills77',
  heroImage: '/assets/aistudio/wills__48d633f2.png',
  backgroundImage: '/src/assets/images/bg_atelier_noir_1796094179841.jpg',
};

export const HERO_METRICS = [
  { value: '05', label: 'Applications web en production' },
  { value: '25+', label: 'Dépôts publics sur GitHub (wills77)' },
  { value: 'M2', label: 'Master Big Data & IA (2025–2027)' },
  { value: '100%', label: 'Approche Data, Business & Vibe Coding' },
];

export const VIBE_CODING_PILLARS: VibeCodingPillar[] = [
  {
    id: 'cadrage-ia',
    index: '01',
    title: 'Cadrage Business & Agents IA',
    subtitle: 'Traduire les enjeux métier en architectures intelligentes',
    description:
      'Analyse des processus d’entreprise, identification des goulots d’étranglement et conception de workflows assistés par LLM pour automatiser le reporting, l’aide à la décision et la relation client.',
    workflowSteps: [
      { step: 'Audit des flux', detail: 'Cartographie des données entrantes et KPI critiques.' },
      { step: 'Ingénierie de prompts', detail: 'Structuration de contextes métier déterministes et évaluables.' },
      { step: 'Intégration API', detail: 'Connexion aux modèles génératifs et tableaux de bord décisionnels.' },
    ],
    deliverable: 'Cahier des charges IA, schémas de données et prototypes fonctionnels.',
  },
  {
    id: 'vibe-coding',
    index: '02',
    title: 'Vibe Coding & Vélocité Produit',
    subtitle: 'De l’intention analytique à la réalisation d’applications complètes',
    description:
      'Maîtrise du Vibe Coding : pilotage précis d’environnements de génération assistée par IA couplé à une relecture rigoureuse TypeScript, React et Tailwind pour passer d’une idée métier à un produit live en un temps record.',
    workflowSteps: [
      { step: 'Spécification itérative', detail: 'Découpage modulaire par composants et contrats typés.' },
      { step: 'Co-développement IA', detail: 'Génération rapide, refactoring strict et contrôle qualité UX.' },
      { step: 'Mise en production', detail: 'Versioning GitHub (wills77) et publication web continue.' },
    ],
    deliverable: 'Applications web complètes, responsives et testées en conditions réelles.',
  },
  {
    id: 'data-decision',
    index: '03',
    title: 'Data Analytics & Aide à la Décision',
    subtitle: 'Valoriser la donnée brute en leviers stratégiques',
    description:
      'Modélisation de tableaux de bord, nettoyage de jeux de données, analyse exploratoire et structuration d’indicateurs actionnables pour les PME et organisations en croissance.',
    workflowSteps: [
      { step: 'Préparation Big Data', detail: 'Nettoyage, normalisation et fiabilisation des sources.' },
      { step: 'Analyse & Modélisation', detail: 'Extraction de tendances et détection d’anomalies business.' },
      { step: 'Restitution claire', detail: 'Interfaces lisibles orientées prise de décision dirigeante.' },
    ],
    deliverable: 'Dashboards interactifs, synthèses exécutives et modèles prédictifs.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    index: '01',
    title: 'Business Analysis & Data',
    description: 'Cadrage fonctionnel, modélisation des processus et pilotage par la donnée.',
    items: [
      'Recueil & rédaction de besoins métier',
      'Modélisation KPI & Tableaux de bord décisionnels',
      'Analyse exploratoire & Data Storytelling',
      'SQL, modélisation relationnelle & ETL',
      'Gestion de projet Agile & priorisation produit',
    ],
  },
  {
    index: '02',
    title: 'Big Data & Intelligence Artificielle',
    description: 'Conception de solutions IA appliquées aux cas d’usage opérationnels.',
    items: [
      'Python pour la Data Science & automatisation',
      'Machine Learning & analyse prédictive',
      'Intégration de LLM & IA générative d’entreprise',
      'Écosystème Big Data & traitement distribué',
      'Vibe Coding & orchestration d’assistants de code',
    ],
  },
  {
    index: '03',
    title: 'Développement Web & Mobile',
    description: 'Création d’interfaces modernes, rapides et orientées expérience utilisateur.',
    items: [
      'TypeScript & JavaScript (ES2022+)',
      'React, Next.js & architecture par composants',
      'Tailwind CSS & animations fluides (Framer Motion)',
      'Conception responsive mobile-first',
      'Intégration d’API REST & logique applicative',
    ],
  },
  {
    index: '04',
    title: 'Cloud, Versioning & Mise en ligne',
    description: 'Chaîne de livraison continue de l’idéation jusqu’à la mise en production.',
    items: [
      'Git & GitHub (gestion de dépôts & workflows)',
      'Intégration continue & hébergement web moderne',
      'Architecture SaaS, ERP & plateformes E-commerce',
      'Optimisation des performances web & SEO',
      'Documentation technique & transfert client',
    ],
  },
];

export const VERCEL_PROJECTS: ProjectItem[] = [
  {
    id: 'strongstock-desktop',
    name: 'Strongstock Desktop',
    category: 'IA & Business',
    stack: 'Electron · TypeScript · Application Windows',
    year: '2026',
    summary: 'Version desktop installable de Strongstock, embarquant l’interface dans une fenêtre native et conçue pour fonctionner hors ligne.',
    analysisImpact: 'Déclinaison d’un outil métier en application de bureau avec installation Windows et génération automatisée du programme.',
    vercelUrl: 'https://strongstock-dashboard.vercel.app',
    githubUrl: 'https://github.com/wills77/strongstock-dashboard',
    highlights: ['Fenêtre Electron native, sans navigateur externe', 'Polices et icône embarquées pour un usage hors ligne', 'Installateur Windows généré par GitHub Actions'],
  },
  {
    id: 'immo-de-luxe-dashboard',
    name: 'Immo de Luxe Dashboard',
    category: 'IA & Business',
    stack: 'Dashboard · Immobilier',
    year: '2026',
    summary: 'Tableau de bord dédié au suivi d’une activité immobilière haut de gamme.',
    analysisImpact: 'Une interface de pilotage orientée vers la lisibilité des informations et le suivi opérationnel immobilier.',
    vercelUrl: 'https://immo-de-luxe-dashboard.vercel.app',
    githubUrl: 'https://github.com/wills77/immo-de-luxe-dashboard',
    highlights: ['Interface de pilotage immobilier', 'Projet récent publié sur GitHub', 'Accès au code source et aux évolutions'],
  },
  {
    id: 'jeux-arcade',
    name: 'Jeux d’arcade',
    category: 'E-Commerce & Web',
    stack: 'Jeux · Web',
    year: '2026',
    summary: 'Collection de quatre mini-jeux aux missions différentes, réunis dans un projet arcade.',
    analysisImpact: 'Un format ludique qui met l’accent sur des objectifs variés et des sessions de jeu courtes.',
    vercelUrl: 'https://arcade-game-bay.vercel.app',
    githubUrl: 'https://github.com/wills77/Jeux-d-arcade',
    highlights: ['Quatre jeux de missions différentes', 'Projet accessible depuis GitHub', 'Expérience pensée autour du jeu et de l’interaction'],
  },
  {
    id: 'breakbreaker',
    name: 'Breakbreaker',
    category: 'E-Commerce & Web',
    stack: 'Jeu · Arcade',
    year: '2026',
    summary: 'Jeu d’arcade compact dans l’esprit des classiques casse-briques.',
    analysisImpact: 'Un projet interactif centré sur le rythme, la précision et une boucle de jeu immédiate.',
    vercelUrl: 'https://breakbreaker-one.vercel.app',
    githubUrl: 'https://github.com/wills77/breakbreaker',
    highlights: ['Jeu de type arcade', 'Projet léger et interactif', 'Code source disponible sur GitHub'],
  },

  {
    id: 'strong-ai-business',
    name: 'StrongAI-Business',
    category: 'IA & Business',
    stack: 'TypeScript · React · IA Entreprise',
    year: '2026',
    summary:
      'Plateforme d’intelligence artificielle d’entreprise conçue comme un cerveau numérique central pour automatiser les opérations, assister les équipes et générer des analyses stratégiques pour PME, SARL et grandes organisations.',
    analysisImpact:
      'Cadrage complet des workflows multi-départements (opérations, stratégie, assistance décisionnelle) et conception d’une interface unifiée orientée productivité dirigeante.',
    vercelUrl: 'https://strong-ai-business.vercel.app',
    githubUrl: 'https://github.com/wills77/StrongAI-Business',
    image: '/src/assets/images/proj_strong_ai_business_1796094180311.jpg',
    featured: true,
    highlights: [
      'Automatisation des opérations métier et assistance IA multi-équipes',
      'Génération d’analyses stratégiques et pilotage des processus internes',
      'Architecture modulaire TypeScript pensée pour la performance',
    ],
  },
  {
    id: 'strongai',
    name: 'StrongAI',
    category: 'IA & Business',
    stack: 'TypeScript · Data Analytics · IA',
    year: '2026',
    summary:
      'Solution « IA for Business » dédiée à l’intégration pragmatique de l’intelligence artificielle dans les PME : pilotage analytique, gains d’efficacité et prise de décision assistée.',
    analysisImpact:
      'Traduction de besoins business concrets en modules d’intelligence artificielle accessibles, avec une restitution claire des indicateurs de valeur.',
    vercelUrl: 'https://strongai-snowy.vercel.app',
    githubUrl: 'https://github.com/wills77/strongai',
    image: '/src/assets/images/proj_strongai_snowy_1796094180123.jpg',
    highlights: [
      'Positionnement B2B clair pour l’adoption rapide de l’IA en entreprise',
      'Interface analytique épurée et parcours orienté conversion client',
      'Codebase TypeScript maintenable et accessible en ligne',
    ],
  },
  {
    id: 'casatech',
    name: 'CasaTech',
    category: 'E-Commerce & Web',
    stack: 'TypeScript · E-Commerce · UI Moderne',
    year: '2026',
    summary:
      'Boutique en ligne spécialisée dans les appareils technologiques à Casablanca, offrant un catalogue structuré, une navigation fluide et une expérience d’achat pensée pour la conversion.',
    analysisImpact:
      'Structuration des fiches produits tech, catégorisation intuitive et optimisation du tunnel de découverte sur desktop et mobile.',
    vercelUrl: 'https://casa-tech-orcin.vercel.app',
    githubUrl: 'https://github.com/wills77/casaTech',
    image: '/src/assets/images/proj_casatech_1796094180858.jpg',
    highlights: [
      'Catalogue technologique filtrable et fiches détaillées responsives',
      'Expérience utilisateur fluide adaptée au marché e-commerce marocain',
      'Architecture front-end haute disponibilité et réactive',
    ],
  },
  {
    id: 'casaoptiq',
    name: 'CasaOptiQ',
    category: 'E-Commerce & Web',
    stack: 'TypeScript · E-Commerce · Optique',
    year: '2026',
    summary:
      'Boutique de vente de lunettes en ligne alliant esthétique éditoriale, mise en valeur des montures et parcours de sélection simplifié pour les clients.',
    analysisImpact:
      'Analyse du parcours d’achat optique en ligne et conception d’une présentation visuelle claire valorisant les collections.',
    vercelUrl: 'https://casa-opti-q.vercel.app',
    githubUrl: 'https://github.com/wills77/CasaOptiQ',
    image: '/src/assets/images/proj_casaoptiq_1796094181206.jpg',
    highlights: [
      'Mise en scène éditoriale des collections optiques et solaires',
      'Parcours client épuré et navigation multi-appareils sans friction',
      'Projet TypeScript versionné sur GitHub et consultable en ligne',
    ],
  },
  {
    id: 'hotel-strong',
    name: 'Hotel Strong',
    category: 'E-Commerce & Web',
    stack: 'HTML · CSS · Web Design Hôtelier',
    year: '2026',
    summary:
      'Site web vitrine pour l’Hôtel Strong mettant en avant l’hospitalité, la présentation des chambres et suites ainsi que la prise de contact pour les réservations.',
    analysisImpact:
      'Structuration claire de l’offre hôtelière et hiérarchie visuelle orientée vers l’inspiration et la réservation directe.',
    vercelUrl: 'https://hotelstrong.vercel.app',
    githubUrl: 'https://github.com/wills77/hotel-strong',
    highlights: [
      'Design éditorial chaleureux dédié au secteur hôtelier',
      'Mise en page responsive fluide et chargement ultra-rapide',
      'Code source ouvert sur GitHub et accessible directement en ligne',
    ],
  },
];

export const FORMATIONS: FormationItem[] = [
  {
    period: '2025 – 2027',
    degree: 'Master Big Data & Intelligence Artificielle',
    level: 'Master 2 (en cours)',
    focus:
      'Architectures Big Data, Machine Learning avancé, IA générative, gouvernance de la donnée et pilotage analytique de projets d’entreprise.',
  },
  {
    period: '2024 – 2025',
    degree: 'Bachelor en Développement Web et Mobile',
    level: 'Bac+3 · Validé',
    focus:
      'Conception d’applications web et mobiles modernes, TypeScript, frameworks front-end, API REST, UX/UI et architecture cloud.',
  },
  {
    period: '2020 – 2023',
    degree: 'Licence en Informatique de Gestion',
    level: 'Bac+3 · Validée',
    focus:
      'Systèmes d’information, bases de données relationnelles, gestion d’entreprise, comptabilité analytique et modélisation des processus métier.',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    period: '2025 – Présent',
    role: 'Business Analyste Data & IA Junior — Freelance',
    context: 'Casablanca, Maroc · Missions indépendantes & R&D IA',
    summary:
      'Accompagnement de porteurs de projets et PME dans l’analyse de leurs besoins data, la définition d’indicateurs de performance et le prototypage rapide de solutions IA et web.',
    deliverables: [
      'Recueil des exigences métier et rédaction de spécifications fonctionnelles Data & IA',
      'Conception et réalisation d’applications web orientées IA (StrongAI-Business, StrongAI)',
      'Automatisation de processus et structuration d’outils métier via Vibe Coding',
    ],
  },
  {
    period: '2024 – 2026',
    role: 'Concepteur & Développeur Produits Numériques (GitHub)',
    context: 'Écosystème StrongTech & E-Commerce · Casablanca',
    summary:
      'Conception de bout en bout d’une suite de plateformes SaaS, ERP et boutiques en ligne en combinant vision business analyste et exécution technique TypeScript/React.',
    deliverables: [
      'Mise en ligne de 5 plateformes vérifiées (IA B2B, e-commerce, hôtellerie)',
      'Modélisation de plateformes métier complexes : RH IA, gestion de stocks, logistique et éducation',
      'Intégration continue entre dépôts GitHub (wills77) et hébergement cloud',
    ],
  },
  {
    period: '2022 – 2024',
    role: 'Analyste Informatique de Gestion & Solutions Digitales',
    context: 'Projets académiques & appliqués',
    summary:
      'Analyse des systèmes d’information de gestion, structuration de bases de données et création d’outils logiciels dédiés au suivi opérationnel.',
    deliverables: [
      'Modélisation de données de gestion (Merise / UML) et requêtage SQL',
      'Développement d’outils applicatifs Python et interfaces de gestion sur mesure',
      'Tableaux de suivi administratif, gestion de notes et automatisation de calculs',
    ],
  },
];
