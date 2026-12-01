import { readFileSync } from "node:fs";
import type { Page } from "@playwright/test";
import { test, expect } from "./fixtures";

type Category = { category: string; score: number };
const DATA: Category[] = JSON.parse(
  readFileSync(new URL("../src/data.json", import.meta.url), "utf8")
);
const AVERAGE = Math.round(DATA.reduce((t, { score }) => t + score, 0) / DATA.length);

const open = async (page: Page) => {
  // Don't depend on Google Fonts
  await page.route(/fonts\.(googleapis|gstatic)\.com/, (route) =>
    route.fulfill({ contentType: "text/css", body: "" })
  );
  await page.goto("./");
};

const result = (page: Page) => page.locator("section.result");
const summary = (page: Page) => page.locator("section.summary");
const overallScore = (page: Page) => result(page).locator(".score");

// Screenshots to compare with the Frontend Mentor design, in test-results/
const screenshot = (page: Page, name: string) =>
  page.screenshot({ path: test.info().outputPath(`${name}.png`), fullPage: true });

test.describe("Results Summary", () => {
  test.beforeEach(async ({ page }) => open(page));

  test("loads without JS errors", async ({ page }) => {
    await expect(page).toHaveTitle(/Result Summary Component/);
    await expect(result(page).getByRole("heading", { level: 1 })).toHaveText("Result");
    await expect(summary(page).getByRole("heading", { level: 1 })).toHaveText("Summary");
  });

  test("shows the overall score, the average of the categories", async ({ page }) => {
    expect(AVERAGE).toBe(76);
    await expect(overallScore(page)).toHaveText(String(AVERAGE));
    await expect(result(page).locator(".score-total")).toHaveText("of 100");
    await expect(result(page).getByRole("heading", { level: 2 })).toHaveText("Great");
    await expect(result(page).locator("p")).toHaveText(
      "You scored higher than 65% of the people who have taken these tests."
    );
  });

  test("shows the score of each category", async ({ page }) => {
    const rows = summary(page).getByRole("listitem");
    await expect(rows).toHaveCount(DATA.length);
    for (const [index, { category, score }] of DATA.entries()) {
      await expect(rows.nth(index).locator("span.category")).toHaveText(category);
      await expect(rows.nth(index).locator(".score")).toHaveText(String(score));
      await expect(rows.nth(index).locator(".score-total")).toHaveText("/100");
      const icon = rows.nth(index).locator("img");
      expect(await icon.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
    }
  });

  test("each category has its own color", async ({ page }) => {
    const colors = await summary(page)
      .getByRole("listitem")
      .evaluateAll((rows) => rows.map((row) => getComputedStyle(row).color));
    expect(new Set(colors).size).toBe(DATA.length);
  });

  test("the Continue button shows keyboard focus", async ({ page }) => {
    const button = page.getByRole("button", { name: "Continue" });
    await button.focus();
    // Focus moved with the keyboard
    await page.keyboard.press("Shift+Tab");
    await page.keyboard.press("Tab");
    await expect(button).toBeFocused();
    await expect(button).not.toHaveCSS("outline-style", "none");
  });
});

test.describe("Results Summary - count up", () => {
  test("the overall score counts up to its value", async ({ page }) => {
    // Pause the clock before the page starts counting
    await page.clock.install({ time: new Date("2026-01-01T00:00:00Z") });
    await page.clock.pauseAt(new Date("2026-01-01T00:00:01Z"));
    await open(page);

    // A few steps of 5ms, plus a frame for bau to update the DOM
    await page.clock.runFor(70);
    const partial = Number(await overallScore(page).textContent());
    expect(partial).toBeGreaterThan(0);
    expect(partial).toBeLessThan(AVERAGE);

    await page.clock.runFor(1000);
    await expect(overallScore(page)).toHaveText(String(AVERAGE));
    // and stops there
    await page.clock.runFor(1000);
    await expect(overallScore(page)).toHaveText(String(AVERAGE));
  });
});

for (const { name, viewport } of [
  { name: "desktop", viewport: { width: 1440, height: 900 } },
  { name: "mobile", viewport: { width: 375, height: 812 } },
]) {
  test.describe(`Results Summary - ${name}`, () => {
    test.use({ viewport });

    test("layout", async ({ page }) => {
      await open(page);
      await expect(overallScore(page)).toHaveText(String(AVERAGE));
      const resultBox = (await result(page).boundingBox())!;
      const summaryBox = (await summary(page).boundingBox())!;
      if (name == "desktop") {
        // Side by side
        expect(summaryBox.x).toBeGreaterThanOrEqual(resultBox.x + resultBox.width - 1);
      } else {
        // Stacked
        expect(summaryBox.y).toBeGreaterThanOrEqual(resultBox.y + resultBox.height - 1);
      }
      await screenshot(page, name);
    });
  });
}
