import type { Metadata, Viewport } from "next";
import { type Locale, pick, routes, site } from "@/content";

/**
 * Metadata shared by the French and English root layouts, and per-page
 * helpers. Titles use a comma, never a pipe: "CV, Matthieu Munoz".
 * Docs: docs/tuiles/09-performance-seo.md.
 */

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || site.url;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#0E2219" },
  ],
};

const OG_LOCALE: Record<Locale, string> = { fr: "fr_FR", en: "en_GB" };

/** A heading used as a title: "Une tuile manque." → "Une tuile manque". */
export const asTitle = (text: string) => text.replace(/[.!?…]+$/, "");

/** Root layout metadata for one language. */
export function rootMetadata(locale: Locale): Metadata {
  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: pick(site.seo.title, locale),
      template: `%s, ${site.name}`,
    },
    description: pick(site.seo.description, locale),
    applicationName: site.name,
    authors: [{ name: site.name, url: siteUrl }],
    creator: site.name,
    manifest: "/manifest.json",
    icons: {
      icon: [
        { url: "/tuiles/mark.svg", type: "image/svg+xml" },
        { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      ],
      apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
    },
    openGraph: {
      siteName: site.name,
      locale: OG_LOCALE[locale],
      alternateLocale: OG_LOCALE[locale === "fr" ? "en" : "fr"],
      type: "website",
    },
    twitter: { card: "summary_large_image" },
    robots: { index: true, follow: true },
  };
}

type Page = "home" | "cv" | "legal" | { project: string };

/** Canonical URL and language alternates for one page. */
export function alternates(locale: Locale, page: Page) {
  const path = (l: Locale) => {
    const r = routes(l);
    if (page === "home") return r.home;
    if (page === "cv") return r.cv;
    if (page === "legal") return r.legal;
    return r.project(page.project);
  };
  return {
    canonical: path(locale),
    languages: { fr: path("fr"), en: path("en"), "x-default": path("fr") },
  } satisfies Metadata["alternates"];
}

/** Everything a page sets: title, description, canonical, Open Graph. */
export function pageMetadata(
  locale: Locale,
  page: Page,
  {
    title,
    description,
    type = "website",
  }: { title?: string; description?: string; type?: "website" | "article" },
): Metadata {
  const alt = alternates(locale, page);
  return {
    ...(title ? { title } : {}),
    ...(description ? { description } : {}),
    alternates: alt,
    openGraph: {
      type,
      url: alt.canonical,
      siteName: site.name,
      locale: OG_LOCALE[locale],
      ...(title ? { title: `${title}, ${site.name}` } : {}),
      ...(description ? { description } : {}),
    },
  };
}

/** JSON-LD for the home page. */
export function personJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: pick(site.role, locale),
    url: siteUrl,
    ...(site.email ? { email: `mailto:${site.email}` } : {}),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Dijon",
      addressCountry: "FR",
    },
    worksFor: { "@type": "Organization", name: "ALP Distribution" },
    sameAs: [site.links.github, site.links.linkedin],
  };
}
