# Portfolio, Matthieu Munoz

The site is being rebuilt on **Tuiles**, its design system. Before touching UI, copy or styles, read `docs/tuiles/README.md`, then the doc for the area you change.

- Components: `@/tuiles` (`tuiles/components`, `tuiles/patterns`, `tuiles/templates`). Use them; do not restyle them from outside.
- Copy and facts: `content/`, French and English. Never invent a fact: drop it, or use `null` and let « à compléter » show. `pnpm content:check --strict` (part of `verify`) fails on any gap.
- Values: `tuiles/tokens/tokens.json`, then `pnpm tokens`. No raw hex, px font sizes, radius, shadow or new font in components.
- Living reference: `pnpm dev`, then `/styleguide`. Pages: `app/(fr)` and `app/(en)`, metadata in `app/_lib/meta.ts`.
- Local CI: `pnpm verify` (tokens:check, typecheck, lint, test, content:check --strict, build, a11y). CI never runs on GitHub Actions.
- Private data: the only contact in this repo is `site.email`. The legal notice also shows a postal address and a phone number, on request; they live in the server's `.env.production` (`LEGAL_ADDRESS`, `LEGAL_PHONE`). Never write them in the repo, which is public, nor on another page. Pocket screenshots only from a demo account.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
