/**
 * Starts the system Chrome headless (CHROME_PATH to override) and talks to it
 * over the DevTools protocol with Node's WebSocket: no browser dependency.
 * Used by capture.ts and a11y.ts.
 */
import { type ChildProcess, spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdtemp, readFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { setTimeout as sleep } from "node:timers/promises";

const CHROME =
  process.env.CHROME_PATH ??
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

type Pending = { resolve: (v: unknown) => void; reject: (e: Error) => void };

export class Cdp {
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

export async function launch(): Promise<{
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
      // Keep drawing a window that another one covers.
      "--disable-backgrounding-occluded-windows",
      "--disable-renderer-backgrounding",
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
