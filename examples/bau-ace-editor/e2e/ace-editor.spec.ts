import type { Page } from "@playwright/test";
import { test, expect } from "./fixtures";

const getValue = (page: Page) =>
  page.evaluate(() => (window as any).ace.edit("editor").getValue());

test.describe("Bau ACE Editor", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("./");
  });

  test("loads the editor without JS errors", async ({ page }) => {
    await expect(page).toHaveTitle("Bau ACE Editor");
    await expect(page.locator("h1")).toHaveText("Bau ACE Editor");
    await expect(page.locator("#editor.ace_editor")).toBeVisible();
    expect(await getValue(page)).toContain("All this is syntax highlighted");
  });

  test("applies the monokai theme and javascript highlighting", async ({
    page,
  }) => {
    await expect(page.locator("#editor")).toHaveClass(/ace-monokai/);
    // Highlighted tokens only appear once the javascript mode has loaded.
    // In ace, `function` is tokenized as storage.type, `return` as keyword.
    await expect(
      page.locator("#editor .ace_storage", { hasText: "function" })
    ).toHaveCount(1);
    await expect(
      page.locator("#editor .ace_keyword", { hasText: "return" })
    ).toHaveCount(1);
  });

  test("accepts typed text", async ({ page }) => {
    await page.locator("#editor .ace_content").click();
    await page.keyboard.press("ControlOrMeta+End");
    await page.keyboard.press("Enter");
    await page.keyboard.type("const answer = 42;");

    await expect.poll(() => getValue(page)).toContain("const answer = 42;");
  });
});
