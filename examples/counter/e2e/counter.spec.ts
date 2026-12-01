import type { Page } from "@playwright/test";
import { test, expect } from "./fixtures";

const counter = (page: Page) => page.locator("#app > span");
const increment = (page: Page) => page.getByRole("button", { name: "Increment" });
const decrement = (page: Page) => page.getByRole("button", { name: "Decrement" });
const value = async (page: Page, expected: number) =>
  expect(counter(page)).toHaveText(`❤️ ${expected} 👍👎`);

test.describe("Counter", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("./");
  });

  test("loads without JS errors", async ({ page }) => {
    await expect(page).toHaveTitle("Counter App with Bau.js");
    await value(page, 0);
    await expect(increment(page)).toHaveText("👍");
    await expect(decrement(page)).toHaveText("👎");
  });

  test("increments", async ({ page }) => {
    await increment(page).click();
    await value(page, 1);
    await increment(page).click();
    await value(page, 2);
  });

  test("decrements below zero", async ({ page }) => {
    await decrement(page).click();
    await value(page, -1);
    await decrement(page).click();
    await value(page, -2);
  });

  test("increments and decrements", async ({ page }) => {
    for (let i = 0; i < 5; i++) await increment(page).click();
    for (let i = 0; i < 2; i++) await decrement(page).click();
    await value(page, 3);
  });

  test("counts every click made in the same frame", async ({ page }) => {
    // Clicks dispatched synchronously, before bau updates the page
    await page.evaluate(() => {
      const [up, down] = document.querySelectorAll("button");
      for (let i = 0; i < 10; i++) up.click();
      down.click();
    });
    await value(page, 9);
  });

  test("works with the keyboard", async ({ page }) => {
    await page.keyboard.press("Tab");
    await expect(increment(page)).toBeFocused();
    await page.keyboard.press("Enter");
    await page.keyboard.press("Space");
    await value(page, 2);
    await page.keyboard.press("Tab");
    await page.keyboard.press("Enter");
    await value(page, 1);
  });
});
