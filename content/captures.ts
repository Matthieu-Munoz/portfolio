/**
 * Every screenshot on the site, and how to take it again. `pnpm capture`
 * reads this list, drives a headless Chrome, refuses cookie banners and
 * writes public/images/projects/<id>.jpg, then logs the date and size in
 * content/captures.log.json. Rules: docs/sources/README.md#captures.
 *
 * desktop: 1280 × 800 at 1.25 → 1600 × 1000. phone: 390 × 844 at 2 → 780 × 1688.
 *
 * A capture has either a `url` (taken here by pnpm capture) or a `handoff`
 * (taken in the project's own repo, because the live app holds private data,
 * and copied into public/images/projects by hand).
 */
export interface Capture {
  /** File name without extension: <project slug>-<what>. */
  id: string;
  /** Public page shot by pnpm capture. */
  url?: string;
  /**
   * Shot elsewhere and handed over: where the evidence and the script live.
   * pnpm capture lists it and skips it.
   */
  handoff?: { from: string; how: string };
  device: "desktop" | "phone";
  /** What the shot must prove, so a later capture keeps the point. */
  shows: string;
  /** Labels of buttons that close a notice which is not a consent banner (exact text). */
  dismiss?: readonly string[];
  /** CSS selectors hidden before the shot (chat bubbles, sticky promos). */
  hide?: readonly string[];
  /** Extra milliseconds to wait after load and after the banner, when a page animates in. */
  settle?: number;
  /**
   * Pages behind a sign-in: the name of an environment variable holding a
   * Cookie header for a demo account. Without it the capture is skipped.
   * Never a real account (AGENTS.md: Pocket only from a demo account).
   */
  cookieEnv?: string;
}

export const captures: readonly Capture[] = [
  {
    id: "icarsoft-france-accueil",
    url: "https://www.icarsoft-france.fr",
    device: "desktop",
    shows: "The Shopify Plus store's home page, as a buyer lands on it.",
  },
  {
    id: "icarsoft-france-forum",
    url: "https://forum.icarsoft-france.fr",
    device: "desktop",
    shows: "The public Discourse forum, with real owner questions.",
  },
  {
    id: "aphantasia-club-accueil",
    url: "https://aphantasiaclub.com",
    device: "desktop",
    shows: "The association's site, with the apple test and the spectrum.",
    dismiss: ["Compris"],
    settle: 1500,
  },
  {
    id: "le-de-masque-adhesions",
    device: "desktop",
    shows:
      "The membership app at the counter: the queue, and a request whose duplicates are flagged before payment. Fictional people.",
    handoff: {
      from: "docs/sources/handoff/le-de-masque",
      how: "The app run from its main branch on its own fictional dataset, in a throwaway database, then shoot.mjs. Steps in manifest.json.",
    },
  },
  {
    id: "ecm-france-accueil",
    url: "https://www.ecm-france.fr",
    device: "desktop",
    shows: "The school's home page on a desktop screen.",
  },
  {
    id: "ecm-france-telephone",
    url: "https://www.ecm-france.fr",
    device: "phone",
    shows: "The same page on a phone: the theme was written phone first.",
  },
  {
    id: "pocket-web",
    device: "desktop",
    shows:
      "The month on the web: what is left, the lines, the bills to come and where the account will stand. Example data.",
    handoff: {
      from: "docs/sources/handoff/pocket",
      how: "Playwright spec in the Pocket repo on its example world, clock pinned to 10 December 2026, no real account. Steps in manifest.json.",
    },
  },
  {
    id: "pocket-ce-mois",
    device: "phone",
    shows:
      "The home screen answers « combien il reste ? », and an overspent line shows in grey hatching, not red. Web app at phone size.",
    handoff: {
      from: "docs/sources/handoff/pocket",
      how: "Same spec, 390 × 844 at 2, light theme.",
    },
  },
  {
    id: "pocket-saisie",
    device: "phone",
    shows:
      "An expense is logged amount first, then the likely lines come on top. Web app at phone size.",
    handoff: {
      from: "docs/sources/handoff/pocket",
      how: "Same spec, keys 1 2 , 4 0 then Enter on /add.",
    },
  },
];
