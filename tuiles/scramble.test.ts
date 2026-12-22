import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { scramble, unscramble } from "./scramble.ts";

describe("scramble", () => {
  const value = "1 allée de l’Été, 21000 Dijon";

  it("gives the value back, accents included", () => {
    assert.equal(unscramble(scramble(value)), value);
  });

  it("leaves nothing readable, even once base64 is decoded", () => {
    const code = scramble(value);
    for (const text of [code, atob(code)])
      for (const word of ["21000", "Dijon", "all"])
        assert.ok(!text.includes(word), word);
  });
});
