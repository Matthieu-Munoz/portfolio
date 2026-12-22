import type { Locale } from "./types.ts";

/**
 * Every internal URL, per language. French at the root, English under /en.
 * `base` prefixes everything, for a copy of the pages mounted under
 * another path. The site passes nothing.
 */
export function routes(locale: Locale, base = "") {
  const fr = locale === "fr";
  const root = `${base}${fr ? "" : "/en"}`;
  const home = root || "/";
  const ids = {
    projects: fr ? "projets" : "projects",
    method: fr ? "methode" : "method",
    journey: fr ? "parcours" : "career",
    about: fr ? "en-bref" : "in-short",
    contact: "contact",
  } as const;
  return {
    home,
    ids,
    section: (id: keyof typeof ids) => `${root}/#${ids[id]}`,
    project: (slug: string) => `${root}/${fr ? "projets" : "projects"}/${slug}`,
    cv: `${root}/cv`,
    /** Printed from the CV page by `pnpm cv:pdf`. A file: never under `base`. */
    cvPdf: `/files/matthieu-munoz-cv-${locale}.pdf`,
    legal: `${root}/${fr ? "mentions-legales" : "legal"}`,
    /** Same page in the other language. Pass the path segments after the locale root. */
    other: (path: "home" | "cv" | "legal" | { project: string }) => {
      const r = routes(fr ? "en" : "fr", base);
      if (path === "home") return r.home;
      if (path === "cv") return r.cv;
      if (path === "legal") return r.legal;
      return r.project(path.project);
    },
  };
}

export type Routes = ReturnType<typeof routes>;
