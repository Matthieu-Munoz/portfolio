# 12. Checklists

## Before merging a page or component

Design

- [ ] One `Title`, holding the h1. One figure at most. Coloured bands end in tile tips over what follows (stone does not).
- [ ] Roofs only where [04](04-roof.md) puts them, seeded with the project name, with the project's own shape and glazes, small, standing on a line.
- [ ] No hex, px font size, radius, shadow or new font outside `tokens.json`.
- [ ] Nothing in the « refused » table of [01](01-language.md): no eyebrows, middle dots, arrows, numbered markers on non-sequences, text animated on scroll.
- [ ] Left-aligned; reading text at most 68 characters wide.

Content

- [ ] All copy in `content/`, both languages, voice of [08](08-content.md).
- [ ] No invented fact. Unknowns are `null`, visible on the page.
- [ ] French typography: apostrophes ’, minus −, ranges 2023–2025, no manual spaces before punctuation (pick does it).
- [ ] Image alt text per language; width and height set.

Accessibility

- [ ] Headings in order; landmarks: header, nav, main, footer.
- [ ] Keyboard pass: visible focus everywhere, menu opens and closes with Escape.
- [ ] Both themes, 375 px and 1440 px, 400 % zoom, forced colours, reduced motion.

Code

- [ ] Server component unless it needs the browser.
- [ ] Exported from `@/tuiles`, sample in `/styleguide`, entry in [05](05-components.md).
- [ ] `pnpm verify` passes locally.

## Before launch

- [x] `pnpm content:check --strict` passes, and runs in `pnpm verify`.
- [x] Public email decided (the CV address).
- [x] Screenshots at 1600 px. Pocket has none until a demo account exists.
- [x] `(fr)` and `(en)` route groups live, `(legacy)` and its files deleted ([11](11-implementation-plan.md)).
- [x] CV prints on one A4 page in Chrome and in WebKit, Safari's engine.
- [x] Legal notice complete (publisher, host, data).
- [x] Metadata, canonical and hreflang on every page; share images render; JSON-LD on home.
- [x] Sitemap lists every public URL in both languages; `/styleguide` is `noindex` and not blocked in robots.
- [x] 404 in French and English, including unmatched URLs.
- [x] Lighthouse mobile within the budgets of [09](09-performance-seo.md) (December 2026, local production build: 100 everywhere, LCP 1.1 s, CLS 0); zero axe violations.
- [ ] Listen to the home page and one case study with VoiceOver.
- [ ] `pnpm verify` on the release commit in a clean worktree; deploy; check the live site.
