import type { Page } from "@playwright/test";
import { test, expect } from "./fixtures";

const scrollNumber = (page: Page) => page.locator(".scroll-number");

// Number of "scroll" listeners currently registered on window
const scrollListeners = (page: Page) =>
  page.evaluate(() => (window as any).__scrollListeners as number);

test.describe("Bau Lifecycle", () => {
  test.beforeEach(async ({ page }) => {
    // Count the scroll listeners added and removed on window
    await page.addInitScript(() => {
      const w = window as any;
      w.__scrollListeners = 0;
      const add = window.addEventListener.bind(window);
      const remove = window.removeEventListener.bind(window);
      window.addEventListener = (type: string, ...rest: any[]) => {
        if (type == "scroll") w.__scrollListeners++;
        return (add as any)(type, ...rest);
      };
      window.removeEventListener = (type: string, ...rest: any[]) => {
        if (type == "scroll") w.__scrollListeners--;
        return (remove as any)(type, ...rest);
      };
    });
    await page.goto("./");
  });

  test("loads without JS errors", async ({ page }) => {
    await expect(page).toHaveTitle("Bau Lifecycle");
    await expect(page.locator("h1")).toHaveText("Bau Lifecycle methods");
    await expect(page.locator("li")).toHaveCount(1000);
    await expect(page.locator("li").last()).toHaveText("index 999");
    await expect(scrollNumber(page)).toHaveText("scroll: 0");
  });

  test("bauMounted adds the scroll listener", async ({ page }) => {
    await expect.poll(() => scrollListeners(page)).toBe(1);
  });

  test("shows the scroll position", async ({ page }) => {
    await expect.poll(() => scrollListeners(page)).toBe(1);

    await page.evaluate(() => window.scrollTo(0, 500));
    await expect(scrollNumber(page)).toHaveText("scroll: 500");

    await page.evaluate(() => window.scrollTo(0, 0));
    await expect(scrollNumber(page)).toHaveText("scroll: 0");
  });

  test("bauUnmounted removes the scroll listener", async ({ page }) => {
    await expect.poll(() => scrollListeners(page)).toBe(1);

    // Remove the app from the document
    await page.evaluate(() => document.getElementById("app")!.replaceChildren());
    await expect.poll(() => scrollListeners(page)).toBe(0);
  });
});
