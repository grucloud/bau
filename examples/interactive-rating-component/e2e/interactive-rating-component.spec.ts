import type { Page } from "@playwright/test";
import { test, expect } from "./fixtures";

const ratings = (page: Page) => page.locator("form.panel ul li");
const rating = (page: Page, value: number) =>
  ratings(page).filter({ hasText: new RegExp(`^${value}$`) });
const submit = (page: Page) => page.getByRole("button", { name: "Submit" });
const thankYou = (page: Page) =>
  page.getByRole("heading", { name: "Thank you" });
const badge = (page: Page) => page.locator(".thankyou .badge");

const imageLoaded = (page: Page, alt: string) =>
  page
    .getByAltText(alt)
    .evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0);

test.describe("Interactive Rating Component", () => {
  test("loads without JS errors", async ({ page }) => {
    await page.goto("./");
    await expect(page).toHaveTitle(/Interactive Rating Component/);
    await expect(
      page.getByRole("heading", { name: "How did we do?" })
    ).toBeVisible();
    await expect(ratings(page)).toHaveText(["1", "2", "3", "4", "5"]);
    await expect(page.locator("form.panel ul li.active")).toHaveCount(0);
    await expect.poll(() => imageLoaded(page, "star")).toBe(true);
  });

  test("selects one rating at a time", async ({ page }) => {
    await page.goto("./");
    await rating(page, 3).click();
    await expect(rating(page, 3)).toHaveClass("active");
    await expect(page.locator("form.panel ul li.active")).toHaveCount(1);

    await rating(page, 5).click();
    await expect(rating(page, 5)).toHaveClass("active");
    await expect(rating(page, 3)).not.toHaveClass("active");
    await expect(page.locator("form.panel ul li.active")).toHaveCount(1);
  });

  test("submit is disabled until a rating is selected", async ({ page }) => {
    await page.goto("./");
    await expect(submit(page)).toBeDisabled();
    await rating(page, 2).click();
    await expect(submit(page)).toBeEnabled();
  });

  test("submits the rating and shows the thank you panel", async ({
    page,
  }) => {
    await page.goto("./");
    await rating(page, 4).click();
    await submit(page).click();

    await expect(thankYou(page)).toBeVisible();
    await expect(badge(page)).toHaveText("You selected 4 out of 5");
    await expect.poll(() => imageLoaded(page, "Thank you")).toBe(true);
  });

  test("keeps the rating in the url", async ({ page }) => {
    await page.goto("./");
    await rating(page, 3).click();
    await expect(page).toHaveURL(/\?rating=3$/);
    await submit(page).click();
    await expect(page).toHaveURL(/\?rating=3&submitted=true$/);

    // Reloading shows the same state
    await page.reload();
    await expect(badge(page)).toHaveText("You selected 3 out of 5");
  });

  test("restores a selected rating from the url", async ({ page }) => {
    await page.goto("./?rating=2");
    await expect(rating(page, 2)).toHaveClass("active");
    await expect(submit(page)).toBeEnabled();
  });

  test("restores a submitted rating from the url", async ({ page }) => {
    await page.goto("./?rating=5&submitted=true");
    await expect(thankYou(page)).toBeVisible();
    await expect(badge(page)).toHaveText("You selected 5 out of 5");
  });
});
