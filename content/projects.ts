import type { Project } from "./types";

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
      fr: "La boutique du distributeur français d’iCarsoft, que j’ai fait passer de WiziShop à Shopify Plus. Autour, des applications écrites pour l’équipe : livraison, compatibilité véhicules, TVA, factures, et un forum d’entraide.",
      en: "The store of iCarsoft’s French distributor, which I moved from WiziShop to Shopify Plus. Around it, apps written for the team: delivery, vehicle compatibility, VAT, invoices, and a support forum.",
    },
    url: "https://www.icarsoft-france.fr",
    stack: [
      "Shopify Plus",
      "TypeScript",
      "React Router",
      "PostgreSQL",
      "Discourse",
    ],
    roof: { shape: "hipped", width: 26, height: 290 },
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
      fr: "L’association française sur l’aphantasie, que j’ai cofondée en 2021 avec Chärlie Langlais. J’en ai construit le site, l’encyclopédie du spectre et la plateforme du questionnaire A-Quest, qui ne demande ni nom ni e-mail.",
      en: "The French association on aphantasia, which I co-founded in 2021 with Chärlie Langlais. I built its site, its encyclopedia of the spectrum and the platform for the A-Quest survey, which asks for neither name nor email.",
    },
    url: "https://aphantasiaclub.com",
    stack: ["Next.js", "TypeScript", "Drizzle", "PostgreSQL", "Docker"],
    roof: { shape: "tower", width: 18, height: 340 },
    order: 2,
  },
  {
    slug: "pocket",
    name: "Pocket",
    kind: "personal",
    role: { fr: "Projet personnel", en: "Personal project" },
    years: { fr: "2026", en: "2026" },
    summary: {
      fr: "Mon appli de budget, écrite parce que j’en avais besoin, et pour apprendre le développement Android. Web et Android, chiffrée de bout en bout, et pensée pour noter une dépense en quelques secondes.",
      en: "My budgeting app, written because I needed one, and to learn Android development. Web and Android, end-to-end encrypted, and made so logging an expense takes a few seconds.",
    },
    url: "https://pocket-app.fr",
    repo: "https://github.com/Matthieu-Munoz/Pocket",
    stack: ["TypeScript", "Next.js", "Expo", "React Native", "PostgreSQL"],
    roof: { shape: "gable", width: 13, height: 230 },
    order: 3,
  },
  {
    slug: "le-de-masque",
    name: "Le Dé Masqué",
    kind: "association",
    role: {
      fr: "Administrateur, barman bénévole et développeur",
      en: "Board member, volunteer barman and developer",
    },
    years: { fr: "depuis 2023", en: "since 2023" },
    summary: {
      fr: "Le café ludique associatif de Dijon, où je tiens le bar. J’en écris aussi les outils, pensés pour des bénévoles : le bot Discord des plannings, un trombinoscope, et une appli d’adhésion en cours de construction.",
      en: "Dijon’s volunteer-run board-game café, where I work the bar. I also write its tools, made for volunteers: the Discord bot for shifts, a volunteer directory, and a membership app being built.",
    },
    url: "https://de-masque.net",
    stack: ["Next.js", "TypeScript", "SQLite", "Drizzle", "discord.js"],
    roof: { shape: "steep", width: 17, height: 265 },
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
      fr: "La refonte du site d’une école de commerce, que j’ai menée côté agence : des maquettes du directeur artistique Nicolas Chevailler à un thème WordPress écrit d’abord pour le téléphone.",
      en: "A business school’s site redesign, which I led on the agency side: from art director Nicolas Chevailler’s mock-ups to a WordPress theme written phone first.",
    },
    url: "https://www.ecm-france.fr",
    stack: ["WordPress", "Timber", "Vite", "Tailwind CSS"],
    roof: { shape: "gable", width: 12, height: 200 },
    order: 5,
  },
  {
    slug: "digitale-deluxe",
    name: "Digitale Deluxe",
    kind: "agency",
    org: "Digitale Deluxe",
    role: {
      fr: "Développeur intégrateur, puis chef de projet",
      en: "Web developer, then project lead",
    },
    years: { fr: "2022–2025", en: "2022–2025" },
    summary: {
      fr: "Deux ans et demi dans une agence web à Besançon. J’y ai surtout appris à reprendre le code des autres, sur des technologies très différentes, de SPIP à Next.js, puis à mener les projets face aux clients.",
      en: "Two and a half years at a web agency in Besançon. Mostly, I learned to take over other people’s code, on very different technologies, from SPIP to Next.js, then to lead projects with clients.",
    },
    url: "https://www.digitaledeluxe.fr",
    stack: ["WordPress", "Drupal", "Joomla", "SPIP", "Laravel", "Next.js"],
    roof: { shape: "tower", width: 14, height: 250 },
    order: 6,
  },
];

export const projectBySlug = (slug: string) =>
  projects.find((p) => p.slug === slug);
export const sortedProjects = () =>
  [...projects].sort((a, b) => a.order - b.order);
