# 07. Accessibility

Target: WCAG 2.2 AA on every page, in both languages and both themes. Most of it is built into the components; this page says what each part guarantees and what a page author still has to do.

## Built in

| Requirement                    | How Tuiles meets it                                                                                                                                                                                                                                                  |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Text contrast 4.5:1 (1.4.3)    | Every approved pair is tested in both themes (`contrast.test.ts`); lowest text pair 5.2:1 (a green career bar at night), disabled buttons aside. White on ochre is banned                                                                                            |
| Non-text contrast 3:1 (1.4.11) | The focus ring and the lines a title or an entry stands on are ink on ground (21:1 by day). `--color-rule` is decorative only (row separators); never the only boundary of a control                                                                                 |
| Use of colour (1.4.1)          | Links are underlined. Career glazes repeat a category already in the text. Roofs carry no information                                                                                                                                                                |
| Focus visible (2.4.7, 2.4.11)  | 3 px ring in `--color-focus` with 3 px offset on `:focus-visible`, never removed, except on buttons: their points would clip it, so they take the hover colour and a thick underline instead. The header is not sticky, so nothing covers a focused element (2.4.11) |
| Target size (2.5.8)            | Buttons at least 44 px high, 52 or more outside the header. Inline links are exempt (in a sentence)                                                                                                                                                                  |
| Bypass blocks (2.4.1)          | `SkipLink` to `<main id="contenu" tabindex="-1">`                                                                                                                                                                                                                    |
| Language (3.1.1, 3.1.2)        | `<html lang>` per root layout; the other-language link has `lang` and `hreflang`                                                                                                                                                                                     |
| Reflow (1.4.10)                | Single column at 320 px; the Fiche stacks under 40 rem. The career drawing scrolls sideways inside its own box, with the same content in words below; the skyline is left out under 56 rem                                                                           |
| Text spacing (1.4.12)          | No fixed heights on text containers; buttons grow; the title is fitted to its longest line and does not depend on spacing                                                                                                                                            |
| Reduced motion (2.3.3)         | `prefers-reduced-motion: reduce` turns off the lay, tiles dropping and turning, view transitions and every transition                                                                                                                                                |
| Status messages (4.1.3)        | `CopyButton` and the 404 roof confirm through `role="status"`                                                                                                                                                                                                        |
| Forced colours                 | Roofs hidden, filled bands get a `CanvasText` border, buttons a real border and outline, and the title shows plain letters                                                                                                                                           |
| Name, role, value (4.1.2)      | Native elements only: `a`, `button`, `input`, `popover`, `dl`, `ol`. No ARIA widgets                                                                                                                                                                                 |

## Structure rules for page authors

- One `h1` per page, in `Title`. Sections and case study blocks get `h2`, project entries and habits `h3`.
- Do not skip heading levels.
- The drawn i of a title is one real letter under a drawn one: the text is there once, and `aria-label` says it whole.
- A drawing never stands alone: `CareerDrawing` needs `CareerList`, `Skyline` needs the entries in words.
- Lists that are styled without bullets keep `role="list"` (Safari drops list semantics otherwise). That is why Biome's `noRedundantRoles` is off for Tuiles files.
- Images: `alt` describes what the image shows for this page (« La page d’accueil d’iCarsoft France en décembre 2026 : … »). Decorative images get `alt=""`, but Tuiles has none: roofs are SVG and hidden.
- Link text says where it goes, on its own. No « ici », no « en savoir plus ».
- Every link that opens a new tab says so. Tuiles does not open new tabs.
- « Projet suivant » is one link: do not add a second one inside it.

## Keyboard

| Element        | Keys                                                                                                                                |
| -------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Menu (phone)   | Tab to « Menu », Enter or Space opens, Tab through links, Escape closes and returns focus to the button. Clicking outside closes it |
| Theme toggle   | Enter or Space. Label states the action                                                                                             |
| Copy button    | Enter or Space. Focus stays on the button                                                                                           |
| Skyline        | Tab reaches each house, which lifts and scrolls into view; Enter follows it                                                         |
| Career drawing | A Tab stop only where it scrolls (narrow screens); arrow keys scroll it                                                             |
| 404 tile       | One button, both ways. Focus stays on it, the status line says what happened                                                        |

## Testing before a merge

1. Keyboard only: Tab through the page, every focus visible, nothing trapped, the menu works.
2. VoiceOver (Safari) or NVDA (Firefox): headings list, landmarks list, link list read well out of context.
3. Zoom to 400 % at 1280 px wide: one column, nothing cut.
4. Forced colours (Windows contrast theme or Chrome DevTools emulation): the page reads without roofs.
5. `prefers-reduced-motion` and `prefers-color-scheme: dark` emulation in DevTools.

The automated pass is `pnpm a11y` (`scripts/a11y.ts`), part of `pnpm verify`: axe-core in the system Chrome, on every public page of the production build (not `/styleguide`), in both languages, both themes, at 1280 and 375 px, phone menu open included. It fails on any violation of WCAG 2.2 A and AA or of axe's best practices, when the career drawing takes a Tab stop it does not need, and when a page, a 404 included, arrives without its language, its `main` or its `h1` before JavaScript, or with the wrong status. It replaces none of the five checks above, which a tool cannot do.
