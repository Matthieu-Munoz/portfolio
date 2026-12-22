import type { MetadataRoute } from "next";
import { type Locale, projects, routes } from "@/content";
import { siteUrl } from "./_lib/meta";

type Page = "home" | "cv" | "legal" | { project: string };

/** Every public page, in both languages, with its alternate. */
export default function sitemap(): MetadataRoute.Sitemap {
  const url = (locale: Locale, page: Page) => {
    const r = routes(locale);
    const path =
      page === "home"
        ? r.home
        : page === "cv"
          ? r.cv
          : page === "legal"
            ? r.legal
            : r.project(page.project);
    return `${siteUrl}${path === "/" ? "" : path}`;
  };
  const pages: { page: Page; priority: number }[] = [
    { page: "home", priority: 1 },
    { page: "cv", priority: 0.8 },
    ...projects.map((p) => ({ page: { project: p.slug }, priority: 0.7 })),
    { page: "legal", priority: 0.2 },
  ];
  return pages.flatMap(({ page, priority }) =>
    (["fr", "en"] as const).map((locale) => ({
      url: url(locale, page),
      changeFrequency: "monthly" as const,
      priority,
      alternates: {
        languages: { fr: url("fr", page), en: url("en", page) },
      },
    })),
  );
}
