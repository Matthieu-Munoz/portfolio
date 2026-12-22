import type { L } from "./types";

/**
 * Legal notice (mentions légales, LCEN art. 6). Host details come from the
 * VPS (OVH SAS, see deploy/README.md) and OVH's own legal page; Cloudflare
 * carries the traffic through its tunnel.
 *
 * Paragraphs may hold links written as [text](url) and the token {email},
 * which LegalPage turns into a mailto link.
 *
 * The publisher's postal address and phone number are not here: this repo is
 * public. They come from the server's environment (app/_lib/legal-contact.ts).
 */

export interface LegalSection {
  title: L;
  body: L<readonly string[]>;
  /** Ends with the button that shows the publisher's address and phone. */
  contact?: boolean;
}

export const legal = {
  title: { fr: "Mentions légales", en: "Legal notice" } satisfies L,
  updated: {
    fr: "Mise à jour le 22 décembre 2026.",
    en: "Last updated on 22 December 2026.",
  } satisfies L,
  contact: {
    show: {
      fr: "Afficher l’adresse et le téléphone",
      en: "Show the address and phone number",
    } satisfies L,
    noScript: {
      fr: "L’adresse et le téléphone s’affichent avec JavaScript. Sans lui, demandez-les à {email}.",
      en: "The address and phone number need JavaScript to show. Without it, ask for them at {email}.",
    } satisfies L,
  },
  sections: [
    {
      contact: true,
      title: { fr: "Éditeur", en: "Publisher" },
      body: {
        fr: [
          "Ce site est le portfolio personnel de Matthieu Munoz, développeur à Dijon.",
          "Directeur de la publication : Matthieu Munoz. Contact : {email}.",
          "Activité en freelance : Matthieu Munoz, entrepreneur individuel (EI), SIRET 94209833600012.",
        ],
        en: [
          "This site is the personal portfolio of Matthieu Munoz, a developer in Dijon, France.",
          "Publication director: Matthieu Munoz. Contact: {email}.",
          "Freelance business: Matthieu Munoz, sole trader (entrepreneur individuel, EI), SIRET 94209833600012.",
        ],
      },
    },
    {
      title: { fr: "Hébergement", en: "Hosting" },
      body: {
        fr: [
          "Le site tourne sur un serveur privé virtuel d’OVH SAS, 2 rue Kellermann, 59100 Roubaix, France, RCS Lille Métropole 424 761 419. Ses coordonnées complètes sont sur [ses mentions légales](https://www.ovhcloud.com/fr/terms-and-conditions/).",
          "Le trafic passe par Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107, États-Unis, qui l’achemine jusqu’au serveur et le protège.",
        ],
        en: [
          "The site runs on a virtual private server from OVH SAS, 2 rue Kellermann, 59100 Roubaix, France, registered in Lille Métropole under number 424 761 419. Full details are on [its legal notice](https://www.ovhcloud.com/en-gb/terms-and-conditions/).",
          "Traffic goes through Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107, USA, which carries it to the server and protects it.",
        ],
      },
    },
    {
      title: { fr: "Données personnelles", en: "Personal data" },
      body: {
        fr: [
          "Le site ne dépose aucun cookie, ne mesure pas l’audience et n’a pas de formulaire.",
          "Si vous choisissez le thème clair ou sombre, ce choix reste dans votre navigateur (stockage local). Il n’est jamais envoyé.",
          "Cloudflare traite des données techniques de connexion, dont l’adresse IP, pour acheminer et protéger le trafic.",
          "Pour toute question sur vos données, écrivez à {email}.",
        ],
        en: [
          "The site sets no cookies, does no audience measurement and has no forms.",
          "If you pick the light or dark theme, that choice stays in your browser (local storage). It is never sent anywhere.",
          "Cloudflare processes technical connection data, including IP addresses, to carry and protect the traffic.",
          "For any question about your data, write to {email}.",
        ],
      },
    },
    {
      title: { fr: "Contenus", en: "Content" },
      body: {
        fr: [
          "Les textes sont de Matthieu Munoz. Les captures des sites présentés appartiennent à leurs propriétaires et illustrent le travail décrit.",
          "Le code du site est public sur [GitHub](https://github.com/Matthieu-Munoz/portfolio).",
        ],
        en: [
          "The text is by Matthieu Munoz. Screenshots of the sites shown belong to their owners and illustrate the work described.",
          "The site’s code is public on [GitHub](https://github.com/Matthieu-Munoz/portfolio).",
        ],
      },
    },
    {
      title: { fr: "Crédits", en: "Credits" },
      body: {
        fr: [
          "Police : Rubik, sous licence [SIL Open Font License 1.1](https://openfontlicense.org).",
        ],
        en: [
          "Typeface: Rubik, under the [SIL Open Font License 1.1](https://openfontlicense.org).",
        ],
      },
    },
  ] satisfies readonly LegalSection[],
} as const;
