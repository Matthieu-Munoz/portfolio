# 11. Launch record

What was done to put Tuiles live, and what is left before and after deploying. Each change ends with `pnpm verify`.

## Tuiles 2 (22 December 2026)

The same tiles, bolder. What changed from the first version:

- The ochre plaque and the full-width roofs are gone. The title is now big black letters on a line, with one tile as the dot of its i and a small roof beside it (`Title`).
- Projects are houses on one line (`Skyline`), then entries in words (`ProjectEntry`), in place of the covers. Each has its own outline (`project.roof`).
- Glazes fill whole bands that end in tile tips (`Band`, `Rive`): green, ochre, wine, forge.
- The career is drawn to scale (`CareerDrawing`) and told in words (`CareerList`), in place of the Faîtage.
- Case studies are grouped into bands (`caseSections`), and end on the next project, without the contact band.
- The footer has a roof to try (« Votre toit »); the 404 has a tile to put back.
- Removed: `Plaque`, `ProjectCover`, `Ridge`, `--color-plaque`, the `featured` flag.

The mockups are on a private canvas; the living reference is `/styleguide`.

## Launch (21 December 2026)

- Tuiles serves the whole site. The previous rework (`app/(legacy)`, Sass, EmailJS, Fraunces and Plus Jakarta) is deleted; it stays in git history before this change.
- Every page is built in both languages: home, six case studies, CV, legal notice, 404.
- `pnpm content:check --strict` reports no gap and runs in `pnpm verify`.
- Motion: every navigation is a view transition (the page dissolves, shared roofs travel), French ↔ English is a cross-document transition, the theme is re-laid, and the top roof is laid once on arrival. See [03](03-theming-and-motion.md#motion).

## Route structure

Two root layouts, one per language, so `<html lang>` is right without client code:

```
app/
  _lib/meta.ts                    shared metadata, canonical and hreflang, JSON-LD
  (fr)/layout.tsx                 <TuilesDocument locale="fr">, French metadata
  (fr)/page.tsx                   <HomePage locale="fr" /> + JSON-LD Person
  (fr)/projets/[slug]/page.tsx    <CaseStudyPage locale="fr" slug />
  (fr)/cv/page.tsx                <CvPage locale="fr" />
  (fr)/mentions-legales/page.tsx  <LegalPage locale="fr" />
  (fr)/not-found.tsx              <NotFoundPage locale="fr" />   (notFound() calls)
  (fr)/**/opengraph-image.tsx     home, CV, each case study
  (en)/...                        the same under /en: /en/projects, /en/cv, /en/legal
  (en)/en/[...rest]/page.tsx      calls notFound(), so unknown /en/... URLs get the English 404
  (tuiles)/styleguide/            its own root layout, noindex
  global-not-found.tsx            French 404 for URLs no route matches
  sitemap.ts, robots.ts, api/health/route.ts
```

With several root layouts Next needs `app/global-not-found.tsx` and `experimental.globalNotFound: true` in `next.config.ts` (see `node_modules/next/dist/docs/app/api-reference/file-conventions/not-found.md`). That file bypasses layouts, so it renders `<TuilesDocument locale="fr">` itself.

The theme and entry boot scripts are one plain `<script>` in `TuilesDocument`'s `<head>` (a Server Component), as `node_modules/next/dist/docs/app/api-reference/functions/use-server-inserted-html.md` recommends for document-level scripts. In dev, React logs « Encountered a script tag while rendering React component » once per hard load: expected, the script only has to run during parsing. Do not swap it for the `type="text/plain"`-on-the-client helper from `preventing-flash-before-hydration.md`: in production it made hydration fail now and then (React error #418 on about one load in three). Their constants live in plain modules (`tuiles/theme.ts`, `tuiles/motion.ts`): a value exported from a `"use client"` file is only a client reference on the server.

## Icons

`public/tuiles/mark.svg` is the favicon (it follows the system theme). The PNGs (`favicon-16x16`, `favicon-32x32`, `favicon.ico`, `apple-touch-icon` 180, `icon-192x192`, `icon-512x512`) are renders of the same mark, on white for the touch and app icons. Re-render them if the mark changes.

## Before deploying

1. `pnpm verify` in a clean worktree.
2. Browser pass on the production build (`pnpm build && pnpm start`): every page, both languages, both themes, 375 px and 1440 px, keyboard only, print preview of the CV in Chrome and Safari.
3. Lighthouse mobile on home and one case study against the budgets in [09](09-performance-seo.md).
4. Deploy with `deploy/deploy.sh` (see `deploy/README.md`). The EmailJS build arguments are gone from the Dockerfile, `compose.prod.yml` and the env examples; the server's `.env` can drop them too.
5. Check the live URLs, the share image in a link preview, the sitemap and the 404.
6. Redirects: the old site had no deep URLs other than `/cv`, which keeps its path. Nothing to redirect.

## After launch

- Pocket has no screenshot: capture one only from a demo account, never from the live app's real data.
- A fact that changes (a new job, a new project) goes in `content/` in both languages, then the CV print check from [06](06-patterns-and-pages.md#cv).
- Keep the styleguide in sync: a component change is not finished until its sample and its docs entry are updated.
