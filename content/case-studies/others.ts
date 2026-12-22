import type { Block, CaseStudy, L } from "../types";

/*
 * The five other case studies. Every line comes from a source in
 * content/sources.ts. Each page shows one side of the work; facts nobody
 * recorded are left out rather than guessed, and agency clients stay unnamed.
 */

const role = (fr: string, en: string) => ({
  term: { fr: "Rôle", en: "Role" },
  detail: { fr, en },
});
const period = (fr: string, en: string) => ({
  term: { fr: "Période", en: "Period" },
  detail: { fr, en },
});
const team = (fr: string, en: string) => ({
  term: { fr: "Équipe", en: "Team" },
  detail: { fr, en },
});
const online = (domain: string) => ({
  term: { fr: "En ligne", en: "Online" },
  detail: { fr: domain, en: domain },
});
const code = (path: string) => ({
  term: { fr: "Code", en: "Code" },
  detail: { fr: path, en: path },
});

const list = (
  title: L,
  fr: readonly string[],
  en: readonly string[],
): Block => ({ type: "list", title, items: { fr, en } });
const text = (
  title: L,
  fr: readonly string[],
  en: readonly string[],
): Block => ({
  type: "text",
  title,
  body: { fr, en },
});
const tools = (items: readonly string[]): Block => ({
  type: "tools",
  title: { fr: "Outils", en: "Tools" },
  items,
});
const shot = (
  file: string,
  alt: L,
  caption: L,
  size: { width: number; height: number } = { width: 1600, height: 1000 },
): Block => ({
  type: "image",
  src: `/images/projects/${file}.jpg`,
  ...size,
  alt,
  caption,
});

