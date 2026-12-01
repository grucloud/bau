import { test, expect } from "./fixtures";

test.describe("Bau with Tailwind", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("./");
  });

  test("loads without JS errors", async ({ page }) => {
    await expect(page).toHaveTitle("Bau with Tailwind");
    await expect(page.locator("h1")).toHaveText("Bau Tailwind");
  });

  test("applies the Tailwind utility classes", async ({ page }) => {
    const h1 = page.locator("h1");
    await expect(h1).toHaveClass("text-3xl font-bold underline text-gray-500");
    // text-3xl: 1.875rem
    await expect(h1).toHaveCSS("font-size", "30px");
    // font-bold
    await expect(h1).toHaveCSS("font-weight", "700");
    // underline
    await expect(h1).toHaveCSS("text-decoration-line", "underline");
    // text-gray-500: #6b7280
    await expect(h1).toHaveCSS("color", "rgb(107, 114, 128)");
  });

  test("applies the Tailwind base styles", async ({ page }) => {
    // Preflight removes the default heading margin
    await expect(page.locator("h1")).toHaveCSS("margin-top", "0px");
    await expect(page.locator("body")).toHaveCSS("margin", "0px");
  });

  test("only generates the classes that are used", async ({ page }) => {
    // Tailwind scans the sources: an unused class has no CSS
    const unusedRuleExists = await page.evaluate(() =>
      [...document.styleSheets].some((sheet) =>
        [...sheet.cssRules].some((rule) =>
          (rule as CSSStyleRule).selectorText?.includes(".text-9xl")
        )
      )
    );
    expect(unusedRuleExists).toBe(false);
  });
});
