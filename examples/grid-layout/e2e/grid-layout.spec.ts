import type { Page } from "@playwright/test";
import { test, expect } from "./fixtures";

const header = (page: Page) => page.getByRole("banner");
const main = (page: Page) => page.getByRole("main");
const footer = (page: Page) => page.getByRole("contentinfo");
const box = async (locator: ReturnType<typeof main>) => (await locator.boundingBox())!;

// Screenshots of the layout, in test-results/
const screenshot = (page: Page, name: string) =>
  page.screenshot({ path: test.info().outputPath(`${name}.png`), fullPage: true });

test.describe("Grid layout", () => {
  test("loads without JS errors", async ({ page }) => {
    await page.goto("./");
    await expect(page).toHaveTitle("Layout");
    await expect(header(page).getByRole("heading")).toHaveText("Header");
    await expect(main(page)).toHaveText("Home");
  });

  test("shows the current year in the footer", async ({ page }) => {
    await page.clock.setFixedTime(new Date("2031-06-15T12:00:00Z"));
    await page.goto("./");
    await expect(footer(page)).toHaveText("Copyright © 2031");
  });
});

for (const { name, viewport } of [
  { name: "desktop", viewport: { width: 1440, height: 900 } },
  { name: "mobile", viewport: { width: 375, height: 667 } },
]) {
  test.describe(`Grid layout - ${name}`, () => {
    test.use({ viewport });

    test.beforeEach(async ({ page }) => {
      await page.goto("./");
    });

    test("fills the window without scrollbars", async ({ page }) => {
      const size = await page.evaluate(() => ({
        width: document.documentElement.scrollWidth,
        height: document.documentElement.scrollHeight,
      }));
      expect(size.width).toBeLessThanOrEqual(viewport.width);
      expect(size.height).toBeLessThanOrEqual(viewport.height);
      await screenshot(page, name);
    });

    test("header on top, footer at the bottom, main in between", async ({ page }) => {
      const h = await box(header(page));
      const m = await box(main(page));
      const f = await box(footer(page));
      expect(h.y).toBe(0);
      expect(m.y).toBeGreaterThanOrEqual(h.y + h.height - 1);
      expect(f.y).toBeGreaterThanOrEqual(m.y + m.height - 1);
      // The footer ends at the bottom of the window
      expect(f.y + f.height).toBeCloseTo(viewport.height, 0);
      // Each part spans the full width
      for (const part of [h, m, f]) {
        expect(part.x).toBe(0);
        expect(part.width).toBeCloseTo(viewport.width, 0);
      }
    });

    test("long content pushes the footer down", async ({ page }) => {
      await page.evaluate(() => {
        document.querySelector("main")!.textContent = "Lorem ipsum ".repeat(5000);
      });
      const m = await box(main(page));
      const f = await box(footer(page));
      expect(f.y).toBeGreaterThanOrEqual(m.y + m.height - 1);
      expect(f.y).toBeGreaterThan(viewport.height);
      // Still no horizontal scrollbar
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth)
      ).toBeLessThanOrEqual(viewport.width);
    });
  });
}
