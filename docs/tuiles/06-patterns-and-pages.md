# 06. Patterns and pages

Patterns (`tuiles/patterns/`) put components together and know about content and locale. Templates (`tuiles/templates/`) are whole pages. A route file only picks the template, passes `locale` and sets the page metadata (`app/_lib/meta.ts`).

## Site map

| Page         | French              | English                      | Template        | State                       |
| ------------ | ------------------- | ---------------------------- | --------------- | --------------------------- |
| Home         | `/`                 | `/en`                        | `HomePage`      | Live                        |
| Case study   | `/projets/<slug>`   | `/en/projects/<slug>`        | `CaseStudyPage` | Live                        |
| CV           | `/cv`               | `/en/cv`                     | `CvPage`        | Live, prints on one A4 page |
| Legal notice | `/mentions-legales` | `/en/legal`                  | `LegalPage`     | Live                        |
| 404          | any unknown path    | any unknown path under `/en` | `NotFoundPage`  | Live                        |

Section anchors on the home page: `#projets`, `#methode`, `#parcours`, `#en-bref`, `#contact` (English: `#projects`, `#method`, `#career`, `#in-short`, `#contact`). All URLs come from `routes(locale, base)` in `content/routes.ts`; never write a path by hand.

## Chrome: SiteChrome

Every page sits inside `SiteChrome`:

```
SkipLink → #contenu
SiteHeader      mark + name · Projets Parcours Contact CV [English] ◆     (phone: English + Menu, full-screen popover)
<main id="contenu">
  …page…
</main>
ContactBand     wine: « Écrire », address, copy, write      (not on the legal notice or the 404)
SiteFooter      forge: GitHub, LinkedIn, Mentions légales · the name across the page
```

