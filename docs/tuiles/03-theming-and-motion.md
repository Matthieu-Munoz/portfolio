# 03. Theming and motion

## Two themes: Chaux and Nuit

Chaux (limewash) is the day theme: white ground, black ink, glazes at their natural colour. Nuit is the night theme: deep green ground, limewash ink, lighter glazes, and the brown-black glaze becomes limewash so roofs stay legible.

The site follows the visitor's system preference by default. The half-filled tile in the header switches to the other theme; on phones the same switch, with its words, sits in the menu.

### How it works

1. `TuilesDocument` (`tuiles/patterns/Document.tsx`) puts `<meta name="color-scheme" content="light dark">` first in `<head>`, followed by a tiny inline script that applies a stored choice before first paint.
2. `base.css` sets `color-scheme: light dark` on `:root`, and maps the meta back to the property:
   `:root:has(> head > meta[name="color-scheme"][content="dark"]) { color-scheme: dark }` (and the same for light).
3. Every colour token is `light-dark(chaux, nuit)`, so it follows `color-scheme`.
4. `ThemeToggle` (client) writes `light` or `dark` into the meta and into `localStorage["color-scheme"]`.

The toggle has two states: "follow the system" and "the opposite of the system". If the visitor switches back to what the system shows, the stored value is removed instead of pinned. A stored value is kept when the system later changes to match it (people whose OS switches at sunset can still pin a theme). Other tabs follow through the `storage` event. Without JavaScript, the site follows the system and nothing breaks.

The button's label names the action ("Thème sombre" when the page is light). CSS shows the right label from the same `:has()` and media query rules, so it is correct before hydration.

### One block in a fixed theme

Next compiles CSS with Lightning CSS, which rewrites `light-dark()` into variables that resolve where the token is declared (`:root`). A nested `color-scheme: dark` therefore cannot flip tokens by itself. To render one block in the other theme (styleguide samples), put `data-scheme="dark"` or `data-scheme="light"` on it: the generated `tokens.css` redeclares every token on `[data-scheme]`, and `base.css` sets its `color-scheme`.

On the live pages one place uses it: the footer, whose roof and links are always Nuit because the forge is dark in both themes. `--forge-ground` is registered with `@property` so the band keeps the page theme's own forge colour behind those Nuit children.

### Things that cannot read CSS variables

Share images and the favicon use raw values from `palettes` in `tuiles/tokens/tokens.ts`. Share images are always Chaux. The favicon SVG carries both palettes and switches with `prefers-color-scheme`.

## Motion

Every move is a gesture from a roof: a roof is laid, a roof travels, a tile is set or turned. Everything else holds still or dissolves, and running text never moves. Code: `tuiles/styles/base.css` (« Motion », « The lay »), `tuiles/motion.ts`, and the module of each component below.

**Fluid first.** Nothing moves in hard steps. Page-sized moves use only `opacity` and transforms, which the compositor runs off the main thread while React and the router are busy. A mask or a `clip-path` animation repaints on every frame: it is kept to small things, or to the theme switch, when nothing else runs.

### The lay

Tuiles' covering gesture: glazed tiles are drawn down over something, top to bottom, behind an edge of diamond tips like the lower course of a real roof. The edge glides on `--motion-easing-lay`; it never jumps.

- **Roofs** (`Roof lay`): a cover in the ground colour sits on the roof as `::after`, its upper edge a row of tips matching the roof's own tiles (measured in container units, so it follows the drawing's scale). It slides down and off (`translate` only). `lay` or `"entry"`: on arrival on the site. `"now"`: whenever it appears (the phone menu). `"group"`: with the row of roofs around it, on scroll (the skyline).
- **The theme**: the new snapshot is masked by one conic gradient a tile wide, repeated sideways, solid above and one tip at the bottom; a registered number, `--tuiles-lay`, grows it from 0 to 1. Tips are `min(4.5rem, 9vw)` wide.
- **Any block** (`data-lay` on an image or a coloured block, never running text): the same mask over the block's height. `"entry"`, `"scroll"` (at the reader's pace) or `"now"`. Set `--lay-rx` (half a tile) or `--lay-depth` on it for other tiles. `layAgain(el)` (from `@/tuiles`) lays an element and everything laid inside it once more, roofs included.

### Between pages

| What                   | When                                                                                                  | How                                                                                                                                                                       | Duration                                             |
| ---------------------- | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| **The page dissolves** | Any link to another page                                                                              | The new page fades in over the old one, which holds still under it. What both pages share (the header, the ground) never changes a pixel                                  | `--motion-duration-base` 260                         |
| **The roof travels**   | Skyline → case study, « Projet suivant » → next case study, and back; home ↔ CV ↔ legal (`roof-site`) | Same seed on both pages, same `transitionName`: the roof moves and resizes from the old one's place, as one object. The new roof takes over in the first quarter, no blur | `--motion-duration-page` 460, `--motion-easing-move` |
| **French ↔ English**   | The language link (a full page load: one root layout per language)                                    | Cross-document view transition (`@view-transition { navigation: auto; types: doc }`): the same dissolve                                                                   | 260 ms                                               |

