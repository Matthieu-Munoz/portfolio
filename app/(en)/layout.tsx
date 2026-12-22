import type { ReactNode } from "react";
import { rootMetadata, viewport } from "@/app/_lib/meta";
import { TuilesDocument } from "@/tuiles/patterns/Document";

export const metadata = rootMetadata("en");
export { viewport };

/** Root layout of the English site: <html lang="en">. */
export default function Layout({ children }: { children: ReactNode }) {
  return <TuilesDocument locale="en">{children}</TuilesDocument>;
}
