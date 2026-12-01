import type { Page } from "@playwright/test";
import { test, expect } from "./fixtures";

const TITLES = [
  "Social Media 10x Faster with AI",
  "Manage multiple accounts and platforms.",
  "Maintain a consistent posting schedule.",
  "Schedule to social media.",
  "Grow followers with non-stop content.",
  "> 56%",
  "Create and schedule content quicker.",
  "Write your content using AI.",
];

const open = async (page: Page) => {
  // Don't depend on Google Fonts
  await page.route(/fonts\.(googleapis|gstatic)\.com/, (route) =>
    route.fulfill({ contentType: "text/css", body: "" })
  );
  await page.goto("./");
};

const card = (page: Page, n: number) => page.locator(`section.section${n}`);
const box = async (page: Page, n: number) => (await card(page, n).boundingBox())!;

// Screenshots to compare with the Frontend Mentor design, in test-results/
const screenshot = (page: Page, name: string) =>
  page.screenshot({ path: test.info().outputPath(`${name}.png`), fullPage: true });

test.describe("Bento Grid", () => {
  test.beforeEach(async ({ page }) => open(page));

  test("loads without JS errors", async ({ page }) => {
    await expect(page).toHaveTitle("Frontend Mentor Bento Grid");
    await expect(page.locator("section")).toHaveCount(8);
  });

  test("shows each card's title", async ({ page }) => {
    for (const [index, title] of TITLES.entries()) {
      await expect(card(page, index + 1).locator("h1")).toHaveText(title);
    }
    await expect(card(page, 1).locator("p")).toHaveText("Over 4,000 5-star reviews");
    await expect(card(page, 6).locator("p")).toHaveText("faster audience growth");
  });

  test("loads every illustration", async ({ page }) => {
    const images = page.locator("section img");
    await expect(images).toHaveCount(8);
    for (const image of await images.all()) {
      await expect
        .poll(() => image.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0))
        .toBe(true);
    }
  });
});

test.describe("Bento Grid - desktop", () => {
  test.use({ viewport: { width: 1440, height: 1000 } });

  test("lays out the cards in a 4 column grid", async ({ page }) => {
    await open(page);
    const [s1, s2, s3, s4, s5, s6, s7, s8] = await Promise.all(
      [1, 2, 3, 4, 5, 6, 7, 8].map((n) => box(page, n))
    );
    // Column 1: card 7 above card 8
    expect(s7.x).toBeLessThan(s1.x);
    expect(s8.y).toBeGreaterThan(s7.y);
    expect(Math.abs(s8.x - s7.x)).toBeLessThan(2);
    // Card 1 spans columns 2 and 3, above cards 2 and 3
    expect(Math.abs(s2.x - s1.x)).toBeLessThan(2);
    expect(s1.width).toBeGreaterThan(s2.width * 1.8);
    expect(s3.x).toBeGreaterThan(s2.x);
    expect(s2.y).toBeGreaterThan(s1.y);
    // Card 4 on the right, as tall as the first three rows
    expect(s4.x).toBeGreaterThan(s3.x + s3.width - 1);
    expect(s4.height).toBeGreaterThan(s2.height);
    // Bottom row: card 6, then card 5 spanning two columns
    expect(s6.y).toBeGreaterThan(s2.y + s2.height - 1);
    expect(s5.x).toBeGreaterThan(s6.x);
    expect(s5.width).toBeGreaterThan(s6.width * 1.8);
    await screenshot(page, "desktop");
  });
});

test.describe("Bento Grid - mobile", () => {
  test.use({ viewport: { width: 375, height: 812 } });

  test("stacks the cards in order", async ({ page }) => {
    await open(page);
    const boxes = await Promise.all([1, 2, 3, 4, 5, 6, 7, 8].map((n) => box(page, n)));
    for (let i = 1; i < boxes.length; i++) {
      expect(boxes[i].y).toBeGreaterThan(boxes[i - 1].y);
      expect(Math.abs(boxes[i].x - boxes[0].x)).toBeLessThan(2);
    }
    // No horizontal scrolling
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth)
    ).toBeLessThanOrEqual(375);
    await screenshot(page, "mobile");
  });
});
