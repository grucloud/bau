import type { Page } from "@playwright/test";
import { test, expect } from "./fixtures";

const heading = (page: Page) => page.locator("h1");
const click = (page: Page) => page.getByRole("button", { name: "Click" }).click();

test.describe("Bau derive", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("./");
  });

  test("loads without JS errors", async ({ page }) => {
    await expect(page).toHaveTitle("Bau Derive");
    // Both states are empty: so is the derived value
    await expect(heading(page)).toHaveText("");
  });

  test("stays empty while count is 0", async ({ page }) => {
    // Sets msg only
    await click(page);
    await page.waitForTimeout(100);
    await expect(heading(page)).toHaveText("");
  });

  test("follows count once it has been read", async ({ page }) => {
    await click(page);
    // count was not read by the first runs of the derive, it must now be
    // one of its dependencies
    await click(page);
    await expect(heading(page)).toHaveText("hello world, 1");
    await click(page);
    await expect(heading(page)).toHaveText("hello world, 2");
  });

  test("many clicks", async ({ page }) => {
    for (let i = 0; i < 11; i++) await click(page);
    await expect(heading(page)).toHaveText("hello world, 10");
  });

  test("clicks in the same frame", async ({ page }) => {
    // Both states change before bau updates the page
    await page.evaluate(() => {
      const button = document.querySelector("button")!;
      for (let i = 0; i < 4; i++) button.click();
    });
    await expect(heading(page)).toHaveText("hello world, 3");
  });
});
