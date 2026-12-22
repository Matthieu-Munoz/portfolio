import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { splitTitle, titleWidth } from "./title-lines.ts";

describe("titleWidth", () => {
  it("stays within 3 % of Rubik 900 as measured in the font", () => {
    // Measured with fontTools on Rubik at wght 900, tracking -0.045em.
    const measured: [string, number][] = [
      ["Matthieu", 4.48],
      ["Aphantasia", 5.63],
      ["iCarsoft", 4.08],
      ["Pocket", 3.48],
      ["Masqué", 3.75],
      ["Digitale", 3.78],
      ["Une tuile", 4.29],
      ["Mentions légales", 8.13],
    ];
    for (const [word, em] of measured)
      assert.ok(
        Math.abs(titleWidth(word) - em) / em < 0.03,
        `${word}: ${titleWidth(word).toFixed(2)} em, measured ${em}`,
      );
  });
});

describe("splitTitle", () => {
  it("cuts where the longer line is shortest", () => {
    assert.deepEqual(splitTitle("Matthieu Munoz"), ["Matthieu", "Munoz"]);
    assert.deepEqual(splitTitle("Le Dé Masqué"), ["Le Dé", "Masqué"]);
    assert.deepEqual(splitTitle("Une tuile manque."), ["Une tuile", "manque."]);
  });
  it("leaves one word whole", () => {
    assert.deepEqual(splitTitle("Pocket"), ["Pocket"]);
  });
});
