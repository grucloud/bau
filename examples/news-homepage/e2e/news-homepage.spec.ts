import type { Page } from "@playwright/test";
import { test, expect } from "./fixtures";

const NAV = ["Home", "New", "Popular", "Trending", "Categories"];
const NEW = [
  "Hydrogen VS Electric Cars",
  "The Downsides of AI Artistry",
  "Is VC Funding Drying Up?",
];
const TOP = ["Reviving Retro PCs", "Top 10 Laptops of 2022", "The Growth of Gaming"];

const open = async (page: Page) => {
  // Don't depend on Google Fonts
  await page.route(/fonts\.(googleapis|gstatic)\.com/, (route) =>
    route.fulfill({ contentType: "text/css", body: "" })
  );
  await page.goto("./");
};

const nav = (page: Page) => page.getByRole("navigation", { name: "Main" });
const openMenu = (page: Page) => page.getByRole("button", { name: "Open menu" });
const closeMenu = (page: Page) => page.getByRole("button", { name: "Close menu" });
const newSection = (page: Page) => page.getByRole("complementary", { name: "New" });
const topArticles = (page: Page) => page.getByRole("list", { name: "Top articles" });

// The source the browser picked and whether it is loaded
const shownImage = (page: Page, selector: string) =>
  page.locator(selector).evaluate((el: HTMLImageElement) => ({
    src: el.currentSrc.split("/").pop(),
    loaded: el.complete && el.naturalWidth > 0,
  }));

// Screenshots to review the layout, in test-results/
const screenshot = async (page: Page, name: string) =>
  page.screenshot({ path: test.info().outputPath(`${name}.png`), fullPage: true });

test.describe("News Homepage - desktop", () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test.beforeEach(async ({ page }) => open(page));

  test("loads without JS errors", async ({ page }) => {
    await expect(page).toHaveTitle(/News Homepage/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "The Bright Future of Web 3.0?"
    );
    await screenshot(page, "desktop");
  });

  test("shows the logo and the navigation", async ({ page }) => {
    expect(await shownImage(page, 'img[alt="W. home"]')).toEqual({
      src: "logo.svg",
      loaded: true,
    });
    await expect(nav(page)).toBeVisible();
    await expect(nav(page).getByRole("link")).toHaveText(NAV);
    await expect(nav(page).getByRole("link", { name: "Popular" })).toHaveAttribute(
      "href",
      "#popular"
    );
    // The mobile menu buttons are hidden
    await expect(openMenu(page)).toBeHidden();
    await expect(closeMenu(page)).toBeHidden();
  });

  test("shows the main article", async ({ page }) => {
    expect(await shownImage(page, ".hero img")).toEqual({
      src: "image-web-3-desktop.jpg",
      loaded: true,
    });
    await expect(page.locator(".hero p")).toContainText(
      "We dive into the next evolution of the web"
    );
    await expect(page.getByRole("link", { name: "Read more" })).toBeVisible();
  });

  test("shows the new articles", async ({ page }) => {
    await expect(newSection(page).getByRole("heading", { level: 2 })).toHaveText("New");
    await expect(newSection(page).getByRole("heading", { level: 3 })).toHaveText(NEW);
    await expect(newSection(page).locator("p").first()).toHaveText(
      "Will hydrogen-fueled cars ever catch up to EVs?"
    );
  });

  test("shows the numbered top articles", async ({ page }) => {
    const items = topArticles(page).getByRole("listitem");
    await expect(items).toHaveCount(3);
    await expect(topArticles(page).locator(".number")).toHaveText(["01", "02", "03"]);
    await expect(topArticles(page).getByRole("heading", { level: 3 })).toHaveText(TOP);
    for (const image of await topArticles(page).locator("img").all()) {
      expect(await image.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
    }
  });

  test("lays out the page in two columns", async ({ page }) => {
    const hero = (await page.locator(".hero").boundingBox())!;
    const aside = (await newSection(page).boundingBox())!;
    const items = await topArticles(page).getByRole("listitem").all();
    const boxes = await Promise.all(items.map(async (item) => (await item.boundingBox())!));

    // New articles on the right of the main article, at the same height
    expect(aside.x).toBeGreaterThan(hero.x + hero.width);
    expect(Math.abs(aside.y - hero.y)).toBeLessThan(5);
    // Top articles in one row below
    expect(boxes[0].y).toBeGreaterThan(hero.y + hero.height);
    expect(Math.abs(boxes[1].y - boxes[0].y)).toBeLessThan(2);
    expect(Math.abs(boxes[2].y - boxes[0].y)).toBeLessThan(2);
    expect(boxes[1].x).toBeGreaterThan(boxes[0].x);
  });
});

test.describe("News Homepage - mobile", () => {
  test.use({ viewport: { width: 375, height: 812 } });

  test.beforeEach(async ({ page }) => open(page));

  test("loads without JS errors", async ({ page }) => {
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await screenshot(page, "mobile");
  });

  test("shows the mobile image", async ({ page }) => {
    await expect
      .poll(() => shownImage(page, ".hero img"))
      .toEqual({ src: "image-web-3-mobile.jpg", loaded: true });
  });

  test("stacks the sections", async ({ page }) => {
    const hero = (await page.locator(".hero").boundingBox())!;
    const aside = (await newSection(page).boundingBox())!;
    const list = (await topArticles(page).boundingBox())!;
    expect(aside.y).toBeGreaterThan(hero.y + hero.height - 1);
    expect(list.y).toBeGreaterThan(aside.y + aside.height - 1);
  });

  test("the menu is closed at first", async ({ page }) => {
    await expect(openMenu(page)).toBeVisible();
    await expect(openMenu(page)).toHaveAttribute("aria-expanded", "false");
    await expect(nav(page)).toBeHidden();
  });

  test("opens and closes the menu", async ({ page }) => {
    await openMenu(page).click();
    await expect(nav(page)).toBeVisible();
    await expect(openMenu(page)).toHaveAttribute("aria-expanded", "true");
    await expect(nav(page).getByRole("link")).toHaveText(NAV);
    await screenshot(page, "mobile-menu");

    await closeMenu(page).click();
    await expect(nav(page)).toBeHidden();
    await expect(openMenu(page)).toHaveAttribute("aria-expanded", "false");
  });

  test("clicking outside the menu closes it", async ({ page }) => {
    await openMenu(page).click();
    await expect(nav(page)).toBeVisible();
    // On the dark overlay, left of the menu
    await page.mouse.click(20, 400);
    await expect(nav(page)).toBeHidden();
  });

  test("Escape closes the menu", async ({ page }) => {
    await openMenu(page).click();
    await expect(nav(page)).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(nav(page)).toBeHidden();
  });

  test("choosing a link closes the menu", async ({ page }) => {
    await openMenu(page).click();
    await nav(page).getByRole("link", { name: "Trending" }).click();
    await expect(page).toHaveURL(/#trending$/);
    await expect(nav(page)).toBeHidden();
  });
});
