import { test, expect, type Page } from "@playwright/test";

// Termux reports `android`, which Playwright's browser registry rejects. The
// config overrides it in the runner process; workers import this file directly,
// so apply the same override before any browser launch.
if (process.platform === "android") {
  Object.defineProperty(process, "platform", { value: "linux" });
}

const DESKTOP = { width: 1440, height: 900 };

function collectExternalErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  return errors;
}

async function preparePage(page: Page) {
  // Textures rendered inside WebGL canvases are hidden in visual snapshots, so
  // keep tests off external image hosts and only allow the web fonts.
  await page.route(/^https?:\/\/(?!127\.0\.0\.1|localhost)/, (route) => {
    const url = route.request().url();
    if (
      url.startsWith("https://fonts.googleapis.com") ||
      url.startsWith("https://fonts.gstatic.com")
    ) {
      return route.continue();
    }
    if (route.request().resourceType() === "image") return route.abort();
    return route.continue();
  });
  await page.addInitScript(() => {
    try {
      localStorage.setItem("space-sound", "off");
    } catch {
      // Storage can be unavailable in hardened contexts.
    }
  });
}

async function openHome(page: Page) {
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(page.getByTestId("loading-screen")).toHaveCount(0, {
    timeout: 15_000,
  });
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: /The universe,\s*up close\./i,
    }),
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: /Data hub/i })).toBeVisible({
    timeout: 15_000,
  });
  await expect(
    page.getByRole("heading", { name: /EXOPLANET DATABASE/i }),
  ).toBeVisible({ timeout: 15_000 });
  await expect(
    page.getByRole("heading", { name: /ASTEROID EXPLORER/i }),
  ).toBeVisible({ timeout: 15_000 });
  await page.addStyleTag({
    content: "canvas { visibility: hidden !important; }",
  });
  await page.evaluate(async () => {
    await document.fonts.ready;
  });
}

async function scrollSectionToTop(page: Page, selector: string, offset = 80) {
  await page.evaluate(
    ({ selector, offset }) => {
      const element = document.querySelector(selector);
      if (!element) throw new Error(`Missing section ${selector}`);
      const top = element.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: Math.max(0, top), behavior: "auto" });
    },
    { selector, offset },
  );
  await page.waitForTimeout(1000);
  await page.evaluate(async () => {
    const pending = Array.from(document.querySelectorAll("img"))
      .filter((img) => {
        if (img.complete) return false;
        const rect = img.getBoundingClientRect();
        return rect.bottom > 0 && rect.top < window.innerHeight;
      })
      .map(
        (img) =>
          new Promise<void>((resolve) => {
            img.addEventListener("load", () => resolve(), { once: true });
            img.addEventListener("error", () => resolve(), { once: true });
          }),
      );
    await Promise.race([
      Promise.all(pending),
      new Promise((resolve) => setTimeout(resolve, 1500)),
    ]);
    await document.fonts.ready;
  });
}

test.describe("visual regression", () => {
  test.beforeEach(async ({ page }) => {
    await preparePage(page);
  });

  test("home hero at desktop width", async ({ page }) => {
    const errors = collectExternalErrors(page);
    await page.setViewportSize(DESKTOP);
    await openHome(page);
    // Hero fades are delayed on purpose; wait for the last element and the
    // nebula gradients (2.5s delay + 3s duration) to reach their final state.
    await expect
      .poll(
        async () =>
          page
            .locator('button[aria-label="Scroll to the Solar System"]')
            .evaluate((el) => getComputedStyle(el).opacity),
        { timeout: 10_000 },
      )
      .toBe("1");
    await page.waitForTimeout(3200);
    await expect(page).toHaveScreenshot("home-desktop.png");
    expect(errors).toEqual([]);
  });

  test("data hub section", async ({ page }) => {
    await page.setViewportSize(DESKTOP);
    await openHome(page);
    await scrollSectionToTop(page, "#data-hub");
    await expect(page.locator("#data-hub")).toBeInViewport();
    await expect(page).toHaveScreenshot("data-hub-desktop.png");
  });

  test("exoplanet explorer filtered for Kepler-186 f", async ({ page }) => {
    await page.setViewportSize(DESKTOP);
    await openHome(page);
    await scrollSectionToTop(page, "#exoplanets");
    const search = page.getByRole("textbox", {
      name: "Search exoplanets by name or host star",
    });
    await search.fill("Kepler-186 f");
    await expect(page.locator("#exoplanets tbody tr")).toHaveCount(1);
    await expect(page.locator("#exoplanets tbody tr")).toContainText(
      "Kepler-186 f",
    );
    await page.waitForTimeout(300);
    await expect(page).toHaveScreenshot("exoplanets-search-desktop.png");
  });

  test("asteroid explorer filtered to near-Earth objects", async ({ page }) => {
    await page.setViewportSize(DESKTOP);
    await openHome(page);
    await scrollSectionToTop(page, "#asteroids");
    await page
      .locator("#asteroids")
      .getByRole("button", { name: /^NEO\b/ })
      .click();
    await expect(
      page.locator("#asteroids").getByText("Showing 24 of 56 matching objects"),
    ).toBeVisible();
    await page.waitForTimeout(400);
    await expect(page).toHaveScreenshot("asteroids-neo-desktop.png");
  });

  test("home hero at mobile width", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await openHome(page);
    await expect
      .poll(
        async () =>
          page
            .locator('button[aria-label="Scroll to the Solar System"]')
            .evaluate((el) => getComputedStyle(el).opacity),
        { timeout: 10_000 },
      )
      .toBe("1");
    await page.waitForTimeout(3200);
    await expect(page).toHaveScreenshot("home-mobile.png");
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(1);
  });
});
