import type { CaseStudy } from "../types";

/** Sources: matthieu-interview-2026-12, bio-spec, carrier-hub, icarsoft-apps, icarsoft-compatibility, icarsoft-home, icarsoft-forum, icarsoft-web-performance-2026-12. */
export const icarsoftFrance: CaseStudy = {
  slug: "icarsoft-france",
  lead: {
    fr: "**La boutique en ligne du distributeur officiel d’iCarsoft en France,** et les applications qui la complètent. Je suis arrivé en avril 2025 pour travailler sur le site WiziShop, et j’ai proposé d’en changer. Depuis juillet 2026, la boutique tourne sur Shopify Plus.",
    en: "**The online store of iCarsoft’s official French distributor,** and the apps that complete it. I joined in April 2025 to work on the WiziShop site, and suggested moving off it. Since July 2026, the store has run on Shopify Plus.",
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
        fr: "Seul développeur, dans une équipe de huit",
        en: "Only developer, in a team of eight",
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
      title: { fr: "Changer de plateforme", en: "Changing platform" },
      body: {
        fr: [
          "ALP Distribution vend des valises de diagnostic automobile à des particuliers et à des garages. Sa boutique tournait sur WiziShop, une plateforme fermée : dès qu’un besoin sortait du cadre, il fallait le contourner à la main.",
          "J’ai proposé Shopify Plus, qui permet d’ajouter ses propres applications jusque dans l’étape de paiement. La direction a validé, et j’ai construit le nouveau thème avec notre designer. La bascule s’est faite en juillet 2026, avec des redirections et des données structurées pour préserver le référencement.",
        ],
        en: [
          "ALP Distribution sells car diagnostic tools to individuals and to garages. Its store ran on WiziShop, a closed platform: as soon as a need was out of the ordinary, it had to be worked around by hand.",
          "I suggested Shopify Plus, which lets you add your own apps right into the checkout. Management agreed, and I built the new theme with our designer. The switch happened in July 2026, with redirects and structured data to protect search rankings.",
        ],
      },
    },
    {
      type: "figure",
      value: "1,25\u00A0s",
      caption: {
        fr: "au plus pour afficher le contenu principal aux visiteurs, dans trois chargements de page sur quatre. **La moitié du temps que Google recommande de ne pas dépasser.**",
        en: "at most to show visitors the main content, on three page loads out of four. **Half the limit Google recommends.**",
      },
      source: "icarsoft-web-performance-2026-12",
      sourceLabel: {
        fr: "Source : Shopify, sept. à déc. 2026",
        en: "Source: Shopify, Sept to Dec 2026",
      },
    },
    {
      type: "list",
      title: { fr: "Les applications", en: "The apps" },
      intro: {
        fr: "Shopify est le socle. Quand un besoin revient, côté clients ou côté équipe, j’écris l’application privée qui y répond.",
        en: "Shopify is the foundation. When a need keeps coming back, from customers or from the team, I write the private app that answers it.",
      },
      items: {
        fr: [
          "La compatibilité. « Est-ce que cette valise marche sur ma voiture ? » : c’est la question de chaque acheteur. Un programme collecte les données du fabricant, on les relit et on les traduit dans un back-office, puis un questionnaire guidé donne la réponse dans la boutique.",
          "La livraison. Au moment de payer, le client voit les dates de Chronopost et une explication sous chaque mode. Chaque transporteur a ses règles, et les étiquettes et le suivi restent dans d’autres outils : l’application s’insère entre eux sans les perturber.",
          "La vente aux professionnels. La TVA entre pays européens, la vérification des numéros de TVA et de SIRET auprès des registres officiels, et des factures électroniques au format Factur-X.",
          "Les promotions et les packs. Des remises par paliers et des lots de produits, calculés directement dans le panier avec Shopify Functions.",
          "Les avis clients, et des rapports véhicules remis en PDF.",
        ],
        en: [
          "Compatibility. “Will this tool work on my car?” is every buyer’s question. A program collects the manufacturer’s data, it gets reviewed and translated in a back office, then a guided questionnaire gives the answer in the store.",
          "Delivery. At checkout, customers see Chronopost’s dates and an explanation under each method. Every carrier has its own rules, and labels and tracking stay in other tools: the app fits in between without disrupting them.",
          "Selling to businesses. VAT between European countries, checks on VAT and SIRET (French company) numbers against the official registers, and electronic invoices in the Factur-X format.",
          "Promotions and bundles. Tiered discounts and product bundles, calculated right in the cart with Shopify Functions.",
          "Customer reviews, and vehicle reports delivered as PDFs.",
        ],
      },
    },
    {
      type: "text",
      title: {
        fr: "Les décisions **qui comptent**",
        en: "The decisions **that matter**",
      },
      body: {
        fr: [
          "Rien ne doit bloquer le paiement. Si l’application de livraison ne peut pas calculer une date, elle n’affiche rien, et la commande suit son cours. Mieux vaut une date absente qu’une date fausse.",
          "Ces dates sont calculées dans la page de paiement, à partir de réglages enregistrés dans Shopify. Il faut composer avec les limites que Shopify y impose, mais l’affichage ne dépend pas de mon serveur.",
          "La boutique ne questionne pas le fabricant en direct sur la compatibilité : elle lit notre propre base. Une nouveauté y arrive un peu plus tard, mais elle a pu être relue et traduite.",
          "Quand j’ai remplacé la collecte de ces données, en novembre 2026, j’ai comparé les nouvelles réponses aux anciennes, basculé une seule marque pour commencer, puis les autres par lots.",
        ],
        en: [
          "Nothing may block the payment. If the delivery app can’t work out a date, it shows nothing, and the order goes ahead. A missing date is better than a wrong one.",
          "Those dates are worked out in the checkout page itself, from settings stored in Shopify. That means living with the limits Shopify sets there, but showing them doesn’t depend on my server.",
          "The store doesn’t ask the manufacturer about compatibility live: it reads our own database. New data arrives there a little later, but it can be reviewed and translated first.",
          "When I replaced the way this data is collected, in November 2026, I compared the new answers with the old ones, switched a single car make to begin with, then the others in batches.",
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
        fr: "Le forum d’entraide des clients. J’ai retenu Discourse avec l’équipe : open source, hébergé chez nous et bien lu par les moteurs de recherche.",
        en: "The customer support forum. The team and I chose Discourse: open source, self-hosted and well read by search engines.",
      },
    },
    {
      type: "text",
      title: {
        fr: "Seul développeur, avec l’équipe",
        en: "Only developer, with the team",
      },
      body: {
        fr: [
          "Je travaille directement avec la direction, le marketing, le service client et la logistique. Ils utilisent les applications internes tous les jours, et ce sont leurs retours qui me disent quoi corriger ou ajouter.",
          "Les choix techniques me reviennent, de l’architecture à la mise en production. À moi aussi de les expliquer clairement à des collègues dont ce n’est pas le métier.",
        ],
        en: [
          "I work directly with management, marketing, customer service and logistics. They use the internal apps every day, and their feedback tells me what to fix or add.",
          "The technical choices are mine, from architecture to production. So is explaining them clearly to colleagues whose job it isn’t.",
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
