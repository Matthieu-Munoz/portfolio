import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  baseCellPath,
  buildRoof,
  GLAZES,
  glazeAt,
  hashSeed,
  MARK_TILES,
  planRoof,
  roofToSvg,
  tilePath,
} from "./roof.ts";

const SEEDS = [
  "Matthieu Munoz",
  "Aphantasia Club",
  "iCarsoft France",
  "Pocket",
  "Le Dé Masqué",
  "ECM France",
  "Digitale Deluxe",
];

describe("hashSeed", () => {
  it("is FNV-1a 32 bit", () => {
    assert.equal(hashSeed(""), 2166136261);
    assert.equal(hashSeed("a"), 0xe40c292c);
  });
  it("reads accented letters as code points", () => {
    assert.notEqual(hashSeed("Le Dé Masqué"), hashSeed("Le De Masque"));
  });
});

describe("planRoof", () => {
  it("is deterministic", () => {
    for (const seed of SEEDS) assert.deepEqual(planRoof(seed), planRoof(seed));
  });
  it("uses three different glazes, with an ochre or green base", () => {
    for (const seed of SEEDS) {
      const p = planRoof(seed);
      assert.ok(
        p.base === "ocre" || p.base === "vert",
        `${seed}: base ${p.base}`,
      );
      assert.equal(new Set([p.base, p.c1, p.c2]).size, 3, seed);
    }
  });
  it("keeps the plans recorded in docs/tuiles/04-roof.md", () => {
    assert.deepEqual(
      [planRoof("Matthieu Munoz").motif, planRoof("Matthieu Munoz").base],
      ["lozenge", "ocre"],
    );
    assert.deepEqual(
      [planRoof("Aphantasia Club").motif, planRoof("Aphantasia Club").base],
      ["chevron", "vert"],
    );
    assert.deepEqual(
      [planRoof("Pocket").motif, planRoof("Pocket").base],
      ["zigzag", "ocre"],
    );
  });
  it("takes picked glazes, and keeps the motif of the seed", () => {
    const own = planRoof("iCarsoft France");
    const picked = planRoof("iCarsoft France", ["lie", "noir", "noir"]);
    assert.deepEqual(picked, { ...own, base: "lie", c1: "noir", c2: "noir" });
    const { counts } = buildRoof("iCarsoft France", {
      width: 340,
      height: 340,
      tile: 16,
      glazes: ["lie", "noir", "noir"],
    });
    assert.ok(counts.lie > counts.noir && counts.noir > 0);
    assert.equal(counts.ocre + counts.vert, 0);
  });
  it("covers every motif and base across many seeds", () => {
    const motifs = new Set<string>();
    const bases = new Set<string>();
    for (let i = 0; i < 300; i++) {
      const p = planRoof(`seed ${i}`);
      motifs.add(p.motif);
      bases.add(p.base);
    }
    assert.equal(motifs.size, 3);
    assert.deepEqual([...bases].sort(), ["ocre", "vert"]);
  });
});

