import { readFileSync } from "node:fs";
import type { Page } from "@playwright/test";
import { test, expect } from "./fixtures";

type Product = { name: string; category: string; price: number };
const PRODUCTS: Product[] = JSON.parse(
  readFileSync(new URL("../src/data.json", import.meta.url), "utf8")
);
const usd = (amount: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(
    amount
  );

const product = (page: Page, name: string) =>
  page.locator(".item").filter({ has: page.getByRole("heading", { name, exact: true }) });
const addToCart = (page: Page, name: string) =>
  product(page, name).getByRole("button", { name: "add to cart" }).click();
const increment = (page: Page, name: string) =>
  product(page, name).getByRole("button", { name: "increment quantity" }).click();
const decrement = (page: Page, name: string) =>
  product(page, name).getByRole("button", { name: "decrement quantity" }).click();

const cart = (page: Page) =>
  page.locator("section").filter({ has: page.getByRole("heading", { name: /^Your Cart/ }) });
const cartTitle = (page: Page) => cart(page).getByRole("heading", { name: /^Your Cart/ });
const cartLines = (page: Page) => cart(page).locator("ul > li");
const cartLine = (page: Page, name: string) =>
  cartLines(page).filter({ has: page.locator(".name", { hasText: name }) });
const orderTotal = (page: Page) => cart(page).locator(".order-value");

test.beforeEach(async ({ page }) => {
  // Don't depend on Google Fonts
  await page.route(/fonts\.(googleapis|gstatic)\.com/, (route) =>
    route.fulfill({ contentType: "text/css", body: "" })
  );
  await page.goto("./");
});

test.describe("Product List with Cart", () => {

  test("loads the desserts without JS errors", async ({ page }) => {
    await expect(page).toHaveTitle(/Product List Cart/);
    await expect(page.getByRole("heading", { level: 1, name: "Desserts" })).toBeVisible();
    await expect(page.locator(".item h2")).toHaveText(PRODUCTS.map(({ name }) => name));
    await expect(page.locator(".item .category")).toHaveText(
      PRODUCTS.map(({ category }) => category)
    );
    await expect(page.locator(".item .price")).toHaveText(
      PRODUCTS.map(({ price }) => usd(price))
    );
  });

  test("loads the product pictures", async ({ page }) => {
    for (const { name } of PRODUCTS) {
      const img = product(page, name).getByRole("img", { name });
      await expect(img).toBeVisible();
      await expect
        .poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0))
        .toBe(true);
    }
  });

  test("the cart is empty at first", async ({ page }) => {
    await expect(cartTitle(page)).toHaveText("Your Cart (0)");
    await expect(cart(page).getByText("Your added items will appear here")).toBeVisible();
    await expect(cartLines(page)).toHaveCount(0);
    await expect(cart(page).getByRole("button", { name: "Confirm Order" })).toBeHidden();
  });

  test("adds a dessert to the cart", async ({ page }) => {
    await addToCart(page, "Waffle with Berries");

    await expect(product(page, "Waffle with Berries").locator(".quantity")).toHaveText("1");
    await expect(product(page, "Waffle with Berries").locator("img.item-img")).toHaveClass(/active/);
    await expect(cartTitle(page)).toHaveText("Your Cart (1)");
    await expect(cart(page).getByText("Your added items will appear here")).toBeHidden();
    const line = cartLine(page, "Waffle with Berries");
    await expect(line.locator(".quantity")).toHaveText("1x");
    await expect(line.locator(".price")).toHaveText("@ $6.50");
    await expect(line.locator(".price-total")).toHaveText("$6.50");
    await expect(orderTotal(page)).toHaveText("$6.50");
  });

  test("changes the quantity", async ({ page }) => {
    await addToCart(page, "Waffle with Berries");
    await increment(page, "Waffle with Berries");
    await increment(page, "Waffle with Berries");

    await expect(product(page, "Waffle with Berries").locator(".quantity")).toHaveText("3");
    await expect(cartLine(page, "Waffle with Berries").locator(".quantity")).toHaveText("3x");
    await expect(cartLine(page, "Waffle with Berries").locator(".price-total")).toHaveText("$19.50");
    await expect(cartTitle(page)).toHaveText("Your Cart (3)");

    await decrement(page, "Waffle with Berries");
    await expect(product(page, "Waffle with Berries").locator(".quantity")).toHaveText("2");
    await expect(orderTotal(page)).toHaveText("$13.00");
  });

  test("adds up several desserts", async ({ page }) => {
    await addToCart(page, "Waffle with Berries");
    await increment(page, "Waffle with Berries");
    await addToCart(page, "Classic Tiramisu");
    await addToCart(page, "Vanilla Bean Crème Brûlée");

    await expect(cartLines(page).locator(".name")).toHaveText([
      "Waffle with Berries",
      "Classic Tiramisu",
      "Vanilla Bean Crème Brûlée",
    ]);
    await expect(cartTitle(page)).toHaveText("Your Cart (4)");
    // 2 × 6.50 + 5.50 + 7.00
    await expect(orderTotal(page)).toHaveText("$25.50");
  });

  test("decrementing the last one removes the dessert", async ({ page }) => {
    await addToCart(page, "Classic Tiramisu");
    await decrement(page, "Classic Tiramisu");

    await expect(
      product(page, "Classic Tiramisu").getByRole("button", { name: "add to cart" })
    ).toBeVisible();
    await expect(cartLines(page)).toHaveCount(0);
    await expect(cartTitle(page)).toHaveText("Your Cart (0)");
    await expect(cart(page).getByText("Your added items will appear here")).toBeVisible();
  });

  test("removes a dessert from the cart", async ({ page }) => {
    await addToCart(page, "Waffle with Berries");
    await addToCart(page, "Pistachio Baklava");
    await increment(page, "Pistachio Baklava");

    await cart(page).getByRole("button", { name: "Remove Pistachio Baklava" }).click();

    await expect(cartLines(page).locator(".name")).toHaveText(["Waffle with Berries"]);
    await expect(orderTotal(page)).toHaveText("$6.50");
    await expect(
      product(page, "Pistachio Baklava").getByRole("button", { name: "add to cart" })
    ).toBeVisible();
  });

  test("confirms the order and starts a new one", async ({ page }) => {
    await addToCart(page, "Waffle with Berries");
    await increment(page, "Waffle with Berries");
    await addToCart(page, "Red Velvet Cake");
    const url = page.url();

    await cart(page).getByRole("button", { name: "Confirm Order" }).click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("heading", { name: "Order Confirmed" })).toBeVisible();
    await expect(dialog.locator("li .name")).toHaveText(["Waffle with Berries", "Red Velvet Cake"]);
    await expect(dialog.locator("li .quantity")).toHaveText(["2x", "1x"]);
    await expect(dialog.locator("li .price")).toHaveText(["@ $6.50", "@ $4.50"]);
    await expect(dialog.locator("li .price-total")).toHaveText(["$13.00", "$4.50"]);
    await expect(dialog.locator(".order-value")).toHaveText("$17.50");

    await dialog.getByRole("button", { name: "Start New Order" }).click();
    await expect(dialog).toBeHidden();
    await expect(cartTitle(page)).toHaveText("Your Cart (0)");
    await expect(
      product(page, "Waffle with Berries").getByRole("button", { name: "add to cart" })
    ).toBeVisible();
    // The page was not reloaded by the dialog's form
    await page.waitForTimeout(300);
    expect(page.url()).toBe(url);
  });
});

