import type { Page } from "@playwright/test";
import { test, expect } from "./fixtures";

const username = (page: Page) => page.getByLabel("Username");
const password = (page: Page) => page.getByLabel("Password");
const login = (page: Page) => page.getByRole("button", { name: "Login" });

// The form shows the values in an alert, which blocks the page until closed:
// record the messages and accept them
const recordAlerts = (page: Page) => {
  const alerts: string[] = [];
  page.on("dialog", async (dialog) => {
    alerts.push(dialog.message());
    await dialog.accept();
  });
  return alerts;
};

// Detect a page reload: a marker set on window would be lost
const markPage = (page: Page) => page.evaluate(() => ((window as any).__marker = true));
const notReloaded = async (page: Page) =>
  expect(await page.evaluate(() => (window as any).__marker)).toBe(true);

test.describe("Form stateless login", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("./");
  });

  test("loads without JS errors", async ({ page }) => {
    await expect(page).toHaveTitle("Form stateless example");
    await expect(page.locator("h1")).toHaveText("Form stateless example");
    await expect(page.locator('form[name="loginform"]')).toBeVisible();
  });

  test("the fields help password managers", async ({ page }) => {
    await expect(username(page)).toHaveAttribute("autocomplete", "username");
    await expect(password(page)).toHaveAttribute("autocomplete", "current-password");
  });

  test("submits with the Login button and clears the password", async ({ page }) => {
    const alerts = recordAlerts(page);
    await markPage(page);
    await username(page).fill("alice");
    await password(page).fill("secret");
    await login(page).click();

    await expect.poll(() => alerts).toEqual(["Username: alice  password secret"]);
    await expect(password(page)).toHaveValue("");
    await expect(username(page)).toHaveValue("alice");
    await notReloaded(page);
  });

  test("submits with the Enter key", async ({ page }) => {
    const alerts = recordAlerts(page);
    await markPage(page);
    await username(page).fill("bob");
    await password(page).fill("hunter2");
    await password(page).press("Enter");

    await expect.poll(() => alerts).toEqual(["Username: bob  password hunter2"]);
    await expect(password(page)).toHaveValue("");
    await notReloaded(page);
  });

  test("submits again with a new password", async ({ page }) => {
    const alerts = recordAlerts(page);
    await username(page).fill("alice");
    await password(page).fill("wrong");
    await login(page).click();
    await expect(password(page)).toHaveValue("");
    // The username is kept, only the password is typed again
    await password(page).fill("right");
    await login(page).click();
    await expect.poll(() => alerts).toEqual([
      "Username: alice  password wrong",
      "Username: alice  password right",
    ]);
  });
});
