/**
 * Takes the screenshots listed in content/captures.ts.
 *   pnpm capture                       every capture
 *   pnpm capture ecm-france-accueil    one or more, by id
 *   pnpm capture --list                what would be taken
 *   pnpm capture --out /tmp/shots      write elsewhere (to compare before replacing)
 *
 * No dependency: it starts the system Chrome headless (CHROME_PATH to
 * override) and talks to it over the DevTools protocol with Node's
 * WebSocket. Cookie banners are refused, never accepted. sharp writes a
 * 1600-wide sRGB JPEG and the date goes to content/captures.log.json.
 */
import { type ChildProcess, spawn } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { setTimeout as sleep } from "node:timers/promises";
import sharp from "sharp";
import { type Capture, captures } from "../content/captures.ts";

const CHROME =
  process.env.CHROME_PATH ??
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const LOG = "content/captures.log.json";

const DEVICES = {
  desktop: { width: 1280, height: 800, scale: 1.25, mobile: false, crop: 1000 },
  phone: { width: 390, height: 844, scale: 2, mobile: true, crop: 1688 },
} as const;

const PHONE_UA =
  "Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Mobile Safari/537.36";

/** Button labels that refuse or close a consent banner. Accepting is never on this list. */
const REFUSE =
  /^(non|tout refuser|refuser( tout)?|refuser les cookies|continuer sans accepter|non merci|reject( all)?|decline( all)?|only necessary|nécessaires uniquement|uniquement les cookies nécessaires)$/i;

/* --------------------------------------------------------- DevTools client */

type Pending = { resolve: (v: unknown) => void; reject: (e: Error) => void };

class Cdp {
  #id = 0;
  #pending = new Map<number, Pending>();
  #listeners = new Set<(m: { method: string; sessionId?: string }) => void>();
  #ws: WebSocket;
  constructor(ws: WebSocket) {
    this.#ws = ws;
    ws.addEventListener("message", (e) => {
      const msg = JSON.parse(String(e.data));
      if (msg.id !== undefined) {
        const p = this.#pending.get(msg.id);
        this.#pending.delete(msg.id);
        if (msg.error) p?.reject(new Error(msg.error.message));
        else p?.resolve(msg.result);
      } else for (const l of this.#listeners) l(msg);
    });
  }
  send<T = Record<string, unknown>>(
    method: string,
    params: object = {},
    sessionId?: string,
  ): Promise<T> {
    const id = ++this.#id;
    this.#ws.send(JSON.stringify({ id, method, params, sessionId }));
    return new Promise((resolve, reject) =>
      this.#pending.set(id, {
        resolve: resolve as (v: unknown) => void,
        reject,
      }),
    );
  }
  once(method: string, sessionId: string, timeout: number) {
    return new Promise<void>((resolve) => {
      const done = () => {
        this.#listeners.delete(l);
        clearTimeout(t);
        resolve();
      };
      const l = (m: { method: string; sessionId?: string }) => {
        if (m.method === method && m.sessionId === sessionId) done();
      };
      const t = setTimeout(done, timeout);
      this.#listeners.add(l);
    });
  }
}

async function launch(): Promise<{
  cdp: Cdp;
  proc: ChildProcess;
  dir: string;
}> {
  if (!existsSync(CHROME))
    throw new Error(`Chrome not found at ${CHROME}. Set CHROME_PATH.`);
  const dir = await mkdtemp(join(tmpdir(), "capture-"));
  const proc = spawn(
    CHROME,
    [
      "--headless=new",
      "--remote-debugging-port=0",
      `--user-data-dir=${dir}`,
      "--no-first-run",
      "--no-default-browser-check",
      "--hide-scrollbars",
      "--mute-audio",
      "--force-color-profile=srgb",
      "--lang=fr-FR",
      "about:blank",
    ],
    { stdio: "ignore" },
  );
  const portFile = join(dir, "DevToolsActivePort");
  for (let i = 0; i < 100 && !existsSync(portFile); i++) await sleep(100);
  const [port, path] = (await readFile(portFile, "utf8")).trim().split("\n");
  const ws = new WebSocket(`ws://127.0.0.1:${port}${path}`);
  await new Promise((resolve, reject) => {
    ws.addEventListener("open", resolve, { once: true });
    ws.addEventListener("error", reject, { once: true });
  });
  return { cdp: new Cdp(ws), proc, dir };
}

/* ----------------------------------------------------------- one capture */

function refuseBanners(pattern: string, extra: string[]) {
  const re = new RegExp(pattern.slice(1, pattern.lastIndexOf("/")), "i");
  const close = new Set(extra.map((x) => x.toLowerCase()));
  const roots: (Document | ShadowRoot)[] = [document];
  for (const el of document.querySelectorAll("*"))
    if (el.shadowRoot) roots.push(el.shadowRoot);
  let clicked = 0;
  for (const root of roots)
    for (const b of root.querySelectorAll<HTMLElement>(
      "button, a, [role=button], input[type=button]",
    )) {
      const label = (b.textContent || (b as HTMLInputElement).value || "")
        .replace(/\s+/g, " ")
        .trim();
      if (re.test(label) || close.has(label.toLowerCase())) {
        b.click();
        clicked++;
      }
    }
  return clicked;
}