// Screenshots to compare with the Frontend Mentor design, in test-results/
const screenshot = (page: Page, name: string) =>
  page.screenshot({ path: test.info().outputPath(`${name}.png`), fullPage: true });

const fillCart = async (page: Page) => {
  await addToCart(page, "Classic Tiramisu");
  await addToCart(page, "Vanilla Bean Crème Brûlée");
  await increment(page, "Vanilla Bean Crème Brûlée");
  await increment(page, "Vanilla Bean Crème Brûlée");
  await expect(cartTitle(page)).toHaveText("Your Cart (4)");
};

for (const { name, viewport } of [
  { name: "desktop", viewport: { width: 1440, height: 900 } },
  { name: "tablet", viewport: { width: 768, height: 1024 } },
  { name: "mobile", viewport: { width: 375, height: 812 } },
]) {
  test.describe(`Product List with Cart - ${name}`, () => {
    test.use({ viewport });

    test("layout", async ({ page }) => {
      await screenshot(page, `${name}-empty`);
      await fillCart(page);
      await screenshot(page, `${name}-cart`);
      await cart(page).getByRole("button", { name: "Confirm Order" }).click();
      await expect(page.getByRole("dialog")).toBeVisible();
      await page.waitForTimeout(400); // dialog fade in
      await page.screenshot({ path: test.info().outputPath(`${name}-dialog.png`) });
    });
  });
}
