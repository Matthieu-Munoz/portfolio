import type { MetadataRoute } from "next";
import { type Locale, type Page, pagePath, pages } from "@/content";
import { siteUrl } from "./_lib/meta";

const priority = (page: Page) =>
  typeof page === "object" ? 0.7 : { home: 1, cv: 0.8, legal: 0.2 }[page];

/** Every public page, in both languages, with its alternate. */
export default function sitemap(): MetadataRoute.Sitemap {
  const url = (locale: Locale, page: Page) => {
    const path = pagePath(locale, page);
    return `${siteUrl}${path === "/" ? "" : path}`;
  };
  return pages.flatMap((page) =>
    (["fr", "en"] as const).map((locale) => ({
      url: url(locale, page),
      changeFrequency: "monthly" as const,
      priority: priority(page),
      alternates: {
        languages: { fr: url("fr", page), en: url("en", page) },
      },
    })),
  );
}
