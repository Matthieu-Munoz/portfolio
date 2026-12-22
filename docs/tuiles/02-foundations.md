# 02. Foundations

Every value lives in `tuiles/tokens/tokens.json` (W3C Design Tokens format). `pnpm tokens` writes:

- `tuiles/styles/tokens.css`: CSS custom properties on `:root` (and `[data-scheme]`, see [03](03-theming-and-motion.md)).
- `tuiles/tokens/tokens.ts`: `palettes` (raw hex per theme), `roofVariants`, `tileGap`, `tokens`.
- `public/tuiles/mark.svg`: the favicon.

Never edit the generated files. `pnpm tokens:check` (part of `pnpm verify`) fails if they are out of date.

## Colour

Each colour token holds a Chaux (day) value and a Nuit (night) value, joined by `light-dark()`. Components read tokens and never pick a theme.

### Glazes

For tiles: roofs, the mark, the title's tile, bullets, career bars.

| Token          | Chaux     | Nuit      | Note                                        |
| -------------- | --------- | --------- | ------------------------------------------- |
| `--glaze-ocre` | `#D9A21B` | `#E2AE2C` | Most common base of a roof. The title tile  |
| `--glaze-vert` | `#1F5A3D` | `#2F7A52` | Other base                                  |
| `--glaze-lie`  | `#7A1F2E` | `#A3324A` | Lie-de-vin                                  |
| `--glaze-noir` | `#1A1410` | `#F3F5F2` | Brown-black by day, limewash white by night |

### Page

| Token                                              | Chaux             | Nuit                  | Use                                                                            |
| -------------------------------------------------- | ----------------- | --------------------- | ------------------------------------------------------------------------------ |
| `--color-ground`                                   | `#FFFFFF`         | `#0E2219`             | Page background, gaps between tiles                                            |
| `--color-ink`                                      | `#000000`         | `#F3F5F2`             | All text by default, thick lines                                               |
| `--color-ink-soft`                                 | `#4A4A4A`         | `#B9C6BF`             | Meta lines, captions                                                           |
| `--color-link`                                     | `#1F5A3D`         | `#E2AE2C`             | Inline links                                                                   |
| `--color-link-hover` / `--color-link-wash`         | black / none      | deep green / ochre    | Hovered link. At night a second, full-height glaze is needed to carry the text |
| `--color-rule`                                     | `#D8D5CE`         | `#2E4A3D`             | Thin row separators only. Decorative                                           |
| `--color-highlight` / `--color-on-highlight`       | ochre / black     | ochre / deep green    | The hovered link, the secondary button                                         |
| `--color-button` / `--color-on-button`             | black / white     | limewash / deep green | Primary button                                                                 |
| `--color-button-hover` / `--color-on-button-hover` | green / white     | ochre / deep green    | Primary button, hovered                                                        |
| `--color-focus`                                    | black             | limewash              | Focus ring                                                                     |
| `--color-disabled` / `--color-on-disabled`         | stone / `#6B6B6B` | stone / `#9DB0A6`     | Disabled button                                                                |

### Bands

A band is a full-width block in one colour (`Band tone`). Its text colours come with it.

| Tone      | Chaux     | Nuit      | Text                                                              | Use                                            |
| --------- | --------- | --------- | ----------------------------------------------------------------- | ---------------------------------------------- |
| `stone`   | `#F1EFEA` | `#163527` | ink, ink-soft                                                     | En bref, lists and phone shots in a case study |
| `method`  | `#1F5A3D` | `#24603F` | `--color-on-method`, `--color-on-method-soft` for paragraphs      | « Comment je travaille »                       |
| `figure`  | `#D9A21B` | `#E2AE2C` | `--color-on-figure`, always dark                                  | The key figure                                 |
| `contact` | `#7A1F2E` | `#A3324A` | `--color-on-contact`                                              | Contact                                        |
| `forge`   | `#1A1410` | `#071510` | `--color-on-forge`, `--color-on-forge-soft`, `--color-forge-rule` | Wide screenshots, the footer, the phone menu   |

### Contrast

`tuiles/tokens/contrast.ts` lists every approved foreground and background pair. `contrast.test.ts` checks each one in both themes on every `pnpm test`; the styleguide shows the ratios. A pair that is not in `PAIRS` is not approved: add it there first, with its use, and let the test decide.

Lowest ratios today, disabled buttons aside: paragraphs on the green band 6.8:1 (Chaux), white on a green career bar 5.2:1 (Nuit).

**Banned:** white on ochre (2.3:1). On ochre, text is black (Chaux) or deep green (Nuit).

## Type

Rubik only, variable, 400 to 900 in use, Latin subset, self-hosted by `next/font` (`tuiles/fonts.ts`). Fallback Arial with metric adjustment, so the swap does not move the layout.

