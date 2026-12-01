import { test, expect } from "./fixtures";

test.describe("Age Calculator App", () => {
  test("loads without JS errors", async ({ page }) => {
    await page.goto("./");
    await expect(page).toHaveTitle(/Age Calculator App/);
    await expect(page.locator("form")).toBeVisible();
    await expect(page.locator(".age-result .timeunit")).toHaveText([
      "--",
      "--",
      "--",
    ]);
  });

  test("computes the age after submitting a date of birth", async ({
    page,
  }) => {
    await page.goto("./");

    await page.getByPlaceholder("DD").fill("15");
    await page.getByPlaceholder("MM").fill("06");
    await page.getByPlaceholder("YYYY").fill("1990");
    await page.getByRole("button", { name: "submit" }).click();

    const results = page.locator(".age-result .timeunit");
    // Auto-retries until the "--" placeholders are replaced by numbers.
    await expect(results).toHaveText([/^\d+$/, /^\d+$/, /^\d+$/]);

    const [years, months, days] = await results.allTextContents();

    // The app uses 365-day years, so allow ±1 year of drift.
    const expectedYears = new Date().getFullYear() - 1990;
    expect(Math.abs(Number(years) - expectedYears)).toBeLessThanOrEqual(1);
    expect(Number(months)).toBeGreaterThanOrEqual(0);
    expect(Number(months)).toBeLessThan(12);
    expect(Number(days)).toBeGreaterThanOrEqual(0);
    expect(Number(days)).toBeLessThan(31);
  });
});
