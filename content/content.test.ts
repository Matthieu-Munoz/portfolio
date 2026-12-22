import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { planRoof } from "../tuiles/roof/roof.ts";
import { captures } from "./captures.ts";
import {
  bindRanges,
  bindShortHyphens,
  caseStudies,
  coverOf,
  frenchSpacing,
  LOCALES,
  pick,
  projects,
  routes,
  site,
  timeline,
} from "./index.ts";
import { sourceById, sources } from "./sources.ts";

/** Walks any value and calls back on every {fr, en} pair. */
function eachLocalized(
  value: unknown,
  path: string,
  visit: (path: string, v: Record<string, unknown>) => void,
) {
  if (!value || typeof value !== "object") return;
  const keys = Object.keys(value);
  if (keys.length === 2 && keys.includes("fr") && keys.includes("en")) {
    visit(path, value as Record<string, unknown>);
    return;
  }
  for (const [k, v] of Object.entries(value))
    eachLocalized(v, `${path}.${k}`, visit);
}

describe("content", () => {
  it("has every string in both languages, never empty", () => {
    for (const [name, root] of Object.entries({
      site,
      projects,
      caseStudies,
      timeline,
    })) {
      eachLocalized(root, name, (path, v) => {
        for (const locale of LOCALES) {
          const x = v[locale];
          if (Array.isArray(x)) {
            assert.ok(x.length > 0, `${path}.${locale} is an empty list`);
            for (const s of x)
              assert.ok(
                typeof s === "string" && s.trim(),
                `${path}.${locale} has an empty item`,
              );
          } else {
            assert.ok(
              typeof x === "string" && x.trim(),
              `${path}.${locale} is empty`,
            );
          }
        }
        if (Array.isArray(v.fr) && Array.isArray(v.en)) {
          assert.equal(
            v.fr.length,
            v.en.length,
            `${path}: fr and en lists differ in length`,
          );
        }
      });
    }
  });

  it("gives every project a unique slug and name, and a case study", () => {
    const slugs = projects.map((p) => p.slug);
    assert.equal(new Set(slugs).size, slugs.length);
    assert.equal(new Set(projects.map((p) => p.name)).size, projects.length);
    for (const p of projects) {
      assert.match(p.slug, /^[a-z0-9]+(-[a-z0-9]+)*$/);
      assert.ok(
        caseStudies.some((c) => c.slug === p.slug),
        `${p.slug} has no case study`,
      );
    }
    for (const c of caseStudies)
      assert.ok(slugs.includes(c.slug), `case study ${c.slug} has no project`);
  });

  it("chains every case study to an existing next project, never itself", () => {
    for (const c of caseStudies) {
      assert.ok(
        projects.some((p) => p.slug === c.next),
        `${c.slug}.next → ${c.next} does not exist`,
      );
      assert.notEqual(c.next, c.slug);
    }
  });

  it("gives every project its own roof, under 340 px", () => {
    const seen = projects.map((p) =>
      JSON.stringify([planRoof(p.name, p.roof.glazes), p.roof.shape]),
    );
    assert.equal(new Set(seen).size, seen.length);
    for (const p of projects) {
      assert.ok(p.roof.height <= 340, `${p.slug}: ${p.roof.height} px`);
      assert.ok(p.roof.width > 0);
      const [base, ...motif] = p.roof.glazes;
      assert.ok(!motif.includes(base), `${p.slug}: base glaze in the motif`);
    }
  });

  it("says what every project is in two lines on its share image", () => {
    for (const p of projects)
      for (const text of [p.share.fr, p.share.en])
        assert.ok(text.length <= 85, `${p.slug}: ${text.length} characters`);
  });

  it("pairs the ** marks, the same number in both languages", () => {
    const marks = (s: string) => s.split("**").length - 1;
    for (const [name, root] of Object.entries({
      site,
      projects,
      caseStudies,
      timeline,
    }))
      eachLocalized(root, name, (path, v) => {
        const [fr, en] = [v.fr, v.en].map((x) => marks(String(x)));
        assert.equal(fr % 2, 0, `${path}.fr has an unpaired **`);
        assert.equal(fr, en, `${path}: ** differ between fr and en`);
      });
  });

  it("draws bars that move forward, inside the axis", () => {
    for (const { bar } of timeline) {
      assert.ok(bar.from >= 2012, `${bar.label.fr} starts before the axis`);
      if (bar.to !== null) assert.ok(bar.to > bar.from, bar.label.fr);
    }
  });

  it("draws studies and jobs without a gap or an overlap", () => {
    const path = timeline
      .map((e) => e.bar)
      .filter((b) => b.lane === "path")
      .toSorted((a, b) => a.from - b.from);
    for (const [i, b] of path.slice(1).entries())
      assert.equal(path[i].selfTaughtUntil ?? path[i].to, b.from, b.label.fr);
  });

  it("gives a well-formed public email, or none", () => {
    assert.ok(
      site.email === null || /^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(site.email),
    );
  });

  it("names an existing source for every figure", () => {
    for (const c of caseStudies)
      for (const b of c.blocks)
        if (b.type === "figure")
          assert.ok(
            sourceById(b.source),
            `${c.slug}: figure ${b.value} cites unknown source ${b.source}`,
          );
    const ids = sources.map((x) => x.id);
    assert.equal(new Set(ids).size, ids.length, "duplicate source id");
  });

  it("gives every capture a public URL or a hand-off, never both", () => {
    for (const c of captures)
      assert.ok(
        Boolean(c.url) !== Boolean(c.handoff),
        `${c.id}: needs exactly one of url and handoff`,
      );
  });

  it("traces every screenshot to a capture, with its logged size", async () => {
    const { readFileSync } = await import("node:fs");
    const log = JSON.parse(readFileSync("content/captures.log.json", "utf8"));
    for (const c of caseStudies)
      for (const b of c.blocks) {
        if (b.type !== "image") continue;
        const id = b.src
          .replace(/^\/images\/projects\//, "")
          .replace(/\.jpg$/, "");
        assert.ok(
          captures.some((x) => x.id === id),
          `${c.slug}: ${b.src} is not in content/captures.ts`,
        );
        assert.ok(
          log[id],
          `${c.slug}: ${id} was never captured (pnpm capture ${id})`,
        );
        assert.equal(b.width, log[id].width, `${c.slug}: ${id} width`);
        assert.equal(b.height, log[id].height, `${c.slug}: ${id} height`);
      }
  });

  it("gives every project card a wide screenshot", () => {
    for (const p of projects) assert.ok(coverOf(p.slug), `${p.slug}: no cover`);
  });

  it("offers a PDF CV printed from the current CV", async () => {
    const { existsSync, readFileSync } = await import("node:fs");
    const { cvFingerprint, LOG } = await import("../scripts/cv-pdf.ts");
    for (const l of ["fr", "en"] as const)
      assert.ok(existsSync(`public${routes(l).cvPdf}`), `no PDF for ${l}`);
    assert.equal(
      JSON.parse(readFileSync(LOG, "utf8")).fingerprint,
      cvFingerprint(),
      "the CV changed: run pnpm build && pnpm cv:pdf",
    );
  });

  it("points images at files that exist, with alt text", async () => {
    const { existsSync } = await import("node:fs");
    for (const c of caseStudies) {
      for (const b of c.blocks) {
        if (b.type !== "image") continue;
        assert.ok(existsSync(`public${b.src}`), `${c.slug}: ${b.src} missing`);
        assert.ok(
          b.alt.fr.length > 20 && b.alt.en.length > 20,
          `${c.slug}: alt too short`,
        );
      }
    }
  });
});

describe("bindRanges", () => {
  it("keeps number ranges on one line, in both languages", () => {
    assert.equal(
      pick({ fr: "2023–2025", en: "2023–2025" }, "en"),
      "2023–\u20602025",
    );
    assert.equal(pick({ fr: "2023–2025", en: "x" }, "fr"), "2023–\u20602025");
    assert.equal(
      bindRanges("Avril 2025 – aujourd’hui"),
      "Avril 2025 – aujourd’hui",
    );
  });
});

describe("bindShortHyphens", () => {
  it("keeps one- or two-letter prefixes on their word", () => {
    assert.equal(bindShortHyphens("un e-mail suffit"), "un e\u2011mail suffit");
    assert.equal(bindShortHyphens("A-Quest"), "A\u2011Quest");
    assert.equal(bindShortHyphens("Est-ce"), "Est-ce");
    assert.equal(
      bindShortHyphens("Saint-Rémy-lès-Chevreuse"),
      "Saint-Rémy-lès-Chevreuse",
    );
  });
});

describe("frenchSpacing", () => {
  it("adds thin no-break spaces before high punctuation and inside guillemets", () => {
    assert.equal(
      frenchSpacing("Bonjour : « oui » !"),
      "Bonjour\u202F: «\u202Foui\u202F»\u202F!",
    );
  });
  it("binds numbers to their unit", () => {
    assert.equal(frenchSpacing("−97 %"), "−97\u00A0%");
    assert.equal(frenchSpacing("798 h"), "798\u00A0h");
  });
  it("leaves URLs and English alone", () => {
    assert.equal(frenchSpacing("https://example.com"), "https://example.com");
    assert.equal(pick({ fr: "a : b", en: "a : b" }, "en"), "a : b");
  });
});
