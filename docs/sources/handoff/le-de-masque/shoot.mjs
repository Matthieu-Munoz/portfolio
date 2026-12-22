/**
 * One shot of the membership app's counter, on its own fictional data.
 *   node shoot.mjs <base url> <text of the request to open> <out.jpg>
 * Same settings as pnpm capture: 1280 × 800 at 1.25, light, reduced motion,
 * sRGB JPEG at quality 82. Run it from this repo, so sharp resolves.
 */
import { spawn } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { setTimeout as sleep } from "node:timers/promises";
import sharp from "sharp";

const [base, who, out] = process.argv.slice(2);
const chrome =
  process.env.CHROME_PATH ??
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const dir = mkdtempSync(join(tmpdir(), "shot-"));
const proc = spawn(
  chrome,
  [
    "--headless=new",
    "--remote-debugging-port=0",
    `--user-data-dir=${dir}`,
    "--no-first-run",
    "--hide-scrollbars",
    "--force-color-profile=srgb",
    "--lang=fr-FR",
    "about:blank",
  ],
  { stdio: "ignore" },
);
try {
  const portFile = join(dir, "DevToolsActivePort");
  for (let i = 0; i < 100 && !existsSync(portFile); i++) await sleep(100);
  const [port] = readFileSync(portFile, "utf8").split("\n");
  const tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
  const ws = new WebSocket(
    tabs.find((t) => t.type === "page").webSocketDebuggerUrl,
  );
  await new Promise((r) => ws.addEventListener("open", r, { once: true }));
  let id = 0;
  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const me = ++id;
      const on = (e) => {
        const m = JSON.parse(String(e.data));
        if (m.id !== me) return;
        ws.removeEventListener("message", on);
        m.error ? reject(new Error(m.error.message)) : resolve(m.result);
      };
      ws.addEventListener("message", on);
      ws.send(JSON.stringify({ id: me, method, params }));
    });
  const run = async (expression) =>
    (await send("Runtime.evaluate", { expression, returnByValue: true })).result
      .value;

  await send("Emulation.setDeviceMetricsOverride", {
    width: 1280,
    height: 800,
    deviceScaleFactor: 1.25,
    mobile: false,
  });
  await send("Emulation.setEmulatedMedia", {
    features: [
      { name: "prefers-color-scheme", value: "light" },
      { name: "prefers-reduced-motion", value: "reduce" },
    ],
  });
  await send("Page.navigate", { url: `${base}/admin` });
  await sleep(5000);
  const at = await run(
    `(() => { const b = [...document.querySelectorAll("button, a, li")].filter((x) => x.textContent.includes(${JSON.stringify(who)})).pop(); if (!b) return null; const r = b.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + 20 }; })()`,
  );
  if (!at) throw new Error(`No request named ${who}`);
  for (const type of ["mousePressed", "mouseReleased"])
    await send("Input.dispatchMouseEvent", {
      type,
      ...at,
      button: "left",
      clickCount: 1,
    });
  await sleep(3000);
  // The dev server's own badge is not part of the app.
  await run(
    `document.querySelectorAll("nextjs-portal").forEach((x) => x.remove()); document.activeElement?.blur(); scrollTo(0, 0)`,
  );
  await sleep(300);
  const { data } = await send("Page.captureScreenshot", { format: "png" });
  const info = await sharp(Buffer.from(data, "base64"))
    .toColorspace("srgb")
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(out);
  console.log(`${out}: ${info.width} × ${info.height}, ${info.size} bytes`);
} finally {
  proc.kill();
  await sleep(300);
  rmSync(dir, { recursive: true, force: true });
}
