import type { Page } from "@playwright/test";
import { test, expect } from "./fixtures";

// The toggle of an object or array node, e.g. "address"
const toggle = (page: Page, key: string) =>
  page.getByRole("button", { name: new RegExp(`^[➕➖] ${key}:`) });
const rootToggle = (page: Page) => page.getByRole("button").first();
// The children of a node: the element right after its toggle
const children = (page: Page, key: string) =>
  toggle(page, key).locator("xpath=following-sibling::div[1]");

test.describe("Tree View", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("./");
  });

  test("loads without JS errors", async ({ page }) => {
    await expect(page).toHaveTitle("Tree view");
    await expect(page.locator("h1")).toHaveText("Tree View example");
  });

  test("shows the top level values", async ({ page }) => {
    for (const text of [
      "🟰 name: John Doe",
      "🟰 age: 30",
      "🟰 email: johndoe@example.com",
    ]) {
      await expect(page.getByText(text, { exact: true })).toBeVisible();
    }
  });

  test("nested objects and arrays start collapsed", async ({ page }) => {
    await expect(rootToggle(page)).toHaveAttribute("aria-expanded", "true");
    for (const key of ["address", "phone_numbers"]) {
      await expect(toggle(page, key)).toHaveText(`➕ ${key}: …`);
      await expect(toggle(page, key)).toHaveAttribute("aria-expanded", "false");
      await expect(children(page, key)).toBeHidden();
    }
  });

  test("expands and collapses an object", async ({ page }) => {
    await toggle(page, "address").click();
    await expect(toggle(page, "address")).toHaveText("➖ address: ");
    await expect(toggle(page, "address")).toHaveAttribute("aria-expanded", "true");
    await expect(children(page, "address")).toBeVisible();
    for (const text of [
      "🟰 street: 123 Main St",
      "🟰 city: Anytown",
      "🟰 state: CA",
      "🟰 zip: 12345",
    ]) {
      await expect(children(page, "address").getByText(text, { exact: true })).toBeVisible();
    }

    await toggle(page, "address").click();
    await expect(children(page, "address")).toBeHidden();
    await expect(toggle(page, "address")).toHaveText("➕ address: …");
  });

  test("expands nested levels of an array", async ({ page }) => {
    await toggle(page, "phone_numbers").click();
    // The array items are objects, collapsed in turn
    await expect(toggle(page, "0")).toBeVisible();
    await expect(toggle(page, "1")).toBeVisible();
    await expect(children(page, "0")).toBeHidden();

    await toggle(page, "0").click();
    await expect(children(page, "0").getByText("🟰 type: home", { exact: true })).toBeVisible();
    await expect(children(page, "0").getByText("🟰 number: 555-1234", { exact: true })).toBeVisible();
    // The other item stays collapsed
    await expect(children(page, "1")).toBeHidden();
  });

  test("collapsing the root hides everything", async ({ page }) => {
    await rootToggle(page).click();
    await expect(rootToggle(page)).toHaveText("➕ …");
    await expect(page.getByText("🟰 name: John Doe")).toBeHidden();
    await rootToggle(page).click();
    await expect(page.getByText("🟰 name: John Doe")).toBeVisible();
  });

  test("works with the keyboard", async ({ page }) => {
    // Root, then address
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    await expect(toggle(page, "address")).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(children(page, "address")).toBeVisible();
    await page.keyboard.press("Space");
    await expect(children(page, "address")).toBeHidden();
  });
});
