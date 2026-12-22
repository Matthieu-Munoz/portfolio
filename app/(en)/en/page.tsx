import type { Metadata } from "next";
import { pageMetadata, personJsonLd } from "@/app/_lib/meta";
import { HomePage } from "@/tuiles/templates/HomePage";

export const metadata: Metadata = pageMetadata("en", "home", {});

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: static JSON-LD built from content
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd("en")).replace(/</g, "\\u003c"),
        }}
      />
      <HomePage locale="en" />
    </>
  );
}