How it is wired:

- React only runs a view transition when a `<ViewTransition>` boundary changes. `SiteChrome` wraps the whole page (header included) in one boundary with `enter`/`exit` classes `page-in`/`page-out`. It sits in the page, not the layout: a layout never enters or exits. The header needs no name of its own: under a dissolve, identical pixels stay identical.
- `[data-page]` has the ground colour and fills the viewport (`min-block-size: 100dvh`), so its snapshot is opaque and the old page never shows through.
- Shared roofs are React `<ViewTransition name share>` boundaries (`Roof transitionName`). React pairs them only when the old one is in the viewport, so nothing flies in from far away. A name appears once per page.
- `::view-transition { pointer-events: none }`: a click during a transition reaches the page.

### On the page

| What                          | When                                                                  | How                                                                                             | Duration                      |
| ----------------------------- | --------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ----------------------------- |
| **The title's roof is laid**  | Arriving on the site: a direct visit, a reload, a link from elsewhere | Its cover slides off ([the lay](#the-lay))                                                      | 640 ms                        |
| **The tile drops**            | A title appears                                                       | The dot of the i falls into place with a quarter turn                                           | 640 ms                        |
| **The tile turns**            | Hovering a title                                                      | Half a turn, wine side up                                                                       | 460 ms                        |
| **The skyline is laid**       | Scrolling: as the row comes into view                                 | All covers slide off together, linked to the scroll (`view-timeline: --roofs` on the row)       | the scroll                    |
| **A roof lifts**              | Hover or keyboard focus on a house of the skyline                     | 14 px up off the line, its name glazed in ochre                                                 | 260 ms                        |
| **The arrow reaches out**     | Hover or keyboard focus on « Projet suivant »                         | The roof's point goes to the edge of the page (`clip-path`)                                     | 460 ms                        |
| **The menu roof is laid**     | Opening the menu (phones)                                             | Each time it opens (`Roof lay="now"`; the popover leaving `display: none` restarts it)          | 640 ms                        |
| **The lost tile is set**      | « Reposer la tuile » on the 404                                       | It lands in the roof, and on the title's i                                                      | 640 ms                        |
| **The mark, the switch turn** | Hover                                                                 | A rotation by whole quarter turns                                                               | 460 ms                        |
| **The theme is laid**         | The theme switch                                                      | The new colours are laid over the old ones, the whole viewport (`document.startViewTransition`) | 640 ms, `--motion-easing-lay` |
| **Glaze, press, underline**   | Hover and press                                                       | Links: an ochre glaze sweeps in left to right. Buttons: colour, and a 3 % press                 | 160 ms                        |

The menu popover and the copy bubble keep their own 160 ms fades.

The entry motion runs once per page load. `entryScript` (`tuiles/motion.ts`, inline in `<head>`) sets `data-entry` on `<html>` and removes it after 1.5 s, so a soft navigation never replays it. When a cross-document transition already animates the arrival, the page being left records it in its `pageswap` event (a one-time note in `sessionStorage`) and the new page skips the entry. The new page cannot tell by itself: `pagereveal` fires before the head script listens, and no frame runs before the transition starts.

Rules:

- Easing: `--motion-easing-out` for responses to the reader, `--motion-easing-move` for things that travel or turn (quick start, long soft landing), `--motion-easing-lay` for the lay.
- Animate `opacity`, `translate`, `scale` and `rotate`. `clip-path` and the lay's mask only for one roof or the theme. Never `steps()`. Anything that covers or uncovers uses the lay, not a new wipe.
- Never let a surface go blank mid-move: cross-fades overlap, and the thing underneath holds at full opacity.
- Text never moves on scroll and never slides in. Scroll-linked motion is for the skyline only, and only with `@supports (animation-timeline: view())`; elsewhere the roofs are simply there.
- A roof clips its overflow, which makes it a scroll container: a scroll timeline for something inside a roof must be named on an element outside it, not `view()`.
- `prefers-reduced-motion: reduce` turns every animation and transition off, view transitions become instant, scrolling is not smooth, and the entry and theme transitions never start.
- Back and forward buttons do not animate same-document view transitions (React skips them on `popstate`). That is expected. The French ↔ English switch does animate on back and forward, because it is a document change.
- Anchors glide (`scroll-behavior: smooth`). `data-scroll-behavior="smooth"` on `<html>` lets Next turn it off while it routes.
- Check a transition by pausing it: hook `document.startViewTransition`, then `animation.pause()` and set `currentTime` on every `::view-transition` animation once `ready` resolves. Or slow everything down with the DevTools Animations panel. Test on a production build, in a visible tab: dev does not prefetch, so shared roofs may not pair there, and a hidden document aborts every view transition.
