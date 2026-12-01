import type { Page } from "@playwright/test";
import { test, expect } from "./fixtures";

const QUESTIONS = [
  "What is Frontend Mentor, and how will it help me?",
  "Is Frontend Mentor free?",
  "Can I use Frontend Mentor projects in my portfolio?",
  "How can I get help if I'm stuck on a challenge?",
];

const open = async (page: Page) => {
  // Don't depend on Google Fonts
  await page.route(/fonts\.(googleapis|gstatic)\.com/, (route) =>
    route.fulfill({ contentType: "text/css", body: "" })
  );
  await page.goto("./");
};

const item = (page: Page, index: number) => page.locator("details").nth(index);
const question = (page: Page, index: number) => item(page, index).locator("summary");
const answer = (page: Page, index: number) => item(page, index).locator("p");
// The index of the open answers
const openItems = (page: Page) =>
  page
    .locator("details")
    .evaluateAll((items) =>
      items.flatMap((el, index) => ((el as HTMLDetailsElement).open ? [index] : []))
    );
// The icon after a question: plus or minus
const icon = (page: Page, index: number) =>
  question(page, index).evaluate((el) =>
    getComputedStyle(el, "::after").content.includes("minus") ? "minus" : "plus"
  );

// Screenshots to compare with the Frontend Mentor design, in test-results/
const screenshot = (page: Page, name: string) =>
  page.screenshot({ path: test.info().outputPath(`${name}.png`), fullPage: true });

test.describe("FAQ accordion", () => {
  test.beforeEach(async ({ page }) => open(page));

  test("loads without JS errors", async ({ page }) => {
    await expect(page).toHaveTitle(/Faq Accordion/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("FAQs");
    await expect(page.locator("summary")).toHaveText(QUESTIONS);
  });

  test("the first answer is open", async ({ page }) => {
    expect(await openItems(page)).toEqual([0]);
    await expect(answer(page, 0)).toBeVisible();
    await expect(answer(page, 1)).toBeHidden();
    expect(await icon(page, 0)).toBe("minus");
    expect(await icon(page, 1)).toBe("plus");
  });

  test("opening a question closes the open one", async ({ page }) => {
    await question(page, 2).click();
    expect(await openItems(page)).toEqual([2]);
    await expect(answer(page, 2)).toBeVisible();
    await expect(answer(page, 2)).toContainText("showcase your skills");
    await expect(answer(page, 0)).toBeHidden();
    expect(await icon(page, 2)).toBe("minus");
    expect(await icon(page, 0)).toBe("plus");
  });

  test("clicking an open question closes it", async ({ page }) => {
    await question(page, 0).click();
    expect(await openItems(page)).toEqual([]);
    await expect(answer(page, 0)).toBeHidden();
  });

  test("works with the keyboard", async ({ page }) => {
    await page.keyboard.press("Tab");
    await expect(question(page, 0)).toBeFocused();
    await page.keyboard.press("Enter");
    expect(await openItems(page)).toEqual([]);

    await page.keyboard.press("Tab");
    await expect(question(page, 1)).toBeFocused();
    await page.keyboard.press("Space");
    expect(await openItems(page)).toEqual([1]);
    await expect(answer(page, 1)).toBeVisible();
  });

  test("loads the icons", async ({ page }) => {
    const star = page.locator("h1 img");
    expect(await star.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
  });
});

for (const { name, viewport } of [
  { name: "desktop", viewport: { width: 1440, height: 900 } },
  { name: "mobile", viewport: { width: 375, height: 812 } },
]) {
  test.describe(`FAQ accordion - ${name}`, () => {
    test.use({ viewport });

    test("layout", async ({ page }) => {
      await open(page);
      // No horizontal scrolling
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth)
      ).toBeLessThanOrEqual(viewport.width);
      const card = (await page.locator("article").boundingBox())!;
      const right = viewport.width - (card.x + card.width);
      expect(Math.abs(card.x - right)).toBeLessThan(2);
      await screenshot(page, name);
    });
  });
}
