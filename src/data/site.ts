/*
  ============================================================
  CONTENU CENTRALISÉ DU SITE AGORA
  ------------------------------------------------------------
  Toutes les données modifiables du site sont regroupées ici :
  navigation, domaines d'expertise, compétences, réalisations,
  documents, statistiques, objectifs et informations de contact.

  Pour ajouter un projet, un document, une compétence ou un
  réseau social, il suffit d'éditer ce fichier — aucun
  composant n'a besoin d'être modifié.
  ============================================================
*/

import {
  Code2,
  Palette,
  Megaphone,
  Clapperboard,
  Handshake,
  Lightbulb,
  Layers,
  Rocket,
  Compass,
  Sparkles,
  Globe,
  type LucideIcon,
} from "lucide-react";

/* ------------------------------------------------------------
  Informations générales
------------------------------------------------------------ */

export const site = {
  name: "AGORA",
  tagline: "Des idées qui prennent forme, des talents qui créent l'avenir.",
  signature: "Des talents. Des idées. Des solutions — le digital, ensemble.",
  /*
    Nombre de membres du collectif.
    Mettre à jour cette valeur lorsque la composition évolue
    (affiché dans la section Statistiques sous la forme « 5+ »).
  */
  members: 5,
};

/* ------------------------------------------------------------
  Navigation
------------------------------------------------------------ */

export interface NavLink {
  id: string;
  label: string;
}

export const navLinks: NavLink[] = [
  { id: "accueil", label: "Accueil" },
  { id: "apropos", label: "À propos" },
  { id: "expertises", label: "Expertises" },
  { id: "competences", label: "Compétences" },
  { id: "realisations", label: "Réalisations" },
  { id: "documents", label: "Documents" },
  { id: "contact", label: "Contact" },
];

/* ------------------------------------------------------------
  Domaines d'expertise
------------------------------------------------------------ */

export type DomainId = "development" | "design" | "communication" | "audiovisual";

export interface Domain {
  id: DomainId;
  name: string;
  short: string;
  /** Paragraphes affichés dans la fenêtre modale détaillée */
  description: string[];
  /** Prestations détaillées (modale) */
  services: string[];
  /** Outils & savoir-faire mis en avant (modale + section Compétences) */
  tools: string[];
  icon: LucideIcon;
}

export const domains: Domain[] = [
  {
    id: "development",
    name: "Développement informatique",
    short: "Des sites, applications et plateformes conçus sur mesure.",
    description: [
      "Le pôle développement donne vie aux projets numériques du collectif. Sites vitrines, applications web, plateformes interactives : nous concevons des solutions digitales solides, modernes et pensées pour durer.",
      "Du maquettage à la mise en ligne, nous travaillons le frontend comme le backend pour livrer des produits complets, rapides et adaptés à chaque usage.",
    ],
    services: [
      "Développement de sites web",
      "Création d'applications et de plateformes numériques",
      "Conception de solutions digitales sur mesure",
      "Intégration et développement frontend / backend",
      "Déploiement et mise en production",
    ],
    tools: [
      "React & TypeScript",
      "HTML / CSS",
      "Node.js",
      "APIs & intégrations",
      "Bases de données",
      "Git & collaboration",
      "Responsive design",
      "Déploiement web",
    ],
    icon: Code2,
  },
  {
    id: "design",
    name: "Graphisme & design",
    short: "Des identités visuelles fortes et mémorables.",
    description: [
      "Le pôle design façonne l'image des projets. Logos, chartes graphiques, affiches et interfaces : nous créons des univers visuels cohérents qui donnent une vraie personnalité à chaque marque.",
      "Notre approche allie sensibilité créative et rigueur graphique, pour que chaque support raconte quelque chose et se distingue immédiatement.",
    ],
    services: [
      "Création d'identités visuelles",
      "Conception de logos",
      "Affiches et supports de communication",
      "Design graphique et interfaces numériques",
      "Chartes graphiques et déclinaisons",
    ],
    tools: [
      "Identité visuelle",
      "Création de logos",
      "Affiches & print",
      "Design d'interfaces (UI)",
      "Maquettes & prototypage",
      "Illustration numérique",
      "Chartes graphiques",
      "Photo & retouche",
    ],
    icon: Palette,
  },
  {
    id: "communication",
    name: "Communication digitale",
    short: "Des stratégies qui donnent de la visibilité aux projets.",
    description: [
      "Le pôle communication construit et anime la présence numérique des projets et des marques. Stratégie, contenus, calendriers éditoriaux : nous faisons entendre chaque message au bon endroit, auprès des bonnes personnes.",
      "Nous pensons la communication comme un tout cohérent — du discours de marque aux publications quotidiennes — pour créer une relation durable avec chaque audience.",
    ],
    services: [
      "Stratégie de communication",
      "Création de contenus digitaux",
      "Gestion de la présence numérique",
      "Valorisation de projets et de marques",
      "Animation de communautés",
    ],
    tools: [
      "Stratégie de communication",
      "Réseaux sociaux",
      "Création de contenus",
      "Copywriting",
      "Planification éditoriale",
      "Campagnes digitales",
      "Branding de marque",
      "Analyse & reporting",
    ],
    icon: Megaphone,
  },
  {
    id: "audiovisual",
    name: "Montage vidéo & audiovisuel",
    short: "Des vidéos qui racontent et qui captivent.",
    description: [
      "Le pôle audiovisuel donne du mouvement aux idées. Vidéos promotionnelles, contenus pour les réseaux, motion design : nous produisons des formats qui captent l'attention et racontent une histoire.",
      "Du montage au sound design, chaque étape de la post-production est travaillée avec soin pour délivrer un rendu professionnel et percutant.",
    ],
    services: [
      "Montage vidéo",
      "Création de contenus audiovisuels",
      "Motion design",
      "Production de vidéos promotionnelles",
      "Habillage graphique animé",
    ],
    tools: [
      "Montage vidéo",
      "Motion design",
      "Habillage & transitions",
      "Étalonnage",
      "Sound design",
      "Vidéos promotionnelles",
      "Captation & post-production",
      "Sous-titrage",
    ],
    icon: Clapperboard,
  },
];

