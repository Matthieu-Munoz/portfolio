import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { TuilesDocument } from "@/tuiles/patterns/Document";

/*
 * Root layout of the styleguide (/styleguide, noindex, disallowed in
 * robots.txt). The site itself lives in app/(fr) and app/(en).
 */

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://matthieu-mnz.fr",
  ),
  title: { default: "Tuiles", template: "%s, Tuiles" },
  description: "Le système de design Tuiles du portfolio de Matthieu Munoz.",
  robots: { index: false, follow: false },
  icons: { icon: [{ url: "/tuiles/mark.svg", type: "image/svg+xml" }] },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#0E2219" },
  ],
};

export default function TuilesLayout({ children }: { children: ReactNode }) {
  return <TuilesDocument locale="fr">{children}</TuilesDocument>;
}
