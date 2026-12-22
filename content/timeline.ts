import type { TimelineEntry } from "./types";

/** The career, most recent first: the list, and the bars of the drawing above it. Sources: the biography spec, the CV and matthieu-career-2026-12. School years run from September to the end of August. */
export const timeline: readonly TimelineEntry[] = [
  {
    period: { fr: "Avril 2025 – aujourd’hui", en: "April 2025 – today" },
    title: { fr: "Lead développeur", en: "Lead developer" },
    org: "ALP Distribution (iCarsoft France)",
    place: "Longvic",
    text: {
      fr: "Seul développeur d’une équipe de huit, en charge de la technique de bout en bout. J’ai mené le passage de la boutique à Shopify Plus, et j’écris les applications qui la complètent.",
      en: "The only developer in a team of eight, in charge of the technical side end to end. I led the store’s move to Shopify Plus, and I write the apps that complete it.",
    },
    glaze: "vert",
    bar: {
      lane: "path",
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
      fr: "Je siège au conseil d’administration du café ludique, je tiens parfois le bar, et j’écris les outils internes.",
      en: "I sit on the board of the board-game café, sometimes work the bar, and write the internal tools.",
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
      fr: "Octobre 2022 – avril 2025",
      en: "October 2022 – April 2025",
    },
    title: {
      fr: "Développeur intégrateur web, puis chef de projet",
      en: "Web developer, then project lead",
    },
    org: "Digitale Deluxe",
    place: "Besançon",
    text: {
      fr: "Refontes, reprises de code et maintenance sur plus de quinze plateformes web, de SPIP à Next.js. Entré intégrateur, je suis devenu chef de projet, notamment sur la refonte de l’ECM.",
      en: "Redesigns, code takeovers and maintenance on more than fifteen web platforms, from SPIP to Next.js. I joined as a web developer and became a project lead, notably on the ECM redesign.",
    },
    glaze: "vert",
    bar: {
      lane: "path",
      label: { fr: "Digitale Deluxe", en: "Digitale Deluxe" },
      from: 2022.75,
      to: 2025.25,
      measure: { fr: "2 ans ½", en: "2½ years" },
    },
  },
  {
    period: {
      fr: "Décembre 2021 – juillet 2022",
      en: "December 2021 – July 2022",
    },
    title: {
      fr: "Titre professionnel Développeur web et web mobile",
      en: "Web and mobile web developer certificate",
    },
    org: "École O’clock",
    text: {
      fr: "Ma reconversion : 798 heures de formation, en PHP puis en React. J’ai ensuite continué à me former seul, jusqu’à mon entrée chez Digitale Deluxe en octobre.",
      en: "My career change: 798 hours of training, in PHP then React. I then kept learning on my own, until I joined Digitale Deluxe in October.",
    },
    glaze: "ocre",
    bar: {
      lane: "path",
      label: {
        fr: "O’clock, puis en autodidacte",
        en: "O’clock, then self-taught",
      },
      from: 2021.92,
      to: 2022.58,
      selfTaughtUntil: 2022.75,
      above: true,
    },
  },
  {
    period: { fr: "Depuis 2021", en: "Since 2021" },
    title: {
      fr: "Cofondateur, coprésident et responsable technique",
      en: "Co-founder, co-president and technical lead",
    },
    org: "Aphantasia Club",
    text: {
      fr: "Avec Chärlie Langlais, j’ai cofondé la première association française sur l’aphantasie. J’ai construit son premier site, et c’est ce projet qui m’a donné envie de devenir développeur.",
      en: "Chärlie Langlais and I founded the first French non-profit on aphantasia. I built its first site, and that project is what made me want to become a developer.",
    },
    glaze: "lie",
    bar: {
      lane: "associations",
      label: { fr: "Aphantasia Club", en: "Aphantasia Club" },
      from: 2021.65,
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
      fr: "Un poste créé pour moi après mon stage : je dessinais les pièces au bureau d’études, puis je programmais et conduisais les machines qui les fabriquent.",
      en: "A position created for me after my internship: I drew the parts in the design office, then programmed and ran the machines that make them.",
    },
    glaze: "noir",
    bar: {
      lane: "path",
      label: { fr: "Ateliers Saint-Jacques", en: "Ateliers Saint-Jacques" },
      from: 2017.67,
      to: 2021.92,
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
      lane: "path",
      label: { fr: "BTS CPI", en: "Design diploma" },
      from: 2015.67,
      to: 2017.67,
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
      lane: "path",
      label: { fr: "Bac STI", en: "Technical baccalauréat" },
      from: 2012.67,
      to: 2015.67,
    },
  },
];
