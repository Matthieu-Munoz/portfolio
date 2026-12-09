# Matthieu Munoz — Portfolio

Personal portfolio website live at [https://matthieu-mnz.fr](https://matthieu-mnz.fr).

## Stack

- **Framework:** Next.js 16.5 (App Router, `output: "standalone"`, Turbopack)
- **UI & Language:** React 19.3, TypeScript 6, Dart Sass (`@use` modules)
- **Tooling:** Node.js 26, `pnpm` 12.25, Biome 2.6 (`next` + `react` domains)
- **Deployment:** Docker multi-stage Alpine image on VPS (`127.0.0.1:3600`) behind Cloudflare Tunnel (`vps-main`)

## Local Development

1. Copy `.env.example` to `.env.local` and fill in the `NEXT_PUBLIC_*` keys:

```bash
cp .env.example .env.local
pnpm install
pnpm dev
```

2. Open [http://localhost:3000](http://localhost:3000).

## Quality Checks

```bash
pnpm typecheck   # next typegen && tsc --noEmit
pnpm lint        # biome check .
pnpm format      # biome check --write .
pnpm build       # production standalone build
```

## Production Deployment

See [deploy/README.md](deploy/README.md) for one-time VPS provisioning and rollback instructions.

```bash
git push origin main
./deploy/deploy.sh
```