/**
 * Trois pôles éditoriaux qui regroupent les quatre domaines détaillés.
 * Les descriptions, prestations et compétences restent définies dans `domains`.
 */
export interface ExpertisePillar {
  id: "development" | "creation" | "communication";
  name: string;
  eyebrow: string;
  domainIds: DomainId[];
  icon: LucideIcon;
}

export const expertisePillars: ExpertisePillar[] = [
  {
    id: "development",
    name: "Développement",
    eyebrow: "01 / SYSTÈMES & INGÉNIERIE",
    domainIds: ["development"],
    icon: Code2,
  },
  {
    id: "creation",
    name: "Création graphique & audiovisuelle",
    eyebrow: "02 / IMAGE & EXPRESSION",
    domainIds: ["design", "audiovisual"],
    icon: Palette,
  },
  {
    id: "communication",
    name: "Communication digitale",
    eyebrow: "03 / STRATÉGIE & TRANSMISSION",
    domainIds: ["communication"],
    icon: Megaphone,
  },
];

/* ------------------------------------------------------------
  Compétences — regroupées par domaine
  (aucun pourcentage ni niveau inventé : uniquement les
  technologies, outils et savoir-faire mobilisés)
------------------------------------------------------------ */

export const skills: Record<DomainId, string[]> = {
  development: [
    "Développement web frontend",
    "Développement backend",
    "Applications & plateformes numériques",
    "Solutions digitales sur mesure",
    "Intégration d'APIs",
    "Bases de données",
    "Git & travail collaboratif",
    "Responsive design",
  ],
  design: [
    "Identités visuelles",
    "Création de logos",
    "Affiches & supports print",
    "Design d'interfaces (UI)",
    "Chartes graphiques",
    "Illustration numérique",
    "Maquettes & prototypage",
    "Photo & retouche",
  ],
  communication: [
    "Stratégie de communication",
    "Gestion des réseaux sociaux",
    "Création de contenus",
    "Copywriting",
    "Planification éditoriale",
    "Campagnes digitales",
    "Valorisation de projets",
    "Analyse & reporting",
  ],
  audiovisual: [
    "Montage vidéo",
    "Motion design",
    "Contenus audiovisuels",
    "Vidéos promotionnelles",
    "Habillage & transitions",
    "Étalonnage",
    "Sound design",
    "Sous-titrage",
  ],
};

/* ------------------------------------------------------------
  Réalisations
  Ajouter un nouvel objet à ce tableau pour faire apparaître
  une nouvelle carte dans le portfolio — les filtres se
  mettent à jour automatiquement.
  Catégories disponibles : "development" | "design" |
  "communication" | "audiovisual"
------------------------------------------------------------ */

export type ProjectCategory = DomainId;

export interface ProjectFilter {
  id: "all" | ProjectCategory;
  label: string;
}

export const projectFilters: ProjectFilter[] = [
  { id: "all", label: "Tous les projets" },
  { id: "development", label: "Développement" },
  { id: "design", label: "Design graphique" },
  { id: "communication", label: "Communication" },
  { id: "audiovisual", label: "Audiovisuel" },
];

export interface Project {
  id: string;
  title: string;
  description: string;
  category: ProjectCategory;
  url: string;
  tags: string[];
}

