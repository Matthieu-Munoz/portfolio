import type { L } from "./types";

/**
 * Site-wide copy: identity, navigation, home sections, contact, footer, 404,
 * interface labels. Voice: first person, natural and friendly, no punchline
 * formula. See docs/tuiles/08-content.md.
 */
export const site = {
  name: "Matthieu Munoz",
  /** Seed of the home, CV and legal notice roofs, and of the menu. */
  seed: "Matthieu Munoz",
  url: "https://matthieu-mnz.fr",
  /** Public contact address, as on the CV. null hides it and shows a placeholder. */
  email: "matthieu.munoz.pro@gmail.com" as string | null,
  links: {
    github: "https://github.com/Matthieu-Munoz",
    linkedin: "https://www.linkedin.com/in/matthieu-munoz",
  },

  role: {
    fr: "Lead développeur",
    en: "Lead developer",
  } satisfies L,

  seo: {
    title: {
      fr: "Matthieu Munoz, lead développeur à Dijon",
      en: "Matthieu Munoz, lead developer in Dijon",
    },
    description: {
      fr: "Lead développeur à Dijon : migration vers Shopify Plus, applications Shopify et outils internes en TypeScript, du cadrage à la mise en production. Ouvert aux missions en freelance.",
      en: "Lead developer in Dijon, France: Shopify Plus migration, Shopify apps and internal tools in TypeScript, from scoping to production. Open to freelance projects.",
    },
    /** What he does, on the share images of the home page and the CV. */
    share: {
      fr: "Shopify Plus, et les applications qu’une boutique n’a pas d’origine.",
      en: "Shopify Plus, and the apps a store doesn’t come with.",
    },
  } satisfies Record<string, L>,

  nav: {
    projects: { fr: "Projets", en: "Projects" },
    journey: { fr: "Parcours", en: "Career" },
    contact: { fr: "Contact", en: "Contact" },
    cv: { fr: "CV", en: "CV" },
  } satisfies Record<string, L>,

  hero: {
    lead: {
      fr: "**Lead développeur à Dijon : Shopify Plus, et les applications qu’une boutique n’a pas d’origine.** Seul développeur de l’équipe, j’ai fait passer la boutique iCarsoft France de WiziShop à Shopify Plus en juillet 2026, et j’ai écrit ses applications : dates de livraison, compatibilité véhicules, TVA européenne, factures Factur-X.",
      en: "**Lead developer in Dijon, France: Shopify Plus, and the apps a store doesn’t come with.** As the team’s only developer, I moved the iCarsoft France store from WiziShop to Shopify Plus in July 2026, and wrote its apps: delivery dates, vehicle compatibility, EU VAT, Factur-X invoices.",
    },
    status: {
      fr: "Ouvert aux missions en freelance à distance, le soir et le week-end : boutique Shopify, application web, outil interne ou site existant à reprendre. Je travaille aussi chez ALP Distribution.",
      en: "Open to remote freelance projects, on evenings and weekends: a Shopify store, a web app, an internal tool or an existing site to take over. I also work at ALP Distribution.",
    },
    primary: { fr: "Voir les projets", en: "See the projects" },
    secondary: { fr: "M’écrire", en: "Get in touch" },
    cv: { fr: "Lire le CV", en: "Read the CV" },
  } satisfies Record<string, L>,

  projects: {
    title: { fr: "Projets", en: "Projects" },
    intro: {
      fr: "Une boutique Shopify Plus et ses applications, des outils pour deux associations, une appli de budget, et le site d’une école refait en agence.",
      en: "A Shopify Plus store and its apps, tools for two non-profits, a budgeting app, and a school’s site rebuilt at an agency.",
    },
    read: { fr: "Lire le projet", en: "Read the project" },
    skyline: {
      fr: "Les projets, chacun sous son toit",
      en: "The projects, each under its own roof",
    },
  } satisfies Record<string, L>,

  method: {
    title: { fr: "Comment **je travaille**", en: "How **I work**" },
    intro: {
      fr: "De la première discussion à la mise en production.",
      en: "From the first conversation to production.",
    },
    items: [
      {
        title: {
          fr: "Comprendre le métier d’abord",
          en: "Understand the business first",
        },
        body: {
          fr: "Avant d’écrire du code, je prends le temps de comprendre le sujet : la TVA entre pays, les règles d’un transporteur, une adhésion au comptoir d’un café. Je travaille directement avec les personnes qui se serviront de l’outil, et leurs retours décident de la suite.",
          en: "Before writing code, I take the time to understand the subject: VAT between countries, a carrier’s rules, signing up a member at a café counter. I work directly with the people who will use the tool, and their feedback decides what comes next.",
        },
      },
      {
        title: {
          fr: "Montrer tôt",
          en: "Show it early",
        },
        body: {
          fr: "Une maquette, puis une première version : je mets vite quelque chose de concret sous les yeux de tout le monde, pour corriger tant que c’est simple. C’est aussi ma façon de penser. Je suis aphantasique, sans images mentales : je juge un écran en le voyant, pas en l’imaginant.",
          en: "A mock-up, then a first version: I quickly put something concrete in front of everyone, so we can fix it while it’s still easy. It’s also how I think. I have aphantasia, meaning no mental images: I judge a screen by seeing it, not by imagining it.",
        },
      },
      {
        title: {
          fr: "Des agents de code, sur spécification",
          en: "Coding agents, working from a spec",
        },
        body: {
          fr: "J’utilise des agents de code tous les jours. J’écris la spécification, je choisis l’architecture et je pose les tests ; ils écrivent une bonne partie du code, et je contrôle le résultat avant la mise en production, qui reste sous ma responsabilité. Pocket, dont le code est public, est construit de cette façon : ils en ont écrit la plus grande partie.",
          en: "I use coding agents every day. I write the spec, choose the architecture and set the tests; they write a good part of the code, and I check the result before it goes to production, which stays my responsibility. Pocket, whose code is public, is built this way: they wrote most of it.",
        },
      },
    ],
  },

  journey: {
    title: { fr: "Parcours", en: "Career" },
    intro: {
      fr: "Développeur web depuis 2022, lead depuis 2025. Avant ça, une formation en conception industrielle, puis quatre ans au bureau d’études d’un atelier de ferronnerie d’art.",
      en: "Web developer since 2022, lead since 2025. Before that, training in industrial design, then four years in the design office of an art metalwork workshop.",
    },
    drawing: {
      fr: "Le parcours dessiné à l’échelle, de 2012 à aujourd’hui",
      en: "The career drawn to scale, from 2012 to today",
    },
    turn: {
      fr: "Fin 2021 : Dijon, nouveau métier",
      en: "Late 2021: Dijon, a new career",
    },
    path: { fr: "Formation et métier", en: "Training and work" },
    associations: { fr: "Associations", en: "Associations" },
    year: { fr: "1 an", en: "1 year" },
    scale: {
      fr: "Échelle : cette longueur vaut un an. Les détails sont dans la liste qui suit.",
      en: "Scale: this length is one year. The details are in the list below.",
    },
  } satisfies Record<string, L>,

  about: {
    title: { fr: "En bref", en: "In short" },
    items: [
      {
        term: { fr: "Basé à", en: "Based in" },
        detail: {
          fr: "Dijon, depuis 2021.",
          en: "Dijon, France, since 2021.",
        },
      },
      {
        term: { fr: "Au quotidien", en: "Day to day" },
        detail: {
          fr: "TypeScript, React, Next.js, Shopify Plus et PostgreSQL.",
          en: "TypeScript, React, Next.js, Shopify Plus and PostgreSQL.",
        },
      },
      {
        term: { fr: "Langues", en: "Languages" },
        detail: {
          fr: "Français, et anglais (C1), que j’aime pratiquer.",
          en: "French, and English (C1), which I enjoy using.",
        },
      },
      {
        term: { fr: "À côté", en: "Outside work" },
        detail: {
          fr: "Les jeux de société, les chiens, et deux associations où je suis bénévole.",
          en: "Board games, dogs, and two non-profits where I volunteer.",
        },
      },
    ],
  },

  contact: {
    title: { fr: "Écrire", en: "Get in touch" },
    lead: {
      fr: "Un projet en freelance, ou simplement une question ? Dites-moi où vous en êtes, ce qui bloque et pour quand. Je réponds à chaque message.",
      en: "A freelance project, or just a question? Tell me where you stand, what’s blocking you and by when. I answer every message.",
    },
    copy: { fr: "Copier l’adresse", en: "Copy address" },
    copied: { fr: "Adresse copiée.", en: "Address copied." },
    failed: {
      fr: "Copie impossible. Sélectionnez l’adresse à la main.",
      en: "Could not copy. Select the address by hand.",
    },
    write: { fr: "Écrire un e-mail", en: "Write an email" },
    emailPlaceholder: { fr: "[adresse e-mail]", en: "[email address]" },
  } satisfies Record<string, L>,

  caseStudy: {
    facts: { fr: "Fiche du projet", en: "Project facts" },
    next: { fr: "Projet suivant", en: "Next project" },
    back: { fr: "Tous les projets", en: "All projects" },
  } satisfies Record<string, L>,

  footer: {
    note: {
      fr: "Fait à Dijon, en 2026.",
      en: "Made in Dijon, in 2026.",
    },
    nav: { fr: "Liens de pied de page", en: "Footer links" },
    legal: { fr: "Mentions légales", en: "Legal notice" },
    roofTitle: { fr: "Votre toit", en: "Your roof" },
    roofLabel: {
      fr: "Ici, chaque projet a un toit dessiné à partir de son nom. Tapez votre nom pour voir le vôtre.",
      en: "Here, every project has a roof drawn from its name. Type your name to see yours.",
    },
    roofSeed: { fr: "Dijon", en: "Dijon" },
  } satisfies Record<string, L>,

  /** Seed of the 404 roof. */
  lostSeed: "Page introuvable",
  notFound: {
    title: { fr: "Une tuile manque.", en: "A tile is missing." },
    body: {
      fr: "Cette page n’existe pas, ou plus. Le reste du site, lui, est toujours là.",
      en: "This page doesn’t exist, or no longer does. The rest of the site is still here.",
    },
    home: { fr: "Retour à l’accueil", en: "Back to the home page" },
    place: { fr: "Reposer la tuile", en: "Put the tile back" },
    placed: { fr: "Le toit est complet.", en: "The roof is whole again." },
    remove: { fr: "L’enlever à nouveau", en: "Take it off again" },
  } satisfies Record<string, L>,

  ui: {
    skip: { fr: "Aller au contenu", en: "Skip to content" },
    navLabel: { fr: "Navigation principale", en: "Main navigation" },
    menu: { fr: "Menu", en: "Menu" },
    close: { fr: "Fermer", en: "Close" },
    home: { fr: "Matthieu Munoz, accueil", en: "Matthieu Munoz, home" },
    toDark: { fr: "Thème sombre", en: "Dark theme" },
    toLight: { fr: "Thème clair", en: "Light theme" },
    otherLanguage: { fr: "English", en: "Français" },
    tools: { fr: "Outils", en: "Tools" },
  } satisfies Record<string, L>,
} as const;
