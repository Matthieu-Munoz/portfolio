import type { Metadata } from "next";
import { legalContact } from "@/app/_lib/legal-contact";
import { pageMetadata } from "@/app/_lib/meta";
import { legal, pick } from "@/content";
import { LegalPage } from "@/tuiles/templates/LegalPage";

export const metadata: Metadata = pageMetadata("fr", "legal", {
  title: pick(legal.title, "fr"),
});

export default function Page() {
  return <LegalPage locale="fr" contact={legalContact()} />;
}
