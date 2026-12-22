# 05. Components

All components live in `tuiles/components/` and are exported from `@/tuiles`. Each has a CSS module next to it, reads tokens only, and is a server component unless marked **client**. Live examples with code: `/styleguide#composants`. Props are typed and commented in each file; this page says what a component is for and what not to do with it.

Common rules:

- `className`, where a component takes one, is for layout from the outside (margins, grid placement). Never use it to restyle colours or type.
- Text props take already-picked strings: call `pick(value, locale)` in the pattern or page, not in the component.
- Components never fetch, never read `content/` directly, and never know the locale (except the patterns in `tuiles/patterns/`).

---

## Title

The page's h1: black letters standing on a thick line, one glazed tile, a small roof on the same line. One per page.

| Prop       | Type                                        | Default  |                                                     |
| ---------- | ------------------------------------------- | -------- | --------------------------------------------------- |
| `children` | `string`                                    | required | A name, or four words at most                       |
| `size`     | `"name" \| "case" \| "compact" \| "lost"`   | `"case"` | Home, case studies, CV and legal, 404               |
| `roof`     | `{ seed, shape, glazes?, transitionName? }` |          | The roof on the line. A project's own `roof` values |
| `tile`     | `Glaze \| "empty"`                          | `"ocre"` | `"empty"` draws the tile's dashed place (404)       |
| `as`       | `"h1" \| "h2"`                              | `"h1"`   | `h2` for samples                                    |

- The tile is the dot of the first i. A title without an i gets it at the end, like a full stop.
- The size is computed on the server from the width of the longest line (`title-lines.ts`), so the title fills its room without any script. Two lines when one would be too small.
- The real words are in the page once, i included; CSS draws a dotless i over it, with an empty text alternative so it is never read. `aria-label` gives screen readers the title whole. Print and forced colours show plain letters.

| Do                             | Don't                                           |
| ------------------------------ | ----------------------------------------------- |
| Keep it a name or a few words  | Put a sentence, a link or a colour in it        |
| Let the letters touch the line | Add a background, a plate or a border behind it |

```tsx
<Title
  size="case"
  roof={{ seed: "Pocket", shape: "gable", transitionName: "roof-pocket" }}
>
  Pocket
</Title>;
```

## Roof

A roof generated from a seed. Full spec, shapes and variants in [04-roof.md](04-roof.md).

