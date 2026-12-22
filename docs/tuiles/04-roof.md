# 04. The roof

The roof is the system's signature. It is generated, never drawn by hand, and never decorated further. It is also small: an accent on the title's line, a house on the skyline.

Code: `tuiles/roof/roof.ts` (generator, pure TypeScript), `tuiles/components/Roof.tsx` (server component), `tuiles/roof/roof.test.ts` (21 tests).

## Geometry

Tiles are diamonds on a half-tile lattice. With `r = tile / 2`, a tile sits at `(u·r, v·r)` wherever `u + v` is even, so each row is offset by half a tile from the one above, like real tiles. The tile is drawn slightly smaller than its cell (`gap`, default 0.08 of the tile, token `tile.gap`) so the ground shows between tiles as a thin lattice. That lattice is the only "line" in a roof.

## The plan: from a seed to a roof

`planRoof(seed)` hashes the seed with FNV-1a (32 bit, by code point, stable across runtimes) and reads the bits:

| Decision            | Rule                                                                                           |
| ------------------- | ---------------------------------------------------------------------------------------------- |
| Base glaze          | ochre, ochre or green (`h % 3`): ochre two times in three, like the roofs of Beaune            |
| Motif glazes c1, c2 | Two different glazes among the other three                                                     |
| Motif               | chevron, lozenge or zigzag (`(h >>> 10) % 3`)                                                  |
| Period              | Width of one repeat, in half-tiles: chevron and zigzag 6, 8 or 10; lozenge 8, 10 or 12         |
| Cycle               | Bands per repeat: one band of c1, one of c2, the rest base. Lozenge: period / 2; others 4 or 5 |

`glazeAt(plan, u, v, mid)` computes a distance `d` for each tile:

- **chevron**: `|u − mid| + v`. One big V, its point at the centre of the band.
- **lozenge**: `|u mod P − P/2| + |v mod P − P/2|`. A grid of nested diamonds.
- **zigzag**: `v + |u mod P − P/2|`. Horizontal zigzag bands.

Then `band = floor(d / 2) mod cycle`: 0 gives c1, 1 gives c2, anything else the base. Halving `d` matters: tiles only exist where `u + v` is even, so `d` moves in steps of two, and without the halving one motif glaze would never appear.

`mid` is the centre column, `round(width / 2 / r)`, computed from the drawing's width, so the chevron point sits at the visual centre.

## Project glazes

A project picks its three glazes, `project.roof.glazes` in `content/projects.ts`: base, c1, c2. They are the Tuiles glazes closest to the project's own colours, so its roof recalls its site while staying a Burgundy roof. They replace the glazes of the seed; the motif, period and cycle still come from the name. The same motif glaze twice draws one wider band. The base never comes back in the motif (a test checks it).

| Project         | Its own colours     | Base  | c1, c2       |
| --------------- | ------------------- | ----- | ------------ |
| iCarsoft France | Red, black          | wine  | black, black |
| Aphantasia Club | Greens, yellow      | green | ochre, ochre |
| Pocket          | Blue, yellow        | ochre | green, black |
| Le Dé Masqué    | Red, peach, black   | wine  | ochre, black |
| ECM France      | Black, orange, pink | black | ochre, wine  |

There is no blue glaze: Pocket keeps its yellow. At night black turns to limewash, on these roofs as everywhere.

The site's own roof, « Votre toit » and the 404 pick nothing: the seed decides.

## Current seeds

The seed is the project `name` from `content/projects.ts`, exactly. Renaming a project changes its motif; that is a design change, not a typo fix. Base, c1 and c2 below are what the seed alone gives: projects replace them, see above.

| Seed                  | Motif   | Base  | c1, c2       | Period, cycle |
| --------------------- | ------- | ----- | ------------ | ------------- |
| Matthieu Munoz (site) | lozenge | ochre | wine, black  | 8, 4          |
| iCarsoft France       | chevron | green | ochre, black | 10, 5         |
| Aphantasia Club       | chevron | green | wine, black  | 6, 5          |
| Pocket                | zigzag  | ochre | green, black | 6, 5          |
| Le Dé Masqué          | lozenge | ochre | green, black | 12, 6         |
| ECM France            | zigzag  | green | wine, ochre  | 8, 4          |

