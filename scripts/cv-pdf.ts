/**
 * Prints the CV pages to the PDFs the CV page offers for download.
 *   pnpm build && pnpm cv:pdf
 *
 * It serves the production build, prints both languages with the system
 * Chrome (CHROME_PATH to override) and fails unless each fits on one page.
 * content/cv-pdf.log.json keeps a fingerprint of what the CV is made of, so
 * `pnpm test` fails when the CV changes and the PDFs were not printed again.
 */
import { execFile, spawn } from "node:child_process";
import { createHash } from "node:crypto";
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { setTimeout as sleep } from "node:timers/promises";
import { promisify } from "node:util";
import { cv } from "../content/cv.ts";
import { routes } from "../content/routes.ts";
import { site } from "../content/site.ts";

export const LOG = "content/cv-pdf.log.json";
const PORT = 3971;
const run = promisify(execFile);
const CHROME =
  process.env.CHROME_PATH ??
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

/** Changes whenever the words or the layout of the printed CV do. */
export function cvFingerprint(): string {
  const { name, url, email, links } = site;
  const h = createHash("sha256");
  h.update(JSON.stringify({ cv, name, url, email, links }));
  for (const f of [
    "tuiles/patterns/Cv.tsx",
    "tuiles/patterns/Cv.module.css",
    "tuiles/components/Title.tsx",
    "tuiles/components/Title.module.css",
  ])
    h.update(readFileSync(f));
  return h.digest("hex");
}

async function main() {
  const server = spawn("pnpm", ["exec", "next", "start", "--port", `${PORT}`], {
    stdio: "ignore",
    detached: true,
  });
  const profiles = mkdtempSync(join(tmpdir(), "cv-pdf-"));
  try {
    const base = `http://localhost:${PORT}`;
    let up = false;
    for (let i = 0; i < 60 && !up; i++) {
      up = await fetch(`${base}/cv`).then(
        (r) => r.ok,
        () => false,
      );
      if (!up) await sleep(250);
    }
    if (!up) throw new Error("The site did not start. Run pnpm build first.");
    mkdirSync("public/files", { recursive: true });
    await Promise.all(
      (["fr", "en"] as const).map(async (locale) => {
        const r = routes(locale);
        const file = `public${r.cvPdf}`;
        rmSync(file, { force: true });
        // Headless Chrome stalls now and then on macOS: up to three tries.
        for (let i = 0; i < 3 && !existsSync(file); i++)
          await run(
            CHROME,
            [
              "--headless=new",
              "--no-first-run",
              `--user-data-dir=${join(profiles, `${locale}-${i}`)}`,
              "--no-pdf-header-footer",
              "--virtual-time-budget=5000",
              `--print-to-pdf=${file}`,
              `${base}${r.cv}`,
            ],
            { timeout: 8_000 },
          ).catch(() => {});
        if (!existsSync(file))
          throw new Error(`${file}: Chrome did not print.`);
        const pdf = readFileSync(file);
        const pages = pdf
          .toString("latin1")
          .match(/\/Type\s*\/Page\b/g)?.length;
        if (pages !== 1)
          throw new Error(`${file}: ${pages} pages, expected 1.`);
        console.log(`${file}: 1 page, ${Math.round(pdf.length / 1024)} KB`);
      }),
    );
    writeFileSync(
      LOG,
      `${JSON.stringify({ fingerprint: cvFingerprint() }, null, 2)}\n`,
    );
  } finally {
    if (server.pid) process.kill(-server.pid);
    rmSync(profiles, { recursive: true, force: true, maxRetries: 5 });
  }
}

if (import.meta.main) await main();
