import type { Page } from "@playwright/test";
import { test, expect } from "./fixtures";

const heading = (page: Page) => page.getByRole("heading", { level: 1 });

// Set on the window: still there after a navigation within the app, gone
// after a page load
const markPage = (page: Page) =>
  page.evaluate(() => ((window as any).notReloaded = true));
const expectNotReloaded = async (page: Page) =>
  expect(await page.evaluate(() => (window as any).notReloaded)).toBe(true);

test.describe("routing without a router", () => {
  test("loads the home page without JS errors", async ({ page }) => {
    await page.goto("./");
    await expect(page).toHaveTitle("Bau Router: No Router");
    await expect(heading(page)).toHaveText("Home");
  });

  test("a link goes to a page, without a page load", async ({ page }) => {
    await page.goto("./");
    await markPage(page);
    await page.getByRole("link", { name: "About" }).click();
    await expect(page).toHaveURL(/\/about$/);
    await expect(heading(page)).toHaveText("About");
    await page.getByRole("link", { name: "Home" }).click();
    await expect(heading(page)).toHaveText("Home");
    await expectNotReloaded(page);
  });

  test("back and forward", async ({ page }) => {
    await page.goto("./");
    await markPage(page);
    await page.getByRole("link", { name: "About" }).click();
    await expect(heading(page)).toHaveText("About");
    await page.goBack();
    await expect(page).toHaveURL(/\/$/);
    await expect(heading(page)).toHaveText("Home");
    await page.goForward();
    await expect(heading(page)).toHaveText("About");
    await expectNotReloaded(page);
  });

  test("a click with a modifier key is left to the browser", async ({
    page,
  }) => {
    await page.goto("./");
    const [newPage] = await Promise.all([
      page.context().waitForEvent("page"),
      page
        .getByRole("link", { name: "About" })
        .click({ modifiers: ["ControlOrMeta"] }),
    ]);
    await expect(heading(newPage)).toHaveText("About");
    // The current page has not navigated
    await expect(page).toHaveURL(/\/$/);
    await expect(heading(page)).toHaveText("Home");
  });

  test("a direct visit renders its page", async ({ page }) => {
    await page.goto("./about");
    await expect(heading(page)).toHaveText("About");
  });

  test("an unknown path shows the not found page", async ({ page }) => {
    await page.goto("./nope");
    await expect(heading(page)).toHaveText("Not found");
  });
});
