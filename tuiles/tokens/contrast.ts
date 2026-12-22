import { palettes, type ThemeName } from "./tokens.ts";

/** WCAG 2 relative luminance of a #RRGGBB colour. */
export function luminance(hex: string): number {
  const h = hex.replace("#", "");
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = Number.parseInt(h.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** WCAG 2 contrast ratio, 1 to 21. */
export function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

type ColorToken = keyof (typeof palettes)["chaux"]["color"];
type GlazeToken = keyof (typeof palettes)["chaux"]["glaze"];
type Ref = `color.${ColorToken}` | `glaze.${GlazeToken}`;

export interface Pair {
  fg: Ref;
  bg: Ref;
  /** 4.5 for text, 3 for large text (24 px, or 19 px bold) and UI parts. */
  min: 4.5 | 3;
  use: string;
}

/**
 * Every foreground on background pair the system allows. A pair not listed
 * here is not approved. Tests check each one in both themes.
 */
export const PAIRS: readonly Pair[] = [
  { fg: "color.ink", bg: "color.ground", min: 4.5, use: "Body text" },
  { fg: "color.ink-soft", bg: "color.ground", min: 4.5, use: "Meta, captions" },
  { fg: "color.link", bg: "color.ground", min: 4.5, use: "Links" },
  {
    fg: "color.on-highlight",
    bg: "color.highlight",
    min: 4.5,
    use: "Hovered link, ochre button",
  },
  { fg: "color.ink", bg: "color.stone", min: 4.5, use: "Text on Pierre band" },
  {
    fg: "color.ink-soft",
    bg: "color.stone",
    min: 4.5,
    use: "Meta on Pierre band",
  },
  {
    fg: "color.link",
    bg: "color.stone",
    min: 4.5,
    use: "Links on Pierre band",
  },
  {
    fg: "color.on-button",
    bg: "color.button",
    min: 4.5,
    use: "Primary button",
  },
  {
    fg: "color.on-button-hover",
    bg: "color.button-hover",
    min: 4.5,
    use: "Primary button, hover",
  },
  { fg: "color.on-figure", bg: "color.figure", min: 4.5, use: "Chiffre" },
  { fg: "color.on-method", bg: "color.method", min: 4.5, use: "Green band" },
  {
    fg: "color.on-method-soft",
    bg: "color.method",
    min: 4.5,
    use: "Paragraphs on the green band",
  },
  { fg: "color.on-forge", bg: "color.forge", min: 4.5, use: "Forge band" },
  {
    fg: "color.on-forge-soft",
    bg: "color.forge",
    min: 4.5,
    use: "Captions on the forge band",
  },
  {
    fg: "color.highlight",
    bg: "color.forge",
    min: 4.5,
    use: "Ochre titles on the forge band",
  },
  {
    fg: "color.on-contact",
    bg: "glaze.vert",
    min: 4.5,
    use: "Career bar, web work",
  },
  {
    fg: "color.on-contact",
    bg: "color.contact",
    min: 4.5,
    use: "Contact band",
  },
  {
    fg: "color.contact",
    bg: "color.on-contact",
    min: 4.5,
    use: "Inverse button on contact band",
  },
  {
    fg: "color.on-disabled",
    bg: "color.disabled",
    min: 4.5,
    use: "Disabled button",
  },
  { fg: "color.focus", bg: "color.ground", min: 3, use: "Focus ring" },
  {
    fg: "color.ink",
    bg: "color.ground",
    min: 3,
    use: "Title line, entry rules, dimension lines",
  },
];

/** Pairs that look tempting and are banned. */
export const BANNED: readonly { fg: string; bg: Ref; why: string }[] = [
  { fg: "#FFFFFF", bg: "glaze.ocre", why: "White on ochre is 2.3:1." },
];

export function resolve(theme: ThemeName, ref: Ref): string {
  const [group, key] = ref.split(".") as ["color" | "glaze", string];
  return (palettes[theme][group] as Record<string, string>)[key];
}

export function checkPairs(theme: ThemeName) {
  return PAIRS.map((p) => {
    const ratio = contrast(resolve(theme, p.fg), resolve(theme, p.bg));
    return { ...p, ratio, ok: ratio >= p.min };
  });
}
