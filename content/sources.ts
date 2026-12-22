/**
 * Where the facts come from. Every figure on the site names one of these ids
 * (`Block.figure.source`), and `pnpm sources` refreshes the snapshots under
 * docs/sources/ so a fact can be checked against what the page or the repo
 * said on a given day. Rules: docs/sources/README.md.
 *
 * kind:
 *   statement  something Matthieu said, with the date he said it
 *   document   a file in this repo or one he handed over
 *   page       a public web page, snapshotted by `pnpm sources pages`
 *   repo       a local git repository, measured by `pnpm sources repos`
 *   report     a figure read in a private tool, with the query and the dates
 */
export type SourceKind = "statement" | "document" | "page" | "repo" | "report";

export interface Source {
  id: string;
  kind: SourceKind;
  /** What it is, in a few words. */
  title: string;
  /** What this source is trusted for, and what it is not. */
  trust: string;
  /** page: the public URL. */
  url?: string;
  /**
   * repo: path to the working copy, relative to SOURCES_ROOT (default: the
   * folder above this repo). document: path inside this repo.
   */
  path?: string;
}

export const sources: readonly Source[] = [
  {
    id: "matthieu-2026-12",
    kind: "statement",
    title: "Answers from Matthieu, 21 December 2026",
    trust:
      "What he said about his work, his projects and what the site is for.",
  },
  {
    id: "matthieu-interview-2026-12",
    kind: "statement",
    title: "Matthieu's answers to the content interview, 21 December 2026",
    trust:
      "His own account of each project, his role and what may be said publicly. Notes kept outside this repo.",
  },
  {
    id: "matthieu-career-2026-12",
    kind: "statement",
    title: "Matthieu's corrections to the career dates, 22 December 2026",
    trust:
      "O'clock started as soon as he arrived in Dijon and ended in July 2022 (not May). He then kept training on his own until he started at Digitale Deluxe in October 2022. He left Digitale Deluxe and started at ALP directly, with no gap. Supersedes the dates in bio-spec and cv-pdf.",
  },
  {
    id: "matthieu-freelance-2026-12",
    kind: "statement",
    title: "Matthieu's freelance status and availability, 22 December 2026",
    trust:
      "Registered as a sole trader (entrepreneur individuel) since 28 April 2025, SIRET 94209833600012, as in the public business register. Takes freelance work on evenings and weekends, remotely, alongside ALP.",
  },
  {
    id: "icarsoft-web-performance-2026-12",
    kind: "report",
    title: "Shopify web performance report, iCarsoft France",
    trust:
      "Largest Contentful Paint, 75th percentile of real page loads, from 21 September 2026 (first day measured) to 21 December 2026: 1,248 ms. ShopifyQL: FROM web_performance SHOW lcp_p75_ms SINCE 2026-09-01 UNTIL 2026-12-21. No measure exists for the WiziShop site, so it says nothing about before and after. Never the store's traffic, orders or sales.",
  },
  {
    id: "aphantasia-club-association",
    kind: "page",
    title: "Aphantasia Club, the association page",
    url: "https://aphantasiaclub.com/association",
    trust:
      "Founded 24 August 2021 by two volunteers, Chärlie Langlais and Matthieu, co-presidents; Matthieu built the site and runs the digital side. Timeline: study day co-organised with the LEAD-CNRS (2025), A-Quest consortium joined (2025), TURFU festival in Caen (April 2026), public day in Dijon (July 2026), new site and A-Quest opened (September 2026). A-Quest is written by a consortium of researchers and people concerned; its scientific validation is still to come.",
  },
  {
    id: "carrier-hub",
    kind: "repo",
    title: "Carrier hub (Hub Transporteurs), private Shopify app",
    path: "Shopify/Apps/carrier-hub",
    trust:
      "What it does at checkout: Chronopost delivery dates and the text under each shipping method. How it fails: docs/02-architecture.md (« Fail open »), computeSchedule returns null and the block renders nothing; dates are computed in the checkout from shop metafields, not on the app server. Lives outside SOURCES_ROOT, so pnpm sources skips it.",
  },
  {
    id: "icarsoft-apps",
    kind: "repo",
    title: "iCarsoft France, the other private Shopify apps",
    path: "Shopify/Apps",
    trust:
      "What each app does and the tools it uses. Lives outside SOURCES_ROOT, so pnpm sources skips it.",
  },
  {
    id: "icarsoft-compatibility",
    kind: "repo",
    title: "iCarsoft compatibility database",
    path: "iCarsoft-Diagnostics-Compatibility-Database",
    url: "https://compatibilite.icarsoft-france.fr",
    trust:
      "How it works: a collector reads the manufacturer's coverage data, a back office to review and translate it, a public API, and a wizard embedded in the store. The switch to the new collector: compared with the old data, one make on 24 November 2026, then the others in batches, done on 2 December (docs/plans/2026-11-20-coverage-collector.md). Not the data itself. Lives outside SOURCES_ROOT, so pnpm sources skips it.",
  },
  {
    id: "bio-spec",
    kind: "document",
    title: "Biography and project scope",
    trust:
      "Career dates, roles, schools and project scope. Kept outside this repo.",
  },
  {
    id: "cv-pdf",
    kind: "document",
    title: "Matthieu's PDF CV (2025)",
    trust:
      "Dates, titles, schools, the 798-hour course, « plus de quinze plateformes » at the agency. Summarised in content/cv.ts.",
  },
  {
    id: "icarsoft-home",
    kind: "page",
    title: "iCarsoft France, home page",
    url: "https://www.icarsoft-france.fr",
    trust: "What the store shows publicly. Nothing about sales or internals.",
  },
  {
    id: "icarsoft-forum",
    kind: "page",
    title: "iCarsoft France support forum",
    url: "https://forum.icarsoft-france.fr",
    trust: "That the forum is public and runs on Discourse.",
  },
  {
    id: "aphantasia-club-home",
    kind: "page",
    title: "Aphantasia Club, home page",
    url: "https://aphantasiaclub.com",
    trust: "What the association says publicly about itself.",
  },
  {
    id: "de-masque-home",
    kind: "page",
    title: "Le Dé Masqué, home page",
    url: "https://de-masque.net",
    trust: "The café's own description: games, rooms, volunteers.",
  },
  {
    id: "ecm-home",
    kind: "page",
    title: "ECM, home page",
    url: "https://www.ecm-france.fr",
    trust: "What the school is, its campuses. Not who built what.",
  },
  {
    id: "digitale-deluxe-home",
    kind: "page",
    title: "Digitale Deluxe, home page",
    url: "https://www.digitaledeluxe.fr",
    trust: "The agency's own line about itself.",
  },
  {
    id: "pocket-home",
    kind: "page",
    title: "Pocket, sign-in page",
    url: "https://pocket-app.fr",
    trust: "That the app is live and behind a sign-in.",
  },
  {
    id: "pocket",
    kind: "repo",
    title: "Pocket repository",
    path: "Pocket",
    trust:
      "Commit history, tests, the spec (docs/spec/01-vision.md: no guilt, under 5 seconds to log an expense), integer cents (packages/shared/src/money.ts), shared tokens. Never the seed data or anything in .env or client_secret files.",
  },
  {
    id: "pocket-fact-check",
    kind: "document",
    title: "Pocket: fact check and screenshots, 21 December 2026",
    path: "docs/sources/handoff/pocket/FACT-CHECK.md",
    trust:
      "Which portfolio claims about Pocket are shipped, with the file that proves each; how the three screenshots were made from the example world. The commit count clears 2,800 by one: say « environ 2 800 ».",
  },
  {
    id: "a-quest",
    kind: "repo",
    title: "Aphantasia Club and A-Quest repository",
    path: "a-quest",
    trust:
      "53 questions, 8 domains, 6 senses (docs/questionnaire/domains.md), the four /spectre zones, the privacy choices (docs/privacy-rgpd.md). Not the scoring formulas, not the back office.",
  },
  {
    id: "de-masque-adhesions",
    kind: "repo",
    title: "Le Dé Masqué, membership app",
    path: "DeMasque/adhesions",
    trust:
      "Why it exists (docs/specification.md §1.2: paper booklets nobody could search), the numbered decisions, the duplicate check at the counter. The screenshot comes from its own fictional dataset (scripts/essai.mjs). Never member data.",
  },
  {
    id: "de-masque-trombinoscope",
    kind: "repo",
    title: "Le Dé Masqué, volunteer directory",
    path: "DeMasque/trombinoscope",
    trust:
      "Discord sign-in, the photo studio that strips location data, the « Qui est-ce ? » quiz. Never photos or names.",
  },
  {
    id: "de-masque-bot",
    kind: "repo",
    title: "Le Dé Masqué, Discord bot",
    path: "DeMasque/bot-demasque",
    trust: "Shift planning on Discord, first commit November 2023.",
  },
];

export const sourceById = (id: string) => sources.find((s) => s.id === id);
