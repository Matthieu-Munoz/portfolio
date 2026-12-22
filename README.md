# Matthieu Munoz, portfolio and CV

Portfolio and bilingual CV (web and A4 print) at [https://matthieu-mnz.fr](https://matthieu-mnz.fr): `/`, `/projets/<slug>`, `/cv`, `/mentions-legales`, and the same under `/en`.

## Architecture & Stack

- **Framework:** Next.js 16.5 (App Router, `output: "standalone"`, Turbopack), every page static
- **UI:** React 19.3, TypeScript 6, CSS Modules, native `light-dark()` themes, A4 `@media print` CV
- **Design system:** Tuiles (`tuiles/`): big black titles on a line, small roofs of glazed Burgundy tiles generated from each project's name, bands of colour, Rubik via `next/font`. Docs in [docs/tuiles/](docs/tuiles/README.md), living reference at `/styleguide` (noindex)
- **Content:** typed, French and English, in `content/` (site copy, projects, case studies, CV, legal notice)
- **Routes:** one root layout per language, `app/(fr)` and `app/(en)`; metadata, hreflang and JSON-LD in `app/_lib/meta.ts`
- **Tooling & Infra:** Node.js 26, `pnpm` 12.25, Biome 2.6, Docker multi-stage Alpine image on VPS (`127.0.0.1:3600`) behind Cloudflare Tunnel (`vps-main`)

## Local Development

```bash
cp .env.example .env.local
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000), [/cv](http://localhost:3000/cv) (print it for the A4 version) and [/styleguide](http://localhost:3000/styleguide).

## Quality Checks

```bash
pnpm typecheck   # next typegen && tsc --noEmit
pnpm lint        # biome check .
pnpm format      # biome check --write .
pnpm test        # roof, contrast and content tests
pnpm content:check --strict  # fails on any fact still « à compléter »
pnpm build       # production standalone build
pnpm a11y        # axe-core on every page of the build (system Chrome)
pnpm verify      # all of the above: the local CI
```

## Production Deployment

See [deploy/README.md](deploy/README.md) for VPS provisioning and rollback instructions.