/** Sources: aphantasia-club-home, aphantasia-club-association, a-quest, matthieu-interview-2026-12. */
export const aphantasiaClub: CaseStudy = {
  slug: "aphantasia-club",
  lead: {
    fr: "**J’ai découvert mon aphantasie en 2019,** à 22 ans, devant la vidéo d’une artiste d’animation qui expliquait comment elle travaillait sans images mentales. Deux ans plus tard, avec Chärlie Langlais, on créait Aphantasia Club, la première association française sur le sujet. On en est tous les deux coprésidents, et je m’occupe de tout ce qui est numérique.",
    en: "**I found out I had aphantasia in 2019,** at 22, watching a video by an animation artist who explained how she worked without mental images. Two years later, Chärlie Langlais and I started Aphantasia Club, the first French association on the subject. We are both co-presidents, and I look after everything digital.",
  },
  facts: [
    role(
      "Cofondateur, coprésident et responsable technique",
      "Co-founder, co-president and technical lead",
    ),
    period("Depuis 2021", "Since 2021"),
    team(
      "Avec Chärlie Langlais, coprésident",
      "With Chärlie Langlais, co-president",
    ),
    online("aphantasiaclub.com"),
  ],
  blocks: [
    shot(
      "aphantasia-club-accueil",
      {
        fr: "Page d’accueil d’aphantasiaclub.com : le titre « Nous n’imaginons pas tous de la même façon » en grandes lettres vert sombre sur fond crème, un court texte sur le spectre de l’imagerie mentale et une ampoule jaune dessinée à droite.",
        en: "Home page of aphantasiaclub.com: the headline “Nous n’imaginons pas tous de la même façon” in large dark green letters on cream, a short text on the spectrum of mental imagery and a yellow light bulb drawn on the right.",
      },
      {
        fr: "Le site, ouvert en septembre 2026. On l’a dessiné à deux avec Chärlie, et les textes de cette page d’accueil sont de moi.",
        en: "The site, opened in September 2026. Chärlie and I designed it together, and the words on this home page are mine.",
      },
    ),
    text(
      {
        fr: "Du premier site au nouveau",
        en: "From the first site to the new one",
      },
      [
        "En 2021, je travaillais encore à l’atelier. J’ai monté le premier site de l’association sous WordPress, le soir, et je me suis rendu compte que ça me plaisait plus que mon travail de journée. Il y avait eu un autre projet avant, mais c’est celui-là qui m’a donné envie d’en faire mon métier.",
        "Le nouveau site a ouvert en septembre 2026. C’est un monorepo Next.js et TypeScript qui réunit le site de l’association, l’encyclopédie du spectre et le questionnaire A-Quest.",
      ],
      [
        "In 2021 I was still working at the workshop. I built the association’s first site on WordPress in the evenings, and realised I enjoyed it more than my day job. There had been another project before it, but this is the one that made me want to do it for a living.",
        "The new site opened in September 2026. It’s a Next.js and TypeScript monorepo that brings together the association’s site, the encyclopedia of the spectrum and the A-Quest questionnaire.",
      ],
    ),
    list(
      { fr: "Ce que j’ai construit", en: "What I built" },
      [
        "L’encyclopédie du spectre : une page par zone, de l’aphantasie à l’hyperphantasie, avec ce qu’on sait, comment la recherche le mesure, et les limites de chaque chiffre.",
        "La plateforme d’A-Quest. Le questionnaire, lui, est écrit à plusieurs mains, par un consortium de chercheurs et de personnes concernées que l’association a rejoint en 2025. J’en ai fait l’outil : 53 questions sur huit domaines, la possibilité de reprendre où l’on en était, et une synthèse du profil à la fin, à télécharger en PDF.",
      ],
      [
        "The encyclopedia of the spectrum: one page per zone, from aphantasia to hyperphantasia, with what we know, how research measures it, and the limits of every figure.",
        "The A-Quest platform. The questionnaire itself is written by many hands, a consortium of researchers and people with aphantasia that the association joined in 2025. I built the tool: 53 questions across eight domains, a way to pick up where you left off, and a profile summary at the end, downloadable as a PDF.",
      ],
    ),
    text(
      { fr: "L’anonymat d’abord", en: "Anonymity first" },
      [
        "A-Quest ne demande ni nom, ni adresse e-mail, et ne garde pas l’adresse IP. C’était une conviction avant d’être une obligation : sur un sujet aussi proche de la santé, on doit pouvoir répondre sans se dévoiler. Le RGPD est venu formaliser tout ça.",
        "Comme les réponses servent aussi la recherche, j’ai écrit noir sur blanc ce que cet anonymat garantit, et ce qu’il ne garantit pas : une combinaison de réponses très rare peut encore désigner quelqu’un.",
      ],
      [
        "A-Quest asks for no name, no email address, and doesn’t keep IP addresses. It was a conviction before it was an obligation: on a subject this close to health, people should be able to answer without giving themselves away. GDPR then made it formal.",
        "Since the answers also feed research, I wrote down plainly what this anonymity guarantees, and what it doesn’t: a very rare combination of answers can still point to someone.",
      ],
    ),
    text(
      { fr: "Sur le terrain", en: "Out and about" },
      [
        "Avec l’association, on vient présenter l’aphantasie là où on nous invite : une journée d’étude co-organisée avec le LEAD-CNRS en 2025, un atelier et un stand au festival TURFU à Caen en avril 2026, une journée grand public à Dijon en juillet 2026. Si vous organisez quelque chose, écrivez-moi.",
      ],
      [
        "With the association, we come and talk about aphantasia wherever we’re invited: a study day co-organised with the LEAD-CNRS in 2025, a workshop and a stand at the TURFU festival in Caen in April 2026, a public day in Dijon in July 2026. If you’re organising something, write to me.",
      ],
    ),
    tools(["Next.js", "TypeScript", "Drizzle", "PostgreSQL", "Docker"]),
  ],
  next: "pocket",
};