Titles are fitted, not picked: `Title` computes the size at which its longest line fills the room beside the roof (`title-lines.ts` holds Rubik's letter widths), up to the limit of its size.

| Role          | Token                                     | Size          | Weight  | Where                                        |
| ------------- | ----------------------------------------- | ------------- | ------- | -------------------------------------------- |
| Page title    | `--font-size-title-name`                  | up to 212 px  | 900     | Home h1                                      |
|               | `--font-size-title-case`                  | up to 248 px  | 900     | Case study h1                                |
|               | `--font-size-title-lost`                  | up to 140 px  | 900     | 404                                          |
|               | `--font-size-title-compact`               | up to 120 px  | 900     | CV, legal                                    |
| Chiffre       | `--font-size-figure`                      | 200 to 380 px | 900     | A key figure of one or two characters        |
|               | `--font-size-figure-long`                 | 80 to 224 px  | 900     | Three characters or more                     |
| Contact       | `--font-size-display`                     | 80 to 210 px  | 900     | The contact h2                               |
| Wordmark      | `--font-size-wordmark`                    | 34 to 166 px  | 900     | The name across the footer                   |
| Section       | `--font-size-section`                     | 56 to 120 px  | 900     | Section h2, next project                     |
| Band          | `--font-size-band`                        | 48 to 104 px  | 400/900 | The h2 of the green band                     |
| Quiet section | `--font-size-title`                       | 44 to 72 px   | 900     | En bref                                      |
| Case study h2 | `--font-size-heading`                     | 40 to 64 px   | 400/900 | `Beside`                                     |
| Name          | `--font-size-subtitle`                    | 32 px         | 900     | Project names, h3 on bands                   |
| Fact, entry   | `--font-size-fact`, `--font-size-entry`   | 24, 22 px     | 900     | En bref, the career, the Fiche               |
| Chapô         | `--font-size-lead`                        | 21 to 28 px   | 400/900 | Opening paragraph                            |
| Intro         | `--font-size-intro`                       | 20 px         | 400     | Beside a section title                       |
| Reading       | `--font-size-reading`, `--font-size-body` | 19, 18 px     | 400     | Case study paragraphs, everything else       |
| Copy          | `--font-size-copy`                        | 17 px         | 400–700 | Summaries, lists, nav, buttons               |
| Small, meta   | `--font-size-small`, `--font-size-meta`   | 16, 15 px     | 400–700 | Small buttons; role and dates, captions      |
| Caption       | `--font-size-caption`                     | 14 px         | 500     | Tags, drawing labels. Nothing smaller exists |

The rest (`menu`, `overline`, `address`, `statement`) has one use each, said in `tokens.json`.

Rules:

- Reading text at most 68 characters wide (`--layout-reading`); leads at most 44 (`--layout-lead`).
- Large type is tight: `--font-tracking-title` (−0.045 em) to `--font-tracking-entry` (−0.01 em), leading 0.82 to 0.98. A title row whose letters hang (g, j, p, q, y) gets 0.14 em more room under it.
- Two weights in one sentence are 400 and 900. Italic is not used.
- Headings use `text-wrap: balance`, paragraphs `text-wrap: pretty`.
- French paragraphs hyphenate under 40 rem only.
- Numbers in figures and dates are tabular.

## Space

| Token             | Value        | Typical use                       |
| ----------------- | ------------ | --------------------------------- |
| `--space-1`       | 4 px         | Tight gaps                        |
| `--space-2`       | 8 px         | Between a heading and its meta    |
| `--space-3`       | 12 px        | List gaps                         |
| `--space-4`       | 16 px        | Paragraph gaps                    |
| `--space-5`       | 24 px        | Between blocks inside a section   |
| `--space-6`       | 32 px        | Title to text                     |
| `--space-7`       | 48 px        | Section title to content          |
| `--space-8`       | 64 px        | Between columns, between entries  |
| `--space-9`       | 96 px        | Spare                             |
| `--space-section` | 64 to 112 px | Above and below a section or band |
| `--space-gutter`  | 16 to 40 px  | Side padding of the container     |

Controls and their notches have their own tokens, `--size-*`: buttons are 56 px high (52 on phones), 44 small, 80 large.

## Layout

- **Container** 1280 px of content plus gutters (`Container`). Case study text sits in the right column of `Beside`, at most 68 characters wide.
- Bands are **full bleed**; their content sits in a `Container`.
- Breakpoints, the only ones: `40rem` (phones: titles on two lines, the Fiche stacks) and `56rem` (two columns, inline navigation).
- The career drawing keeps a minimum width (55rem: 880 px, or 1100 px for a reader whose browser text is set to 20 px) and scrolls sideways under it, inside its own box. The skyline has the same minimum, and is not shown under 56rem. The page itself never scrolls sideways.
- Alignment: everything left-aligned.

## Lines and radius

Thickness says what a line is for.

| Token             | px  | Use                                                          |
| ----------------- | --- | ------------------------------------------------------------ |
| `--border-fine`   | 1.5 | Row separators, dimension lines                              |
| `--border-rule`   | 2   | Underline of a link                                          |
| `--border-frame`  | 3   | Around a phone screenshot, dashed tiles                      |
| `--border-strong` | 4   | Top of an entry, a fact, the Fiche; the title line on phones |
| `--border-line`   | 6   | What a title, the skyline and the career stand on            |
| `--border-focus`  | 3   | Focus ring, with a 3 px offset                               |

- `--radius-none: 0`. There is no other radius.
- Points come from the tile: buttons and tags end in one (`clip-path`), a band ends in a row of them (`Rive`).
- No `box-shadow` anywhere in the interface.

## Z-index

`--z-header` 10, `--z-menu` 50, `--z-toast` 60. The menu is a popover in the top layer and needs none.
