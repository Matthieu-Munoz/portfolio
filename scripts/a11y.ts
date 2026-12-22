/**
 * The accessibility test: axe-core in the system Chrome, on every public
 * page of the production build (not /styleguide), in both languages, both
 * themes and two widths.
 *   pnpm build && pnpm a11y
 *   pnpm a11y /cv /en/cv      only these paths
 *
 * Exits 1 on any violation of WCAG 2.2 A and AA or of axe's best practices.
 * It also opens the phone menu, and checks two things axe does not look at:
 * every page, the 404s included, arrives whole and with the right status
 * before any JavaScript; the career drawing takes a Tab stop only where it
 * scrolls.
 */
import { spawn } from "node:child_process";
import { readFileSync } from "node:fs";
import { rm } from "node:fs/promises";
import { createRequire } from "node:module";
import { setTimeout as sleep } from "node:timers/promises";
import { pagePath, pages } from "../content/pages.ts";
import { type Cdp, launch } from "./chrome.ts";

const PORT = 3972;
const BASE = `http://localhost:${PORT}`;
const TABS = 4;
const AXE = readFileSync(
  createRequire(import.meta.url).resolve("axe-core/axe.min.js"),
  "utf8",
);
const TAGS = [
  "wcag2a",
  "wcag2aa",
  "wcag21a",
  "wcag21aa",
  "wcag22aa",
  "best-practice",
];

const missing = ["/inconnu", "/projets/inconnu", "/en/unknown", "/en/a/b"];
const all = (["fr", "en"] as const).flatMap((locale) =>
  pages.map((page) => pagePath(locale, page)),
);
const asked = process.argv.slice(2);
const paths = asked.length ? asked : [...all, ...missing];
const themes = ["light", "dark"] as const;
const widths = [
  { name: "desktop", width: 1280, height: 800, mobile: false },
  { name: "phone", width: 375, height: 812, mobile: true },
] as const;

interface Found {
  id: string;
  help: string;
  nodes: string[];
}

/** Runs in the page: waits for the h1, for React, then for the page to settle. */
async function ready(): Promise<string> {
  const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
  const main = () => document.querySelector("main:has(h1)");
  const hydrated = () =>
    Object.keys(main() ?? {}).some((k) => k.startsWith("__react"));
  for (let i = 0; i < 200 && !hydrated(); i++) await wait(50);
  await document.fonts.ready;
  await wait(200);
  if (!main()) return "The page has no main h1: it did not load";
  if (!hydrated()) return "React never took over the page";
  return document.hidden ? "Chrome hid the window: nothing is drawn" : "";
}

/** Runs in the page, after axe. */
async function audit(tags: string[]): Promise<Found[]> {
  // biome-ignore lint/suspicious/noExplicitAny: axe is injected as a global
  const axe = (globalThis as any).axe;
  const { violations } = await axe.run(document, {
    runOnly: { type: "tag", values: tags },
    resultTypes: ["violations"],
  });
  const found: Found[] = violations.map(
    (v: {
      id: string;
      help: string;
      nodes: { target: string[]; failureSummary: string }[];
    }) => ({
      id: v.id,
      help: v.help,
      nodes: v.nodes.map(
        (n) =>
          `${n.target.join(" ")}: ${n.failureSummary.split("\n").slice(1).join(" ").trim()}`,
      ),
    }),
  );
  for (const el of document.querySelectorAll<HTMLElement>("[data-scroller]")) {
    const scrolls = el.scrollWidth > el.clientWidth;
    if (scrolls !== el.tabIndex >= 0)
      found.push({
        id: "scroller-tab-stop",
        help: scrolls
          ? "It scrolls, but the keyboard cannot reach it"
          : "It does not scroll, but takes a Tab stop",
        nodes: [el.className],
      });
  }
  return found;
}

