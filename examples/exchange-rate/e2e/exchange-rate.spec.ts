import type { Page } from "@playwright/test";
import { test, expect } from "./fixtures";

const CURRENCIES = ["USD", "EUR", "GBP", "BRL", "COP"];

// Fake exchange rates, so the tests don't depend on the live API
const USD_RATES: Record<string, number> = {
  USD: 1,
  EUR: 0.9,
  GBP: 0.8,
  BRL: 5,
  COP: 4000,
};
const ratesFor = (base: string) =>
  Object.fromEntries(
    Object.entries(USD_RATES).map(([currency, rate]) => [
      currency,
      rate / USD_RATES[base],
    ])
  );

const mockRatesApi = async (page: Page) => {
  const requested: string[] = [];
  await page.route("https://api.exchangerate-api.com/v4/latest/*", (route) => {
    const base = route.request().url().split("/").pop()!;
    requested.push(base);
    return route.fulfill({
      json: { base, rates: ratesFor(base) },
      headers: { "Access-Control-Allow-Origin": "*" },
    });
  });
  return requested;
};

const rate = (page: Page) => page.locator("#rate");
const amountOne = (page: Page) => page.locator("#amount-one");
const amountTwo = (page: Page) => page.locator("#amount-two");
const currencyOne = (page: Page) => page.locator("#currency-one");
const currencyTwo = (page: Page) => page.locator("#currency-two");

test.describe("Exchange Rate Calculator", () => {
  let requested: string[];

  test.beforeEach(async ({ page }) => {
    requested = await mockRatesApi(page);
    await page.goto("./");
  });

  test("loads without JS errors", async ({ page }) => {
    await expect(page).toHaveTitle("Exchange Rate Calculator");
    await expect(page.locator("h1")).toHaveText("Exchange Rate Calculator");
  });

  test("shows the money image", async ({ page }) => {
    const img = page.getByAltText("money");
    await expect(img).toBeVisible();
    // naturalWidth is 0 when the image failed to load
    expect(
      await img.evaluate((el: HTMLImageElement) => el.naturalWidth)
    ).toBeGreaterThan(0);
  });

  test("both selects list the currencies, USD to EUR by default", async ({
    page,
  }) => {
    await expect(currencyOne(page).locator("option")).toHaveText(CURRENCIES);
    await expect(currencyTwo(page).locator("option")).toHaveText(CURRENCIES);
    await expect(currencyOne(page)).toHaveValue("USD");
    await expect(currencyTwo(page)).toHaveValue("EUR");
  });

  test("shows the rate and converts the default amount", async ({ page }) => {
    await expect(rate(page)).toHaveText("1 USD = 0.9000 EUR");
    await expect(amountOne(page)).toHaveValue("1");
    await expect(amountTwo(page)).toHaveValue("0.90");
    expect(requested).toEqual(["USD"]);
  });

  test("converts the amount as it is typed", async ({ page }) => {
    await amountOne(page).fill("42");
    await expect(amountTwo(page)).toHaveValue("37.80");

    await amountOne(page).fill("");
    await expect(amountTwo(page)).toHaveValue("");
  });

  test("the converted amount is read only", async ({ page }) => {
    await expect(amountTwo(page)).not.toBeEditable();
  });

  test("changing the second currency uses the loaded rates", async ({
    page,
  }) => {
    await expect(rate(page)).toHaveText("1 USD = 0.9000 EUR");
    await currencyTwo(page).selectOption("BRL");

    await expect(rate(page)).toHaveText("1 USD = 5.0000 BRL");
    await expect(amountTwo(page)).toHaveValue("5.00");
    // Rates are relative to the first currency: no new request
    expect(requested).toEqual(["USD"]);
  });

  test("changing the first currency loads its rates", async ({ page }) => {
    await currencyOne(page).selectOption("GBP");

    await expect(rate(page)).toHaveText("1 GBP = 1.1250 EUR");
    await expect(amountTwo(page)).toHaveValue("1.13");
    expect(requested).toEqual(["USD", "GBP"]);
  });

  test("swap exchanges the two currencies", async ({ page }) => {
    await expect(rate(page)).toHaveText("1 USD = 0.9000 EUR");
    await page.getByRole("button", { name: "Swap" }).click();

    await expect(currencyOne(page)).toHaveValue("EUR");
    await expect(currencyTwo(page)).toHaveValue("USD");
    await expect(rate(page)).toHaveText("1 EUR = 1.1111 USD");
    await expect(amountTwo(page)).toHaveValue("1.11");
    expect(requested).toEqual(["USD", "EUR"]);
  });
});

test.describe("Exchange Rate Calculator - API down", () => {
  // The failed request is expected here
  test.use({
    allowedErrors: /exchangerate-api\.com|Failed to load resource/,
  });

  test("shows an error when the rates cannot be loaded", async ({ page }) => {
    await page.route("https://api.exchangerate-api.com/**", (route) =>
      route.fulfill({
        status: 500,
        body: "",
        headers: { "Access-Control-Allow-Origin": "*" },
      })
    );
    await page.goto("./");

    await expect(rate(page)).toHaveText(
      "Cannot load the exchange rates: status 500"
    );
    await expect(amountTwo(page)).toHaveValue("");
  });
});
