import type { Page } from "@playwright/test";
import { test, expect } from "./fixtures";

test.beforeEach(async ({ page }) => {
  // Don't depend on Google Fonts
  await page.route(/fonts\.(googleapis|gstatic)\.com/, (route) =>
    route.fulfill({ contentType: "text/css", body: "" })
  );
  await page.goto("./");
});

const section = (page: Page, title: string) =>
  page.getByRole("heading", { name: title });
// The list following a heading
const listAfter = (page: Page, title: string) =>
  page
    .getByRole("heading", { level: 2, name: title, exact: true })
    .locator("xpath=following-sibling::*[self::ul or self::ol][1]");

// Screenshots to compare with the Frontend Mentor design, in test-results/
const screenshot = (page: Page, name: string) =>
  page.screenshot({ path: test.info().outputPath(`${name}.png`), fullPage: true });

test.describe("Recipe Page", () => {
  test("loads without JS errors", async ({ page }) => {
    await expect(page).toHaveTitle(/Recipe Page/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Simple Omelette Recipe"
    );
    const image = page.getByRole("img", { name: "An omelette on a plate" });
    await expect(image).toBeVisible();
    expect(
      await image.evaluate((el: HTMLImageElement) => el.naturalWidth)
    ).toBeGreaterThan(0);
  });

  test("shows the sections in order", async ({ page }) => {
    await expect(page.locator("h1, h2, h3")).toHaveText([
      "Simple Omelette Recipe",
      "Preparation Time",
      "Ingredients",
      "Instructions",
      "Nutrition",
    ]);
  });

  test("shows the preparation time", async ({ page }) => {
    await expect(page.locator(".preparation-time li")).toHaveText([
      "Total: Approximately 10 minutes",
      "Preparation: 5 minutes",
      "Cooking: 5 minutes",
    ]);
  });

  test("lists the ingredients", async ({ page }) => {
    const ingredients = listAfter(page, "Ingredients").locator("li");
    await expect(ingredients).toHaveCount(5);
    await expect(ingredients.first()).toHaveText("2-3 large eggs");
    await expect(ingredients.last()).toHaveText(
      "Optional fillings: cheese, diced vegetables, cooked meats, herbs"
    );
  });

  test("lists the instructions as numbered steps", async ({ page }) => {
    const steps = listAfter(page, "Instructions");
    await expect(steps).toHaveJSProperty("tagName", "OL");
    await expect(steps.locator("li strong")).toHaveText([
      "Beat the eggs:",
      "Heat the pan:",
      "Add fillings (optional):",
      "Fold and serve:",
      "Enjoy:",
    ]);
  });

  test("shows the nutrition table", async ({ page }) => {
    await expect(section(page, "Nutrition")).toBeVisible();
    const rows = page.getByRole("table").getByRole("row");
    await expect(rows).toHaveCount(4);
    for (const [name, value] of [
      ["Calories", "277kcal"],
      ["Carbs", "0g"],
      ["Protein", "20g"],
      ["Fat", "22g"],
    ]) {
      const row = page.getByRole("row", { name });
      await expect(row.getByRole("rowheader")).toHaveText(name);
      await expect(row.getByRole("cell")).toHaveText(value);
    }
  });
});

for (const { name, viewport } of [
  { name: "desktop", viewport: { width: 1440, height: 900 } },
  { name: "mobile", viewport: { width: 375, height: 812 } },
]) {
  test.describe(`Recipe Page - ${name}`, () => {
    test.use({ viewport });

    test("layout", async ({ page }) => {
      const card = (await page.locator("article").boundingBox())!;
      // The card fits the window, centered on desktop
      expect(card.x).toBeGreaterThanOrEqual(0);
      expect(card.x + card.width).toBeLessThanOrEqual(viewport.width);
      if (name == "desktop") {
        const right = viewport.width - (card.x + card.width);
        expect(Math.abs(card.x - right)).toBeLessThan(2);
      }
      await screenshot(page, name);
    });
  });
}
