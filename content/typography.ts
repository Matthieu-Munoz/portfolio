import type { L, Locale } from "./types";

const NNBSP = "\u202F"; // espace fine insécable
const NBSP = "\u00A0";

/**
 * French typography, applied when a French string is read: thin no-break
 * space before ; : ! ? and inside « », no-break space before % and units.
 * Write plain spaces in content files; this does the rest.
 */
export function frenchSpacing(text: string): string {
  return text
    .replace(/ ([;:!?»])/g, `${NNBSP}$1`)
    .replace(/« /g, `«${NNBSP}`)
    .replace(/(\d) (%|h\b|€)/g, `$1${NBSP}$2`)
    .replace(/(\d) (\d{3})\b/g, `$1${NNBSP}$2`);
}

/** Keeps number ranges together: "2023–2025" never breaks after the dash. */
export function bindRanges(text: string): string {
  return text.replace(/(\d)–(\d)/g, "$1–\u2060$2");
}

/**
 * Keeps a one- or two-letter prefix on its word: « e-mail », « A-Quest »
 * never break after the hyphen (non-breaking hyphen, U+2011).
 */
export function bindShortHyphens(text: string): string {
  return text.replace(/(?<![\p{L}-])(\p{L}{1,2})-(?=\p{L})/gu, "$1\u2011");
}

/** Reads a bilingual value. Number ranges and short prefixes stay on one line; French strings get French spacing. */
export function pick(value: L, locale: Locale): string;
export function pick<T>(value: L<T>, locale: Locale): T;
export function pick<T>(value: L<T>, locale: Locale): T | string {
  const v = value[locale];
  const typeset = (s: string) =>
    bindShortHyphens(bindRanges(locale === "fr" ? frenchSpacing(s) : s));
  if (typeof v === "string") return typeset(v);
  if (Array.isArray(v))
    return v.map((s) => (typeof s === "string" ? typeset(s) : s)) as T;
  return v;
}