describe("buildRoof", () => {
  const opts = { width: 1200, height: 132, tile: 22 };

  it("is deterministic", () => {
    assert.deepEqual(buildRoof("Pocket", opts), buildRoof("Pocket", opts));
  });

  it("shows the base and both motif glazes, base dominant", () => {
    for (const seed of SEEDS) {
      const { plan, counts } = buildRoof(seed, opts);
      assert.ok(counts[plan.c1] > 0, `${seed}: c1 ${plan.c1} missing`);
      assert.ok(counts[plan.c2] > 0, `${seed}: c2 ${plan.c2} missing`);
      assert.ok(
        counts[plan.base] > counts[plan.c1],
        `${seed}: base not dominant`,
      );
      assert.ok(
        counts[plan.base] > counts[plan.c2],
        `${seed}: base not dominant`,
      );
      const unused = GLAZES.find(
        (g) => ![plan.base, plan.c1, plan.c2].includes(g),
      );
      assert.ok(unused);
      assert.equal(counts[unused], 0);
    }
  });

  it("covers the whole band with overscan", () => {
    const roof = buildRoof("Pocket", opts);
    const total = GLAZES.reduce((n, g) => n + roof.counts[g], 0);
    const r = opts.tile / 2;
    const cols = Math.ceil(opts.width / r) + 1;
    const rows = Math.ceil(opts.height / r) + 1;
    assert.equal(total, Math.ceil(((cols + 2) * (rows + 2)) / 2));
  });

  it("leaves exactly one tile out when missing", () => {
    const full = buildRoof("Matthieu Munoz", { ...opts, missing: false });
    const holed = buildRoof("Matthieu Munoz", { ...opts, missing: true });
    const sum = (r: typeof full) => GLAZES.reduce((n, g) => n + r.counts[g], 0);
    assert.equal(sum(full) - sum(holed), 1);
    assert.ok(holed.hole);
    assert.ok(Math.abs(holed.hole.x - opts.width / 2) <= opts.tile);
    assert.ok(Math.abs(holed.hole.y - opts.height / 2) <= opts.tile);
  });

  it("puts the hole where missingAt says, and remembers its glaze", () => {
    const o = { width: 700, height: 700, tile: 64, missing: true };
    const { hole } = buildRoof("Page introuvable", { ...o, missingAt: 0.62 });
    assert.ok(hole);
    assert.ok(Math.abs(hole.y - 700 * 0.62) <= o.tile / 2);
    const full = buildRoof("Page introuvable", { ...o, missing: false });
    const holed = buildRoof("Page introuvable", { ...o, missingAt: 0.62 });
    assert.equal(full.counts[hole.glaze] - holed.counts[hole.glaze], 1);
    assert.ok(full.paths[hole.glaze].includes(tilePath(hole, o.tile)));
  });

  it("moves the motif with shift", () => {
    const a = buildRoof("Le Dé Masqué", opts);
    const b = buildRoof("Le Dé Masqué", { ...opts, shift: 1 });
    assert.notDeepEqual(a.paths, b.paths);
  });

  it("writes compact, valid path data", () => {
    const { paths } = buildRoof("ECM France", opts);
    for (const g of GLAZES)
      assert.match(paths[g], /^(M-?[\d.]+ -?[\d.]+l[\d. -]+z)*$/);
    assert.ok(!Object.values(paths).join("").includes("NaN"));
  });

  it("rejects nonsense sizes", () => {
    assert.throws(
      () => buildRoof("x", { width: 0, height: 10, tile: 10 }),
      RangeError,
    );
    assert.throws(
      () => buildRoof("x", { width: 10, height: 10, tile: -1 }),
      RangeError,
    );
  });
});

describe("glazeAt", () => {
  it("draws mirror-symmetric chevrons around the middle", () => {
    const plan = { ...planRoof("Aphantasia Club"), motif: "chevron" as const };
    for (let v = 0; v < 10; v++) {
      for (let k = 0; k < 10; k++) {
        assert.equal(
          glazeAt(plan, 50 - k, v, 50),
          glazeAt(plan, 50 + k, v, 50),
        );
      }
    }
  });
});

describe("roofToSvg and the mark", () => {
  it("renders a standalone SVG with fixed colours", () => {
    const svg = roofToSvg(
      buildRoof("Pocket", { width: 120, height: 48, tile: 16 }),
      {
        ocre: "#D9A21B",
        vert: "#1F5A3D",
        lie: "#7A1F2E",
        noir: "#1A1410",
      },
    );
    assert.match(
      svg,
      /^<svg xmlns="http:\/\/www.w3.org\/2000\/svg" viewBox="0 0 120 48"/,
    );
    assert.ok(svg.includes('fill="#D9A21B"') || svg.includes('fill="#1F5A3D"'));
  });
  it("has one tile per glaze", () => {
    assert.deepEqual(
      MARK_TILES.map((t) => t.glaze),
      ["ocre", "vert", "lie", "noir"],
    );
  });
});

describe("omitBase and overscan", () => {
  const opts = { width: 720, height: 132, tile: 22 };
  it("drops base tiles from paths but keeps counting them", () => {
    const full = buildRoof("Pocket", opts);
    const lean = buildRoof("Pocket", { ...opts, omitBase: true });
    assert.deepEqual(lean.counts, full.counts);
    assert.equal(lean.paths[lean.plan.base], "");
    assert.equal(lean.paths[lean.plan.c1], full.paths[full.plan.c1]);
    const size = (r: typeof full) => Object.values(r.paths).join("").length;
    assert.ok(
      size(lean) < size(full) * 0.7,
      "omitBase should cut at least 30%",
    );
  });
  it("lays more columns with more overscan", () => {
    const a = buildRoof("Pocket", opts);
    const b = buildRoof("Pocket", { ...opts, overscan: 3 });
    const sum = (r: typeof a) => GLAZES.reduce((n, g) => n + r.counts[g], 0);
    assert.ok(sum(b) > sum(a));
  });
  it("draws a base cell of five diamonds", () => {
    assert.equal((baseCellPath(22).match(/M/g) ?? []).length, 5);
  });
});
