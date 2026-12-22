/**
 * Content model for the Tuiles portfolio. Every visible string is bilingual.
 * Unknown facts are `null`: they render as a visible « à compléter » and are
 * listed by `pnpm content:check`. Never invent a fact to fill a gap.
 */
import type { Glaze, RoofGlazes, RoofShape } from "../tuiles/roof/roof";

export const LOCALES = ["fr", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "fr";

/**
 * A value in both languages. In titles, leads, facts and figure captions,
 * `**` around a few words sets them in black, the rest in regular weight
 * (Weighted). Everywhere else, plain words.
 */
export type L<T = string> = Readonly<Record<Locale, T>>;

export type ProjectKind = "work" | "agency" | "association" | "personal";

export interface Project {
  /** URL segment: /projets/<slug>. Lowercase, hyphens. */
  slug: string;
  /** Display name, also the roof seed. Changing it changes the roof. */
  name: string;
  kind: ProjectKind;
  /** Who it was for, when it is not obvious from the name. */
  org?: string;
  role: L;
  /** "depuis 2025", "2023–2025". */
  years: L;
  /** One or two sentences: what it is, what I did. */
  summary: L;
  /** What it is, on its share image: two lines at most, 85 characters. */
  share: L;
  /** Public site. null when there is none any more. */
  url: string | null;
  repo?: string;
  /** The one outside link on its card: the place that shows the work best. */
  visit: { href: string; label: L };
  /** Under the card's screenshot, when it needs a word: made-up data, something I did not build. */
  coverNote?: L;
  stack: readonly string[];
  /**
   * Its house on the skyline: outline, share of the width, height in px (340 at
   * most), and the Tuiles glazes closest to the project's own colours: base,
   * then the two of the motif.
   */
  roof: {
    shape: RoofShape;
    width: number;
    height: number;
    glazes: RoofGlazes;
  };
  /** Order on the home page, ascending. */
  order: number;
}

export interface TimelineEntry {
  period: L;
  title: L;
  org: string;
  place?: string;
  text?: L;
  /** vert = web work, noir = workshop, ocre = training, lie = associations. */
  glaze: Glaze;
  /** Its bar on the career drawing. Years with decimals: April 2025 is 2025.25. */
  bar: {
    /** path: studies and jobs, one after the other, in one unbroken band. */
    lane: "path" | "associations";
    label: L;
    from: number;
    /** null: still going on. */
    to: number | null;
    /** Length written under the bar: « 4 ans ». */
    measure?: L;
    /** Learning alone after `to`, until this date: a hatched stretch. */
    selfTaughtUntil?: number;
    /** The bar is too short for its label, which goes above it. */
    above?: boolean;
  };
}

/** Blocks a case study is made of, in reading order. */
export type Block =
  | { type: "text"; title: L; body: L<readonly string[]> }
  | { type: "list"; title: L; intro?: L; items: L<readonly string[]> }
  | {
      type: "figure";
      /** Written the French way ("1,25 s", "97 %"); the English page adapts it. */
      value: string;
      caption: L;
      /** Id in content/sources.ts the figure can be checked against. */
      source: string;
      /** The same source in words, shown under the caption. */
      sourceLabel: L;
    }
  | { type: "tools"; title: L; items: readonly string[] }
  | {
      type: "image";
      src: string;
      width: number;
      height: number;
      alt: L;
      caption?: L;
    };

export interface CaseStudy {
  slug: string;
  /** Opening paragraph, under the title. */
  lead: L;
  /** Facts for the Fiche. A null detail shows « à compléter ». */
  facts: readonly { term: L; detail: L | null }[];
  blocks: readonly Block[];
  /** Slug of the next project, for the « Projet suivant » block. */
  next: string;
}