/** Sources: pocket, pocket-fact-check, pocket-home, matthieu-interview-2026-12. */
export const pocket: CaseStudy = {
  slug: "pocket",
  lead: {
    fr: "**J’ai tenu mon budget dans Notion en 2025, puis en 2026, et j’ai abandonné les deux fois.** Plutôt que de tenter une troisième version du tableau, j’ai écrit l’outil dont j’avais besoin. Pocket est une appli de budget pour une seule personne, sur le web et sur Android, et c’était aussi l’occasion d’apprendre le développement Android.",
    en: "**I kept my budget in Notion in 2025, then again in 2026, and gave up both times.** Rather than try a third version of the table, I wrote the tool I needed. Pocket is a budgeting app for one person, on the web and on Android, and it was also a chance to learn Android development.",
  },
  facts: [
    role("Projet personnel", "Personal project"),
    period("Depuis décembre 2026", "Since December 2026"),
    {
      term: { fr: "Statut", en: "Status" },
      detail: {
        fr: "**Je m’en sers tous les jours** ; inscriptions fermées le temps du développement",
        en: "**I use it every day**; sign-up closed while it’s in development",
      },
    },
    online("pocket-app.fr"),
    code("github.com/Matthieu-Munoz/Pocket"),
  ],
  blocks: [
    shot(
      "pocket-web",
      {
        fr: "Pocket sur ordinateur, mois de décembre : reste à dépenser 507,85 €, les dépenses du mois ligne par ligne avec Sorties « dépassé », les prochains prélèvements et le solde prévu du compte courant au 4 janvier.",
        en: "Pocket on a desktop, December: €507.85 left to spend, the month’s spending line by line with Sorties “dépassé” (over), the next bills, and the current account’s expected balance on 4 January.",
      },
      {
        fr: "La version web, sur un mois d’exemple aux données inventées. Mon vrai budget, lui, reste chiffré.",
        en: "The web version, on a sample month with made-up data. My real budget stays encrypted.",
      },
    ),
    text(
      {
        fr: "Pourquoi Notion **n’a pas tenu**",
        en: "Why Notion **didn’t last**",
      },
      [
        "Mes tableaux avaient une ligne par poste et une colonne par mois, remplies d’avance avec le montant prévu. Une estimation et une vraie dépense se ressemblaient, et rien ne disait combien il me restait vraiment. Chaque année repartait de zéro, et l’argent mis de côté pour un voyage finissait compté deux fois : une fois dans l’épargne, une fois en dépense.",
        "Pocket part de là. L’accueil répond d’abord à une question, « combien il me reste ce mois-ci ? », et le prévu et le réel ne partagent jamais une case.",
      ],
      [
        "My tables had one row per budget line and one column per month, filled in ahead with the planned amount. An estimate and a real expense looked the same, and nothing told me how much I really had left. Every year started from scratch, and money saved for a trip ended up counted twice: once as savings, once as spending.",
        "Pocket starts from there. The home screen answers one question first, “how much do I have left this month?”, and planned and actual never share a cell.",
      ],
    ),
    shot(
      "pocket-ce-mois",
      {
        fr: "Accueil de Pocket sur téléphone : « Reste à dépenser » 507,85 € en grand, 19,53 € par jour, puis les lignes du mois, dont Sorties marquée « dépassé » en gris hachuré, sans rouge.",
        en: "Pocket’s home screen on a phone: “Reste à dépenser” (left to spend) €507.85 in large type, €19.53 a day, then the month’s lines, with Sorties marked “dépassé” (over) in grey hatching, no red.",
      },
      {
        fr: "L’accueil, version web au format téléphone. « Sorties » a dépassé son plan : c’est affiché en gris hachuré, sans alarme.",
        en: "Home, web version at phone size. “Sorties” went over its plan: it shows in grey hatching, with no alarm.",
      },
      { width: 780, height: 1688 },
    ),
    list(
      { fr: "Les choix", en: "The choices" },
      [
        "Noter une dépense en moins de cinq secondes. C’est le premier principe de la spécification : le montant d’abord, les lignes les plus probables en tête, la date du jour et le compte habituel déjà choisis. Tout ce qui est plus lent est un bug.",
        "Pas de culpabilité : un dépassement s’affiche en couleurs neutres, avec de quoi le corriger en prenant sur une autre ligne. Pas d’alarme rouge, pas de série à ne pas casser.",
        "Des montants en centimes entiers, jamais en nombres à virgule, avec un test qui vérifie qu’aucun centime ne se perd en route.",
        "Le chiffrement de bout en bout : le serveur relaie ce qu’il ne peut pas lire. Chaque appareil garde tout le budget, chiffré, et marche hors ligne. Une phrase de récupération de douze mots, et un QR code pour ajouter un appareil.",
        "Un jeu de tokens de design partagé entre le web et Android, sur le thème d’un cahier d’écolier : le prévu au crayon, le dépensé à l’encre.",
      ],
      [
        "Logging an expense in under five seconds. It’s the first principle in the spec: the amount first, the most likely lines on top, today’s date and the usual account already picked. Anything slower is a bug.",
        "No guilt: going over shows in neutral colours, with a way to fix it by taking from another line. No red alarm, no streak to keep.",
        "Amounts in whole cents, never floating-point numbers, with a test that checks no cent gets lost along the way.",
        "End-to-end encryption: the server relays what it can’t read. Every device keeps the whole budget, encrypted, and works offline. A twelve-word recovery phrase, and a QR code to add a device.",
        "One set of design tokens shared by the web and Android, themed on a school notebook: planned in pencil, spent in ink.",
      ],
    ),
    shot(
      "pocket-saisie",
      {
        fr: "Saisie d’une dépense de 12,40 € : le montant d’abord, puis les lignes les plus probables en tête (Sorties, Courses, Animaux…) avec ce qu’il reste sur chacune ; compte courant et aujourd’hui déjà choisis.",
        en: "Logging a €12.40 expense: the amount first, then the likeliest lines on top (Sorties, Courses, Animaux…) with what is left on each; current account and today already chosen.",
      },
      {
        fr: "Une dépense de 12,40 € : le montant d’abord, puis la ligne. Les plus probables arrivent en tête, avec ce qu’il leur reste.",
        en: "A €12.40 expense: the amount first, then the line. The most likely ones come first, with what’s left on each.",
      },
      { width: 780, height: 1688 },
    ),
    {
      type: "figure",
      value: "0",
      caption: {
        fr: "nombre à virgule dans les calculs d’argent. **Tout est compté en centimes entiers.**",
        en: "floating-point numbers in money maths. **Everything is counted in whole cents.**",
      },
      source: "pocket",
      sourceLabel: {
        fr: "Source : le dépôt Pocket",
        en: "Source: the Pocket repository",
      },
    },
    text(
      { fr: "Web et Android", en: "Web and Android" },
      [
        "L’application web est en Next.js, l’application Android en Expo, dans un même monorepo TypeScript. C’était mon premier vrai projet Android : il tourne sur mon téléphone, installé en dehors du Play Store.",
        "La spécification passe avant le code, et ce qui n’y est pas n’est pas construit : pas d’assistant IA, pas de scan de tickets, pas d’app iPhone. Moins de fonctions, mais finies.",
      ],
      [
        "The web app is in Next.js, the Android app in Expo, in one TypeScript monorepo. It was my first real Android project: it runs on my phone, installed outside the Play Store.",
        "The spec comes before the code, and what isn’t in it doesn’t get built: no AI assistant, no receipt scanning, no iPhone app. Fewer features, but finished ones.",
      ],
    ),
    tools([
      "TypeScript",
      "Next.js",
      "Expo",
      "React Native",
      "PostgreSQL",
      "Drizzle",
      "Turborepo",
    ]),
  ],
  next: "le-de-masque",
};

