import type { Metadata } from "next";
import { pageMetadata } from "@/app/_lib/meta";
import { cv, pick } from "@/content";
import { CvPage } from "@/tuiles/templates/CvPage";

export const metadata: Metadata = pageMetadata("fr", "cv", {
  title: pick(cv.title, "fr"),
  description: pick(cv.summary, "fr"),
});

export default function Page() {
  return <CvPage locale="fr" />;
}
