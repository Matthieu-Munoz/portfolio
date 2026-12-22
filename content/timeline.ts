import type { TimelineEntry } from "./types";

/** The career, most recent first: the list, and the bars of the drawing above it. Sources: the biography spec and the CV. */
export const timeline: readonly TimelineEntry[] = [
  {
    period: { fr: "Avril 2025 – aujourd’hui", en: "April 2025 – today" },
    title: { fr: "Lead développeur", en: "Lead developer" },
    org: "ALP Distribution (iCarsoft France)",
    place: "Longvic",
    text: {
      fr: "Seul développeur d’une équipe de huit. J’ai fait passer la boutique de WiziShop à Shopify Plus, et j’écris les applications qui tournent autour.",
      en: "The only developer in a team of eight. I moved the store from WiziShop to Shopify Plus, and I write the apps around it.",
    },
    glaze: "vert",
    bar: {
      lane: "work",
      label: { fr: "ALP", en: "ALP" },
      from: 2025.25,
      to: null,
    },
  },
  {
    period: { fr: "Depuis 2023", en: "Since 2023" },
    title: {
      fr: "Administrateur et bénévole",
      en: "Board member and volunteer",
    },
    org: "Le Dé Masqué",
    place: "Dijon",
    text: {
      fr: "Je tiens le bar du café ludique, je siège au conseil, et j’en écris les outils.",
      en: "I work the bar at the board-game café, sit on its board, and write its tools.",
    },
    glaze: "lie",
    bar: {
      lane: "associations",
      label: { fr: "Le Dé Masqué", en: "Le Dé Masqué" },
      from: 2023,
      to: null,
    },
  },
  {
    period: {
      fr: "Octobre 2022 – début 2025",
      en: "October 2022 – early 2025",
    },
    title: {
      fr: "Développeur intégrateur web, puis chef de projet",
      en: "Web developer, then project lead",
    },
    org: "Digitale Deluxe",
    place: "Besançon",
    text: {
      fr: "Une agence web à Besançon, où j’allais en train depuis Dijon. J’y suis entré intégrateur et j’en suis reparti chef de projet.",
      en: "A web agency in Besançon, which I reached by train from Dijon. I joined as a front-end developer and left as a project lead.",
    },
    glaze: "vert",
    bar: {
      lane: "work",
      label: { fr: "Digitale Deluxe", en: "Digitale Deluxe" },
      from: 2022.75,
      to: 2025.08,
      measure: { fr: "2 ans ½", en: "2½ years" },
    },
  },
  {
    period: { fr: "Décembre 2021 – mai 2022", en: "December 2021 – May 2022" },
    title: {
      fr: "Titre professionnel Développeur web et web mobile",
      en: "Web and mobile web developer certificate",
    },
    org: "École O’clock",
    text: {
      fr: "Ma reconversion, juste après mon arrivée à Dijon : 798 heures de formation, en PHP puis en React.",
      en: "My career change, just after moving to Dijon: 798 hours of training, in PHP then React.",
    },
    glaze: "ocre",
    bar: {
      lane: "training",
      label: { fr: "O’clock, 798 h", en: "O’clock, 798 hours" },
      from: 2021.92,
      to: 2022.42,
      below: true,
    },
  },
  {
    period: { fr: "2021", en: "2021" },
    title: { fr: "Cofondateur", en: "Co-founder" },
    org: "Aphantasia Club",
    text: {
      fr: "Avec Chärlie Langlais, on crée la première association française sur l’aphantasie. J’en monte le premier site le soir, après l’atelier, et ça me plaît plus que mon travail de journée.",
      en: "With Chärlie Langlais, we start the first French association on aphantasia. I build its first site in the evenings, after the workshop, and enjoy it more than my day job.",
    },
    glaze: "lie",
    bar: {
      lane: "associations",
      label: { fr: "Aphantasia Club", en: "Aphantasia Club" },
      from: 2021,
      to: null,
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
    text: {
      fr: "Un poste créé pour moi après mon stage : dessiner les pièces au bureau d’études, puis programmer et conduire les machines qui les fabriquent.",
      en: "A position created for me after my internship: drawing the parts in the design office, then programming and running the machines that make them.",
    },
    glaze: "noir",
    bar: {
      lane: "work",
      label: { fr: "Ateliers Saint-Jacques", en: "Ateliers Saint-Jacques" },
      from: 2017,
      to: 2021,
      measure: { fr: "4 ans", en: "4 years" },
    },
  },
  {
    period: { fr: "2015–2017", en: "2015–2017" },
    title: {
      fr: "BTS Conception de produits industriels",
      en: "Higher diploma in industrial product design",
    },
    org: "Lycée Jules Ferry",
    place: "Versailles",
    glaze: "ocre",
    bar: {
      lane: "training",
      label: { fr: "BTS CPI", en: "Design diploma" },
      from: 2015,
      to: 2017,
    },
  },
  {
    period: { fr: "2012–2015", en: "2012–2015" },
    title: {
      fr: "Bac STI",
      en: "Baccalauréat in industrial science and technology",
    },
    org: "Lycée Louis Bascan",
    place: "Rambouillet",
    glaze: "ocre",
    bar: {
      lane: "training",
      label: { fr: "Bac STI", en: "Technical baccalauréat" },
      from: 2012,
      to: 2015,
    },
  },
];