/** Sources: de-masque-home, de-masque-bot, de-masque-trombinoscope, de-masque-adhesions, matthieu-interview-2026-12. */
export const leDeMasque: CaseStudy = {
  slug: "le-de-masque",
  lead: {
    fr: "**Le Dé Masqué, c’est le café ludique associatif de Dijon.** J’y suis d’abord venu pour jouer, peu après mon arrivée en ville, puis je suis passé derrière le bar, et au conseil d’administration. Comme je vois le café de l’intérieur, j’en écris aussi les outils.",
    en: "**Le Dé Masqué is Dijon’s volunteer-run board-game café.** I first came to play, soon after moving to the city, then went behind the bar, and onto the board. Since I see the café from the inside, I also write its tools.",
  },
  facts: [
    role(
      "Administrateur, barman bénévole et développeur",
      "Board member, volunteer barman and developer",
    ),
    period("Depuis 2023", "Since 2023"),
    online("de-masque.net"),
  ],
  blocks: [
    shot(
      "le-de-masque-accueil",
      {
        fr: "Page d’accueil de de-masque.net : le titre « Café ludique associatif dijonnais » en lettres noires épaisses, la mascotte masquée du Dé, un court texte d’accueil et deux photos de joueurs autour des tables du café.",
        en: "Home page of de-masque.net: the title “Café ludique associatif dijonnais” in thick black letters, the Dé’s masked mascot, a short welcome text and two photos of players at the café’s tables.",
      },
      {
        fr: "Le site public du café. Les outils dont parle cette page sont internes.",
        en: "The café’s public site. The tools on this page are internal.",
      },
    ),
    text(
      { fr: "Des outils pour des bénévoles", en: "Tools for volunteers" },
      [
        "Plus de 700 jeux, trois salles, et uniquement des bénévoles pour accueillir, servir et expliquer les règles. Une soirée au bar, c’est ouvrir, accueillir les gens, expliquer des jeux, servir et fermer.",
        "Les bénévoles sont là pour le jeu et pour les gens, pas pour apprendre un logiciel. Alors chaque outil reprend une habitude qui existe déjà au café et la rend plus simple, sans changer la façon de faire.",
      ],
      [
        "Over 700 games, three rooms, and only volunteers to welcome people, serve and explain the rules. An evening at the bar means opening up, welcoming people, explaining games, serving and closing.",
        "Volunteers are there for the games and the people, not to learn software. So every tool takes a habit the café already has and makes it simpler, without changing how things are done.",
      ],
    ),
    list(
      { fr: "Les outils", en: "The tools" },
      [
        "Un bot Discord pour les plannings, puisque c’est déjà sur Discord que les bénévoles se parlent. Commencé en novembre 2023, c’est le plus ancien de mes outils, et il est toujours entretenu.",
        "Un trombinoscope des bénévoles, avec connexion par Discord, un studio photo qui retire la localisation des images, et un mode « Qui est-ce ? » pour apprendre les visages des nouveaux.",
        "Une appli d’adhésion, en cours de construction, pour remplacer les carnets papier. La fiche se remplit sur le téléphone de la personne ou sur la tablette du café, un ou une bénévole la valide au comptoir, et le registre se consulte par nom. Le paiement et la carte restent au comptoir, comme avant : on change le support, pas les étapes.",
        "Un outil ponctuel pour ne pas perdre les anciens carnets : deux modèles lisent chaque fiche, les prénoms sont comparés à la liste de l’INSEE, et des bénévoles relisent ce qui reste douteux.",
      ],
      [
        "A Discord bot for shifts, since Discord is already where the volunteers talk. Started in November 2023, it’s the oldest of my tools, and still maintained.",
        "A volunteer directory, with Discord sign-in, a photo studio that strips location data from pictures, and a “Guess Who?” mode to learn the new faces.",
        "A membership app, still being built, to replace the paper booklets. The form is filled in on the person’s phone or the café’s tablet, a volunteer approves it at the counter, and the register can be searched by name. Payment and the card stay at the counter, as before: we change the medium, not the steps.",
        "A one-off tool so the old booklets aren’t lost: two models read each form, first names are checked against the INSEE list, and volunteers review whatever is still unclear.",
      ],
    ),
    tools([
      "Next.js",
      "TypeScript",
      "SQLite",
      "Drizzle",
      "discord.js",
      "Sharp",
    ]),
  ],
  next: "ecm-france",
};

