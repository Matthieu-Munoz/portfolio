import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { caseStudies } from "../../content/index.ts";
import { caseSections } from "./case-sections.ts";

const kinds = (slug: string) =>
  caseSections(caseStudies.find((c) => c.slug === slug)?.blocks ?? []).map(
    (s) => s.kind,
  );

describe("caseSections", () => {
  it("puts phone screenshots beside the list they surround", () => {
    assert.deepEqual(kinds("pocket"), [
      "wide",
      "words",
      "list",
      "figure",
      "words",
      "words",
    ]);
    const list = caseSections(
      caseStudies.find((c) => c.slug === "pocket")?.blocks ?? [],
    ).find((s) => s.kind === "list");
    assert.equal(list?.phones.length, 2);
    assert.ok(list?.list);
  });

  it("loses no block of any case study", () => {
    for (const c of caseStudies) {
      const count = caseSections(c.blocks).reduce((n, s) => {
        if (s.kind === "list") return n + s.phones.length + (s.list ? 1 : 0);
        if (s.kind === "words") return n + 1 + (s.tools ? 1 : 0);
        return n + 1;
      }, 0);
      assert.equal(count, c.blocks.length, c.slug);
    }
  });
});
