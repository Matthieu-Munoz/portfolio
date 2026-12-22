# 09. Performance and SEO

## Budgets

Measured on the production build, home page and one case study, mobile profile (Lighthouse or WebPageTest, Moto G Power, 4G).

| Metric                    | Budget                        | Why it holds                                                                                                                    |
| ------------------------- | ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| LCP                       | < 1.8 s                       | The LCP element is the title (system font fallback, then Rubik with metric-matched fallback), server rendered                   |
| CLS                       | < 0.02                        | Roofs have a fixed box and titles a size computed on the server; images have width and height; font fallback is metric-adjusted |
| INP                       | < 100 ms                      | Client JS is the theme switch, the menu auto-close, the copy button, the drawing's Tab stop and the 404 tile                    |
| HTML, home                | < 120 kB gzip                 | Roof base glaze is one SVG pattern; only motif tiles are paths                                                                  |
| Client JS added by Tuiles | < 5 kB gzip                   | A few tiny client components                                                                                                    |
| Fonts                     | 1 variable file, Latin subset | `next/font` self-hosts and preloads Rubik                                                                                       |

Rules:

- Every page is static (`generateStaticParams`, `dynamicParams = false`). No request-time data.
- Roofs are server rendered SVG, never a canvas, never a bitmap on the site.
- Images through `next/image` with `sizes` matching the place (see `Shot.tsx`). The first screenshot of a case study is below the fold: no `preload`.
- No analytics, no third-party scripts, no cookies. Nothing to consent to.

## Metadata

Each route exports `metadata` or `generateMetadata`:

| Page       | `<title>`                                                     | Description               |
| ---------- | ------------------------------------------------------------- | ------------------------- |
| Home FR    | `site.seo.title.fr`: Matthieu Munoz, lead développeur à Dijon | `site.seo.description.fr` |
| Home EN    | `site.seo.title.en`: Matthieu Munoz, lead developer in Dijon  | `site.seo.description.en` |
| Case study | `<name>, Matthieu Munoz`                                      | the project `summary`     |
| CV         | CV, Matthieu Munoz                                            | short                     |
| Legal      | Mentions légales, Matthieu Munoz                              | short                     |

Titles use a comma, not a pipe or dash, and come from `content/`. The root layout's `title.template` adds `, Matthieu Munoz`; `asTitle()` drops a heading's final full stop (« Une tuile manque. » → « Une tuile manque, Matthieu Munoz »). All of it is in `app/_lib/meta.ts`: `rootMetadata(locale)`, `pageMetadata(locale, page, …)`, `personJsonLd(locale)`.

- `metadataBase` from `NEXT_PUBLIC_SITE_URL` (default `https://matthieu-mnz.fr`).
- `alternates.canonical` on every page; `alternates.languages` with `fr`, `en` and `x-default` (the French URL).
- `openGraph`: `type: "website"` (home) or `"article"` (case study), `locale` `fr_FR` / `en_GB`, `siteName`.
- `robots`: index everything public; the styleguide stays `noindex` and is removed from the sitemap.

## Security headers

In `next.config.ts`, on every response: a Content-Security-Policy that only allows the site itself, HSTS for one year, no framing, no camera, microphone or location. A third-party script, font, image or embed is blocked until it is added to `csp`. The policy keeps `'unsafe-inline'` because static pages cannot carry nonces. PDFs under `/files/` are left out of it. `www` redirects to the bare domain.

## Share images

`tuiles/og.tsx` exports `shareImage({ seed, shape, glazes, title, pitch, subtitle })` and `shareSize` (1200 × 630). It is set like the page: the title on its line with its tile, the project's own roof standing beside it, one line below, in Chaux colours. `pitch` adds what it is about, in black, above that line: the home page and the CV use `site.seo.share`, a project its own `share`.

```tsx
// app/(fr)/projets/[slug]/opengraph-image.tsx
import { projectBySlug, projects, pick } from "@/content";
import { shareImage, shareSize } from "@/tuiles/og";

export const size = shareSize;
export const contentType = "image/png";
export const generateStaticParams = () =>
  projects.map((p) => ({ slug: p.slug }));

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const p = projectBySlug((await params).slug)!;
  return shareImage({
    seed: p.name,
    shape: p.roof.shape,
    glazes: p.roof.glazes,
    title: p.name,
    pitch: pick(p.share, "fr"),
    subtitle: `${pick(p.role, "fr")}, ${pick(p.years, "fr")}`,
  });
}
```

Rubik is fetched from Google Fonts at build time, subset to the drawn text. Offline builds fall back to the default font rather than fail. To make builds fully offline, commit `Rubik-Regular.ttf` and `Rubik-Black.ttf` under `tuiles/fonts/` and read them with `fs` instead.

## Structured data

Home page: one JSON-LD `Person` (name, jobTitle, worksFor ALP Distribution, address Dijon, url, sameAs GitHub and LinkedIn; email only when public). Case studies: none needed. Rendered with a `<script type="application/ld+json">` in `app/(fr)/page.tsx` and `app/(en)/en/page.tsx`, built by `personJsonLd`.

## Sitemap and robots

`app/sitemap.ts` lists home, CV, legal and every case study in both languages, with `alternates.languages`. `app/robots.ts` allows everything, `/styleguide` included: a crawler has to read that page to see its `noindex`.