async function check(cdp: Cdp, job: Job): Promise<Found[]> {
  const { path, theme, view } = job;
  const { targetId } = await cdp.send<{ targetId: string }>(
    "Target.createTarget",
    // Its own window: Chrome does not draw a hidden tab, so its transitions
    // never end and its observers never fire.
    { url: "about:blank", newWindow: true },
  );
  const { sessionId: s } = await cdp.send<{ sessionId: string }>(
    "Target.attachToTarget",
    { targetId, flatten: true },
  );
  const run = async <T>(expression: string) => {
    const r = await cdp.send<{
      result: { value: T };
      exceptionDetails?: { exception?: { description?: string } };
    }>(
      "Runtime.evaluate",
      { expression, awaitPromise: true, returnByValue: true },
      s,
    );
    if (r.exceptionDetails)
      throw new Error(
        r.exceptionDetails.exception?.description ?? "The page threw",
      );
    return r.result.value;
  };
  try {
    await cdp.send("Page.enable", {}, s);
    // Visible and focused, whatever window is on top.
    await cdp.send("Emulation.setFocusEmulationEnabled", { enabled: true }, s);
    await cdp.send(
      "Emulation.setDeviceMetricsOverride",
      {
        width: view.width,
        height: view.height,
        deviceScaleFactor: 1,
        mobile: view.mobile,
      },
      s,
    );
    await cdp.send(
      "Emulation.setEmulatedMedia",
      {
        features: [
          { name: "prefers-color-scheme", value: theme },
          // Nothing is caught halfway through an animation.
          { name: "prefers-reduced-motion", value: "reduce" },
        ],
      },
      s,
    );
    const loaded = cdp.once("Page.loadEventFired", s, 15_000);
    await cdp.send("Page.navigate", { url: `${BASE}${path}` }, s);
    await loaded;
    const problem = await run<string>(`(${ready})()`);
    if (problem) throw new Error(problem);
    await run(`${AXE};0`);
    const pass = () => run<Found[]>(`(${audit})(${JSON.stringify(TAGS)})`);
    const found = await pass();
    if (view.mobile) {
      const opened = await run<boolean>(
        '(() => { const m = document.querySelector("header [popover]"); m?.showPopover(); return Boolean(m); })()',
      );
      if (!opened) throw new Error("No phone menu in the header");
      await sleep(100);
      for (const f of await pass())
        if (!found.some((x) => x.id === f.id))
          found.push({ ...f, help: `${f.help} (menu open)` });
    }
    return found;
  } finally {
    await cdp.send("Target.closeTarget", { targetId }).catch(() => {});
  }
}

/** What the server sends, before any JavaScript: status, language, title. */
async function served(path: string): Promise<string[]> {
  const response = await fetch(`${BASE}${path}`);
  const html = await response.text();
  const status = all.includes(path) ? 200 : 404;
  const lang = /^\/en(\/|$)/.test(path) ? "en" : "fr";
  return [
    response.status !== status && `status ${response.status}, not ${status}`,
    !html.includes(`<html lang="${lang}"`) && `no <html lang="${lang}">`,
    !/<main[\s>]/.test(html) && "no main",
    !/<h1[\s>]/.test(html) && "no h1",
  ].filter((problem) => problem !== false);
}

interface Job {
  path: string;
  theme: (typeof themes)[number];
  view: (typeof widths)[number];
}

const jobs: Job[] = paths.flatMap((path) =>
  themes.flatMap((theme) => widths.map((view) => ({ path, theme, view }))),
);
const total = jobs.length;
const server = spawn("pnpm", ["exec", "next", "start", "--port", `${PORT}`], {
  stdio: "ignore",
  detached: true,
});
let failed = 0;
try {
  let up = false;
  for (let i = 0; i < 60 && !up; i++) {
    up = await fetch(BASE).then(
      (r) => r.ok,
      () => false,
    );
    if (!up) await sleep(250);
  }
  if (!up) throw new Error("The site did not start. Run pnpm build first.");
  for (const path of paths) {
    const problems = await served(path);
    if (!problems.length) continue;
    failed++;
    console.log(`✖ ${path} (without JavaScript)\n    ${problems.join(", ")}`);
  }
  const { cdp, proc, dir } = await launch();
  try {
    const work = async () => {
      for (let job = jobs.shift(); job; job = jobs.shift()) {
        const name = `${job.path} (${job.theme}, ${job.view.name})`;
        const found = await check(cdp, job).catch((e: Error) => [
          { id: "error", help: e.message, nodes: [] },
        ]);
        if (!found.length) continue;
        failed++;
        console.log(`✖ ${name}`);
        for (const f of found)
          console.log(
            `    ${f.id}: ${f.help}${f.nodes.map((n) => `\n      ${n}`).join("")}`,
          );
      }
    };
    await Promise.all(Array.from({ length: TABS }, work));
  } finally {
    proc.kill();
    await rm(dir, { recursive: true, force: true, maxRetries: 5 }).catch(
      () => {},
    );
  }
} finally {
  if (server.pid) process.kill(-server.pid);
}
console.log(
  failed
    ? `${failed} problems, in ${total} views and ${paths.length} pages without JavaScript.`
    : `✔ ${total} views and ${paths.length} pages without JavaScript, no problem.`,
);
process.exit(failed ? 1 : 0);
