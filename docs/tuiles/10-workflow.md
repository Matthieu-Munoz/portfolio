# 10. Workflow

## Scripts

| Command                     | What it does                                                                                           |
| --------------------------- | ------------------------------------------------------------------------------------------------------ |
| `pnpm dev`                  | Next dev server. The site, and `/styleguide` for every component                                       |
| `pnpm tokens`               | Regenerates `tokens.css`, `tokens.ts` and `public/tuiles/mark.svg` from `tokens.json`                  |
| `pnpm tokens:check`         | Fails if those files are out of date                                                                   |
| `pnpm typecheck`            | `next typegen && tsc --noEmit`                                                                         |
| `pnpm lint` / `pnpm format` | Biome check / Biome check with fixes                                                                   |
| `pnpm test`                 | Node's test runner: roof generator, title fitting, case study bands, contrast pairs, content integrity |
| `pnpm content:check`        | Lists every fact still « à compléter ». `--strict` exits 1 if any                                      |
| `pnpm sources`              | Snapshots public pages and measures local repos into `docs/sources/`                                   |
| `pnpm capture`              | Retakes the screenshots in `content/captures.ts` (system Chrome, banners refused)                      |
| `pnpm cv:pdf`               | Prints the CV pages to `public/files/` (needs `pnpm build` first; system Chrome)                       |
| `pnpm build`                | Production build (static pages, standalone output)                                                     |
| `pnpm a11y`                 | axe-core on every page, both themes, two widths (needs `pnpm build` first; system Chrome)              |
| `pnpm verify`               | The local CI: tokens:check, typecheck, lint, test, content:check --strict, build, a11y                 |

CI runs on this machine, never on GitHub Actions. Run `pnpm verify` on the exact commit before a merge or a deploy, ideally in a clean worktree (`git worktree add ../portfolio-verify HEAD && cd ../portfolio-verify && pnpm install --frozen-lockfile && pnpm verify`).

Scripts run TypeScript directly with Node's type stripping. Relative imports between `.ts` files that Node runs (tokens, roof, content, tests) need the `.ts` extension; `allowImportingTsExtensions` is on.

## Recipes

### Change a colour or a size

1. Edit `tuiles/tokens/tokens.json` (both `$value` and `$extensions.tuiles.nuit` for colours).
2. `pnpm tokens`.
3. `pnpm test`: the contrast test fails if a pair drops below its minimum.
4. Check `/styleguide#couleurs` and `#contraste` in both themes.

### Add a colour pair

Add it to `PAIRS` in `tuiles/tokens/contrast.ts` with its use and minimum (4.5 text, 3 large text or UI). The test checks both themes.

### Add a component

1. `tuiles/components/Name.tsx` and `Name.module.css`. Server component unless it needs state or events.
2. Read tokens only. No new colour, size or radius: add a token first if one is really missing.
3. Export it from `tuiles/index.ts`.
4. Add a sample with its code to `/styleguide` (Composants).
5. Document it in [05-components.md](05-components.md): props, states, accessibility, do and don't, code.

### Add a project

See [08-content.md](08-content.md#adding-a-project).

### Add a page

1. Template in `tuiles/templates/` taking `locale` (and `base`, which only prefixes links).
2. Route files in both language groups, each a few lines that call the template.
3. Add its URL to `content/routes.ts` (both languages, and `other`), and the page to `content/pages.ts`: the sitemap, `proxy.ts` and `pnpm a11y` read that list. An English page missing from it answers 404.
4. Metadata with `pageMetadata` from `app/_lib/meta.ts`, a share image if it is worth sharing, its priority in `app/sitemap.ts`.
5. A link from the Pages section of `/styleguide`.

## For coding agents

`AGENTS.md` and `CLAUDE.md` at the root point here. The short version:

- Read `docs/tuiles/README.md` first, then the file for the area you touch.
- Use components from `@/tuiles`. Do not write new CSS for something a component does.
- Copy goes in `content/`, never in components. Never invent a fact: `null` and « à compléter ».
- Tokens only. No hex, no px font sizes, no radius, no shadow, no new font.
- Before you finish: `pnpm verify`, then look at the page in the browser in both themes and at 375 px.
