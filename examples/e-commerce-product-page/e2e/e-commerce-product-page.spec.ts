import type { Page } from "@playwright/test";
import { test, expect } from "./fixtures";

const NAME = "Fall Limited Edition Sneakers";

const quantity = (page: Page) => page.locator(".cart-action .quantity");
const plus = (page: Page) => page.getByRole("button", { name: "increment quantity" });
const minus = (page: Page) => page.getByRole("button", { name: "decrement quantity" });
const addToCart = (page: Page) => page.getByRole("button", { name: "Add to cart" });
const cartButton = (page: Page) => page.getByRole("button", { name: "cart", exact: true });
const badge = (page: Page) => cartButton(page).locator(".badge");
const cartDialog = (page: Page) => page.locator("#dialog-cart");

const add = async (page: Page, count: number) => {
  for (let i = 0; i < count; i++) await plus(page).click();
  await expect(quantity(page)).toHaveText(String(count));
  await addToCart(page).click();
};

// Detect a page reload: a marker set on window would be lost
const markPage = (page: Page) => page.evaluate(() => ((window as any).__marker = true));
const notReloaded = async (page: Page) =>
  expect(await page.evaluate(() => (window as any).__marker)).toBe(true);

// The main carousel, not the one in the lightbox
const carousel = (page: Page) => page.locator("section.carousel:not(.fullscreen)");
const slidePosition = (page: Page) =>
  carousel(page).locator(".track-inner > ul").evaluate((el) => (el as HTMLElement).style.transform);

test.describe("E-commerce product page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("./");
  });

  test("loads without JS errors", async ({ page }) => {
    await expect(page).toHaveTitle("Product - E-commerce Product Page");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Sneaker Company");
    await expect(page.getByRole("heading", { level: 2 })).toHaveText(NAME);
  });

  test("shows the price and the discount", async ({ page }) => {
    await expect(page.locator(".price-current .price")).toHaveText("$125.00");
    await expect(page.locator(".price-current .discount")).toHaveText("50%");
    await expect(page.locator(".price-old")).toHaveText("$250.00");
  });

  test("chooses the quantity, not below 0", async ({ page }) => {
    await expect(quantity(page)).toHaveText("0");
    await minus(page).click();
    await expect(quantity(page)).toHaveText("0");
    await plus(page).click();
    await plus(page).click();
    await expect(quantity(page)).toHaveText("2");
    await minus(page).click();
    await expect(quantity(page)).toHaveText("1");
  });

  test("adding 0 does nothing", async ({ page }) => {
    await addToCart(page).click();
    await expect(badge(page)).toHaveCount(0);
    await cartButton(page).click();
    await expect(cartDialog(page)).toContainText("Your cart is empty");
  });

  test("adds to the cart", async ({ page }) => {
    await add(page, 3);
    await expect(badge(page)).toHaveText("3");
    // The quantity is reset
    await expect(quantity(page)).toHaveText("0");

    await cartButton(page).click();
    await expect(cartDialog(page)).toBeVisible();
    const line = cartDialog(page).locator("li");
    await expect(line.locator(".name")).toHaveText(NAME);
    await expect(line).toContainText("$125.00 x 3 $375.00");
  });

  test("adding again increases the quantity in the cart", async ({ page }) => {
    await add(page, 3);
    await add(page, 2);
    await expect(badge(page)).toHaveText("5");
    await cartButton(page).click();
    await expect(cartDialog(page).locator("li")).toHaveCount(1);
    await expect(cartDialog(page).locator("li")).toContainText("$125.00 x 5 $625.00");
  });

  test("removes from the cart without reloading the page", async ({ page }) => {
    await add(page, 2);
    await markPage(page);
    await cartButton(page).click();
    await cartDialog(page).getByRole("button", { name: `Remove ${NAME}` }).click();

    await expect(cartDialog(page)).toContainText("Your cart is empty");
    await expect(badge(page)).toHaveCount(0);
    await notReloaded(page);
  });

  test("confirming the order empties the cart", async ({ page }) => {
    await add(page, 2);
    await markPage(page);
    await cartButton(page).click();
    await cartDialog(page).getByRole("button", { name: "Confirm Order" }).click();

    await expect(cartDialog(page)).toBeHidden();
    await expect(badge(page)).toHaveCount(0);
    await notReloaded(page);
  });

  test("clicking outside the cart closes it", async ({ page }) => {
    await cartButton(page).click();
    await expect(cartDialog(page)).toBeVisible();
    await page.mouse.click(5, 5);
    await expect(cartDialog(page)).toBeHidden();
  });

  test("browses the pictures", async ({ page }) => {
    const thumbnails = carousel(page).locator(".thumbnail button");
    await expect(thumbnails).toHaveCount(4);
    await expect(thumbnails.first()).toHaveAttribute("aria-current", "true");
    expect(await slidePosition(page)).toBe("translateX(0%)");

    await thumbnails.nth(2).click();
    await expect(thumbnails.nth(2)).toHaveAttribute("aria-current", "true");
    await expect(thumbnails.first()).toHaveAttribute("aria-current", "false");
    await expect.poll(() => slidePosition(page)).toBe("translateX(-200%)");

    // Pictures load
    for (const img of await carousel(page).locator("img").all()) {
      expect(await img.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
    }
  });

  test("opens the picture in a lightbox", async ({ page }) => {
    await carousel(page).locator(".track-inner img").first().click();
    const lightbox = page.locator("#dialog-carousel");
    await expect(lightbox).toBeVisible();
    await lightbox.getByRole("button", { name: "Close" }).click();
    await expect(lightbox).toBeHidden();
  });

  test("the base url without trailing slash shows the product", async ({ page }) => {
    // The vite dev server answers 404 for it, check the router client-side.
    // The pictures and icons use absolute urls: "./assets" would resolve to
    // /bau/frontendmentor/assets here.
    await page.evaluate(() => {
      history.pushState({}, "", "/bau/frontendmentor/e-commerce-product-page");
      dispatchEvent(new PopStateEvent("popstate"));
    });
    await expect(page).toHaveTitle("Product - E-commerce Product Page");
    await expect(page.getByRole("heading", { level: 2 })).toHaveText(NAME);
  });
});

test.describe("E-commerce product page - mobile", () => {
  test.use({ viewport: { width: 375, height: 812 } });

  // The previous and next buttons are only shown under 600px
  test("previous and next wrap around", async ({ page }) => {
    await page.goto("./");
    const next = carousel(page).getByRole("button", { name: "Next picture" });
    const previous = carousel(page).getByRole("button", { name: "Previous picture" });
    await previous.click();
    await expect.poll(() => slidePosition(page)).toBe("translateX(-300%)");
    await next.click();
    await expect.poll(() => slidePosition(page)).toBe("translateX(0%)");
    await next.click();
    await expect.poll(() => slidePosition(page)).toBe("translateX(-100%)");
  });

  test("the menu opens and closes without reloading the page", async ({ page }) => {
    await page.goto("./");
    await markPage(page);
    const drawer = page.locator("#drawer");
    await page.getByRole("button", { name: "menu" }).click();
    await expect(drawer).toBeVisible();
    await expect(drawer.getByRole("link")).toHaveText([
      "Collection",
      "Men",
      "Women",
      "About",
      "Contact",
    ]);
    await drawer.getByRole("button", { name: "Close menu" }).click();
    await expect(drawer).toBeHidden();
    await notReloaded(page);
  });
});