/** Sources: ecm-home, bio-spec, cv-pdf. */
export const ecmFrance: CaseStudy = {
  slug: "ecm-france",
  lead: {
    fr: "**La refonte du site de l’ECM, une école de commerce,** quand j’étais chez Digitale Deluxe. J’ai mené le projet face à l’école, et j’ai écrit le thème WordPress à partir des maquettes du directeur artistique Nicolas Chevailler.",
    en: "**The redesign of ECM’s site, a business school,** while I was at Digitale Deluxe. I led the project with the school, and wrote the WordPress theme from art director Nicolas Chevailler’s mock-ups.",
  },
  facts: [
    role("Chef de projet et développeur", "Project lead and developer"),
    period("2023–2025", "2023–2025"),
    team(
      "Avec Nicolas Chevailler, directeur artistique",
      "With Nicolas Chevailler, art director",
    ),
    online("ecm-france.fr"),
  ],
  blocks: [
    shot(
      "ecm-france-accueil",
      {
        fr: "Page d’accueil d’ecm-france.fr : le titre « École de commerce & management » en blanc sur fond noir, le slogan « Viens, vis et deviens » et le portrait d’une étudiante éclairé en orange et bleu.",
        en: "Home page of ecm-france.fr: the title “École de commerce & management” in white on black, the slogan “Viens, vis et deviens” and a portrait of a student lit in orange and blue.",
      },
      {
        fr: "La page d’accueil en décembre 2026.",
        en: "The home page in December 2026.",
      },
    ),
    text(
      { fr: "L’école", en: "The school" },
      [
        "L’ECM forme en alternance, du bac au bac+5, à Dijon, Besançon, Strasbourg et dans d’autres villes. Elle voulait refaire son site de bout en bout.",
        "C’est le projet sur lequel je suis passé chef de projet : le cadrage, le planning, la recette et la mise en ligne passaient par moi, en plus du code.",
      ],
      [
        "ECM offers work-study programmes, from first year to master’s level, in Dijon, Besançon, Strasbourg and other cities. It wanted its site redone from top to bottom.",
        "It’s the project where I became a project lead: scoping, planning, acceptance testing and launch went through me, on top of the code.",
      ],
    ),
    list(
      { fr: "De la maquette au site", en: "From mock-up to site" },
      [
        "Traduit les maquettes de Nicolas Chevailler en un thème WordPress sur mesure, avec Timber et Twig pour les gabarits, Vite et Tailwind pour le front.",
        "Écrit le thème d’abord pour le téléphone, puis élargi jusqu’à l’ordinateur.",
        "Modélisé les contenus de l’école en types de contenu sur mesure.",
      ],
      [
        "Turned Nicolas Chevailler’s mock-ups into a custom WordPress theme, with Timber and Twig for the templates, Vite and Tailwind for the front end.",
        "Wrote the theme for phones first, then widened it up to desktop.",
        "Modelled the school’s content as custom post types.",
      ],
    ),
    shot(
      "ecm-france-telephone",
      {
        fr: "La même page d’accueil sur un écran de téléphone : le logo ECM, le menu, et le titre « École de commerce & management » sur le portrait en bleu et orange.",
        en: "The same home page on a phone screen: the ECM logo, the menu, and the title “École de commerce & management” over the blue and orange portrait.",
      },
      {
        fr: "Le même thème sur téléphone, l’écran pour lequel il a été écrit en premier.",
        en: "The same theme on a phone, the screen it was written for first.",
      },
      { width: 780, height: 1688 },
    ),
    tools(["WordPress", "Timber", "Twig", "Vite", "Tailwind CSS"]),
  ],
  next: "digitale-deluxe",
};