| Prop             | Type                                     | Default    |                                                                            |
| ---------------- | ---------------------------------------- | ---------- | -------------------------------------------------------------------------- |
| `seed`           | `string`                                 | required   | The project name, exactly                                                  |
| `variant`        | `RoofVariant`                            | `"sample"` | Tile and drawing size, by place                                            |
| `shape`          | `RoofShape`                              | `"band"`   | Outline. `project.roof.shape`                                              |
| `glazes`         | `RoofGlazes`                             |            | `project.roof.glazes`. Without them, the seed decides                      |
| `shift`          | `number`                                 | `0`        | Whole tiles sideways                                                       |
| `missing`        | `"open" \| "placed"`                     |            | 404 only                                                                   |
| `lay`            | `boolean \| "entry" \| "now" \| "group"` | `false`    | See [the lay](03-theming-and-motion.md#the-lay)                            |
| `transitionName` | `string`                                 |            | `roof-<slug>` or `roof-site`: the roof travels between pages that share it |

Decorative: `aria-hidden`, hidden in forced colours and print.

## Tile, TileList

`<Tile glaze="ocre" />`: one tile in front of a name or an entry. `<TileList items={[…]} />`: a list whose bullets are tiles, the four glazes in turn. Decorative; the text says everything.

## Skyline

Every project as a house on one line, each a link to its case study.

`houses: { name, years, href, shape, glazes?, width, height, transitionName? }[]`, `label` for the list. `width` is a share of the row, `height` px (340 at most); they come from `project.roof`, like `shape` and `glazes`. A house lifts on hover and focus. Under 900 px the row scrolls sideways in its own box.

## ProjectEntry

A project as a card, under a thick line: screenshot, tile and name, role and years, two sentences, tools, two links. The tile takes the base glaze of the project's roof (`glaze`, `project.roof.glazes[0]`).

- `shot`: the first wide screenshot of the case study (`coverOf(slug)`), as it is, with its own alt text. `caption` only when the picture needs a word of context: Le Dé Masqué shows the café's site, which Matthieu did not build.
- `visit`: the one outside link, `project.visit`: the live site, or the public code when the live app opens on a sign-in page (Pocket).
- `wide`: the whole row from 56rem, picture beside words. The first project only.
- The case study link covers the card, so a click on the picture works; the outside link stays above it. Do not add a third link.

## Weighted

`<Weighted>{"Comment **je travaille**"}</Weighted>`: what sits between `**` is 900, the rest 400. The marks live in `content/`, so each language chooses its words. Used by section titles on a colour, `Beside`, leads, facts and figure captions. Weight only, never a colour.

## Cote

A dimension line with a slash at each end: `<Cote>4 ans</Cote>`, or `vertical` along a figure. Only for something measured: a duration, a scale, a source.

## CareerDrawing, CareerList

`CareerDrawing` draws the career to scale: one year, one length; two lanes; a dashed line for the turn of late 2021; a scale. Studies and jobs share one lane, a single unbroken band where each bar starts exactly where the last one ends (a test checks it). `selfTaughtUntil` adds a hatched stretch for learning alone after a course. `above` writes the label over a bar too short to hold it. Its bars come from `TimelineEntry.bar`. A bar still going on ends in a point.

`CareerList` is the same career in words, an ordered list, most recent first. The drawing's details are hidden from screen readers because the list says all of it; never use the drawing without the list. Under 880 px (55rem, so more with larger browser text) the drawing scrolls sideways in its own box. That is the least that holds the tightest bar label, « Design diploma » in English: a longer label needs `above`, or a larger `--layout-drawing-min`.

Glazes: green web work, brown-black workshop, ochre training, wine associations. The category is always also in words.

## Facts

« En bref »: short facts side by side, each under its own thick line. `items: { term, detail }[]`. The term is the big part.

## Fiche

The facts of a project as a description list (`dl`): small term, bold detail, a thin rule between rows.

`items: { term: string; detail: ReactNode }[]`. Pass `<Pending />` as detail for an unknown fact.

## Figure (Chiffre)

The single key figure of a case study, huge, on the ochre band, with its cote.

| Prop      | Type     |                                                                 |
| --------- | -------- | --------------------------------------------------------------- |
| `value`   | `string` | « −97 % »: real minus sign (U+2212), no-break space before %    |
| `caption` | `string` | What was measured, in one or two sentences. Takes `**`          |
| `source`  | `string` | Where it can be checked, in words: « Source : le dépôt Pocket » |
| `edge`    | `Tone`   | The ground that follows, for the rive                           |

| Do                                 | Don't                                               |
| ---------------------------------- | --------------------------------------------------- |
| A figure you can source or explain | A rounded or estimated number presented as measured |
| One per case study, at most        | Several figures in a row                            |

## WideShot, PhoneShot

`WideShot`: a wide screenshot on the forge band, as large as the page allows, caption under it. `PhoneShot`: a phone screenshot in a black frame, on stone. Both take `src`, `width`, `height`, `alt`, `caption?`.

## Button, ButtonLink

Every button ends in two points, like a tile seen from the side.

| Prop                | Type                                               | Default     |                                                                                |
| ------------------- | -------------------------------------------------- | ----------- | ------------------------------------------------------------------------------ |
| `variant`           | `"primary" \| "secondary" \| "inverse" \| "green"` | `"primary"` |                                                                                |
| `size`              | `"normal" \| "small" \| "large"`                   | `"normal"`  | 56 px (52 on phones), 44, 80                                                   |
| `href` (ButtonLink) | `string`                                           | required    | Internal paths go through `next/link`; with `download`, a plain link to a file |
| `disabled` (Button) | `boolean`                                          |             |                                                                                |

`buttonClass(variant, extra?, size?)` gives the class string for other elements.

| Variant   | Look                                            | Use                            |
| --------- | ----------------------------------------------- | ------------------------------ |
| primary   | Black, white text; green on hover (Nuit: ochre) | The one main action of a block |
| secondary | Ochre, black text; black on hover               | Other actions                  |
| inverse   | White, wine text; ochre on hover                | On the contact band only       |
| green     | Green, white text; ochre on hover               | In the phone menu only         |

States: hover and `:focus-visible` share the colour change, and focus adds a thick underline, because the clipped points would cut an outline off. Active: 3 % press. Disabled: stone fill, grey text. Forced colours: a real border and outline come back.

| Do                                                          | Don't                                                           |
| ----------------------------------------------------------- | --------------------------------------------------------------- |
| Label with the action: « Lire le CV », « Voir les projets » | « En savoir plus », « Cliquez ici », or an arrow                |
| One primary per block                                       | Use a button for navigation inside running text: use `TextLink` |

## TextLink

A link in a text: green underlined by day, ochre at night; on hover an ochre glaze sweeps in behind it. `tone="ink"` for a link alone on its line (« Lire le projet », « Tous les projets »): bold, in the text colour. External links open in the same tab.

`transitionTypes` passes view transition types to internal links. No link uses it today.

## Tag, TagList

Small stone labels with pointed ends, for tools. `TagList items={project.stack} label="Outils"` renders a `ul role="list"` (Safari drops list semantics when `list-style: none`, hence the explicit role). Tags are not links and not filters.

## Note, Pending

`Note` is a stone block with a left rule. `tone="private"` for « Ce qui reste privé », `tone="aside"` for side remarks. `headingLevel` 2 or 3.

`Pending` renders « à compléter » (or its children) with a dashed wine outline. It exists to be seen: never hide it with CSS. It disappears when the fact is written in `content/`.

## Container, Band, Rive, Section, Beside, SkipLink

- `Container`: 1280 px, centred, fluid side padding. `as` any element.
- `Band tone edge?`: a full-width block in one colour. `edge` names the ground that follows and ends the band with a `Rive`, the row of tile tips. Two bands of the same colour in a row need no edge; stone needs none either.
- `Section id title intro? tone? edge?`: a `section` labelled by its h2, with the standard vertical padding. The intro sits beside the title, or under it on a colour.
- `Beside title`: a case study h2 on the left, its text on the right; one above the other when narrow.
- `SkipLink href="#contenu"`: first focusable element, visible on focus.

## CopyButton (client)

Copies a value and confirms in a bubble that is also the `role="status"` live region, so everyone gets the same message. Props: `value`, `children` (the label), `copied`, `failed`, `variant` (`"inverse"` by default).

Never disabled while confirming. The bubble clears after a moment. A repeated message gets a trailing no-break space so VoiceOver reads it again.

## PrivateContact (client)

A button that gives way to a postal address and a phone number. Props: `address`, `phone` (both through `scramble`), `children` (the label). Until the click the page holds them scrambled only, so a scraper reading the HTML finds nothing. Focus moves to the text once shown. Legal notice only.

## ContactBand

The wine band: one huge word, the address, « Copier l’adresse » and « Écrire un e-mail » stacked on the right. It closes every page but the legal notice and the 404. `email: null` shows a `Pending` placeholder instead of an address and hides the copy button. `id` for the anchor.

## SiteHeader

Mark, name, one navigation tree, the other language, the theme switch. Below 56 rem the list sits in a native `popover` that fills the screen, on the forge, with its own roof (Escape and focus return for free); from 56 rem the same list is inline. `MenuAutoClose` (client, a few lines) closes the popover when a link is followed or the window grows. `nav[].current` sets `aria-current="page"`. `lang` adds the other-language link with `hreflang` and `lang`.

The breakpoint is fixed in CSS because there are four short links whose width is known. If links are added, revisit.

## SiteFooter

The forge at the bottom of every page: GitHub, LinkedIn and the legal notice, « Fait à Dijon, en 2026. », and the name across the whole width. Always Nuit. `seed` adds « Votre toit »; `SiteChrome` passes it on the home page only.

## SeedRoof (client)

« Votre toit »: type a name, get its roof. The only roof drawn in the browser. It is served with the roof of its initial word, so it stands there without JavaScript too. Nothing typed leaves the page.

## LostRoof (client)

The 404: a big gable with one tile missing, the loose tile, and one button that puts it back in the roof and on the title's i at once, or takes it out again. A `role="status"` line says « Le toit est complet. ».

## ThemeToggle (client)

Two-state switch between following the system and the opposite theme. See [03](03-theming-and-motion.md). Props: `toDark`, `toLight` labels, `look` (`"icon"`: the half-filled tile of the header; `"button"`: a small button with its words). `THEME_STORAGE_KEY` and `themeBootScript` live in `tuiles/theme.ts` (exported from `@/tuiles`), so the server can read them; `TuilesDocument` inlines the script.

## Mark

The four-tile logo (one tile per glaze). `size` in px, `title` for an accessible name; without it the mark is `aria-hidden`, right when the name is written next to it. The favicon is the generated `public/tuiles/mark.svg`.
