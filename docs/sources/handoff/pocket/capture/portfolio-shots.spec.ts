// Portfolio screenshots: the example world only (the seeded project's
// exampleWorld, clock pinned to Thursday 10 December 2026), a production
// build, a throwaway database and a fixed test key. Nothing here touches a
// real account or production. Runs only with E2E_SHOTS (PNG into
// shotsDir("portfolio")); otherwise it skips.
//
//   E2E_SHOTS=<dir> pnpm --filter @pocket/web e2e portfolio-shots.spec.ts
//
// Phone: 390×844 CSS px at 2× (780×1688). Desktop: 1280×800 at 1.25×
// (1600×1000). Viewport only, no full page: the files are those sizes.
import type { Page } from "@playwright/test";
import { expect, shotsDir, test } from "./fixtures";

const DIR = shotsDir("portfolio");

const GSI_STUB = `
window.google = { accounts: { id: {
  initialize(config) { window.__gsi = config; },
  renderButton() {},
} } };`;

async function settle(page: Page) {
  await page.mouse.move(0, 0);
  await expect(page.getByText("Chargement…"))
    .toHaveCount(0, { timeout: 15_000 })
    .catch(() => {});
  await page
    .waitForFunction(
      () => {
        const el = document.querySelector("[data-local-store]");
        return (
          !el ||
          (el.getAttribute("data-local-store") !== "opening" &&
            el.getAttribute("data-local-sync") !== "syncing")
        );
      },
      null,
      { timeout: 10_000 },
    )
    .catch(() => {});
  await page.addStyleTag({
    content: "nextjs-portal { display: none !important; }",
  });
  await page.evaluate(async () => {
    await document.fonts.ready;
    const frame = () =>
      new Promise((r) => requestAnimationFrame(() => r(null)));
    for (let quiet = 0, n = 0; quiet < 2 && n < 40; n++) {
      await frame();
      await frame();
      const running = document
        .getAnimations()
        .filter(
          (a) =>
            a.effect?.getTiming().iterations !== Infinity &&
            a.playState !== "finished",
        );
      if (running.length === 0) quiet++;
      else {
        quiet = 0;
        await Promise.race([
          Promise.all(running.map((a) => a.finished.catch(() => null))),
          new Promise((r) => setTimeout(r, 1_500)),
        ]);
      }
    }
  });
  await page.waitForTimeout(300);
}

type Shot = {
  name: string;
  url: string;
  scheme?: "light" | "dark";
  act?: (page: Page) => Promise<void>;
};

async function shoot(page: Page, shot: Shot) {
  if (!DIR) return;
  const scheme = shot.scheme ?? "light";
  await page.emulateMedia({ reducedMotion: "reduce", colorScheme: scheme });
  await page.goto(shot.url);
  await settle(page);
  if (shot.act) {
    await shot.act(page);
    await settle(page);
  }
  await page.screenshot({ path: `${DIR}/${shot.name}.png` });
}

test.skip(!DIR, "shots only: E2E_SHOTS");

test.beforeEach(async ({ page }) => {
  await page.route("https://accounts.google.com/gsi/client", (route) =>
    route.fulfill({ contentType: "text/javascript", body: GSI_STUB }),
  );
});

const PHONE: Shot[] = [
  { name: "phone-home-light", url: "/" },
  { name: "phone-home-dark", url: "/", scheme: "dark" },
  { name: "phone-add", url: "/add" },
  {
    name: "phone-add-typed",
    url: "/add",
    act: async (page) => {
      for (const key of ["1", "2", ",", "4", "0"]) {
        await page.keyboard.press(key);
        await page.waitForTimeout(80);
      }
    },
  },
  {
    name: "phone-add-lines",
    url: "/add",
    act: async (page) => {
      for (const key of ["1", "2", ",", "4", "0"]) {
        await page.keyboard.press(key);
        await page.waitForTimeout(80);
      }
      await page.keyboard.press("Enter");
      // The step moves focus to its back button; a picture needs no focus ring.
      await page.waitForTimeout(400);
      await page.evaluate(() =>
        (document.activeElement as HTMLElement)?.blur(),
      );
    },
  },
  { name: "phone-plan", url: "/plan" },
];

const DESKTOP: Shot[] = [
  { name: "desk-home", url: "/" },
  { name: "desk-plan", url: "/plan" },
  { name: "desk-ahead", url: "/ahead" },
  { name: "desk-activity", url: "/activity" },
  { name: "desk-reports", url: "/reports" },
];

test.describe("phone", () => {
  test.use({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  for (const shot of PHONE)
    test(`phone ${shot.name}`, async ({ page }) => {
      test.setTimeout(120_000);
      await shoot(page, shot);
    });
});

test.describe("desktop", () => {
  test.use({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1.25 });
  for (const shot of DESKTOP)
    test(`desktop ${shot.name}`, async ({ page }) => {
      test.setTimeout(120_000);
      await shoot(page, shot);
    });
});