/** Sources: digitale-deluxe-home, bio-spec, cv-pdf, matthieu-interview-2026-12. */
export const digitaleDeluxe: CaseStudy = {
  slug: "digitale-deluxe",
  lead: {
    fr: "**Deux ans et demi dans une agence web à Besançon,** où j’allais en train depuis Dijon. J’y suis entré intégrateur, tout juste sorti de formation, et j’en suis reparti chef de projet.",
    en: "**Two and a half years at a web agency in Besançon,** which I reached by train from Dijon. I joined as a front-end developer, fresh out of training, and left as a project lead.",
  },
  facts: [
    role(
      "Développeur intégrateur, puis chef de projet",
      "Web developer, then project lead",
    ),
    period("Octobre 2022 – avril 2025", "October 2022 – April 2025"),
    online("digitaledeluxe.fr"),
  ],
  blocks: [
    shot(
      "digitale-deluxe-accueil",
      {
        fr: "Page d’accueil de digitaledeluxe.fr : la phrase « digitale deluxe fait du site internet pour humains, et plutôt bien. » en grandes lettres blanches sur une photo rétro teintée de violet.",
        en: "Home page of digitaledeluxe.fr: the line “digitale deluxe fait du site internet pour humains, et plutôt bien.” in large white letters over a retro photo tinted purple.",
      },
      {
        fr: "Le site de l’agence, que j’ai construit avec l’équipe en Next.js.",
        en: "The agency’s site, which I built with the team in Next.js.",
      },
    ),
    text(
      { fr: "Le code des autres", en: "Other people’s code" },
      [
        "En sortant de formation, je savais écrire du PHP et du React. L’agence m’a appris le reste : livrer pour quelqu’un d’autre, à une date, sur la technologie que le client a déjà.",
        "Souvent, ça voulait dire reprendre un site écrit par quelqu’un d’autre, parfois des années plus tôt, en WordPress, Drupal, Joomla, SPIP ou Laravel. J’y ai appris à lire un code existant, à comprendre pourquoi il est comme il est, et à le faire évoluer sans tout casser.",
      ],
      [
        "Coming out of training, I could write PHP and React. The agency taught me the rest: delivering for someone else, by a date, on whatever technology the client already has.",
        "Often that meant taking over a site someone else had written, sometimes years earlier, in WordPress, Drupal, Joomla, SPIP or Laravel. I learned to read existing code, to understand why it is the way it is, and to move it forward without breaking everything.",
      ],
    ),
    list(
      { fr: "Le travail", en: "The work" },
      [
        "Plus de quinze plateformes en un peu plus de deux ans : refontes complètes, reprises de code existant, maintenance au long cours.",
        "Des clients très différents : réseaux associatifs nationaux et régionaux, institutions culturelles et universitaires, immobilier.",
        "Le passage à chef de projet : le cadrage, le planning, la recette et la mise en ligne, face au client, notamment sur l’ECM.",
        "Le site de l’agence, construit avec l’équipe en Next.js, sur Radix UI pour l’accessibilité au clavier, avec des pages statiques et un référencement technique soigné.",
      ],
      [
        "More than fifteen platforms in just over two years: full redesigns, takeovers of existing code, long-term maintenance.",
        "Very different clients: national and regional association networks, cultural and academic institutions, real estate.",
        "Becoming a project lead: scoping, planning, acceptance testing and launch, facing the client, notably on ECM.",
        "The agency’s own site, built with the team in Next.js, on Radix UI for keyboard accessibility, with static pages and careful technical SEO.",
      ],
    ),
    tools([
      "WordPress",
      "Timber",
      "Drupal",
      "Joomla",
      "SPIP",
      "Laravel",
      "Next.js",
      "React",
      "Express",
    ]),
  ],
  next: "icarsoft-france",
};
