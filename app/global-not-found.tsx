import type { Metadata } from "next";
import { pick, site } from "@/content";
import { TuilesDocument } from "@/tuiles/patterns/Document";
import { NotFoundPage } from "@/tuiles/templates/NotFoundPage";
import { asTitle } from "./_lib/meta";

/*
 * 404 for URLs that match no route. The site has one root layout per
 * language, so Next needs this file (experimental.globalNotFound). It skips
 * every layout: TuilesDocument brings styles, font and theme script.
 * Unknown /en/… URLs get the English 404 through app/(en)/en/[...rest].
 */
export const metadata: Metadata = {
  title: `${asTitle(pick(site.notFound.title, "fr"))}, ${site.name}`,
};

export default function GlobalNotFound() {
  return (
    <TuilesDocument locale="fr">
      <NotFoundPage locale="fr" />
    </TuilesDocument>
  );
}
