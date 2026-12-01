import type { Page } from "@playwright/test";
import { test, expect } from "./fixtures";

const open = async (page: Page) => {
  // Don't depend on Google Fonts
  await page.route(/fonts\.(googleapis|gstatic)\.com/, (route) =>
    route.fulfill({ contentType: "text/css", body: "" })
  );
  await page.goto("./");
};

// A css color as the browser computes it
const computed = (page: Page, cssColor: string) =>
  page.evaluate((color) => {
    const probe = document.createElement("div");
    probe.style.color = color;
    document.body.append(probe);
    const value = getComputedStyle(probe).color;
    probe.remove();
    return value;
  }, cssColor);

const card = (page: Page) => page.locator("article");
const titleLink = (page: Page) =>
  page.getByRole("link", { name: "HTML & CSS foundations" });

// Screenshots to compare with the Frontend Mentor design, in test-results/
const screenshot = (page: Page, name: string) =>
  page.screenshot({ path: test.info().outputPath(`${name}.png`), fullPage: true });

test.describe("Blog Preview Card", () => {
  test.beforeEach(async ({ page }) => open(page));

  test("loads without JS errors", async ({ page }) => {
    await expect(page).toHaveTitle(/Blog Preview Card/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "HTML & CSS foundations"
    );
  });

  test("shows the article preview", async ({ page }) => {
    await expect(card(page).locator(".badge")).toHaveText("Learning");
    await expect(card(page).locator(".published-time")).toHaveText(
      "Published 21 Dec 2023"
    );
    await expect(card(page).locator("p")).toHaveText(
      "These languages are the backbone of every website, defining structure, content, and presentation."
    );
    await expect(card(page).locator("figcaption")).toHaveText("Greg Hooper");
    for (const img of await card(page).locator("img").all()) {
      expect(await img.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
    }
    await expect(card(page).getByRole("img", { name: "Greg Hooper" })).toBeVisible();
  });

  test("the title link turns yellow on hover", async ({ page }) => {
    const yellow = await computed(page, "var(--Yellow)");
    await expect(titleLink(page)).not.toHaveCSS("color", yellow);
    await titleLink(page).hover();
    await expect(titleLink(page)).toHaveCSS("color", yellow);
  });

  test("the title link turns yellow with keyboard focus", async ({ page }) => {
    await page.keyboard.press("Tab");
    await expect(titleLink(page)).toBeFocused();
    await expect(titleLink(page)).toHaveCSS("color", await computed(page, "var(--Yellow)"));
  });

  test("the card shadow grows on hover", async ({ page }) => {
    const shadow = () => card(page).evaluate((el) => getComputedStyle(el).boxShadow);
    expect(await shadow()).toContain("8px 8px 0px");
    await card(page).hover();
    await expect.poll(shadow).toContain("16px 16px 0px");
  });
});

for (const { name, viewport } of [
  { name: "desktop", viewport: { width: 1440, height: 900 } },
  { name: "mobile", viewport: { width: 375, height: 812 } },
]) {
  test.describe(`Blog Preview Card - ${name}`, () => {
    test.use({ viewport });

    test("layout", async ({ page }) => {
      await open(page);
      const box = (await card(page).boundingBox())!;
      // At most 384px wide, centered, inside the window
      expect(box.width).toBeLessThanOrEqual(384);
      expect(box.x).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width).toBeLessThanOrEqual(viewport.width);
      const right = viewport.width - (box.x + box.width);
      expect(Math.abs(box.x - right)).toBeLessThan(2);
      await screenshot(page, name);
    });
  });
}
