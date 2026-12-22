import type { L } from "./types";

/**
 * The CV, web and print. Facts come from the CV and
 * the biography notes (source `bio-spec`), in the site's voice: plain, no
 * adjectives about myself. No phone number: the CV is public.
 */

export interface CvEntry {
  period: L;
  title: L;
  org: string;
  place?: string;
  points: L<readonly string[]>;
}

export interface CvSchool {
  period: L;
  title: L;
  school: string;
  place?: string;
}

export const cv = {
  title: { fr: "CV", en: "CV" } satisfies L,
  headline: {
    fr: "Lead développeur, Dijon",
    en: "Lead developer, Dijon, France",
  } satisfies L,
  summary: {
    fr: "Développeur web depuis 2022, je mène des projets du cadrage à la mise en production : boutique Shopify Plus et ses applications, outils internes en TypeScript. Avant le code, quatre ans en bureau d’études dans un atelier de ferronnerie d’art.",
    en: "Web developer since 2022, I take projects from scoping to production: a Shopify Plus store and its apps, internal tools in TypeScript. Before code, four years in the design office of an art metalwork workshop.",
  } satisfies L,
  print: {
    fr: "Imprimer ou enregistrer en PDF",
    en: "Print or save as PDF",
  } satisfies L,
  contactLabel: { fr: "Coordonnées", en: "Contact details" } satisfies L,
  headings: {
    experience: { fr: "Expérience", en: "Experience" },
    commitments: {
      fr: "Associations et projet personnel",
      en: "Non-profits and personal project",
    },
    skills: { fr: "Compétences", en: "Skills" },
    education: { fr: "Formation", en: "Education" },
    languages: { fr: "Langues", en: "Languages" },
  } satisfies Record<string, L>,

  experience: [
    {
      period: { fr: "Depuis avril 2025", en: "Since April 2025" },
      title: { fr: "Lead développeur", en: "Lead developer" },
      org: "ALP Distribution (iCarsoft France)",
      place: "Longvic",
      points: {
        fr: [
          "Seul développeur d’une équipe de huit : choix techniques, développement, mise en production.",
          "Passage de WiziShop à Shopify Plus (Horizon), proposé puis mené : redirections et données structurées pour préserver le référencement, suivi des Core Web Vitals.",
          "Applications Shopify en TypeScript (React Router, Prisma, PostgreSQL) : livraison, TVA européenne, factures Factur-X, avis ; promotions et packs avec Shopify Functions ; rapports véhicules avec Redis et BullMQ.",
          "Outil de compatibilité véhicules, forum d’entraide sur Discourse.",
        ],
        en: [
          "Only developer in a team of eight, in charge of technical choices, development and production.",
          "Proposed and led the store’s move from WiziShop to Shopify Plus: Horizon theme, redirects and structured data to protect search rankings, Core Web Vitals monitoring.",
          "Shopify apps in TypeScript (React Router, Prisma, PostgreSQL): delivery, EU VAT, Factur-X invoices, reviews; promotions and bundles with Shopify Functions; vehicle reports with Redis and BullMQ.",
          "Vehicle compatibility tool, support forum on Discourse.",
        ],
      },
    },
    {
      period: { fr: "Oct. 2022 – avril 2025", en: "Oct. 2022 – April 2025" },
      title: {
        fr: "Développeur intégrateur web, puis chef de projet",
        en: "Web developer, then project lead",
      },
      org: "Digitale Deluxe",
      place: "Besançon",
      points: {
        fr: [
          "Refontes, reprises de code et maintenance de plus de quinze plateformes web, avec WordPress (Timber), Drupal, Joomla, SPIP, Laravel, Next.js, React et Express.",
          "Chef de projet sur la refonte de l’ECM : cadrage, planning, relation client, recette et mise en ligne.",
        ],
        en: [
          "Redesigns, code takeovers and maintenance of more than fifteen web platforms, with WordPress (Timber), Drupal, Joomla, SPIP, Laravel, Next.js, React and Express.",
          "Project lead on the ECM redesign: scoping, planning, client relations, acceptance testing and launch.",
        ],
      },
    },
    {
      period: { fr: "2017–2021", en: "2017–2021" },
      title: {
        fr: "Technicien d’études, programmeur et opérateur machine",
        en: "Design technician, CNC programmer and machine operator",
      },
      org: "Les Ateliers Saint-Jacques, Fondation de Coubertin",
      place: "Saint-Rémy-lès-Chevreuse",
      points: {
        fr: [
          "Poste créé pour moi après mon stage de BTS : conception des pièces en bureau d’études, programmation et conduite des machines, planning.",
        ],
        en: [
          "A position created for me after my diploma internship: part design in the design office, machine programming and operation, scheduling.",
        ],
      },
    },
  ] satisfies readonly CvEntry[],

  commitments: [
    {
      period: { fr: "Depuis 2021", en: "Since 2021" },
      title: {
        fr: "Cofondateur, coprésident et responsable technique",
        en: "Co-founder, co-president and technical lead",
      },
      org: "Aphantasia Club",
      points: {
        fr: [
          "Site, encyclopédie et questionnaire A-Quest (Next.js, PostgreSQL). Conférences, partenariats de recherche.",
        ],
        en: [
          "Site, encyclopedia and A-Quest questionnaire (Next.js, PostgreSQL). Talks, research partnerships.",
        ],
      },
    },
    {
      period: { fr: "Depuis 2023", en: "Since 2023" },
      title: {
        fr: "Administrateur et développeur bénévole",
        en: "Board member and volunteer developer",
      },
      org: "Le Dé Masqué",
      place: "Dijon",
      points: {
        fr: [
          "Outils du café ludique associatif : plannings sur Discord, trombinoscope, appli d’adhésion en développement.",
        ],
        en: [
          "Tools for the non-profit board-game café: shifts on Discord, volunteer directory, membership app in development.",
        ],
      },
    },
    {
      period: { fr: "Depuis déc. 2026", en: "Since Dec. 2026" },
      title: { fr: "Pocket, appli de budget", en: "Pocket, a budgeting app" },
      org: "github.com/Matthieu-Munoz/Pocket",
      points: {
        fr: [
          "Web (Next.js) et Android (Expo), chiffrée de bout en bout, code public.",
        ],
        en: [
          "Web (Next.js) and Android (Expo), end-to-end encrypted, public code.",
        ],
      },
    },
  ] satisfies readonly CvEntry[],

  skills: [
    {
      label: { fr: "Langages et frameworks", en: "Languages and frameworks" },
      items: [
        "TypeScript",
        "JavaScript",
        "Next.js",
        "React",
        "React Router",
        "Expo (React Native)",
        "Node.js",
        "Express",
        "PHP",
        "Laravel",
        "Twig",
        "HTML, CSS, Sass",
        "Tailwind CSS",
      ],
    },
    {
      label: { fr: "E-commerce et CMS", en: "E-commerce and CMS" },
      items: [
        "Shopify Plus (Horizon, Functions, extensions)",
        "WordPress (Timber)",
        "Drupal",
        "Joomla",
        "SPIP",
        "Discourse",
      ],
    },
    {
      label: { fr: "Données et infrastructure", en: "Data and infrastructure" },
      items: [
        "PostgreSQL",
        "SQLite",
        "Drizzle",
        "Prisma",
        "Redis, BullMQ",
        "Docker",
        "Linux (VPS)",
        "Cloudflare",
        "Git",
      ],
    },
    {
      label: { fr: "Méthode", en: "Ways of working" },
      items: [
        "Cadrage fonctionnel",
        "Gestion de projet",
        "Relation client",
        "Figma",
        "Développement avec agents de code",
      ],
      itemsEn: [
        "Functional scoping",
        "Project management",
        "Client relations",
        "Figma",
        "Development with coding agents",
      ],
    },
  ] as readonly {
    label: L;
    items: readonly string[];
    /** English items, when they differ from the French ones. */
    itemsEn?: readonly string[];
  }[],

  education: [
    {
      period: { fr: "Déc. 2021 – juil. 2022", en: "Dec. 2021 – July 2022" },
      title: {
        fr: "Titre professionnel Développeur web et web mobile (798 h)",
        en: "Web and mobile web developer certificate (798 hours)",
      },
      school: "École O’clock",
    },
    {
      period: { fr: "2015–2017", en: "2015–2017" },
      title: {
        fr: "BTS Conception de produits industriels",
        en: "Higher technical diploma in industrial product design (BTS)",
      },
      school: "Lycée Jules Ferry",
      place: "Versailles",
    },
    {
      period: { fr: "2012–2015", en: "2012–2015" },
      title: {
        fr: "Baccalauréat STI, sciences et technologies de l’industrie",
        en: "Baccalauréat in industrial science and technology (STI)",
      },
      school: "Lycée Louis Bascan",
      place: "Rambouillet",
    },
  ] satisfies readonly CvSchool[],

  languages: [
    {
      name: { fr: "Français", en: "French" },
      level: { fr: "langue maternelle", en: "native" },
    },
    {
      name: { fr: "Anglais", en: "English" },
      level: { fr: "C1", en: "C1" },
    },
  ] satisfies readonly { name: L; level: L }[],
} as const;
