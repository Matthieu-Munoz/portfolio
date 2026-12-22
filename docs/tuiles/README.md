# Tuiles

The design system of Matthieu Munoz's portfolio. Big black titles standing on a line, and beside them a small roof of glazed Burgundy tiles generated from the project's name. One tile leaves the roof to dot an i or mark a list. Whole bands of colour that end in tile tips, measures drawn like a technical drawing. One family, Rubik. No rounded corners, no cards, no shadows.

This folder is the reference. The code is in `tuiles/` (system) and `content/` (words). The living version runs at **`/styleguide`** (`pnpm dev`, then open `http://localhost:3000/styleguide`). It is noindex and lists every token, roof and component, with page previews built from the real content.

## Read in this order

| File                                                   | What it settles                                                         |
| ------------------------------------------------------ | ----------------------------------------------------------------------- |
| [01-language.md](01-language.md)                       | The idea, the principles, what Tuiles refuses                           |
| [02-foundations.md](02-foundations.md)                 | Colour, type, space, layout: every token and when to use it             |
| [03-theming-and-motion.md](03-theming-and-motion.md)   | Chaux and Nuit, the theme switch, the lay, what moves and why           |
| [04-roof.md](04-roof.md)                               | The roof generator: algorithm, outlines, variants, rules                |
| [05-components.md](05-components.md)                   | Every component: props, states, accessibility, do and don't, code       |
| [06-patterns-and-pages.md](06-patterns-and-pages.md)   | Sections and page blueprints: home, case study, CV, legal, 404, English |
| [07-accessibility.md](07-accessibility.md)             | WCAG 2.2 AA commitments and how each is met                             |
| [08-content.md](08-content.md)                         | Voice, French typography, the content model, what is still missing      |
| [09-performance-seo.md](09-performance-seo.md)         | Budgets, rendering, metadata, share images                              |
| [10-workflow.md](10-workflow.md)                       | Scripts, local CI, recipes (add a project, a component, a token)        |
| [11-implementation-plan.md](11-implementation-plan.md) | Tuiles 2, launch record, routes, what is left around deploying          |
| [12-checklist.md](12-checklist.md)                     | Before merging a page, before launch                                    |

## Map of the code

```
tuiles/
  tokens/tokens.json      source of truth for every value (W3C design tokens format)
  tokens/build.ts         generates styles/tokens.css, tokens/tokens.ts, public/tuiles/mark.svg
  tokens/contrast.ts      approved colour pairs, checked in both themes by tests
  roof/roof.ts            the roof generator (pure TypeScript, no dependencies)
  styles/base.css         reset, type, links, focus, theme mapping, forced colours, print
  components/             Title, Roof, Tile, Skyline, ProjectEntry, Weighted, Cote, Rive,
                          CareerDrawing, CareerList, Facts, Fiche, Figure, Shot,
                          Button, TextLink, Tag, Note, Mark, CopyButton, PrintButton,
                          ContactBand, SiteHeader, SiteFooter, SeedRoof, LostRoof,
                          ThemeToggle, Layout (Container, Band, Section, Beside, SkipLink)
  patterns/               Document, SiteChrome, Hero, ProjectsSection, MethodSection,
                          JourneySection, AboutSection, CaseStudy (+ case-sections),
                          Cv, Legal, NotFound
  templates/              HomePage, CaseStudyPage, CvPage, LegalPage, NotFoundPage
  fonts.ts                Rubik through next/font
  og.tsx                  share image helper (next/og)
  index.ts                barrel: import { Roof, Title } from "@/tuiles"
content/
  types.ts                the content model
  site.ts                 site-wide copy, FR and EN
  projects.ts             projects (name = roof seed)
  case-studies/           one CaseStudy per project
  timeline.ts             career, for the drawing and the list
  sources.ts              where every fact comes from (docs/sources/)
  captures.ts             every screenshot and how to take it again (pnpm capture)
  routes.ts               every internal URL per language
  typography.ts           pick() and French spacing
  pending.ts              lists every fact still to write
  cv.ts, legal.ts         the CV and the legal notice
app/(fr)/, app/(en)/      the site: one root layout per language
app/(tuiles)/             /styleguide, its own root layout, noindex
app/_lib/meta.ts          metadata, canonical, hreflang, JSON-LD
```

## Five rules to remember

1. **A roof is decoration.** Never put text on it, never make it the only way to tell things apart. It is `aria-hidden`, hidden in forced colours and in print.
2. **Black on ochre, always.** White on ochre is 2.3:1. The figure band, the secondary button and hovered links all use black.
3. **One title per page**, holding the h1, on its line. Its roof stays small. One figure per case study.
4. **Never invent a fact.** Every fact has a source in `content/sources.ts`. Unknown values are `null` and render « à compléter ». `pnpm content:check` lists them.
5. **Tokens, not values.** No hex, px size or font weight in a component that a token already names.
