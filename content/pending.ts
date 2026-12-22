/**
 * Lists every fact still to write: a missing email or null fact details. A project without a public site
 * (`url: null`) or a registry row without a recorded tool (`tech: null`) is a
 * known fact, not a gap.
 *   pnpm content:check            prints the list, exits 0
 *   pnpm content:check --strict   exits 1 if anything is pending (use before launch)
 */
import { caseStudies } from "./case-studies/index.ts";
import { site } from "./site.ts";

export interface PendingItem {
  where: string;
  what: string;
}

export function findPending(): PendingItem[] {
  const out: PendingItem[] = [];
  if (site.email === null)
    out.push({
      where: "content/site.ts",
      what: "site.email: public contact address",
    });
  for (const c of caseStudies) {
    for (const f of c.facts) {
      if (f.detail === null)
        out.push({ where: `case study ${c.slug} › facts`, what: f.term.fr });
    }
  }
  return out;
}

if (import.meta.main) {
  const items = findPending();
  for (const item of items) console.log(`- ${item.where}: ${item.what}`);
  console.log(`\n${items.length} fact(s) still to write.`);
  if (process.argv.includes("--strict") && items.length) process.exit(1);
}
