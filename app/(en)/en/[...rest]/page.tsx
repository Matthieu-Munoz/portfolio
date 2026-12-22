import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { asTitle } from "@/app/_lib/meta";
import { pick, site } from "@/content";

export const metadata: Metadata = {
  title: asTitle(pick(site.notFound.title, "en")),
  robots: { index: false },
};

/** Any unknown /en/… URL: the English 404 from app/(en)/not-found.tsx. */
export default function Page() {
  notFound();
}
