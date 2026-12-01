import type { Page } from "@playwright/test";
import { test, expect } from "./fixtures";

const IMAGE_ALT = "A bottle of Gabrielle Essence Eau De Parfum";

test.beforeEach(async ({ page }) => {
  // Don't depend on Google Fonts
  await page.route(/fonts\.(googleapis|gstatic)\.com/, (route) =>
    route.fulfill({ contentType: "text/css", body: "" })
  );
  await page.goto("./");
});

const image = (page: Page) => page.getByRole("img", { name: IMAGE_ALT });
const content = (page: Page) => page.locator(".content");
const button = (page: Page) => page.getByRole("button", { name: "Add to Cart" });

// The source the browser picked and whether it is loaded
const shownImage = (page: Page) =>
  image(page).evaluate((el: HTMLImageElement) => ({
    src: el.currentSrc.split("/").pop(),
    loaded: el.complete && el.naturalWidth > 0,
  }));

// Screenshots to compare with the Frontend Mentor design, in test-results/
const screenshot = (page: Page, name: string) =>
  page.screenshot({ path: test.info().outputPath(`${name}.png`), fullPage: true });

test.describe("Product Preview Card", () => {
  test("loads without JS errors", async ({ page }) => {
    await expect(page).toHaveTitle(/Product Preview Card/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Gabrielle Essence Eau De Parfum"
    );
  });

  test("shows the product details", async ({ page }) => {
    await expect(content(page).locator(".category")).toHaveText("Perfume");
    // Displayed in capitals by CSS
    await expect(content(page).locator(".category")).toHaveCSS(
      "text-transform",
      "uppercase"
    );
    await expect(content(page).locator("p")).toContainText(
      "A floral, solar and voluptuous interpretation composed by Olivier Polge"
    );
    await expect(content(page).locator(".price")).toHaveText("$149.99");
    await expect(content(page).locator(".price-old")).toHaveText("$169.99");
    await expect(content(page).locator(".price-old")).toHaveCSS(
      "text-decoration-line",
      "line-through"
    );
    await expect(button(page)).toBeVisible();
  });

  test("the button darkens on hover", async ({ page }) => {
    const color = () =>
      button(page).evaluate((el) => getComputedStyle(el).backgroundColor);
    // --hover-color, as the browser computes it
    const hoverColor = await page.evaluate(() => {
      const probe = document.createElement("div");
      probe.style.backgroundColor = "var(--hover-color)";
      document.body.append(probe);
      const value = getComputedStyle(probe).backgroundColor;
      probe.remove();
      return value;
    });
    expect(await color()).not.toBe(hoverColor);
    await button(page).hover();
    // The background color has a 0.5s transition
    await expect.poll(color).toBe(hoverColor);
  });
});

test.describe("Product Preview Card - desktop", () => {
  test.use({ viewport: { width: 1440, height: 800 } });

  test("shows the desktop image next to the details", async ({ page }) => {
    await expect
      .poll(() => shownImage(page))
      .toEqual({ src: "image-product-desktop.jpg", loaded: true });
    const picture = (await image(page).boundingBox())!;
    const details = (await content(page).boundingBox())!;
    expect(details.x).toBeGreaterThanOrEqual(picture.x + picture.width - 1);
    expect(Math.abs(details.y - picture.y)).toBeLessThan(2);
    expect(Math.abs(details.height - picture.height)).toBeLessThan(2);
    await screenshot(page, "desktop");
  });
});

test.describe("Product Preview Card - mobile", () => {
  test.use({ viewport: { width: 375, height: 812 } });

  test("shows the mobile image above the details", async ({ page }) => {
    await expect
      .poll(() => shownImage(page))
      .toEqual({ src: "image-product-mobile.jpg", loaded: true });
    const picture = (await image(page).boundingBox())!;
    const details = (await content(page).boundingBox())!;
    expect(details.y).toBeGreaterThanOrEqual(picture.y + picture.height - 1);
    await screenshot(page, "mobile");
  });
});
