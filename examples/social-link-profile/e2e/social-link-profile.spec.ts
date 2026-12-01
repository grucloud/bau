import type { Page } from "@playwright/test";
import { test, expect } from "./fixtures";

const LINKS = [
  ["GitHub", "https://github.com"],
  ["Frontend Mentor", "https://www.frontendmentor.io"],
  ["LinkedIn", "https://linkedin.com"],
  ["Twitter", "https://twitter.com"],
  ["Instagram", "https://instagram.com"],
];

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

// Screenshots to compare with the Frontend Mentor design, in test-results/
const screenshot = (page: Page, name: string) =>
  page.screenshot({ path: test.info().outputPath(`${name}.png`), fullPage: true });

test.describe("Social Links Profile", () => {
  test.beforeEach(async ({ page }) => open(page));

  test("loads without JS errors", async ({ page }) => {
    await expect(page).toHaveTitle(/Social Link Profile/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Jessica Randall");
  });

  test("shows the profile", async ({ page }) => {
    const avatar = page.getByRole("img", { name: "Jessica Randall" });
    await expect(avatar).toBeVisible();
    expect(await avatar.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
    await expect(page.locator(".location")).toHaveText("London, United Kingdom");
    await expect(page.getByText("Front-end developer and avid reader.")).toBeVisible();
  });

  test("lists the social links", async ({ page }) => {
    const links = page.getByRole("link");
    await expect(links).toHaveText(LINKS.map(([name]) => name));
    for (const [name, href] of LINKS) {
      await expect(page.getByRole("link", { name })).toHaveAttribute("href", href);
    }
  });

  test("a link turns green on hover", async ({ page }) => {
    const link = page.getByRole("link", { name: "GitHub" });
    const green = await computed(page, "var(--green)");
    expect(await link.evaluate((el) => getComputedStyle(el).backgroundColor)).not.toBe(green);
    await link.hover();
    await expect
      .poll(() => link.evaluate((el) => getComputedStyle(el).backgroundColor))
      .toBe(green);
    await expect(link).toHaveCSS("color", await computed(page, "var(--grey-900)"));
  });

  test("a link turns green with keyboard focus", async ({ page }) => {
    await page.keyboard.press("Tab");
    const link = page.getByRole("link", { name: "GitHub" });
    await expect(link).toBeFocused();
    await expect
      .poll(() => link.evaluate((el) => getComputedStyle(el).backgroundColor))
      .toBe(await computed(page, "var(--green)"));
  });
});

for (const { name, viewport } of [
  { name: "desktop", viewport: { width: 1440, height: 900 } },
  { name: "mobile", viewport: { width: 375, height: 812 } },
]) {
  test.describe(`Social Links Profile - ${name}`, () => {
    test.use({ viewport });

    test("layout", async ({ page }) => {
      await open(page);
      const card = (await page.locator("article").boundingBox())!;
      // At most 384px wide, centered, inside the window
      expect(card.width).toBeLessThanOrEqual(384);
      expect(card.x).toBeGreaterThanOrEqual(0);
      expect(card.x + card.width).toBeLessThanOrEqual(viewport.width);
      const right = viewport.width - (card.x + card.width);
      expect(Math.abs(card.x - right)).toBeLessThan(2);
      await screenshot(page, name);
    });
  });
}
