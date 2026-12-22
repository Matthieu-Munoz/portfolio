import type { Metadata } from "next";
import { pageMetadata } from "@/app/_lib/meta";
import { cv, pick } from "@/content";
import { CvPage } from "@/tuiles/templates/CvPage";

export const metadata: Metadata = pageMetadata("en", "cv", {
  title: pick(cv.title, "en"),
  description: pick(cv.summary, "en"),
});

export default function Page() {
  return <CvPage locale="en" />;
}
