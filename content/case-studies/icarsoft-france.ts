import type { CaseStudy } from "../types";

/** Sources: matthieu-interview-2026-12, carrier-hub, icarsoft-compatibility, icarsoft-home, icarsoft-forum. */
export const icarsoftFrance: CaseStudy = {
  slug: "icarsoft-france",
  lead: {
    fr: "**Je suis arrivé chez ALP Distribution en avril 2025** pour travailler sur leur boutique WiziShop. Assez vite, j’ai proposé d’en sortir. Depuis juillet 2026, iCarsoft France tourne sur Shopify Plus, et j’écris les applications qui l’entourent, pour les clients comme pour l’équipe.",
    en: "**I joined ALP Distribution in April 2025** to work on their WiziShop store. Fairly quickly, I suggested leaving it. Since July 2026, iCarsoft France runs on Shopify Plus, and I write the apps around it, for customers and for the team alike.",
  },
  facts: [
    {
      term: { fr: "Rôle", en: "Role" },
      detail: { fr: "Lead développeur", en: "Lead developer" },
    },
    {
      term: { fr: "Période", en: "Period" },
      detail: { fr: "Depuis avril 2025", en: "Since April 2025" },
    },
    {
      term: { fr: "Équipe", en: "Team" },
      detail: {
        fr: "Huit personnes, dont un seul développeur",
        en: "Eight people, one of them a developer",
      },
    },
    {
      term: { fr: "En ligne", en: "Online" },
      detail: { fr: "icarsoft-france.fr", en: "icarsoft-france.fr" },
    },
  ],
  blocks: [
    {
      type: "image",
      src: "/images/projects/icarsoft-france-accueil.jpg",
      width: 1600,
      height: 1000,
      alt: {
        fr: "Page d’accueil de la boutique iCarsoft France : un bandeau rouge annonçant le code NOEL26, le logo iCarsoft en grand sur fond noir, le titre « Noël chez iCarsoft : votre remise avec le code NOEL26 » et la note Trustpilot de 4,4 sur 5.",
        en: "Home page of the iCarsoft France store: a red strip announcing the code NOEL26, the iCarsoft logo large on black, the headline “Noël chez iCarsoft : votre remise avec le code NOEL26” and the 4.4 out of 5 Trustpilot rating.",
      },
      caption: {
        fr: "La page d’accueil en décembre 2026, sur un thème construit à partir d’Horizon avec notre designer.",
        en: "The home page in December 2026, on a theme built from Horizon with our designer.",
      },
    },
    {
      type: "text",
      title: { fr: "Quitter WiziShop", en: "Leaving WiziShop" },
      body: {
        fr: [
          "ALP Distribution est le distributeur officiel des valises de diagnostic iCarsoft en France. Elle vend à des particuliers comme à des garages, et sa boutique tournait sur WiziShop : une plateforme fermée, vieillissante, où chaque besoin un peu particulier finissait contourné à la main.",
          "J’ai proposé de passer sur Shopify Plus. C’était la suite logique pour une petite équipe, et pour moi une nouvelle plateforme à apprendre à fond. La direction a validé, on a construit le nouveau thème avec notre designer, et la bascule s’est faite en juillet 2026, sans accroc : redirections, données structurées et référencement suivis de près.",
        ],
        en: [
          "ALP Distribution is the official French distributor of iCarsoft diagnostic tools. It sells to individuals and to garages, and its store ran on WiziShop: a closed, ageing platform where anything slightly unusual ended up being worked around by hand.",
          "I suggested moving to Shopify Plus. It was the natural next step for a small team, and for me a new platform to learn properly. Management agreed, we built the new theme with our designer, and the switch happened in July 2026 without a hitch: redirects, structured data and search rankings watched closely.",
        ],
      },
    },
    {
      type: "list",
      title: {
        fr: "Les applications autour",
        en: "The apps around it",
      },
      intro: {
        fr: "Shopify fait le socle. Le reste, ce sont des applications privées que j’écris quand un besoin revient, côté boutique ou côté équipe.",
        en: "Shopify is the foundation. The rest is private apps I write when a need keeps coming back, on the store side or the team side.",
      },
      items: {
        fr: [
          "Le hub transporteurs, la plus difficile : ce que le client voit au moment de choisir sa livraison, avec les dates Chronopost et le texte sous chaque mode, et bientôt le choix du point relais. Chaque transporteur a ses règles, et les étiquettes et le suivi restent à leurs applis officielles et à l’entrepôt : tout l’enjeu est de s’insérer entre eux sans rien casser.",
          "L’outil de compatibilité, qui répond à la question de chaque acheteur : est-ce que cette valise marche sur ma voiture ? Un collecteur lit les données du fabricant, on les relit et on les traduit dans un back-office, et un assistant intégré à la boutique pose les questions dans l’ordre.",
          "Pour les professionnels : la TVA entre pays européens, la vérification des numéros de TVA et de SIRET, et des factures au format Factur-X.",
          "Et le reste du quotidien : des packs de produits, des promotions par paliers, les avis clients et des rapports véhicules.",
        ],
        en: [
          "The carrier hub, the hardest one: what customers see when they choose their delivery, with Chronopost dates and the text under each method, and soon the choice of a pickup point. Every carrier has its own rules, and labels and tracking stay with their official apps and the warehouse: the whole job is to fit in between them without breaking anything.",
          "The compatibility tool, which answers every buyer’s question: will this tool work on my car? A collector reads the manufacturer’s data, it gets reviewed and translated in a back office, and a wizard built into the store asks the questions in the right order.",
          "For business customers: VAT between European countries, checks on VAT and SIRET numbers, and invoices in the Factur-X format.",
          "And the day-to-day rest: product bundles, tiered promotions, customer reviews and vehicle reports.",
        ],
      },
    },
    {
      type: "image",
      src: "/images/projects/icarsoft-france-forum.jpg",
      width: 1600,
      height: 1000,
      alt: {
        fr: "Page d’accueil du forum iCarsoft France sur Discourse : un bandeau de mascottes colorées devant les valises de diagnostic, l’encart « Forum d’entraide communautaire iCarsoft France » et, dans la colonne de gauche, les liens vers l’outil de compatibilité, le comparateur de valises et le rapport véhicule.",
        en: "Home of the iCarsoft France forum on Discourse: a banner of colourful mascots in front of the diagnostic tools, the “Forum d’entraide communautaire iCarsoft France” box and, in the left column, links to the compatibility tool, the tool comparison and the vehicle report.",
      },
      caption: {
        fr: "Le forum d’entraide, une idée née en réunion. On l’a monté sur Discourse : open source, hébergé chez nous, et bien lu par les moteurs de recherche.",
        en: "The support forum, an idea that came out of a team meeting. We set it up on Discourse: open source, self-hosted, and well read by search engines.",
      },
    },
    {
      type: "text",
      title: { fr: "Avec l’équipe", en: "With the team" },
      body: {
        fr: [
          "Je suis le seul développeur, mais pas le seul à décider de ce qui se construit. Je travaille avec la direction, le marketing, le service client et la logistique. Ce sont eux qui utilisent les applications internes tous les jours, et ce sont leurs retours qui me disent quoi corriger ou ajouter.",
          "Chaque application part d’un besoin, du métier ou de la technique, et chacune m’a demandé d’apprendre un sujet nouveau : la TVA intracommunautaire, la facture électronique, les contraintes d’un transporteur. Je prends le temps de le comprendre à fond avant de construire, parce que c’est là que se cachent les vraies difficultés.",
        ],
        en: [
          "I’m the only developer, but not the only one deciding what gets built. I work with management, marketing, customer service and logistics. They use the internal apps every day, and their feedback is what tells me what to fix or add.",
          "Every app starts from a need, business or technical, and each one had me learn something new: intra-EU VAT, electronic invoicing, a carrier’s constraints. I take the time to understand it properly before building, because that’s where the real difficulties hide.",
        ],
      },
    },
    {
      type: "tools",
      title: { fr: "Outils", en: "Tools" },
      items: [
        "Shopify Plus (Horizon)",
        "Shopify Functions",
        "TypeScript",
        "React Router",
        "React",
        "PostgreSQL",
        "Prisma",
        "Discourse",
        "Docker",
      ],
    },
  ],
  next: "aphantasia-club",
};
