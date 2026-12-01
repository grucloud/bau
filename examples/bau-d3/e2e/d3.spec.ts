import { test, expect } from "./fixtures";
import { SOSurvey } from "../src/soSurvey.js";

test.describe("Bau D3", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("./");
  });

  test("loads without JS errors", async ({ page }) => {
    await expect(page).toHaveTitle("Bau D3");
    await expect(page.locator("h1")).toHaveText("Bau integration with D3");
    await expect(page.locator("#container svg")).toBeVisible();
  });

  test("renders one bar per language", async ({ page }) => {
    await expect(page.locator("#container svg rect.bar")).toHaveCount(
      SOSurvey.length
    );
    await expect(page.locator("#container svg text.value")).toHaveText(
      SOSurvey.map(({ value }) => `${value}%`)
    );
  });

  test("renders the axes and labels", async ({ page }) => {
    const svg = page.locator("#container svg");
    await expect(svg.locator("text.title")).toHaveText(
      "Most loved programming languages in 2018"
    );
    await expect(svg.locator("text.label")).toHaveText([
      "Love meter (%)",
      "Languages",
    ]);
    for (const { language } of SOSurvey) {
      await expect(
        svg.locator(".tick text").getByText(language, { exact: true })
      ).toHaveCount(1);
    }
  });

  test("bar heights follow the data", async ({ page }) => {
    const heights = await page
      .locator("#container svg rect.bar")
      .evaluateAll((rects) =>
        rects.map((r) => Number(r.getAttribute("height")))
      );
    const values = SOSurvey.map(({ value }) => value);
    // Taller bar <=> bigger value
    for (let i = 1; i < values.length; i++) {
      expect(Math.sign(heights[i - 1] - heights[i])).toBe(
        Math.sign(values[i - 1] - values[i])
      );
    }
  });
});
