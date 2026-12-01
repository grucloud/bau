import type { Page } from "@playwright/test";
import { test, expect } from "./fixtures";

test.describe("Calculator", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("./");
  });

  const key = (page: Page, name: string) =>
    page.locator(".keypad button").getByText(name, { exact: true });

  const current = (page: Page) => page.locator(".operand-current");
  const previous = (page: Page) => page.locator(".operand-previous");

  test("loads without JS errors", async ({ page }) => {
    await expect(page).toHaveTitle(/Calculator/);
    await expect(page.locator(".keypad button")).toHaveCount(18);
    await expect(current(page)).toHaveText("");
  });

  test("adds two numbers with the keypad", async ({ page }) => {
    await key(page, "7").click();
    await key(page, "+").click();
    await key(page, "8").click();
    await expect(current(page)).toHaveText("7+8");
    await expect(previous(page)).toHaveText("15");

    await key(page, "=").click();
    await expect(current(page)).toHaveText("15");
  });

  test("respects operator precedence with the keyboard", async ({ page }) => {
    await page.keyboard.type("2+3*4");
    await expect(previous(page)).toHaveText("14");
    await page.keyboard.press("=");
    await expect(current(page)).toHaveText("14");
  });

  test("DEL removes the last character and RESET clears", async ({ page }) => {
    await key(page, "1").click();
    await key(page, "2").click();
    await key(page, "DEL").click();
    await expect(current(page)).toHaveText("1");

    await key(page, "RESET").click();
    await expect(current(page)).toHaveText("");
  });

  test("switches theme", async ({ page }) => {
    await page.locator("#third").check();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "third");
  });
});
