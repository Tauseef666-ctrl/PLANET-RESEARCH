import { test, expect, type Page } from "@playwright/test";

if (process.platform === "android") {
  Object.defineProperty(process, "platform", { value: "linux" });
}

function collectPageErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  return errors;
}

async function preparePage(page: Page) {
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
      // Ignore unavailable storage.
    }
  });
}

async function openHome(page: Page) {
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(page.getByTestId("loading-screen")).toHaveCount(0, {
    timeout: 15_000,
  });
  await expect(
    page.getByRole("heading", { name: /EXOPLANET DATABASE/i }),
  ).toBeVisible({ timeout: 15_000 });
  await expect(
    page.getByRole("heading", { name: /ASTEROID EXPLORER/i }),
  ).toBeVisible({ timeout: 15_000 });
  await expect(page.getByRole("heading", { name: /Data hub/i })).toBeVisible({
    timeout: 15_000,
  });
  await page.addStyleTag({
    content: "canvas { visibility: hidden !important; }",
  });
}

test.describe("UI smoke tests", () => {
  test.beforeEach(async ({ page }) => {
    await preparePage(page);
  });

  test("exoplanet database searches, filters, paginates, and exports CSV", async ({
    page,
  }) => {
    const errors = collectPageErrors(page);
    await openHome(page);
    const section = page.locator("#exoplanets");

    await expect(
      section.getByRole("heading", { name: /EXOPLANET DATABASE/i }),
    ).toBeVisible();
    await expect(section).toContainText("6,488 of 6,488 confirmed exoplanets");
    await expect(section).toContainText("retrieved 2026-12-26");

    // Search by host name.
    const search = section.getByRole("textbox", {
      name: "Search exoplanets by name or host star",
    });
    await search.fill("Kepler-186 f");
    await expect(section.locator("tbody tr")).toHaveCount(1);
    const row = section.locator("tbody tr").first();
    await expect(row).toContainText("Kepler-186 f");
    await expect(row).toContainText("1.17 R⊕");
    await expect(row).toContainText("177 K");
    await expect(section).toContainText("Showing 1–1 of 1");

    // Download the filtered CSV.
    const downloadPromise = page.waitForEvent("download");
    await section
      .getByRole("button", { name: "Export filtered rows as CSV" })
      .click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe("exoplanets-filtered.csv");
    const stream = await download.createReadStream();
    const chunks: Buffer[] = [];
    for await (const chunk of stream) chunks.push(Buffer.from(chunk));
    const csv = Buffer.concat(chunks).toString("utf8");
    expect(csv.split("\n")[0]).toContain("Name,Host,Discovery Year");
    expect(csv).toContain("Kepler-186 f");

    // Clear search and exercise filters + pagination.
    await section.getByRole("button", { name: "Clear search" }).click();
    await section.getByRole("button", { name: "Show filters" }).click();
    await section
      .getByRole("combobox", { name: "Filter by discovery method" })
      .selectOption("Transit");
    const rows = section.locator("tbody tr");
    await expect(rows).toHaveCount(8);
    await expect(section).toContainText("4,803 of 6,488 confirmed exoplanets");
    await expect(section.locator("tbody tr").first()).toContainText("Transit");
    await expect(section).toContainText("Showing 1–8 of 4,803");

    await section.getByRole("button", { name: "NEXT" }).click();
    await expect(section).toContainText("Showing 9–16 of 4,803");
    await expect(section).toContainText("2 / 601");

    await section.getByRole("button", { name: "CLEAR ALL" }).click();
    await expect(section).toContainText("6,488 of 6,488 confirmed exoplanets");
    await expect(section).toContainText("Showing 1–8 of 6,488");

    // Open a 3D globe view and return to the database.
    await search.fill("Kepler-186 f");
    await section
      .getByRole("button", { name: "Open 3D globe for Kepler-186 f" })
      .click();
    await expect(
      section.getByRole("heading", { name: "Kepler-186 f" }),
    ).toBeVisible();
    await section.getByRole("button", { name: /BACK TO DATABASE/i }).click();
    await expect(
      section.getByRole("heading", { name: /EXOPLANET DATABASE/i }),
    ).toBeVisible();

    expect(errors).toEqual([]);
  });

  test("asteroid explorer filters, searches, expands details, and loads more", async ({
    page,
  }) => {
    const errors = collectPageErrors(page);
    await openHome(page);
    const section = page.locator("#asteroids");

    await expect(section).toContainText(
      "212 selected small bodies from 1,604,145 catalogued",
    );
    await expect(section).toContainText("retrieved 2026-12-26");
    await expect(section).toContainText("56 in snapshot");
    await expect(section).toContainText("16 potentially hazardous");
    await expect(section).toContainText("Showing 24 of 212 matching objects");

    // Category chip filters the grid and marks itself pressed.
    await section.getByRole("button", { name: /^NEO\b/ }).click();
    await expect(
      section.getByRole("button", { name: /^NEO\b/ }),
    ).toHaveAttribute("aria-pressed", "true");
    await expect(section).toContainText("Showing 24 of 56 matching objects");
    await section.getByRole("button", { name: "SHOW 24 MORE" }).click();
    await expect(section).toContainText("Showing 48 of 56 matching objects");

    // Search narrows to one object and details expand on click.
    await section
      .getByRole("textbox", {
        name: "Search asteroids by name, designation, or class",
      })
      .fill("Apophis");
    await expect(section).toContainText("Showing 1 of 1 matching objects");
    const apophis = section
      .getByRole("button")
      .filter({ has: page.getByRole("heading", { name: /Apophis/i }) })
      .first();
    await expect(apophis).toContainText("Apophis");
    await apophis.click();
    await expect(section.getByText("MOID to Earth")).toBeVisible();
    const sbdbLink = section.getByRole("link", { name: "JPL SBDB" });
    await expect(sbdbLink).toBeVisible();
    await expect(sbdbLink).toHaveAttribute(
      "href",
      /ssd\.jpl\.nasa\.gov\/tools\/sbdb_lookup/,
    );

    // Empty state.
    await section
      .getByRole("textbox", {
        name: "Search asteroids by name, designation, or class",
      })
      .fill("zz-not-an-asteroid");
    await expect(
      section.getByText(
        "No asteroids match this search. Try a different name or category.",
      ),
    ).toBeVisible();
    await section
      .getByRole("button", { name: "Clear asteroid search" })
      .click();
    await expect(
      section.getByRole("button", { name: /^NEO\b/ }),
    ).toHaveAttribute("aria-pressed", "true");
    await expect(
      section.getByRole("button", { name: /^All\b/ }),
    ).toHaveAttribute("aria-pressed", "false");
    await expect(section).toContainText("Showing 24 of 56 matching objects");

    expect(errors).toEqual([]);
  });

  test("global search finds and opens an exoplanet", async ({ page }) => {
    const errors = collectPageErrors(page);
    await openHome(page);
    await page
      .getByRole("button", { name: "Search planets, moons, and missions" })
      .click();
    const input = page.getByRole("textbox", { name: "Search the Universe" });
    await expect(input).toBeFocused();
    await input.fill("Kepler-186 f");
    const result = page.getByRole("button", { name: /Kepler-186 f/i }).first();
    await expect(result).toBeVisible();
    await result.click();
    await expect(input).toHaveCount(0);
    await expect(
      page
        .locator("#exoplanets")
        .getByRole("heading", { name: "Kepler-186 f" }),
    ).toBeVisible();
    await expect(page.locator("#exoplanets")).toContainText("Transit");
    await expect(page.locator("#exoplanets")).toContainText("BACK TO DATABASE");
    expect(errors).toEqual([]);
  });

  test("data hub shows derived counts, charts, and sources", async ({
    page,
  }) => {
    const errors = collectPageErrors(page);
    await openHome(page);
    const hub = page.locator("#data-hub");
    await hub.scrollIntoViewIfNeeded();
    await expect(hub).toContainText("Refreshed 26 December 2026");
    for (const [label, value] of [
      ["Planets", "8"],
      ["Confirmed exoplanets", "6,488"],
      ["Known moons", "456"],
      ["Known asteroids", "1,604,145"],
      ["Missions tracked", "22"],
    ] as const) {
      const card = hub.locator("div.rounded-xl", { hasText: label }).first();
      await expect(card).toContainText(value);
    }
    await expect(
      hub.getByRole("img", { name: /Cumulative confirmed exoplanets by year/ }),
    ).toHaveAttribute("aria-label", /2026: 6,488/);
    await expect(
      hub.getByRole("img", { name: /Discovery method share/ }),
    ).toHaveAttribute("aria-label", /Transit 74 percent/);
    await expect(hub).toContainText("NASA Exoplanet Archive");
    await expect(hub).toContainText("JPL Solar System Dynamics (SBDB)");
    await expect(hub).toContainText("CelesTrak");
    expect(errors).toEqual([]);
  });

  test("mobile menu navigates to the satellites page", async ({ page }) => {
    const errors = collectPageErrors(page);
    await page.setViewportSize({ width: 390, height: 844 });
    await openHome(page);
    await page.getByRole("button", { name: "Open site menu" }).click();
    const menu = page.getByRole("dialog", { name: "Site menu" });
    await expect(menu).toBeVisible();
    await menu.getByRole("button", { name: /Satellites/ }).click();
    await expect(menu).toHaveCount(0);
    await expect(
      page.getByRole("heading", { level: 1, name: /Satellites snapshot/i }),
    ).toBeVisible();
    await expect(
      page.locator("p", {
        hasText: "objects sampled from five CelesTrak groups",
      }),
    ).toContainText(/232 objects sampled/);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(1);

    // Satellites page search + filters.
    const search = page.locator("#satellite-search");
    await search.fill("ISS");
    await expect(page.getByText(/Showing \d+ of 232 satellites/)).toBeVisible();
    await expect(page.getByText("Showing 232 of 232 satellites")).toHaveCount(
      0,
    );
    await page.getByRole("button", { name: "Clear search" }).click();
    await expect(page.getByText("Showing 232 of 232 satellites")).toBeVisible();
    await page
      .locator("section")
      .getByRole("group", { name: "Filter by orbit" })
      .getByRole("button", { name: /^LEO/ })
      .click();
    await expect(page.getByText(/Showing \d+ of 232 satellites/)).toBeVisible();
    await page.getByRole("button", { name: "Clear filters" }).first().click();
    await expect(page.getByText("Showing 232 of 232 satellites")).toBeVisible();
    expect(errors).toEqual([]);
  });
});
