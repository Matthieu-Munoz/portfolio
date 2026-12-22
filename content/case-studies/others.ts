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
    fr: "**L’aphantasie, c’est l’absence d’images mentales.** J’ai découvert la mienne en 2019, grâce à la vidéo d’une artiste d’animation. Deux ans plus tard, avec Chärlie Langlais, j’ai cofondé Aphantasia Club, la première association française sur le sujet. Nous en sommes coprésidents, et je m’occupe de toute la partie numérique.",
    en: "**Aphantasia is the absence of mental images.** I found out about mine in 2019, through a video by an animation artist. Two years later, Chärlie Langlais and I founded Aphantasia Club, the first French non-profit on the subject. We are its co-presidents, and I look after everything digital.",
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
        fr: "Le site, ouvert en septembre 2026. Chärlie et moi l’avons dessiné ensemble.",
        en: "The site, opened in September 2026. Chärlie and I designed it together.",
      },
    ),
    text(
      {
        fr: "Du premier site au nouveau",
        en: "From the first site to the new one",
      },
      [
        "En 2021, j’ai construit le premier site de l’association sous WordPress, sur mon temps libre. C’est ce projet qui m’a donné envie de devenir développeur.",
        "Je l’ai entièrement remplacé en septembre 2026. Le site de l’association, l’encyclopédie et le questionnaire A-Quest partagent maintenant une même base de code, en Next.js et TypeScript.",
      ],
      [
        "In 2021, I built the association’s first site on WordPress, in my spare time. That project is what made me want to become a developer.",
        "I replaced it entirely in September 2026. The association’s site, the encyclopedia and the A-Quest questionnaire now share one codebase, in Next.js and TypeScript.",
      ],
    ),
    list(
      { fr: "Ce que j’ai construit", en: "What I built" },
      [
        "L’encyclopédie de l’imagerie mentale : une page par profil, de l’aphantasie à l’hyperphantasie, avec ce que l’on sait, comment la recherche le mesure, et les limites de chaque chiffre.",
        "La plateforme d’A-Quest, un questionnaire écrit par un consortium de chercheurs et de personnes concernées, que l’association a rejoint en 2025. On répond à 53 questions sur huit domaines, on peut s’arrêter et reprendre plus tard, et on repart avec une synthèse de son profil en PDF.",
      ],
      [
        "The encyclopedia of mental imagery: one page per profile, from aphantasia to hyperphantasia, with what we know, how research measures it, and the limits of every figure.",
        "The platform for A-Quest, a questionnaire written by a consortium of researchers and people with aphantasia, which the association joined in 2025. People answer 53 questions across eight domains, can stop and pick up later, and leave with a summary of their profile as a PDF.",
      ],
    ),
    text(
      { fr: "L’anonymat d’abord", en: "Anonymity first" },
      [
        "A-Quest ne demande ni nom, ni adresse e-mail, et ne garde pas l’adresse IP. Sur un sujet aussi proche de la santé, on doit pouvoir répondre sans se dévoiler : c’était une conviction avant d’être une obligation du RGPD.",
        "Comme les réponses servent aussi la recherche, j’ai écrit noir sur blanc ce que cet anonymat garantit, et ce qu’il ne garantit pas : une combinaison de réponses très rare peut encore désigner quelqu’un.",
      ],
      [
        "A-Quest asks for no name and no email address, and doesn’t keep IP addresses. On a subject this close to health, people should be able to answer without giving themselves away: it was a conviction before it was a GDPR obligation.",
        "Since the answers also feed research, I wrote down plainly what this anonymity guarantees, and what it doesn’t: a very rare combination of answers can still point to someone.",
      ],
    ),
    text(
      { fr: "Conférences et ateliers", en: "Talks and workshops" },
      [
        "L’association présente aussi l’aphantasie en public : une journée d’étude co-organisée avec le LEAD-CNRS en 2025, un atelier et un stand au festival TURFU à Caen en avril 2026, une journée grand public à Dijon en juillet 2026. Pour une conférence ou un atelier, écrivez-moi.",
      ],
      [
        "The association also presents aphantasia in public: a study day co-organised with the LEAD-CNRS research lab in 2025, a workshop and a stand at the TURFU festival in Caen in April 2026, a public day in Dijon in July 2026. For a talk or a workshop, write to me.",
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
    fr: "**Une appli de budget pour une seule personne, sur le web et sur Android.** Je l’ai écrite pour remplacer mes tableaux Notion, qui ne me disaient jamais combien il me restait vraiment, et pour apprendre le développement Android.",
    en: "**A budgeting app for one person, on the web and on Android.** I wrote it to replace my Notion tables, which never told me how much I really had left, and to learn Android development.",
  },
  facts: [
    role("Projet personnel", "Personal project"),
    period("Depuis décembre 2026", "Since December 2026"),
    {
      term: { fr: "Statut", en: "Status" },
      detail: {
        fr: "**En développement,** et je m’en sers tous les jours. Les inscriptions sont fermées pour l’instant",
        en: "**In development,** and I use it every day. Sign-up is closed for now",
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
        fr: "La version web, sur un mois d’exemple aux données inventées.",
        en: "The web version, on a sample month with made-up data.",
      },
    ),
    text(
      { fr: "Le prévu et **le réel**", en: "Planned and **actual**" },
      [
        "Mes tableaux avaient une ligne par poste et une colonne par mois, remplies d’avance. Une estimation et une vraie dépense s’y ressemblaient, et l’argent mis de côté pour un voyage finissait compté deux fois : une fois dans l’épargne, une fois en dépense.",
        "Pocket sépare toujours le prévu du réel, et son accueil répond d’abord à une question : combien il me reste ce mois-ci ?",
      ],
      [
        "My tables had one row per budget line and one column per month, filled in ahead. An estimate and a real expense looked the same, and money saved for a trip ended up counted twice: once as savings, once as spending.",
        "Pocket always keeps planned and actual apart, and its home screen answers one question first: how much do I have left this month?",
      ],
    ),
    shot(
      "pocket-ce-mois",
      {
        fr: "Accueil de Pocket sur téléphone : « Reste à dépenser » 507,85 € en grand, 19,53 € par jour, puis les lignes du mois, dont Sorties marquée « dépassé » en gris hachuré, sans rouge.",
        en: "Pocket’s home screen on a phone: “Reste à dépenser” (left to spend) €507.85 in large type, €19.53 a day, then the month’s lines, with Sorties marked “dépassé” (over) in grey hatching, no red.",
      },
      {
        fr: "L’accueil au format téléphone : le reste à dépenser d’abord, puis le détail du mois.",
        en: "The home screen at phone size: what’s left to spend first, then the month in detail.",
      },
      { width: 780, height: 1688 },
    ),
    list(
      { fr: "Les choix", en: "The choices" },
      [
        "Le chiffrement de bout en bout. Le serveur transmet des données qu’il ne peut pas lire. Un nouvel appareil s’ajoute avec un QR code, et une phrase de douze mots permet de tout récupérer.",
        "Le hors-ligne. Chaque appareil garde tout le budget, chiffré, et fonctionne sans connexion.",
        "Des comptes justes. Les montants sont calculés en centimes entiers, et un test vérifie qu’aucun ne se perd dans les arrondis.",
        "Pas de culpabilité. Un dépassement s’affiche en couleurs neutres, avec de quoi le corriger en prenant sur une autre ligne.",
        "Un même design sur le web et Android, inspiré d’un cahier d’écolier : le prévu au crayon, le dépensé à l’encre.",
      ],
      [
        "End-to-end encryption. The server passes along data it can’t read. A new device joins with a QR code, and a twelve-word phrase recovers everything.",
        "Offline use. Every device keeps the whole budget, encrypted, and works without a connection.",
        "Sums that add up. Amounts are calculated in whole cents, and a test checks that none gets lost in rounding.",
        "No guilt. Going over budget shows in neutral colours, with a way to fix it by taking from another line.",
        "One design on the web and Android, inspired by a school notebook: planned in pencil, spent in ink.",
      ],
    ),
    shot(
      "pocket-saisie",
      {
        fr: "Saisie d’une dépense de 12,40 € : le montant d’abord, puis les lignes les plus probables en tête (Sorties, Courses, Animaux…) avec ce qu’il reste sur chacune ; compte courant et aujourd’hui déjà choisis.",
        en: "Logging a €12.40 expense: the amount first, then the likeliest lines on top (Sorties, Courses, Animaux…) with what is left on each; current account and today already chosen.",
      },
      {
        fr: "Une dépense de 12,40 € : le montant d’abord, puis la ligne du budget, les plus probables en tête.",
        en: "A €12.40 expense: the amount first, then the budget line, the most likely ones on top.",
      },
      { width: 780, height: 1688 },
    ),
    {
      type: "figure",
      value: "5\u00A0s",
      caption: {
        fr: "maximum pour noter une dépense : c’est l’objectif que je me suis fixé. **Tout ce qui est plus lent est un bug.**",
        en: "at most to log an expense: that’s the target I set myself. **Anything slower is a bug.**",
      },
      source: "pocket",
      sourceLabel: {
        fr: "Source : la spécification de Pocket",
        en: "Source: the Pocket spec",
      },
    },
    text(
      { fr: "Web et Android", en: "Web and Android" },
      [
        "L’application web est en Next.js, l’application Android en Expo, et les deux partagent le même dépôt TypeScript. C’était mon premier vrai projet Android.",
        "La spécification passe avant le code, et ce qui n’y est pas n’est pas construit : pas d’assistant IA, pas de scan de tickets, pas d’app iPhone.",
      ],
      [
        "The web app is in Next.js, the Android app in Expo, and both share one TypeScript repository. It was my first real Android project.",
        "The spec comes before the code, and what isn’t in it doesn’t get built: no AI assistant, no receipt scanning, no iPhone app.",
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
    fr: "**Le Dé Masqué est le café ludique associatif de Dijon,** tenu uniquement par des bénévoles. J’en fais partie depuis 2023, au bar et au conseil d’administration, et j’écris les outils internes dont l’équipe a besoin.",
    en: "**Le Dé Masqué is Dijon’s non-profit board-game café,** run entirely by volunteers. I’ve been one of them since 2023, at the bar and on the board, and I write the internal tools the team needs.",
  },
  facts: [
    role(
      "Administrateur et développeur bénévole",
      "Board member and volunteer developer",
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
        fr: "Le site public du café. Les outils présentés ici sont réservés aux bénévoles.",
        en: "The café’s public site. The tools described here are for volunteers only.",
      },
    ),
    text(
      { fr: "Des outils pour des bénévoles", en: "Tools for volunteers" },
      [
        "Avec plus de 700 jeux et trois salles, une soirée demande déjà beaucoup : ouvrir, accueillir, servir, expliquer les règles, fermer. Personne ne vient là pour apprendre un logiciel.",
        "Chaque outil part donc d’une habitude qui existe déjà au café et la rend plus simple, sans changer la façon de faire.",
      ],
      [
        "With over 700 games and three rooms, an evening already asks a lot: opening up, welcoming people, serving, explaining the rules, closing. Nobody comes to learn software.",
        "So every tool starts from a habit the café already has and makes it simpler, without changing how things are done.",
      ],
    ),
    list(
      { fr: "Les outils", en: "The tools" },
      [
        "Un bot Discord pour les plannings, là où les bénévoles se parlent déjà. Commencé en novembre 2023, il est toujours entretenu.",
        "Un trombinoscope avec connexion par Discord. Il retire la localisation des photos, et son mode « Qui est-ce ? » aide à retenir le visage des nouveaux.",
        "Une appli d’adhésion pour remplacer les carnets papier, encore en développement. La personne remplit sa fiche sur son téléphone ou sur la tablette du café, et l’équipe la valide au comptoir. Le paiement et la carte ne bougent pas : on change le support, pas les étapes.",
      ],
      [
        "A Discord bot for shifts, where the volunteers already talk. Started in November 2023, it’s still maintained.",
        "A volunteer directory with Discord sign-in. It strips location data from photos, and its “Guess Who?” mode helps people remember new faces.",
        "A membership app to replace the paper booklets, still in development. People fill in the form on their phone or on the café’s tablet, and the team approves it at the counter. Payment and the card stay as they are: we change the medium, not the steps.",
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
    fr: "**J’ai mené la refonte du site de l’ECM, une école de commerce en alternance,** quand je travaillais chez Digitale Deluxe. J’étais l’interlocuteur de l’école, et j’ai écrit le thème WordPress à partir des maquettes du directeur artistique Nicolas Chevailler.",
    en: "**I led the redesign of the website of ECM, a work-study business school,** while working at Digitale Deluxe. I was the school’s contact, and I wrote the WordPress theme from art director Nicolas Chevailler’s mock-ups.",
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
      { fr: "Mener le projet", en: "Leading the project" },
      [
        "L’ECM forme en alternance, du bac au bac+5, à Dijon, Besançon, Strasbourg et dans d’autres villes. Elle voulait refaire son site en entier.",
        "C’est avec ce projet que je suis devenu chef de projet. En plus du code, j’ai pris en charge le cadrage, le planning, la recette et la mise en ligne.",
      ],
      [
        "ECM offers work-study programmes, from first year to master’s level, in Dijon, Besançon, Strasbourg and other cities. It wanted its whole site redone.",
        "This is the project that made me a project lead. On top of the code, I handled scoping, planning, acceptance testing and launch.",
      ],
    ),
    list(
      { fr: "De la maquette au site", en: "From mock-up to site" },
      [
        "Un thème WordPress écrit pour l’école à partir des maquettes, avec Timber et Twig pour les gabarits, Vite et Tailwind CSS pour l’interface.",
        "Une conception mobile d’abord : chaque page est pensée pour le téléphone, puis élargie jusqu’à l’ordinateur.",
        "Des types de contenu propres à l’école, plutôt que des pages toutes faites.",
      ],
      [
        "A WordPress theme written for the school from the mock-ups, with Timber and Twig for the templates, Vite and Tailwind CSS for the interface.",
        "Mobile-first design: every page is made for the phone, then widened up to desktop.",
        "Content types specific to the school, rather than ready-made pages.",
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
    fr: "**Deux ans et demi dans une agence web à Besançon,** sur plus de quinze plateformes web. J’y suis entré intégrateur après ma formation, et j’en suis reparti chef de projet.",
    en: "**Two and a half years at a web agency in Besançon,** on more than fifteen web platforms. I joined as a web developer after my training, and left as a project lead.",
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
      { fr: "Reprendre l’existant", en: "Taking over existing code" },
      [
        "Beaucoup de projets commençaient par un site écrit par quelqu’un d’autre, parfois des années plus tôt, en WordPress, Drupal, Joomla, SPIP ou Laravel. Il fallait le comprendre vite, le faire évoluer et livrer à la date prévue, sur la technologie du client.",
      ],
      [
        "Many projects started with a site someone else had written, sometimes years earlier, in WordPress, Drupal, Joomla, SPIP or Laravel. The job was to understand it quickly, move it forward and deliver on time, on the client’s technology.",
      ],
    ),
    list(
      { fr: "Le travail", en: "The work" },
      [
        "Des refontes complètes, des reprises de code et de la maintenance au long cours.",
        "Des clients variés : réseaux associatifs nationaux et régionaux, institutions culturelles et universitaires, immobilier.",
        "La gestion de projet face au client : cadrage, planning, recette et mise en ligne, notamment pour l’ECM.",
        "Le site de l’agence, construit en équipe avec Next.js : navigation au clavier, pages statiques et référencement technique.",
      ],
      [
        "Full redesigns, code takeovers and long-term maintenance.",
        "A range of clients: national and regional non-profit networks, cultural and academic institutions, real estate.",
        "Client-facing project management: scoping, planning, acceptance testing and launch, notably for ECM.",
        "The agency’s own site, built as a team with Next.js: keyboard navigation, static pages and technical SEO.",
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
