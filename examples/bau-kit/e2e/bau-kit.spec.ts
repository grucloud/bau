import { readFileSync } from "node:fs";
import { test, expect } from "./fixtures";

const { version } = JSON.parse(
  readFileSync(new URL("../package.json", import.meta.url), "utf8")
);

test.describe("Bau Kit - landing page", () => {
  test("loads without JS errors", async ({ page }) => {
    await page.goto("./");
    await expect(page).toHaveTitle("Home");
    await expect(
      page.getByRole("heading", { name: "Landing Page", exact: true })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "bau Kit Landing Page" })
    ).toBeVisible();
    await expect(page.locator("footer")).toHaveText(`version: ${version}`);
    // The loading spinner fades out once the app has started
    await expect(page.locator("#loading")).toHaveClass(/m-fadeOut/);
  });

  test("shows the not found page for an unknown route", async ({ page }) => {
    await page.goto("./this-page-does-not-exist");
    await expect(page).toHaveTitle("Page Not Found");
    await expect(page.getByText("NotFound", { exact: true })).toBeVisible();
  });
});

test.describe("Bau Kit - admin page", () => {
  // The admin footer shows the version of the backend, proxied by vite to
  // localhost:9000 in development: answer for it
  test.beforeEach(async ({ page }) => {
    await page.route("**/api/v1/version", (route) =>
      route.fulfill({ json: { version: "1.2.3" } })
    );
  });

  for (const path of ["./admin", "./admin/"]) {
    test(`loads ${path} without JS errors`, async ({ page }) => {
      await page.goto(path);
      await expect(page).toHaveTitle("Admin");
      await expect(
        page.getByRole("heading", { name: "Admin Area" })
      ).toBeVisible();
      await expect(page.locator("footer")).toContainText("BE: 1.2.3");
    });

    test(`navigates from ${path} to the login form`, async ({ page }) => {
      await page.goto(path);
      await page.getByRole("button", { name: "Login" }).click();

      await expect(page).toHaveURL(/\/admin\/login$/);
      await expect(page).toHaveTitle("Admin Login");
      await expect(page.getByText("Hello Form")).toBeVisible();
    });
  }

  test("login form enables submit once a login is entered", async ({
    page,
  }) => {
    await page.goto("./admin/login");
    const submit = page.getByRole("button", { name: "Submit" });
    await expect(submit).toBeDisabled();

    await page.locator('input[name="login"]').fill("alice");
    await expect(submit).toBeEnabled();
  });
});
