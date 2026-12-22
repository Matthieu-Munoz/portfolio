# 08. Content

All words live in `content/`, in French and English. Components never hold copy. Facts come from the sources listed in `content/sources.ts` (the CV, the biography spec, Matthieu's own answers, the public pages, the project repos); anything not found there is unknown. How to gather and refresh them: [docs/sources/README.md](../sources/README.md).

## Voice

Matthieu talks to you, in the first person, the way he would explain a project over a coffee: natural, warm, almost spoken. The model is the Aphantasia Club home page, which he wrote: « Il est usé jusqu’à la corde, et pourtant il marche encore. » Calm and friendly first; precise because the facts are, not because the sentences are clipped.

- **The reader is a client or a recruiter who has never heard of him.** In a few seconds they need: what he does, the proof, whether he is available. The hero and « En bref » answer that and nothing else. Lead with iCarsoft France, the strongest proof. Freelance work is offered alongside the job at ALP.
- **Results and responsibility before lessons.** « J’ai mené », « j’ai proposé », « j’ai construit », not « j’ai appris ». Claim only what the site shows.
- **The same fact, the same words.** A role, a status or a date reads the same on the home page, the case study, the career and the CV. An unfinished tool says « en développement » everywhere.
- **What was done, then how.** A project page says what he built and what it shows about his work. Each project carries one aspect: iCarsoft the business apps around a store, Aphantasia Club building for a sensitive subject, Pocket product thinking and craft, Le Dé Masqué tools for volunteers, ECM front-end from an art director’s mock-ups.
- **No user counts, no vanity numbers.** Members, traffic, commits, test counts: out. A number stays only when it describes the work itself (53 questions, five seconds).
- **No punchline formula.** Do not end paragraphs on a wink. Warmth comes from the way things are told, not from a closing joke. A light line is fine when it is true and comes naturally; one or two on the whole site is plenty.
- **Aphantasia, in its place.** Always defined on first use (« l’absence d’images mentales »). It has its project page, which carries the invitation for talks, and two sentences in « Montrer tôt ». Not in the hero, the SEO text, the contact band or the CV summary.
- **Agents, said plainly.** Current work only, with Pocket’s public code as the example. He writes the spec and the architecture, sets the tests, agents write a large part of the code (most of it in Pocket), he checks the result before it ships. Said in « Comment je travaille » and on Pocket’s page, in the same terms: never « j’ai écrit » about Pocket’s code. No Rust on the site.
- **Honest about who did what.** Say « avec notre designer », « avec Chärlie Langlais », « avec le directeur artistique », « écrit à plusieurs mains » when it is true. Say « en cours » when something is not finished.
- **The person is allowed in, lightly.** Dijon, board games, dogs, liking English. Only what helps a reader who is deciding whether to write.
- **No selling.** Banned: passionné, expert, full-stack or full-spectrum as a boast, solutions innovantes, sur mesure as a boast, de A à Z, n’hésitez pas, « transformer », « booster », superlatives, exclamation marks, emoji, anything that leans on AI as a selling point.
- **Privacy.** What belongs to an employer or an association stays private, without a block saying so on every page. No client names from the agency years.

English copy carries the same facts in the same tone, rewritten to sound natural in English, not translated word for word.

## French typography

`pick()` applies it when a French string is read, so content files use plain spaces:

| Rule                                                    | Example                    | Done by                                                         |
| ------------------------------------------------------- | -------------------------- | --------------------------------------------------------------- |
| Thin no-break space before `; : ! ?` and `»`, after `«` | « Écrire »                 | `frenchSpacing`                                                 |
| No-break space between a number and `%`, `h`, `€`       | −97 %                      | `frenchSpacing`                                                 |
| Thin no-break space as thousands separator              | 3 435                      | `frenchSpacing`                                                 |
| Ranges with an en dash, no spaces, never split          | 2023–2025                  | write it so; `bindRanges` keeps it on one line (both languages) |
| Open ranges with spaces                                 | Avril 2025 – aujourd’hui   | write it so                                                     |
| Typographic apostrophe                                  | j’ai, d’iCarsoft           | write it so (’ U+2019)                                          |
| Real minus sign                                         | −97 %                      | write it so (U+2212)                                            |
| Capitals keep accents                                   | À confirmer, État          | write it so                                                     |
| Sentence case headings                                  | Les décisions qui comptent | write it so                                                     |

Meta lines join with commas, never middle dots: « Lead développeur, depuis 2025 ».

## The content model

Defined in `content/types.ts`.

- `L<T>`: `{ fr, en }`. Every visible string.
- `Project`: `slug`, `name` (also the roof seed), `kind`, `org?`, `role`, `years`, `summary` (one or two sentences), `share` (what it is, on its share image: 85 characters at most), `url` (null when no public site), `visit` (the outside link on its card), `coverNote?` (under the card's screenshot, when it needs a word: made-up data, something he did not build), `stack`, `roof` (its house on the skyline: `shape`, `width` as a share of the row, `height` in px, 340 at most, `glazes`: base and two motif glazes, the closest to its own colours), `order`.
- `CaseStudy`: `slug`, `lead`, `facts` (term/detail, detail null → « à compléter »), `blocks`, `next` (slug).
- `Block`: `text`, `list`, `figure` (value, caption, `source`, an id from `content/sources.ts`, and `sourceLabel`, the same source in words for the reader), `tools`, `image` (src under `/images/projects/`, width, height, alt, caption).
- `TimelineEntry`: `period`, `title`, `org`, `place?`, `text?`, `glaze` (vert web work, noir workshop, ocre training, lie associations), `bar` (its place on the career drawing: `lane`, `label`, `from` and `to` in years with decimals, `to: null` when it still goes on, `measure?`, `selfTaughtUntil?`, `above?`).
- `Source`: `id`, `kind` (statement, document, page, repo), `title`, `trust` (what it is trusted for), `url?`, `path?`. In `content/sources.ts`.
- `Capture`: `id` (`<slug>-<what>`, also the file name), `url`, `device`, `shows`, `dismiss?`, `hide?`, `settle?`, `cookieEnv?`. In `content/captures.ts`.

**Two weights.** In titles, leads, facts and figure captions, `**` around a few words sets them in black, the rest in regular weight: `Comment **je travaille**`. Mark the words that carry the sentence, once per text, separately in each language. A test checks that the marks are paired.

`content/site.ts` holds site-wide copy: name, seed, url, email, links, role, SEO texts, nav, hero, section titles and intros, the three habits of « Comment je travaille », the four facts of « En bref », contact band, case study labels, footer, 404, interface labels.

## The pending workflow

1. A fact you do not have is `null`.
2. It renders as a dashed « à compléter » on the page, so nobody mistakes a gap for a fact.
3. `pnpm content:check` lists every gap. `pnpm content:check --strict` exits 1 if any remain; it runs in `pnpm verify`, so the site never ships with a gap.
4. Fill the fact in `content/`, the placeholder disappears.

A fact you cannot source is dropped, not guessed: a missing team row is better than an invented one. Some nulls are facts in themselves and are not gaps:

- `Project.url: null`: the project has no public site (none today).

Today there is no gap. `site.email` is the public address from the CV. Screenshots are taken by `pnpm capture` (1600 × 1000 desktop, 780 × 1688 phone, cookie banners refused) and logged in `content/captures.log.json`; `pnpm test` checks every image block against that log. Pocket's shots were made in its own repo on demo data and handed over (`docs/sources/handoff/pocket/`), because its live app holds real budgets. Le Dé Masqué's is the membership app on its own fictional dataset (`docs/sources/handoff/le-de-masque/`).

## Facts that would make it better

None of these is needed to ship. Ask Matthieu, add his answer to `content/sources.ts` as a dated statement, then write it in.

1. **The workshop.** One piece he drew at the Ateliers Saint-Jacques that he can name, and whether a photo can be shown.
2. **Pocket on Android.** The phone shots are the web app at phone size; a real Android capture (the Pocket repo has `scripts/finish/android-shots.mjs`) would show the Android app.
3. **ECM.** What was hard, and what changed for the school, would give that page a shape of its own.
4. **iCarsoft France.** The page gives the store's load time. Hours saved for the team by one of the apps would say more about the apps themselves; ALP has to agree.

## CV and legal notice

- `content/cv.ts`: headline, summary, experience and commitments (period, title, organisation, place, bullets), skills groups, education, languages. Facts come from the CV; no phone number and no postal address on the CV.
- `content/legal.ts`: the legal notice sections. Paragraphs use `[text](url)` for links and `{email}` for the contact address. Change `updated` when a section changes. The postal address and phone number are not in the repo: see `app/_lib/legal-contact.ts`.

## Images

- JPEG or PNG in `public/images/projects/<slug>-<what>.jpg`, 1600 px wide, sRGB. `next/image` makes AVIF/WebP and sizes.
- Give real `width` and `height` in the block, so the layout does not jump.
- Alt text says what the screenshot shows that matters to the story, in one sentence, per language.
- No mockup frames, no browser chrome, no tilted perspective. The screenshot as it is.

## Adding a project

1. Add it to `content/projects.ts` (choose `order` and its `roof`: a shape its neighbours do not have, widths that still add up to a full row, the `glazes` closest to its colours).
2. Look at its roof: `/styleguide#toits` lists every project.
3. `pnpm sources` to snapshot its public page and measure its repo; add any new source to `content/sources.ts`.
4. Add its screenshots to `content/captures.ts`, then `pnpm capture <id>` and look at each file.
5. Add the case study to `content/case-studies/`, export it from `index.ts`, point another study's `next` to it.
6. `pnpm test` (content tests check slugs, `next` links, roofs, paired `**`, career bars, figure sources, and that every image exists and matches its capture).
