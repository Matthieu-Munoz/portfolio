# Sources and captures

The site states facts. This folder is where each one can be checked.

```
content/sources.ts         the ledger: every source, what it is trusted for
content/captures.ts        every screenshot: URL, device, what it must show
content/captures.log.json  when each screenshot was last taken (written by pnpm capture)
docs/sources/pages/*.md    snapshots of the public pages (written by pnpm sources)
docs/sources/repos.json    numbers measured in the local repos (written by pnpm sources, not committed)
```

## The rule

A fact on the site comes from one of the sources in `content/sources.ts`, or it is not on the site. A figure (`{ type: "figure" }` block) names its source id, and `pnpm test` fails if that id does not exist. Words Matthieu said in conversation are a source too (`kind: "statement"`), with the date.

What each source is trusted for is written next to it. The biography spec is trusted for dates and scope, not for its sales tone. A repo is trusted for its history and its own docs, never for data inside it.

## Data gathering: `pnpm sources`

```bash
pnpm sources          # both
pnpm sources pages    # public pages only
pnpm sources repos    # local repos only (SOURCES_ROOT=.. by default)
```

- **Pages**: title, description, headings and the first 8,000 characters of visible text, dated. Phone numbers are replaced with `[téléphone]` before writing. Pages rendered by JavaScript come back almost empty (Digitale Deluxe, Pocket): use a capture instead.
- **Repos**: first and last commit, commit count, number of authors, lines of source and test code, test files and test cases. Aggregates only: no names, no file contents.

Run it before rewriting a project, and commit the page snapshot with the copy that relies on it, so the diff shows what changed on the page since the last time.

## Captures: `pnpm capture`

```bash
pnpm capture --list                          # what would be taken
pnpm capture                                 # every capture, into public/images/projects
pnpm capture ecm-france-telephone            # one, by id
pnpm capture --out /tmp/shots                # somewhere else, to compare first
POCKET_DEMO_COOKIE='…' pnpm capture pocket-accueil
```

The script starts the system Chrome headless (set `CHROME_PATH` elsewhere) and drives it over the DevTools protocol; there is no browser dependency to install.

- **Desktop**: 1280 × 800 at 1.25, saved as 1600 × 1000. **Phone**: 390 × 844 at 2, saved as 780 × 1688.
- Light colour scheme and reduced motion, French first.
- Consent banners are refused (« Tout refuser », « Continuer sans accepter », « Non »…), never accepted. Other notices are closed by the exact button labels in `dismiss`.
- The page is scrolled once so lazy images load, then shot from the top.
- JPEG, sRGB, quality 82. `next/image` makes AVIF and WebP from it.

After a capture, look at it. Then check the `alt` and `caption` of the image block still describe it: a home page changes with the seasons (the iCarsoft one says « Noël » in December).

### Adding a capture

1. Add an entry to `content/captures.ts`: `id` is `<slug>-<what>`, `shows` says what the picture has to prove.
2. `pnpm capture <id>`, look at the file.
3. Add an `image` block to the case study, with `width` and `height` from `captures.log.json`, an alt text per language and a dated caption.

### Shots handed over from another repo

When the live app holds private data (Pocket holds real budgets), the shots are made in the project's own repo, on its demo data, and handed over:

- the images go to `public/images/projects/`, the evidence to `docs/sources/handoff/<project>/` (manifest with alt text and captions, the fact check, the script that made them);
- the entry in `content/captures.ts` has `handoff: { from, how }` instead of a `url`, and `pnpm capture` skips it;
- its line in `content/captures.log.json` is written by hand, with the size and date from the manifest.

`docs/sources/handoff/` is kept out of this repo's typecheck and lint: the scripts there belong to the other project.

Pocket's are from its example world (`pnpm db:seed`), clock pinned to 10 December 2026, no real account. The phone shots are the web app at phone size, not the Android app: the captions say so.

### Pages behind a sign-in

Only from a demo account, never from real data. Sign in to the demo account in a browser, copy the request's `Cookie` header, and pass it in the environment variable named by `cookieEnv`. It is never written to disk.
