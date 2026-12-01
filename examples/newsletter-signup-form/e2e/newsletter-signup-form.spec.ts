import type { Page } from "@playwright/test";
import { test, expect } from "./fixtures";

const email = (page: Page) => page.getByPlaceholder("email@company.com");
const subscribe = (page: Page) =>
  page.getByRole("button", { name: "Subscribe to monthly newsletter" });
const error = (page: Page) => page.getByText("Valid email required");
const thanks = (page: Page) =>
  page.getByRole("heading", { name: "Thanks for subscribing!" });

const imageLoaded = (page: Page, src: string) =>
  page
    .locator(`img[src$="${src}"]`)
    .evaluate((el: HTMLImageElement) => el.naturalWidth > 0);

test.describe("Newsletter Signup Form", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("./");
  });

  test("loads without JS errors", async ({ page }) => {
    await expect(page).toHaveTitle(/Newsletter Signup Form/);
    await expect(
      page.getByRole("heading", { name: "Stay updated!" })
    ).toBeVisible();
    await expect(page.locator("form li")).toHaveCount(3);
  });

  test("no error is shown before the user types", async ({ page }) => {
    await expect(error(page)).toBeHidden();
  });

  test("an empty email is not submitted", async ({ page }) => {
    await subscribe(page).click();
    await expect(thanks(page)).toBeHidden();
    await expect(error(page)).toBeVisible();
  });

  test("an invalid email shows the error", async ({ page }) => {
    await email(page).fill("not-an-email");
    await subscribe(page).click();

    await expect(error(page)).toBeVisible();
    await expect(thanks(page)).toBeHidden();
  });

  test("a valid email shows the thank you message", async ({ page }) => {
    await email(page).fill("ash@loremcompany.com");
    await subscribe(page).click();

    await expect(thanks(page)).toBeVisible();
    await expect(page.locator("strong")).toHaveText("ash@loremcompany.com");
    expect(await imageLoaded(page, "icon-success.svg")).toBe(true);
  });

  test("dismiss goes back to an empty form", async ({ page }) => {
    await email(page).fill("ash@loremcompany.com");
    await subscribe(page).click();
    await expect(thanks(page)).toBeVisible();

    await page.getByRole("button", { name: "Dismiss message" }).click();
    await expect(
      page.getByRole("heading", { name: "Stay updated!" })
    ).toBeVisible();
    await expect(email(page)).toHaveValue("");
    await expect(error(page)).toBeHidden();
  });
});

// The <picture> shows the illustration matching the screen width
const illustration = (page: Page) => page.locator("aside picture img");
const shownSource = (page: Page) =>
  illustration(page).evaluate((el: HTMLImageElement) => ({
    src: el.currentSrc,
    loaded: el.complete && el.naturalWidth > 0,
  }));

test.describe("Newsletter Signup Form - desktop", () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test("shows the desktop illustration", async ({ page }) => {
    await page.goto("./");
    await expect(illustration(page)).toBeVisible();
    await expect
      .poll(() => shownSource(page))
      .toEqual({
        src: expect.stringMatching(/illustration-sign-up-desktop\.svg$/),
        loaded: true,
      });
  });
});

test.describe("Newsletter Signup Form - mobile", () => {
  test.use({ viewport: { width: 375, height: 812 } });

  test("shows the mobile illustration", async ({ page }) => {
    await page.goto("./");
    await expect(
      page.getByRole("heading", { name: "Stay updated!" })
    ).toBeVisible();
    await expect
      .poll(() => shownSource(page))
      .toEqual({
        src: expect.stringMatching(/illustration-sign-up-mobile\.svg$/),
        loaded: true,
      });
    // Displayed at the mobile size
    const box = await illustration(page).boundingBox();
    expect(box).toMatchObject({ width: 375, height: 284 });
  });
});
