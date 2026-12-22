import type { L, Project } from "./types";

const SITE: L = { fr: "Voir le site", en: "Visit the site" };

/**
 * Every project, with its house on the skyline. Facts: content/sources.ts.
 * `name` is also the roof seed: keep it stable.
 */
export const projects: readonly Project[] = [
  {
    slug: "icarsoft-france",
    name: "iCarsoft France",
    kind: "work",
    org: "ALP Distribution",
    role: { fr: "Lead développeur", en: "Lead developer" },
    years: { fr: "depuis 2025", en: "since 2025" },
    summary: {
      fr: "La boutique du distributeur officiel d’iCarsoft en France. J’ai proposé et mené son passage de WiziShop à Shopify Plus, et j’écris les applications qui la complètent : livraison, compatibilité véhicules, TVA, factures.",
      en: "The store of iCarsoft’s official French distributor. I proposed and led its move from WiziShop to Shopify Plus, and I write the apps that complete it: delivery, vehicle compatibility, VAT, invoices.",
    },
    share: {
      fr: "La boutique Shopify Plus du distributeur français d’iCarsoft, et ses applications.",
      en: "The Shopify Plus store of iCarsoft’s French distributor, and its private apps.",
    },
    url: "https://www.icarsoft-france.fr",
    visit: { href: "https://www.icarsoft-france.fr", label: SITE },
    stack: [
      "Shopify Plus",
      "TypeScript",
      "React Router",
      "PostgreSQL",
      "Discourse",
    ],
    roof: {
      shape: "hipped",
      width: 29,
      height: 290,
      // Red and black.
      glazes: ["lie", "noir", "noir"],
    },
    order: 1,
  },
  {
    slug: "aphantasia-club",
    name: "Aphantasia Club",
    kind: "association",
    role: {
      fr: "Cofondateur, coprésident et responsable technique",
      en: "Co-founder, co-president and technical lead",
    },
    years: { fr: "depuis 2021", en: "since 2021" },
    summary: {
      fr: "L’association française sur l’aphantasie, l’absence d’images mentales, que j’ai cofondée en 2021. J’en ai construit le site, l’encyclopédie et A-Quest, un questionnaire qui ne demande ni nom ni e-mail.",
      en: "The French non-profit on aphantasia, the absence of mental images, which I co-founded in 2021. I built its site, its encyclopedia and A-Quest, a questionnaire that asks for neither name nor email.",
    },
    share: {
      fr: "L’association française sur l’aphantasie : son site et son questionnaire, A-Quest.",
      en: "The French non-profit on aphantasia: its site and its questionnaire, A-Quest.",
    },
    url: "https://aphantasiaclub.com",
    visit: { href: "https://aphantasiaclub.com", label: SITE },
    stack: ["Next.js", "TypeScript", "Drizzle", "PostgreSQL", "Docker"],
    roof: {
      shape: "tower",
      width: 21,
      height: 340,
      // Greens and yellow.
      glazes: ["vert", "ocre", "ocre"],
    },
    order: 2,
  },
  {
    slug: "pocket",
    name: "Pocket",
    kind: "personal",
    role: { fr: "Projet personnel", en: "Personal project" },
    years: { fr: "2026", en: "2026" },
    summary: {
      fr: "Une appli de budget pour le web et Android, que j’ai conçue et que j’utilise tous les jours. Chiffrée de bout en bout, elle marche hors ligne, et noter une dépense doit prendre quelques secondes.",
      en: "A budgeting app for the web and Android, which I designed and use every day. It’s end-to-end encrypted, works offline, and logging an expense should take a few seconds.",
    },
    share: {
      fr: "Une appli de budget pour le web et Android, chiffrée de bout en bout.",
      en: "An end-to-end encrypted budgeting app for the web and Android.",
    },
    url: "https://pocket-app.fr",
    repo: "https://github.com/Matthieu-Munoz/Pocket",
    // The live app opens on a sign-in page: the public code shows more.
    visit: {
      href: "https://github.com/Matthieu-Munoz/Pocket",
      label: { fr: "Voir le code", en: "See the code" },
    },
    stack: ["TypeScript", "Next.js", "Expo", "React Native", "PostgreSQL"],
    roof: {
      shape: "gable",
      width: 15,
      height: 230,
      // Yellow and a deep blue: no blue glaze, green and black stand for it.
      glazes: ["ocre", "vert", "noir"],
    },
    order: 3,
  },
  {
    slug: "le-de-masque",
    name: "Le Dé Masqué",
    kind: "association",
    role: {
      fr: "Administrateur et développeur bénévole",
      en: "Board member and volunteer developer",
    },
    years: { fr: "depuis 2023", en: "since 2023" },
    summary: {
      fr: "Les outils internes du café ludique associatif de Dijon, pensés pour une équipe de bénévoles : un bot Discord pour les plannings, un trombinoscope, et une appli d’adhésion en cours de développement.",
      en: "The internal tools of Dijon’s non-profit board-game café, made for a team of volunteers: a Discord bot for shifts, a volunteer directory, and a membership app in development.",
    },
    share: {
      fr: "Des outils internes pour les bénévoles du café ludique associatif de Dijon.",
      en: "Internal tools for the volunteers of Dijon’s non-profit board-game café.",
    },
    url: "https://de-masque.net",
    visit: {
      href: "https://de-masque.net",
      label: { fr: "Voir le site du café", en: "Visit the café’s site" },
    },
    coverNote: {
      fr: "L’appli d’adhésion, en cours de développement. Les personnes sont inventées.",
      en: "The membership app, still in development. The people are made up.",
    },
    stack: ["Next.js", "TypeScript", "SQLite", "Drizzle", "discord.js"],
    roof: {
      shape: "steep",
      width: 20,
      height: 265,
      // The red of the cape, peach and black.
      glazes: ["lie", "ocre", "noir"],
    },
    order: 4,
  },
  {
    slug: "ecm-france",
    name: "ECM France",
    kind: "agency",
    org: "Digitale Deluxe",
    role: {
      fr: "Chef de projet et développeur",
      en: "Project lead and developer",
    },
    years: { fr: "2023–2025", en: "2023–2025" },
    summary: {
      fr: "La refonte du site d’une école de commerce en alternance. Je l’ai menée côté agence, du cadrage à la mise en ligne, et j’ai écrit le thème WordPress, conçu d’abord pour le téléphone.",
      en: "The redesign of a work-study business school’s site. I led it on the agency side, from scoping to launch, and wrote the WordPress theme, designed mobile first.",
    },
    share: {
      fr: "Le site d’une école de commerce en alternance, refait d’abord pour le téléphone.",
      en: "A work-study business school’s site, rebuilt mobile first.",
    },
    url: "https://www.ecm-france.fr",
    visit: { href: "https://www.ecm-france.fr", label: SITE },
    stack: ["WordPress", "Timber", "Vite", "Tailwind CSS"],
    roof: {
      shape: "gable",
      width: 15,
      height: 200,
      // Orange and pink on black.
      glazes: ["noir", "ocre", "lie"],
    },
    order: 5,
  },
];

export const projectBySlug = (slug: string) =>
  projects.find((p) => p.slug === slug);
export const sortedProjects = () =>
  [...projects].sort((a, b) => a.order - b.order);