Run `node -e 'import("./tuiles/roof/roof.ts").then(m => console.log(m.planRoof("Name")))'` to see the plan for a new name. If two projects end up with nearly the same roof, change nothing in the generator: their outlines tell them apart.

## Outlines

`shape` cuts the drawing with a `clip-path` (`Roof.module.css`). A project keeps the same one everywhere: it is content, `project.roof` in `content/projects.ts`, with its share of the skyline's width and its height.

| Shape    | Looks like                    | Used by                        |
| -------- | ----------------------------- | ------------------------------ |
| `hipped` | A wide trapezium              | iCarsoft France                |
| `steep`  | A narrower, steeper trapezium | The site itself, Le Dé Masqué  |
| `gable`  | A triangle                    | Pocket, ECM France, the 404    |
| `tower`  | Walls under a pointed top     | Aphantasia Club                |
| `wide`   | A long, low trapezium         | « Votre toit », in the footer  |
| `arrow`  | A band ending in a point      | « Projet suivant »             |
| `band`   | The plain rectangle           | The phone menu, the styleguide |

## Variants

`variant` picks the tile size and the size of the drawing. The box comes from the place the roof stands in: it fills the width of its container, and the height too when the container sets `--roof-height: 100%`. The drawing covers the box (`slice`), never stretched. Values come from `tile` in `tokens.json`.

| Variant   | Tile | Drawing    | Where                          |
| --------- | ---- | ---------- | ------------------------------ |
| `name`    | 18   | 210 × 240  | Beside the home page title     |
| `case`    | 16   | 230 × 240  | Beside a case study title      |
| `compact` | 16   | 150 × 130  | Beside the CV and legal titles |
| `house`   | 16   | 340 × 340  | A house of the skyline         |
| `next`    | 28   | 1920 × 200 | « Projet suivant »             |
| `menu`    | 16   | 840 × 64   | The phone menu                 |
| `seed`    | 16   | 620 × 120  | « Votre toit », in the footer  |
| `lost`    | 64   | 700 × 700  | The 404, with `missing`        |
| `sample`  | 24   | 1280 × 96  | The styleguide only            |

## The missing tile

`missing="open"` leaves one tile out, a little under the middle of a gable, and draws its dashed place. `missing="placed"` puts it back, with a drop. `missingGlaze(seed, variant)` gives the glaze of that tile, so the loose one on the page is the right colour.

## Rendering

`Roof` is a server component; it ships no JavaScript. One roof is drawn in the browser: `SeedRoof`, because the reader types its seed.

- The base glaze is one SVG `<pattern>` filling a rect; only the motif glazes are paths. This keeps the HTML two to three times lighter than one path per tile.
- Colours come from CSS classes reading `--glaze-*`, so one markup serves Chaux and Nuit.
- The wrapper has `data-roof` and `aria-hidden="true"`.
- `transitionName` wraps it in React's `<ViewTransition name share="roof" default="none">`. Use `roof-<slug>` on the skyline, the case study and « Projet suivant ».

`roofToSvg(roof, palette)` produces a standalone SVG string with raw colours, for share images and anything outside the page.

## Rules

- **Never put text, a logo or an image on a roof.**
- **A roof never carries meaning on its own.** The project name is always next to it.
- **It stands on something.** A line, or the edge of a band. Never floating, never tilted.
- **Small.** A roof is an accent. It fills the width of the page only as the arrow of « Projet suivant » and in the phone menu.
- **One seed, one roof, one outline.** Do not pass `shift` or another `shape` to make a roof "look better".
- **Four glazes, always.** A roof leans towards a project's colours by choosing among them (`glazes`), never with a client's own hex. No single-glaze roof, no gradient.
- **Forced colours and print hide roofs** (`base.css`). The page must make sense without them, which it does because they are decoration.
