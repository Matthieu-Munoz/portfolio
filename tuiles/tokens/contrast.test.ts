import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { BANNED, checkPairs, contrast, resolve } from "./contrast.ts";

describe("contrast", () => {
  it("matches WCAG reference values", () => {
    assert.equal(Math.round(contrast("#000000", "#FFFFFF") * 10) / 10, 21);
    assert.equal(Math.round(contrast("#777777", "#FFFFFF") * 100) / 100, 4.48);
  });

  for (const theme of ["chaux", "nuit"] as const) {
    it(`passes every approved pair in ${theme}`, () => {
      const failures = checkPairs(theme)
        .filter((p) => !p.ok)
        .map(
          (p) =>
            `${p.use}: ${p.fg} on ${p.bg} = ${p.ratio.toFixed(2)} < ${p.min}`,
        );
      assert.deepEqual(failures, []);
    });
  }

  it("keeps banned pairs banned", () => {
    for (const b of BANNED)
      assert.ok(contrast(b.fg, resolve("chaux", b.bg)) < 3, b.why);
  });
});