async function shoot(cdp: Cdp, c: Capture, out: string) {
  if (!c.url)
    return {
      skipped: `handed over from ${c.handoff?.from ?? "elsewhere"}, not taken here`,
    };
  const d = DEVICES[c.device];
  const { targetId } = await cdp.send<{ targetId: string }>(
    "Target.createTarget",
    {
      url: "about:blank",
    },
  );
  const { sessionId: s } = await cdp.send<{ sessionId: string }>(
    "Target.attachToTarget",
    { targetId, flatten: true },
  );
  try {
    await cdp.send("Page.enable", {}, s);
    await cdp.send("Network.enable", {}, s);
    await cdp.send(
      "Emulation.setDeviceMetricsOverride",
      {
        width: d.width,
        height: d.height,
        deviceScaleFactor: d.scale,
        mobile: d.mobile,
      },
      s,
    );
    await cdp.send(
      "Emulation.setEmulatedMedia",
      {
        features: [
          { name: "prefers-color-scheme", value: "light" },
          { name: "prefers-reduced-motion", value: "reduce" },
        ],
      },
      s,
    );
    if (d.mobile) {
      await cdp.send(
        "Emulation.setUserAgentOverride",
        { userAgent: PHONE_UA },
        s,
      );
      await cdp.send(
        "Emulation.setTouchEmulationEnabled",
        { enabled: true },
        s,
      );
    }
    if (c.cookieEnv) {
      const cookie = process.env[c.cookieEnv];
      if (!cookie) return { skipped: `${c.cookieEnv} is not set` };
      await cdp.send("Network.setExtraHTTPHeaders", { headers: { cookie } }, s);
    }
    const loaded = cdp.once("Page.loadEventFired", s, 30_000);
    await cdp.send("Page.navigate", { url: c.url }, s);
    await loaded;
    await sleep(1500 + (c.settle ?? 0));

    const evaluate = (expression: string) =>
      cdp.send<{ result: { value: unknown } }>(
        "Runtime.evaluate",
        { expression, awaitPromise: true, returnByValue: true },
        s,
      );
    const refused = (
      await evaluate(
        `(${refuseBanners})(${JSON.stringify(String(REFUSE))}, ${JSON.stringify(c.dismiss ?? [])})`,
      )
    ).result.value as number;
    if (refused) await sleep(1000);
    if (c.hide?.length)
      await evaluate(
        `document.head.append(Object.assign(document.createElement("style"), { textContent: ${JSON.stringify(
          `${c.hide.join(",")}{visibility:hidden!important}`,
        )} }))`,
      );
    // Scroll down and back so lazy images load, then let the page rest.
    await evaluate(
      "(async () => { for (let y = 0; y < Math.min(document.body.scrollHeight, 6000); y += 600) { scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); } scrollTo(0, 0); })()",
    );
    await sleep(1200 + (c.settle ?? 0));

    const { data } = await cdp.send<{ data: string }>(
      "Page.captureScreenshot",
      { format: "png" },
      s,
    );
    const width = Math.round(d.width * d.scale);
    const file = join(out, `${c.id}.jpg`);
    const info = await sharp(Buffer.from(data, "base64"))
      .extract({
        left: 0,
        top: 0,
        width,
        height: Math.min(d.crop, Math.round(d.height * d.scale)),
      })
      .toColorspace("srgb")
      .jpeg({ quality: 82, mozjpeg: true })
      .toFile(file);
    return {
      file,
      width: info.width,
      height: info.height,
      bytes: info.size,
      refused,
    };
  } finally {
    await cdp.send("Target.closeTarget", { targetId }).catch(() => {});
  }
}

/* ------------------------------------------------------------------ main */

const args = process.argv.slice(2);
const outIndex = args.indexOf("--out");
const out = outIndex >= 0 ? args[outIndex + 1] : "public/images/projects";
const ids = args.filter((a, i) => !a.startsWith("--") && i !== outIndex + 1);
const unknown = ids.filter((id) => !captures.some((c) => c.id === id));
if (unknown.length) {
  console.error(`Unknown capture: ${unknown.join(", ")}`);
  process.exit(2);
}
const todo = ids.length ? captures.filter((c) => ids.includes(c.id)) : captures;

if (args.includes("--list")) {
  for (const c of todo)
    console.log(
      `${c.id}  ${c.device}  ${c.url ?? `handoff: ${c.handoff?.from}`}  ${c.shows}`,
    );
  process.exit(0);
}

mkdirSync(out, { recursive: true });
const writesSite = out === "public/images/projects";
const log: Record<string, unknown> = existsSync(LOG)
  ? JSON.parse(readFileSync(LOG, "utf8"))
  : {};
const { cdp, proc, dir } = await launch();
let failed = 0;
try {
  for (const c of todo) {
    try {
      const r = await shoot(cdp, c, out);
      if ("skipped" in r) {
        console.log(`skip  ${c.id}: ${r.skipped}`);
        continue;
      }
      console.log(
        `shot  ${c.id}: ${r.width} × ${r.height}, ${Math.round(r.bytes / 1024)} KB${r.refused ? ", banner refused" : ""}`,
      );
      if (writesSite)
        log[c.id] = {
          url: c.url,
          device: c.device,
          capturedAt: new Date().toISOString().slice(0, 10),
          width: r.width,
          height: r.height,
        };
    } catch (error) {
      failed++;
      console.log(`fail  ${c.id}: ${(error as Error).message}`);
    }
  }
} finally {
  proc.kill();
  await rm(dir, { recursive: true, force: true }).catch(() => {});
}
if (writesSite) {
  const sorted = Object.fromEntries(
    Object.entries(log).sort(([a], [b]) => a.localeCompare(b)),
  );
  writeFileSync(LOG, `${JSON.stringify(sorted, null, 2)}\n`);
}
if (failed) process.exit(1);
