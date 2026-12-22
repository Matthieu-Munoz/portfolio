/**
 * Portfolio content. Import from "@/content", never from the files inside.
 * Model: ./types.ts. Rules: docs/tuiles/08-content.md.
 */
export { caseStudies, caseStudyBySlug, coverOf } from "./case-studies/index.ts";
export { type CvEntry, type CvSchool, cv } from "./cv.ts";
export { type LegalSection, legal } from "./legal.ts";
export { type Page, pagePath, pages } from "./pages.ts";
export { projectBySlug, projects, sortedProjects } from "./projects.ts";
export { type Routes, routes } from "./routes.ts";
export { site } from "./site.ts";
export { timeline } from "./timeline.ts";
export * from "./types.ts";
export {
  bindRanges,
  bindShortHyphens,
  frenchSpacing,
  pick,
} from "./typography.ts";
