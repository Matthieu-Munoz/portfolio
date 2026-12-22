/**
 * The accessibility test: axe-core in the system Chrome, on every public
 * page of the production build (not /styleguide), in both languages, both
 * themes and two widths.
 *   pnpm build && pnpm a11y
 *   pnpm a11y /cv /en/cv      only these paths
 *
 * Exits 1 on any violation of WCAG 2.2 A and AA or of axe's best practices.
 * It also opens the phone menu, and checks that the career drawing takes a
 * Tab stop only where it scrolls, which axe does not look at.
 */
import { spawn } from "node:child_process";
import { readFileSync } from "node:fs";
import { rm } from "node:fs/promises";
import { createRequire } from "node:module";
import { setTimeout as sleep } from "node:timers/promises";
import { projects } from "../content/projects.ts";
import { routes } from "../content/routes.ts";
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

const all = (["fr", "en"] as const).flatMap((locale) => {
  const r = routes(locale);
  return [
    r.home,
    r.cv,
    r.legal,
    ...projects.map((p) => r.project(p.slug)),
    // The 404 page.
    r.project("inconnu"),
  ];
});
const asked = process.argv.slice(2);
const paths = asked.length ? asked : [...all, "/inconnu"];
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
    ? `${failed} of ${total} views have accessibility problems.`
    : `✔ ${total} views, no accessibility problem.`,
);
process.exit(failed ? 1 : 0);
