import { projects } from "./projects.ts";
import { routes } from "./routes.ts";
import type { Locale } from "./types.ts";

export type Page = "home" | "cv" | "legal" | { project: string };

/**
 * Every public page. The sitemap, the English 404 (`proxy.ts`) and the
 * accessibility test read this list: an English page missing from it answers
 * 404.
 */
export const pages: Page[] = [
  "home",
  "cv",
  ...projects.map((p) => ({ project: p.slug })),
  "legal",
];

export function pagePath(locale: Locale, page: Page) {
  const r = routes(locale);
  return typeof page === "string" ? r[page] : r.project(page.project);
}
