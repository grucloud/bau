import type { Page } from "@playwright/test";
import { test, expect } from "./fixtures";

const RED = "rgb(255, 0, 0)";
const GREEN = "rgb(0, 128, 0)";
const YELLOW = "rgb(255, 255, 0)";

const clickMe = (page: Page) => page.getByRole("button", { name: "Click Me" });
// Its label changes: the second button
const stateButton = (page: Page) => page.getByRole("button").nth(1);

test.describe("Button with Bau.js", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("./");
  });

  test("loads without JS errors", async ({ page }) => {
    await expect(page).toHaveTitle("Button with Bau.js");
    await expect(page.locator("h3")).toHaveText([
      "Button with primitive props",
      "Button with state props",
    ]);
  });

  test("primitive props: color and click handler", async ({ page }) => {
    await expect(clickMe(page)).toHaveCSS("background-color", YELLOW);
    // The alert blocks the page until closed: record it and accept it
    const alerts: string[] = [];
    page.once("dialog", async (dialog) => {
      alerts.push(`${dialog.type()}: ${dialog.message()}`);
      await dialog.accept();
    });
    await clickMe(page).click();
    expect(alerts).toEqual(["alert: Clicked"]);
  });

  test("state props: starts green", async ({ page }) => {
    await expect(stateButton(page)).toHaveText("Turn Red");
    await expect(stateButton(page)).toHaveCSS("background-color", GREEN);
  });

  test("state props: the click handler changes with its state", async ({ page }) => {
    await stateButton(page).click();
    await expect(stateButton(page)).toHaveText("Turn Green");
    await expect(stateButton(page)).toHaveCSS("background-color", RED);

    // The onclick state now holds turnGreen
    await stateButton(page).click();
    await expect(stateButton(page)).toHaveText("Turn Red");
    await expect(stateButton(page)).toHaveCSS("background-color", GREEN);
  });

  test("state props: toggles many times", async ({ page }) => {
    for (let i = 0; i < 5; i++) {
      await stateButton(page).click();
      await expect(stateButton(page)).toHaveText("Turn Green");
      await stateButton(page).click();
      await expect(stateButton(page)).toHaveText("Turn Red");
    }
    await expect(stateButton(page)).toHaveCSS("background-color", GREEN);
  });

  test("the two buttons are independent", async ({ page }) => {
    await stateButton(page).click();
    await expect(clickMe(page)).toHaveCSS("background-color", YELLOW);
    await expect(clickMe(page)).toHaveText("Click Me");
  });
});