Everything after the skip link, header included, sits in one `<ViewTransition>` boundary (`<div data-page>`, at least the viewport tall): each navigation dissolves the new page in over the old one, which holds still. The header is inside and needs no name of its own: identical on both pages, it never changes a pixel under a dissolve, and a named header would jump when the new page opens scrolled to an anchor. See [03](03-theming-and-motion.md#motion).

## Home

```
Matthieu
Munoz                                             ▲ small roof (steep)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━   the line
Lead, first words in black          [Voir les projets] [M’écrire] Lire le CV · Status

Projets                 intro                              Section #projets, ground
  ProjectEntry, iCarsoft on the whole row                 then 2 columns from 56rem
  ▟▙  ▲  ▲  ▟▙  ▲  ▲      Skyline: five houses on a line, from 56rem
━━━━━━━━━━━━━━━━━━━━━━

▓▓ Comment je travaille ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓      Section #methode, green
   three habits: symbol + h3 + paragraph
▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼      rive

Parcours                intro                              Section #parcours, ground
  CareerDrawing: lanes, to scale
  CareerList: the same in words

░░ En bref ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░      Section #en-bref, stone
   four Facts

ContactBand #contact
```

- `Hero`: `Title size="name"` with the site's roof, the lead, two buttons (primary to `#projets`, secondary to `#contact`), a link to the CV, then the status, its first words in black. The buttons come before the status so they show on a phone without scrolling.
- `ProjectsSection`: one `ProjectEntry` per project, then the `Skyline`, all from `sortedProjects()`. The work comes first; the roofs close the section, from 56rem only. Every project has a case study; the skyline's roof travels to it (`roof-<slug>`). There is no client list, and the agency years are a job, not a project: they are in the career. The old `digitale-deluxe` addresses redirect there (`next.config.ts`).
- `MethodSection`: `site.method.items`, each under a symbol: a tile, its empty place, four tiles together.
- `JourneySection`: `CareerDrawing` and `CareerList` from `timeline`. The axis (first year, last year, years written) is set at the top of the file: move the end when the year changes.
- `AboutSection`: `site.about.items` as `Facts`, on stone.

## Case study

```
Tous les projets (back to #projets)
iCarsoft France                                    ▟▙ the project's own roof
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Lead (chapô)                    │ Fiche: Rôle, Période, Équipe, En ligne
Bands, in reading order
░░ Projet suivant ░░ next project's name, role · [Lire le projet →]
▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▶  its roof as an arrow, reaching the edge on hover
ContactBand
SiteFooter
```

`caseSections()` (`tuiles/patterns/case-sections.ts`, tested) groups the blocks of `content/` into bands, so a case study is written as a plain list of blocks and gets its rhythm for free:

| Block                     | Becomes                                                                       |
| ------------------------- | ----------------------------------------------------------------------------- |
| `image`, wider than tall  | `WideShot` on the forge                                                       |
| `image`, taller than wide | `PhoneShot` on stone, beside the list just before or after it                 |
| `list`                    | `Beside` with a `TileList`, on stone                                          |
| `figure`                  | `Figure` on ochre                                                             |
| `text`, `tools`           | `Beside` on the ground. `tools` right after a `text` closes that text instead |

A coloured band ends in a rive over whatever follows it, except between two bands of the same colour.

`NextProject` is one link: the whole band, with a button drawn in it. The contact band follows it, so a reader who came straight to a case study can write.

Recommended block order for a full case study: lead and fiche, image, « Le point de départ », « Ce qui bloquait », « Ce que j’ai fait », figure, « Les décisions qui comptent », « Comment j’ai travaillé », tools, « Ce qui reste privé ». `content/case-studies/icarsoft-france.ts` is the reference.

## 404

`LostRoof` with `site.lostSeed`: a big gable with one tile missing, « Une tuile manque. » with an empty place on the i, one sentence, one primary button to the home page, and the loose tile to put back. No contact band. `NotFoundPage` in every case, built ahead and sent whole:

- French, and any URL no route matches: `app/global-not-found.tsx`.
- Unknown `/en/…` URLs: `proxy.ts` answers with `app/(en)/en/404/page.tsx` and the status. It knows the English pages from `content/pages.ts`.

Do not call `notFound()` for a URL a visitor can reach: Next then sends an empty document that JavaScript fills. `app/(fr)/not-found.tsx` and `app/(en)/not-found.tsx` are only the net under a case study without content.

## CV

`CvPage` → `Cv` pattern (`tuiles/patterns/Cv.tsx`), content in `content/cv.ts`.

```
Title compact: Matthieu Munoz, site roof
Headline                                                          [Télécharger en PDF]
Summary (lead size), contact links (email, site, GitHub, LinkedIn)
┌ Expérience   period | title, org, place, bullets   ┐ ┌ Compétences  grouped lists  ┐
└ Engagements  same list                            ┘ │ Formation    period, title  │
                                                       └ Langues                    ┘
ContactBand
```

- Two columns from 56rem, one below. Entries are `period | content` from 40rem.
- The button downloads `public/files/matthieu-munoz-cv-<locale>.pdf`, printed from this very page by `pnpm build && pnpm cv:pdf` (it fails unless each fits on one page). `pnpm test` fails when the CV's words or layout change and the PDFs were not printed again.
- Paper: `@page` A4 in `base.css`; the CV's own `@media print` block sets every size in points and lays out with flex and block, because Chrome overlaps grid items split across pages. Header, contact band and footer carry `data-print="hide"`; roofs and tiles are hidden too, and the title prints as plain letters. Headings get a little more room between letters and words, so software that reads the PDF does not glue them together. Contact links carry `data-bare` so print does not repeat their URL.
- Check after any change to `content/cv.ts`: both languages must print on one page, in Chrome (headless: `--print-to-pdf`, then count pages) and in Safari (File, Print). Safari is the tight one: it prints the same points about 6 % larger, and an overflow sends both columns to page 2.

## Legal notice

`LegalPage` → `Legal` pattern, content in `content/legal.ts`. `Title size="compact"` with the site roof, reading width, date of the last update, then sections: Éditeur, Hébergement (OVH SAS with its RCS, Cloudflare), Données personnelles (no cookie, no analytics, the theme in `localStorage`, Cloudflare logs), Contenus, Crédits (Rubik, SIL OFL 1.1). No contact band.

Paragraphs are plain strings with two tokens: `[text](https://…)` becomes a link, `{email}` becomes the `site.email` mailto link (or the placeholder if it is null). Update the date in `legal.updated` whenever a section changes.

A section with `contact: true` ends with `PrivateContact`: a button that shows the publisher's postal address and phone number. Both come from the environment and reach the page scrambled. Without them the page shows « à compléter », and the production build refuses to start.

## English

Same templates with `locale="en"`. Copy is in every `L` value. The `(en)` root layout sets `<html lang="en">`. The header language link points to the same page in the other language (`routes.other`), with `hreflang`. Case study slugs are the same in both languages.

## Styleguide

`/styleguide` (its own root layout in `app/(tuiles)`, noindex; `robots.txt` leaves it open so crawlers can read that) shows every component with the real content and links to every page in both languages.
