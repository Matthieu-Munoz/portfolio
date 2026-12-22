/**
 * Fits a title to its line. The h1 is as large as its longest word allows,
 * so the server has to know how wide words are before any browser does.
 */

/** Advance widths of Rubik 900 in em, grouped: enough to stay within 3 %. */
const WIDTHS: readonly [letters: string, em: number][] = [
  [" ", 0.19],
  ["ilıjI.,’'!", 0.33],
  ["frt", 0.51],
  ["mwMW", 0.9],
  ["ADGHNOQUX", 0.75],
  ["BCKRVY", 0.73],
  ["acesz", 0.61],
];
const OTHER = 0.67;
/** --font-tracking-title, taken off after every letter. */
const TRACKING = 0.045;

/** Width of a text set in the title style, in em. */
export function titleWidth(text: string): number {
  let em = 0;
  for (const ch of text.normalize("NFD").replace(/\p{M}/gu, ""))
    em += (WIDTHS.find(([l]) => l.includes(ch))?.[1] ?? OTHER) - TRACKING;
  return em;
}

/** Cuts a title in two where the longer half is shortest. One word stays whole. */
export function splitTitle(title: string): string[] {
  const words = title.split(" ");
  let best = [title];
  let width = Number.POSITIVE_INFINITY;
  for (let i = 1; i < words.length; i++) {
    const halves = [words.slice(0, i).join(" "), words.slice(i).join(" ")];
    const w = Math.max(...halves.map(titleWidth));
    if (w < width) {
      best = halves;
      width = w;
    }
  }
  return best;
}

/** Letters that hang below the line: their row needs room above the next. */
export const HANGS = /[gjpqyç]/;
