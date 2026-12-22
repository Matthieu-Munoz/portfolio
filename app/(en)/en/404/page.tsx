import type { Metadata } from "next";
import { asTitle } from "@/app/_lib/meta";
import { pick, site } from "@/content";
import { NotFoundPage } from "@/tuiles/templates/NotFoundPage";

export const metadata: Metadata = {
  title: asTitle(pick(site.notFound.title, "en")),
  robots: { index: false },
};

/** The English 404, built ahead. `proxy.ts` answers with it, and with the status. */
export default function Page() {
  return <NotFoundPage locale="en" />;
}
