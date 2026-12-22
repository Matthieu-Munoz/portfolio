import type { Metadata } from "next";
import { asTitle } from "@/app/_lib/meta";
import { pick, site } from "@/content";
import { NotFoundPage } from "@/tuiles/templates/NotFoundPage";

export const metadata: Metadata = {
  title: asTitle(pick(site.notFound.title, "en")),
};

export default function NotFound() {
  return <NotFoundPage locale="en" />;
}
