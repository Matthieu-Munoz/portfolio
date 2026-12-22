import type { CaseStudy } from "../types";
import { icarsoftFrance } from "./icarsoft-france.ts";
import {
  aphantasiaClub,
  digitaleDeluxe,
  ecmFrance,
  leDeMasque,
  pocket,
} from "./others.ts";

export const caseStudies: readonly CaseStudy[] = [
  icarsoftFrance,
  aphantasiaClub,
  pocket,
  leDeMasque,
  ecmFrance,
  digitaleDeluxe,
];

export const caseStudyBySlug = (slug: string) =>
  caseStudies.find((c) => c.slug === slug);
