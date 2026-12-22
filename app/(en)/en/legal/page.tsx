import type { Metadata } from "next";
import { pageMetadata } from "@/app/_lib/meta";
import { legal, pick } from "@/content";
import { LegalPage } from "@/tuiles/templates/LegalPage";

export const metadata: Metadata = pageMetadata("en", "legal", {
  title: pick(legal.title, "en"),
});

export default function Page() {
  return <LegalPage locale="en" />;
}
