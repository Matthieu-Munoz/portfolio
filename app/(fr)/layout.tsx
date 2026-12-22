import type { ReactNode } from "react";
import { rootMetadata, viewport } from "@/app/_lib/meta";
import { TuilesDocument } from "@/tuiles/patterns/Document";

export const metadata = rootMetadata("fr");
export { viewport };

/** Root layout of the French site: <html lang="fr">. */
export default function Layout({ children }: { children: ReactNode }) {
  return <TuilesDocument locale="fr">{children}</TuilesDocument>;
}
