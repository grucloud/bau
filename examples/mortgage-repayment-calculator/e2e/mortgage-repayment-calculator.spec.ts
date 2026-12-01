import type { Page } from "@playwright/test";
import { test, expect } from "./fixtures";

const amount = (page: Page) => page.locator('input[name="amount"]');
const term = (page: Page) => page.locator('input[name="term"]');
const rate = (page: Page) => page.locator('input[name="rate"]');
const repayment = (page: Page) => page.locator('input[value="repayment"]');
const interestOnly = (page: Page) =>
  page.locator('input[value="interestOnly"]');
const calculate = (page: Page) =>
  page.getByRole("button", { name: "Calculate Repayment" });
const monthly = (page: Page) => page.locator(".monthly-payments-value");
const total = (page: Page) => page.locator(".total-payments-value");
const emptyResults = (page: Page) =>
  page.getByRole("heading", { name: "Results shown here" });

const fillForm = async (
  page: Page,
  { amount: a = "300000", term: t = "25", rate: r = "5.25" } = {}
) => {
  await amount(page).fill(a);
  await term(page).fill(t);
  await rate(page).fill(r);
};

test.describe("Mortgage Repayment Calculator", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("./");
  });

  test("loads without JS errors", async ({ page }) => {
    await expect(page).toHaveTitle(/Mortgage Repayment Calculator/);
    await expect(
      page.getByRole("heading", { name: "Mortgage Calculator" })
    ).toBeVisible();
    await expect(emptyResults(page)).toBeVisible();
    // The empty state illustration is loaded
    const img = page.locator(".result-container img");
    await expect(img).toBeVisible();
    expect(
      await img.evaluate((el: HTMLImageElement) => el.naturalWidth)
    ).toBeGreaterThan(0);
  });

  // Same figures as the Frontend Mentor design
  test("computes a repayment mortgage", async ({ page }) => {
    await fillForm(page);
    await repayment(page).check();
    await calculate(page).click();

    await expect(
      page.getByRole("heading", { name: "Your results" })
    ).toBeVisible();
    await expect(monthly(page)).toHaveText("£1,797.74");
    await expect(total(page)).toHaveText("£539,322.94");
  });

  test("computes an interest only mortgage", async ({ page }) => {
    await fillForm(page);
    await interestOnly(page).check();
    await calculate(page).click();

    await expect(monthly(page)).toHaveText("£1,312.50");
    await expect(total(page)).toHaveText("£393,750.00");
  });

  test("recalculates after editing the form", async ({ page }) => {
    await fillForm(page);
    await interestOnly(page).check();
    await calculate(page).click();
    await expect(monthly(page)).toHaveText("£1,312.50");

    await amount(page).fill("150000");
    await calculate(page).click();
    await expect(monthly(page)).toHaveText("£656.25");
    await expect(total(page)).toHaveText("£196,875.00");
  });

  test("does not calculate with missing fields", async ({ page }) => {
    await calculate(page).click();
    await expect(emptyResults(page)).toBeVisible();

    // Everything but the mortgage type
    await fillForm(page);
    await calculate(page).click();
    await expect(emptyResults(page)).toBeVisible();
    expect(
      await repayment(page).evaluate((el: HTMLInputElement) => el.validity.valid)
    ).toBe(false);
  });

  test("accepts a rate with two decimals", async ({ page }) => {
    await fillForm(page, { rate: "5.25" });
    expect(
      await rate(page).evaluate((el: HTMLInputElement) => el.validity.valid)
    ).toBe(true);
  });

  test("clear all resets the form and the results", async ({ page }) => {
    await fillForm(page);
    await repayment(page).check();
    await calculate(page).click();
    await expect(monthly(page)).toHaveText("£1,797.74");

    await page.getByRole("button", { name: "Clear all" }).click();

    await expect(emptyResults(page)).toBeVisible();
    await expect(amount(page)).toHaveValue("");
    await expect(term(page)).toHaveValue("");
    await expect(rate(page)).toHaveValue("");
    await expect(repayment(page)).not.toBeChecked();
  });
});
