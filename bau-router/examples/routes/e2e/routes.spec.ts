import type { Page } from "@playwright/test";
import { test, expect } from "./fixtures";

const heading = (page: Page) => page.getByRole("heading", { level: 1 });

// Set on the window: still there after a navigation within the app, gone
// after a page load
const markPage = (page: Page) =>
  page.evaluate(() => ((window as any).notReloaded = true));
const expectNotReloaded = async (page: Page) =>
  expect(await page.evaluate(() => (window as any).notReloaded)).toBe(true);

test.describe("bau-router", () => {
  test("loads the home page without JS errors", async ({ page }) => {
    await page.goto("./");
    await expect(page).toHaveTitle("Bau Router: Routes");
    await expect(heading(page)).toHaveText("Home");
  });

  test("a link goes to a page, without a page load", async ({ page }) => {
    await page.goto("./");
    await markPage(page);
    await page.getByRole("link", { name: "User 1" }).click();
    await expect(page).toHaveURL(/\/users\/1$/);
    await expect(heading(page)).toHaveText("User 1");
    await page.getByRole("link", { name: "Home" }).click();
    await expect(heading(page)).toHaveText("Home");
    await expectNotReloaded(page);
  });

  test("back and forward", async ({ page }) => {
    await page.goto("./");
    await markPage(page);
    await page.getByRole("link", { name: "User 1" }).click();
    await expect(heading(page)).toHaveText("User 1");
    await page.goBack();
    await expect(page).toHaveURL(/\/$/);
    await expect(heading(page)).toHaveText("Home");
    await page.goForward();
    await expect(heading(page)).toHaveText("User 1");
    await expectNotReloaded(page);
  });

  test("the named group of the path is a prop of the page", async ({ page }) => {
    await page.goto("./users/42");
    await expect(heading(page)).toHaveText("User 42");
  });

  test("an unknown path shows the not found page", async ({ page }) => {
    await page.goto("./nope");
    await expect(heading(page)).toHaveText("Not found");
    await page.goto("./users/1/more");
    await expect(heading(page)).toHaveText("Not found");
  });
});