export const projects: Project[] = [
  {
    id: "agora-cards",
    title: "AGORA Cards",
    description:
      "Une application web conçue, développée et mise en ligne par les membres du collectif AGORA.",
    category: "development",
    url: "https://agora-cards.vercel.app/",
    tags: ["Application web", "Projet du collectif"],
  },
  {
    id: "agora-factu",
    title: "AGORA Factures",
    description:
      "Un outil web du collectif, pensé, développé et déployé par l'équipe développement d'AGORA.",
    category: "development",
    url: "https://agorafactu.vercel.app/",
    tags: ["Application web", "Projet du collectif"],
  },
];

/* ------------------------------------------------------------
  Documents
  Ajouter un objet à ce tableau pour faire apparaître une
  carte de document : { title, description, url, tag }.
  Laisser vide tant qu'aucun document réel n'est disponible
  (l'état vide s'affiche automatiquement).
------------------------------------------------------------ */

export interface DocumentItem {
  title: string;
  description: string;
  url: string;
  tag?: string;
}

export const documents: DocumentItem[] = [];

/* ------------------------------------------------------------
  Valeurs & manière de travailler (section À propos)
------------------------------------------------------------ */

export interface Value {
  title: string;
  text: string;
  icon: LucideIcon;
}

export const values: Value[] = [
  {
    title: "Collaboration",
    text: "Chaque projet est une œuvre collective : les expertises se croisent, se complètent et se renforcent.",
    icon: Handshake,
  },
  {
    title: "Créativité",
    text: "Nous cherchons l'idée juste, l'angle original, la forme qui marque — sans jamais copier.",
    icon: Lightbulb,
  },
  {
    title: "Polyvalence",
    text: "Du code à la vidéo, du pixel au texte : un seul collectif couvre toute la chaîne de création.",
    icon: Layers,
  },
  {
    title: "Ambition",
    text: "Nous visons juste et nous visons haut : chaque livrable doit être à la hauteur de l'idée.",
    icon: Rocket,
  },
];

export interface ProcessStep {
  title: string;
  text: string;
}

export const processSteps: ProcessStep[] = [
  {
    title: "Écouter",
    text: "Comprendre le besoin, le contexte et les objectifs avant tout.",
  },
  {
    title: "Concevoir",
    text: "Imaginer l'approche : stratégie, structure, direction artistique.",
  },
  {
    title: "Créer",
    text: "Produire avec soin : code, design, contenus et vidéos.",
  },
  {
    title: "Livrer",
    text: "Finaliser, ajuster et accompagner la mise en ligne du projet.",
  },
];

/* ------------------------------------------------------------
  Objectifs & ambitions
------------------------------------------------------------ */

export interface Goal {
  title: string;
  text: string;
  icon: LucideIcon;
}

export const goals: Goal[] = [
  {
    title: "Faire grandir le collectif",
    text: "Accueillir de nouveaux talents, renforcer la complémentarité des profils et structurer AGORA pour monter des projets toujours plus ambitieux.",
    icon: Rocket,
  },
  {
    title: "Concevoir des solutions qui comptent",
    text: "Développer des outils web et des créations utiles, qui répondent à de vrais besoins et facilitent le quotidien de leurs utilisateurs.",
    icon: Compass,
  },
  {
    title: "Élever notre niveau de création",
    text: "Expérimenter de nouveaux formats, outils et styles pour faire progresser chaque membre et enrichir la palette du collectif.",
    icon: Sparkles,
  },
  {
    title: "Élargir notre impact",
    text: "Accompagner davantage de porteurs de projets, d'associations et d'entreprises dans leur transformation digitale et créative.",
    icon: Globe,
  },
  {
    title: "Renforcer l'esprit AGORA",
    text: "Faire du collectif bien plus qu'une équipe : un lieu d'apprentissage, d'entraide et d'épanouissement pour chaque talent.",
    icon: Handshake,
  },
];

/* ------------------------------------------------------------
  Contact & réseaux sociaux
  ------------------------------------------------------------
  - email        : adresse publique du collectif (optionnel)
  - formEndpoint : URL d'un service de formulaire (ex. Formspree)
  - whatsapp     : numéro au format international, ex. "2250708080800"
  - socials      : [{ label, url, icon? }] — icon au format Lucide

  Tant qu'aucun moyen d'envoi n'est configuré, le formulaire
  affiche honnêtement un message d'information (aucune fausse
  confirmation d'envoi n'est produite).
------------------------------------------------------------ */

export interface SocialLink {
  label: string;
  url: string;
  icon?: LucideIcon;
}

export const contact = {
  email: "",
  formEndpoint: "",
  whatsapp: "",
  socials: [] as SocialLink[],
};
