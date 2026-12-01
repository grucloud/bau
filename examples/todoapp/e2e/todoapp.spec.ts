import type { Page } from "@playwright/test";
import { test, expect } from "./fixtures";

const addTodo = async (page: Page, title: string) => {
  const input = page.getByPlaceholder("What needs to be done?");
  await input.fill(title);
  await input.press("Enter");
};

const todos = (page: Page) => page.locator(".todo-list li");

test.describe("Todo App", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("./");
  });

  test("loads without JS errors", async ({ page }) => {
    await expect(page).toHaveTitle(/Todo App/);
    await expect(page.locator("h1")).toHaveText("todos");
    await expect(page.getByPlaceholder("What needs to be done?")).toBeVisible();
    await expect(todos(page)).toHaveCount(0);
  });

  test("adds todos and clears the input", async ({ page }) => {
    await addTodo(page, "Buy milk");
    await addTodo(page, "Walk the dog");

    await expect(todos(page).locator("label")).toHaveText([
      "Buy milk",
      "Walk the dog",
    ]);
    await expect(page.getByPlaceholder("What needs to be done?")).toHaveValue(
      ""
    );
    await expect(page.locator(".todo-count strong")).toHaveText("2");
  });

  test("ignores empty todos", async ({ page }) => {
    await addTodo(page, "   ");
    await expect(todos(page)).toHaveCount(0);
  });

  test("completes a todo and clears completed", async ({ page }) => {
    await addTodo(page, "Buy milk");
    await addTodo(page, "Walk the dog");

    await todos(page).first().locator(".toggle").check();
    await expect(todos(page).first()).toHaveClass(/completed/);

    await page.getByRole("button", { name: "Clear completed" }).click();
    await expect(todos(page).locator("label")).toHaveText(["Walk the dog"]);
  });

  test("filters active and completed todos", async ({ page }) => {
    await addTodo(page, "Buy milk");
    await addTodo(page, "Walk the dog");
    await todos(page).first().locator(".toggle").check();

    await page.getByRole("link", { name: "Active" }).click();
    await expect(todos(page).locator("label")).toHaveText(["Walk the dog"]);

    await page.getByRole("link", { name: "Completed" }).click();
    await expect(todos(page).locator("label")).toHaveText(["Buy milk"]);

    await page.getByRole("link", { name: "All" }).click();
    await expect(todos(page)).toHaveCount(2);
  });

  test("edits a todo with double-click", async ({ page }) => {
    await addTodo(page, "Buy milk");

    await todos(page).first().locator("label").dblclick();
    const edit = todos(page).first().locator(".edit");
    await edit.fill("Buy oat milk");
    await edit.press("Enter");

    await expect(todos(page).locator("label")).toHaveText(["Buy oat milk"]);
  });

  test("deletes a todo", async ({ page }) => {
    await addTodo(page, "Buy milk");

    await todos(page).first().hover();
    await todos(page).first().locator(".destroy").click();

    await expect(todos(page)).toHaveCount(0);
  });
});
