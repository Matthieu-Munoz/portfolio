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
    linkedin: "https://www.linkedin.com/in/matthieu-munoz-798b33184",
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
      fr: "Lead développeur à Dijon : boutiques Shopify Plus, applications web et Android en TypeScript, outils pour des associations. Ouvert aux missions en freelance et aux interventions sur l’aphantasie.",
      en: "Lead developer in Dijon, France: Shopify Plus stores, web and Android apps in TypeScript, tools for associations. Open to freelance work and to talks on aphantasia.",
    },
  } satisfies Record<string, L>,

  nav: {
    projects: { fr: "Projets", en: "Projects" },
    journey: { fr: "Parcours", en: "Career" },
    contact: { fr: "Contact", en: "Contact" },
    cv: { fr: "CV", en: "Résumé" },
  } satisfies Record<string, L>,

  hero: {
    lead: {
      fr: "**Je suis lead développeur à Dijon.** Je construis des boutiques Shopify et les applications qui tournent autour, des outils pour des associations, et parfois une appli juste pour moi, surtout en TypeScript. Avant le web, j’ai passé quatre ans dans un atelier de ferronnerie d’art, à dessiner des pièces et à programmer les machines qui les fabriquaient.",
      en: "**I’m a lead developer in Dijon, France.** I build Shopify stores and the apps around them, tools for associations, and now and then an app just for me, mostly in TypeScript. Before the web, I spent four years in an art metalwork workshop, drawing parts and programming the machines that made them.",
    },
    status: {
      fr: "Chez ALP Distribution depuis avril 2025, et ouvert aux missions en freelance, sur Shopify ou ailleurs. Toujours partant aussi pour venir parler d’aphantasie.",
      en: "At ALP Distribution since April 2025, and open to freelance work, on Shopify or elsewhere. Always happy to come and talk about aphantasia, too.",
    },
    primary: { fr: "Voir les projets", en: "See the projects" },
    secondary: { fr: "Lire le CV", en: "Read the résumé" },
  } satisfies Record<string, L>,

  projects: {
    title: { fr: "Projets", en: "Projects" },
    intro: {
      fr: "Mon travail chez ALP, deux associations dont je fais partie, une appli écrite pour moi, et mes années d’agence. Chacun montre une facette de ma façon de travailler.",
      en: "My work at ALP, two associations I belong to, an app I wrote for myself, and my agency years. Each one shows a different side of how I work.",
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
      fr: "Trois choses qu’on retrouve dans tous mes projets.",
      en: "Three things you’ll find in all my projects.",
    },
    items: [
      {
        title: {
          fr: "Comprendre le métier d’abord",
          en: "Understand the trade first",
        },
        body: {
          fr: "Chaque application part d’un vrai besoin : celui du service client, de la logistique, des bénévoles d’un café, ou le mien. Avant d’écrire du code, je prends le temps de comprendre le sujet à fond, que ce soit la TVA entre pays, les règles d’un transporteur ou une fiche d’adhésion. Ensuite je reviens vers ceux qui s’en servent, et on ajuste ensemble.",
          en: "Every app starts from a real need: customer service’s, logistics’, a café’s volunteers’, or my own. Before writing code, I take the time to understand the subject properly, whether it’s VAT between countries, a carrier’s rules or a membership form. Then I go back to the people who use it, and we adjust together.",
        },
      },
      {
        title: {
          fr: "Le voir pour savoir",
          en: "Seeing it to know it",
        },
        body: {
          fr: "J’ai l’aphantasie : je n’ai pas d’images mentales. Je ne peux pas imaginer un écran avant qu’il existe, alors je le mets vite sous mes yeux, avec une maquette ou une première version. Dès que je le vois, je sais ce qui ne va pas, et en général comment le corriger.",
          en: "I have aphantasia: I don’t have mental images. I can’t picture a screen before it exists, so I get one in front of me quickly, a mock-up or a first version. As soon as I see it, I know what’s wrong, and usually how to fix it.",
        },
      },
      {
        title: {
          fr: "Des agents, et tout relire",
          en: "Agents, and reading everything",
        },
        body: {
          fr: "J’utilise des agents de code tous les jours. J’écris la spécification, je choisis l’architecture et je pose les tests ; ils écrivent une bonne partie du code, et je relis tout. C’est un outil puissant, à condition de savoir où l’on va.",
          en: "I use coding agents every day. I write the spec, choose the architecture and set the tests; they write a good part of the code, and I read all of it. It’s a powerful tool, as long as you know where you’re going.",
        },
      },
    ],
  },

  journey: {
    title: { fr: "Parcours", en: "Career" },
    intro: {
      fr: "J’ai commencé dans l’industrie : un bac STI, un BTS, puis quatre ans au bureau d’études d’un atelier de ferronnerie d’art. En 2021, je me suis installé à Dijon et j’ai changé de métier.",
      en: "I started out in industry: a technical baccalauréat, a design diploma, then four years in the design office of an art metalwork workshop. In 2021 I moved to Dijon and changed careers.",
    },
    drawing: {
      fr: "Le parcours dessiné à l’échelle, de 2012 à aujourd’hui",
      en: "The career drawn to scale, from 2012 to today",
    },
    turn: {
      fr: "2021 : Dijon, nouveau métier",
      en: "2021: Dijon, a new career",
    },
    training: { fr: "Formation", en: "Training" },
    work: { fr: "Métier", en: "Work" },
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
          fr: "Dijon, depuis 2021. Je suis venu pour mon mari, qui est né ici, et je suis resté pour la ville.",
          en: "Dijon, since 2021. I came for my husband, who was born here, and stayed for the city.",
        },
      },
      {
        term: { fr: "Langues", en: "Languages" },
        detail: {
          fr: "Français, et anglais (C1), que j’aime beaucoup pratiquer.",
          en: "French, and English (C1), which I really enjoy using.",
        },
      },
      {
        term: { fr: "Le soir", en: "Evenings" },
        detail: {
          fr: "Certains soirs derrière le bar du Dé Masqué, le café ludique associatif de Dijon.",
          en: "Some evenings behind the bar at Le Dé Masqué, Dijon’s volunteer-run board-game café.",
        },
      },
      {
        term: { fr: "J’aime", en: "I like" },
        detail: {
          fr: "Les jeux de société, les chiens, et les gens qui posent des questions.",
          en: "Board games, dogs, and people who ask questions.",
        },
      },
      {
        term: { fr: "Mon défaut", en: "My flaw" },
        detail: {
          fr: "Je suis très exigeant avec mon propre travail, et il m’arrive de trop le remettre en question.",
          en: "I’m very demanding with my own work, and I sometimes second-guess it too much.",
        },
      },
    ],
  },

  contact: {
    title: { fr: "Écrire", en: "Get in touch" },
    lead: {
      fr: "Une mission en freelance, sur Shopify ou non, un outil pour une association, une intervention sur l’aphantasie, ou simplement une question : écrivez-moi, je réponds à chaque message.",
      en: "A freelance job, on Shopify or not, a tool for an association, a talk on aphantasia, or just a question: write to me, I answer every message.",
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
    visit: { fr: "Voir le site", en: "Visit the site" },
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
      fr: "Chaque projet a un toit tiré de son nom. Tapez le vôtre.",
      en: "Every project has a roof drawn from its name. Type yours.",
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
