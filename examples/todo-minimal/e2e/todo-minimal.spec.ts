import type { Page } from "@playwright/test";
import { test, expect } from "./fixtures";

const input = (page: Page) => page.getByPlaceholder("Enter todo");
const addButton = (page: Page) => page.getByRole("button", { name: "Add" });
const rows = (page: Page) => page.locator("tbody tr");
const count = (page: Page) => page.getByText(/^item\(s\): /);

const addWithButton = async (page: Page, label: string) => {
  await input(page).fill(label);
  await addButton(page).click();
};

test.describe("Todo minimal", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("./");
  });

  test("loads without JS errors", async ({ page }) => {
    await expect(page).toHaveTitle("Bau.js TODO list");
    await expect(page.locator("h1")).toHaveText("Todo list minimal example");
    await expect(page.locator("thead th")).toHaveText(["index", "Todo List"]);
    await expect(rows(page)).toHaveCount(0);
    await expect(count(page)).toHaveText("item(s): 0");
  });

  test("adds todos with the button", async ({ page }) => {
    await addWithButton(page, "Buy milk");
    await addWithButton(page, "Walk the dog");

    await expect(rows(page)).toHaveCount(2);
    await expect(rows(page).nth(0).locator("td")).toHaveText(["0", "Buy milk"]);
    await expect(rows(page).nth(1).locator("td")).toHaveText(["1", "Walk the dog"]);
    await expect(count(page)).toHaveText("item(s): 2");
  });

  test("adds a todo with the Enter key", async ({ page }) => {
    await input(page).fill("Read a book");
    await input(page).press("Enter");
    await expect(rows(page).locator("td")).toHaveText(["0", "Read a book"]);
  });

  test("clears and keeps the focus on the input", async ({ page }) => {
    await addWithButton(page, "Buy milk");
    await expect(input(page)).toHaveValue("");
    await expect(input(page)).toBeFocused();
    // So that todos can be typed one after the other
    await page.keyboard.type("Second");
    await page.keyboard.press("Enter");
    await expect(rows(page).nth(1).locator("td")).toHaveText(["1", "Second"]);
  });

  test("ignores empty todos", async ({ page }) => {
    await addButton(page).click();
    await addWithButton(page, "   ");
    await expect(rows(page)).toHaveCount(0);
    await expect(count(page)).toHaveText("item(s): 0");
  });

  test("numbers many todos in order", async ({ page }) => {
    for (let i = 0; i < 5; i++) {
      await input(page).fill(`todo ${i}`);
      await input(page).press("Enter");
    }
    await expect(rows(page).locator("td:first-child")).toHaveText(["0", "1", "2", "3", "4"]);
    await expect(count(page)).toHaveText("item(s): 5");
  });
});
