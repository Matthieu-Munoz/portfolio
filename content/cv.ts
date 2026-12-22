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
  title: { fr: "CV", en: "Résumé" } satisfies L,
  headline: {
    fr: "Lead développeur, Dijon",
    en: "Lead developer, Dijon, France",
  } satisfies L,
  summary: {
    fr: "Je mène des projets web du cadrage à la mise en production : boutiques Shopify Plus, applications TypeScript, outils pour des associations. Avant le code, quatre ans en bureau d’études dans un atelier de ferronnerie d’art m’ont appris à planifier avant de construire.",
    en: "I take web projects from scoping to production: Shopify Plus stores, TypeScript apps, tools for associations. Before code, four years in the drawing office of an art metalwork workshop taught me to plan before building.",
  } satisfies L,
  print: {
    fr: "Imprimer ou enregistrer en PDF",
    en: "Print or save as PDF",
  } satisfies L,
  contactLabel: { fr: "Coordonnées", en: "Contact details" } satisfies L,
  headings: {
    experience: { fr: "Expérience", en: "Experience" },
    commitments: { fr: "Engagements", en: "Commitments" },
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
          "Migration de la boutique de WiziShop vers Shopify Plus (Horizon), sans perte de référencement, avec un suivi continu des Core Web Vitals.",
          "Suite d’applications Shopify sur mesure (TypeScript, React Router, Prisma, PostgreSQL) : packs, transporteurs, promotions par paliers, TVA entre pays, vérification VIES et Sirene, factures Factur-X, avis, rapports véhicules.",
          "Hub transporteurs au moment du paiement (dates Chronopost, texte par mode de livraison). Outil de compatibilité véhicules : collecteur des données du fabricant, back-office, assistant intégré à la boutique. Forum d’entraide sur Discourse.",
        ],
        en: [
          "Moved the store from WiziShop to Shopify Plus (Horizon) without losing search ranking, with ongoing Core Web Vitals monitoring.",
          "A suite of custom Shopify apps (TypeScript, React Router, Prisma, PostgreSQL): bundles, carriers, tiered promotions, cross-border VAT, VIES and Sirene checks, Factur-X invoices, reviews, vehicle reports.",
          "Carrier hub at checkout (Chronopost dates, text per shipping method). Vehicle compatibility tool: collector for the manufacturer’s data, back office, wizard built into the store. Support forum on Discourse.",
        ],
      },
    },
    {
      period: { fr: "2022–2025", en: "2022–2025" },
      title: {
        fr: "Développeur intégrateur web, puis chef de projet",
        en: "Web developer, then project lead",
      },
      org: "Digitale Deluxe",
      place: "Besançon",
      points: {
        fr: [
          "Développement front et full-stack, refontes et reprises de code sur plus de quinze plateformes : Next.js, React, Express, WordPress et Timber, Drupal, Joomla, Laravel.",
          "Gestion de projet et relation client en autonomie, notamment pour l’ECM.",
        ],
        en: [
          "Front-end and full-stack development, redesigns and code takeovers on more than fifteen platforms: Next.js, React, Express, WordPress and Timber, Drupal, Joomla, Laravel.",
          "Project management and client relations on my own, including for ECM.",
        ],
      },
    },
    {
      period: { fr: "2017–2021", en: "2017–2021" },
      title: {
        fr: "Technicien d’études, programmeur et opérateur machine",
        en: "Design technician, machine programmer and operator",
      },
      org: "Les Ateliers Saint-Jacques, Fondation de Coubertin",
      place: "Saint-Rémy-lès-Chevreuse",
      points: {
        fr: [
          "Poste créé pour moi après mon stage de fin de BTS en bureau d’études : conception technique, programmation et conduite des machines, planning, dans une équipe pluridisciplinaire.",
        ],
        en: [
          "A position created for me after my final-year internship in the drawing office: technical design, machine programming and operation, scheduling, in a multidisciplinary team.",
        ],
      },
    },
  ] satisfies readonly CvEntry[],

  commitments: [
    {
      period: { fr: "Depuis 2021", en: "Since 2021" },
      title: {
        fr: "Cofondateur, conférencier et responsable technique",
        en: "Co-founder, speaker and technical lead",
      },
      org: "Aphantasia Club",
      points: {
        fr: [
          "Prises de parole, partenariats de recherche, site de l’association, encyclopédie du spectre et questionnaire A-Quest.",
        ],
        en: [
          "Talks, research partnerships, the association’s site, the spectrum encyclopedia and the A-Quest questionnaire.",
        ],
      },
    },
    {
      period: { fr: "Depuis 2023", en: "Since 2023" },
      title: {
        fr: "Administrateur et bénévole",
        en: "Board member and volunteer",
      },
      org: "Le Dé Masqué, café ludique associatif",
      place: "Dijon",
      points: {
        fr: [
          "Conseil d’administration, accueil au bar, outils internes : adhésions, comptoir, planning des bénévoles.",
        ],
        en: [
          "Board of directors, bar shifts, internal tools: memberships, counter check-in, volunteer schedule.",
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
        "PHP",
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
        "VPS Linux",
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
        "Agents de code, spécification d’abord",
      ],
      itemsEn: [
        "Functional scoping",
        "Project management",
        "Client relations",
        "Figma",
        "Coding agents, spec first",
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
