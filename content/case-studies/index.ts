import type { Block, CaseStudy } from "../types";
import { icarsoftFrance } from "./icarsoft-france.ts";
import { aphantasiaClub, ecmFrance, leDeMasque, pocket } from "./others.ts";

export const caseStudies: readonly CaseStudy[] = [
  icarsoftFrance,
  aphantasiaClub,
  pocket,
  leDeMasque,
  ecmFrance,
];

export const caseStudyBySlug = (slug: string) =>
  caseStudies.find((c) => c.slug === slug);

/** The first wide screenshot of a case study, also shown on the project's card. */
export const coverOf = (slug: string) =>
  caseStudyBySlug(slug)?.blocks.find(
    (b): b is Extract<Block, { type: "image" }> =>
      b.type === "image" && b.width > b.height,
  );
