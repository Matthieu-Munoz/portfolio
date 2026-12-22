/**
 * Refreshes the evidence behind the copy (docs/sources/README.md).
 *   pnpm sources            pages, then repos
 *   pnpm sources pages      snapshot every public page in content/sources.ts
 *   pnpm sources repos      measure every local repo (history, tests, size)
 *
 * Pages: the title, description, headings and visible text, saved as
 * docs/sources/pages/<id>.md with the date. Repos: aggregate numbers only
 * (no author names, no file contents), saved to docs/sources/repos.json.
 * SOURCES_ROOT points to the folder holding the repos (default: "..").
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { type Source, sources } from "../content/sources.ts";

const OUT = "docs/sources";
const today = new Date().toISOString().slice(0, 10);

/* ----------------------------------------------------------------- pages */

const ENTITIES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
  rsquo: "’",
  lsquo: "‘",
  laquo: "«",
  raquo: "»",
  hellip: "…",
  eacute: "é",
  egrave: "è",
  agrave: "à",
  ccedil: "ç",
};

function decode(s: string) {
  return s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) =>
      String.fromCodePoint(Number.parseInt(h, 16)),
    )
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&([a-z]+);/gi, (m, n) => ENTITIES[n.toLowerCase()] ?? m);
}

/** Phone numbers never land in the repo, even a business's (AGENTS.md). */
const PHONE = /(?:\+33\s?|\b0)[1-9](?:[\s.-]?\d{2}){4}\b/g;

const clean = (s: string) =>
  decode(s.replace(/<[^>]+>/g, " "))
    .replace(PHONE, "[téléphone]")
    .replace(/\s+/g, " ")
    .trim();

function meta(html: string, name: string) {
  const re = new RegExp(
    `<meta[^>]+(?:name|property)=["']${name}["'][^>]*content=["']([^"']*)["']`,
    "i",
  );
  return decode(html.match(re)?.[1] ?? "").trim();
}

async function snapshotPage(s: Source) {
  if (!s.url) return;
  const res = await fetch(s.url, {
    redirect: "follow",
    headers: {
      "user-agent": "portfolio-sources/1.0",
      "accept-language": "fr,en",
    },
    signal: AbortSignal.timeout(20_000),
  });
  const html = await res.text();
  const body = html
    .replace(/<(script|style|noscript|svg|template)[\s\S]*?<\/\1>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, " ");
  const headings = [...body.matchAll(/<h([1-3])[^>]*>([\s\S]*?)<\/h\1>/gi)]
    .map((m) => `${"#".repeat(Number(m[1]) + 1)} ${clean(m[2])}`)
    .filter((h) => h.replace(/#/g, "").trim());
  const text = clean(body.match(/<body[\s\S]*<\/body>/i)?.[0] ?? body);
  const lines = [
    `# ${s.title}`,
    "",
    `- Source id: \`${s.id}\``,
    `- URL: ${s.url}`,
    `- Final URL: ${res.url}`,
    `- HTTP status: ${res.status}`,
    `- Fetched: ${today}`,
    `- Title: ${clean(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? "")}`,
    `- Description: ${meta(html, "description") || meta(html, "og:description")}`,
    "",
    "## Headings",
    "",
    ...(headings.length ? headings.slice(0, 60) : ["(none)"]),
    "",
    "## Visible text (first 8000 characters)",
    "",
    text.slice(0, 8000),
    "",
  ];
  mkdirSync(join(OUT, "pages"), { recursive: true });
  writeFileSync(join(OUT, "pages", `${s.id}.md`), lines.join("\n"));
  console.log(`page  ${s.id}: ${res.status}, ${text.length} characters`);
}

/* ----------------------------------------------------------------- repos */

const SOURCE_EXT = /\.(ts|tsx|js|jsx|mjs|rs|php|twig|css|scss)$/;
const TEST_FILE =
  /(\.(test|spec)\.[cm]?[jt]sx?$)|(^|\/)(tests?|__tests__|e2e)\//;

function git(dir: string, ...args: string[]) {
  return execFileSync("git", ["-C", dir, ...args], {
    encoding: "utf8",
    maxBuffer: 256 * 1024 * 1024,
  }).trim();
}

function measureRepo(s: Source, root: string) {
  if (!s.path) return null;
  const dir = resolve(root, s.path);
  if (!existsSync(join(dir, ".git"))) {
    console.log(`repo  ${s.id}: not found at ${dir}, skipped`);
    return null;
  }
  const dates = git(dir, "log", "--format=%cs").split("\n");
  const files = git(dir, "ls-files").split("\n").filter(Boolean);
  const code = files.filter(
    (f) => SOURCE_EXT.test(f) && !f.includes("node_modules"),
  );
  const tests = code.filter((f) => TEST_FILE.test(f));
  let lines = 0;
  let testLines = 0;
  let testCases = 0;
  for (const f of code) {
    const p = join(dir, f);
    if (!existsSync(p)) continue;
    const src = readFileSync(p, "utf8");
    const n = src.split("\n").length;
    if (TEST_FILE.test(f)) {
      testLines += n;
      testCases +=
        src.match(/\b(it|test)(\.each\([^)]*\))?\(\s*["'`]/g)?.length ?? 0;
    } else lines += n;
  }
  const result = {
    id: s.id,
    measured: today,
    firstCommit: dates.at(-1),
    lastCommit: dates[0],
    commits: Number(git(dir, "rev-list", "--count", "HEAD")),
    authors: git(dir, "shortlog", "-sne", "HEAD").split("\n").filter(Boolean)
      .length,
    sourceLines: lines,
    testFiles: tests.length,
    testLines,
    testCases,
  };
  console.log(
    `repo  ${s.id}: ${result.commits} commits, ${result.firstCommit} → ${result.lastCommit}, ${result.testCases} tests`,
  );
  return result;
}

/* ------------------------------------------------------------------ main */

const what = process.argv[2] ?? "all";
if (!["all", "pages", "repos"].includes(what)) {
  console.error("Usage: pnpm sources [pages|repos]");
  process.exit(2);
}

if (what !== "repos") {
  for (const s of sources.filter((x) => x.kind === "page")) {
    try {
      await snapshotPage(s);
    } catch (error) {
      console.log(`page  ${s.id}: failed (${(error as Error).message})`);
    }
  }
}

if (what !== "pages") {
  const root = resolve(process.env.SOURCES_ROOT ?? "..");
  const repos = sources
    .filter((x) => x.kind === "repo")
    .map((s) => measureRepo(s, root))
    .filter(Boolean);
  mkdirSync(OUT, { recursive: true });
  writeFileSync(join(OUT, "repos.json"), `${JSON.stringify(repos, null, 2)}\n`);
}
