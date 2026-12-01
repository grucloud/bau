import type { Page } from "@playwright/test";
import { test, expect } from "./fixtures";

const label = (page: Page) => page.getByText(/^Label: /);
const city = (page: Page) => page.getByText(/^City: /);
const setNested = (page: Page) =>
  page.getByRole("button", { name: "Set nested" });
const deepNested = (page: Page) =>
  page.getByRole("button", { name: "Deep nested" });

test.describe("Bau playground", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("./");
  });

  test("loads without JS errors", async ({ page }) => {
    await expect(page).toHaveTitle("Bau.js App built with Vite");
    await expect(page.locator("h1")).toHaveText("Playground");
    await expect(label(page)).toHaveText("Label: Ciao");
    await expect(city(page)).toHaveText("City: barranquilla");
  });

  test("setting a nested property updates the view", async ({ page }) => {
    await setNested(page).click();
    await expect(label(page)).toHaveText("Label: Ciao Mondo");
    // The other property is unchanged
    await expect(city(page)).toHaveText("City: barranquilla");
  });

  test("setting a deeply nested property updates the view", async ({
    page,
  }) => {
    await deepNested(page).click();
    await expect(city(page)).toHaveText("City: Fortaleza");
    await expect(label(page)).toHaveText("Label: Ciao");
  });

  test("both changes add up", async ({ page }) => {
    await setNested(page).click();
    await deepNested(page).click();
    await expect(label(page)).toHaveText("Label: Ciao Mondo");
    await expect(city(page)).toHaveText("City: Fortaleza");
  });

  test("both changes in the same frame", async ({ page }) => {
    // Two clicks dispatched synchronously: bau applies both in one frame
    await page.evaluate(() => {
      const [first, second] = document.querySelectorAll("button");
      first.click();
      second.click();
    });
    await expect(label(page)).toHaveText("Label: Ciao Mondo");
    await expect(city(page)).toHaveText("City: Fortaleza");
  });

  test("clicking again keeps the same values", async ({ page }) => {
    await setNested(page).click();
    await setNested(page).click();
    await deepNested(page).click();
    await deepNested(page).click();
    await expect(label(page)).toHaveText("Label: Ciao Mondo");
    await expect(city(page)).toHaveText("City: Fortaleza");
  });
});
