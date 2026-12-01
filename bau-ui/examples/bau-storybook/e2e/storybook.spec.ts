import { readFileSync } from "node:fs";
import { test, expect } from "./fixtures";

const BASE = "/bau/bau-ui";

// Component routes are the children of `path: "components"` in src/routes.js
const routesSource = readFileSync(
  new URL("../src/routes.js", import.meta.url),
  "utf8"
);
const componentsBlock = routesSource.slice(
  routesSource.indexOf('path: "components"'),
  routesSource.indexOf('path: "pages"')
);
const componentPaths = [...componentsBlock.matchAll(/path: "(\w+)"/g)]
  .map(([, path]) => path)
  .filter((path) => path != "components");

// Examples whose failures are intentional
const allowedErrorsByComponent: Record<string, RegExp> = {
  // The "Not Found" avatar example uses a broken image url on purpose
  avatar: /platform-lookaside\.fbsbx\.com/,
};

test.describe("Bau UI storybook", () => {
  test.beforeEach(async ({ page }) => {
    // Don't depend on restcountries.com being up (autocomplete, select)
    await page.route("https://restcountries.com/**", (route) =>
      route.fulfill({
        json: [
          { name: { common: "France" }, flag: "🇫🇷" },
          { name: { common: "Brazil" }, flag: "🇧🇷" },
        ],
        headers: { "Access-Control-Allow-Origin": "*" },
      })
    );
  });

  test("landing page loads without JS errors", async ({ page }) => {
    await page.goto("./");
    await expect(page).toHaveTitle("Bau UI");
    await expect(page.getByText("Not Found", { exact: true })).toHaveCount(0);
  });

  test("landing buttons go to Getting Started", async ({ page }) => {
    await page.goto("./");
    // The landing button, not the link in the side navigation
    await page
      .locator(`a[href="${BASE}/GettingStarted"]:not(nav *)`)
      .first()
      .click();
    await expect(page).toHaveURL(new RegExp(`${BASE}/GettingStarted$`));
    await expect(page).toHaveTitle("Getting Started");
  });

  test("landing buttons go to the component gallery", async ({ page }) => {
    await page.goto("./");
    await page
      .getByRole("link", { name: "Component Gallery" })
      .first()
      .click();
    await expect(page).toHaveURL(new RegExp(`${BASE}/components$`));
    await expect(page).toHaveTitle("Component");
  });

  test("base url without trailing slash shows the landing page", async ({
    page,
  }) => {
    // The vite dev server answers 404 for /bau/bau-ui (no slash) itself,
    // so check the app's router with a client-side navigation instead.
    await page.goto("./GettingStarted");
    await page.evaluate((base) => history.pushState({}, "", base), BASE);
    await expect(page).toHaveTitle("Bau UI");
    await expect(page.getByText("Not Found", { exact: true })).toHaveCount(0);
  });

  test("unknown route shows the not found page", async ({ page }) => {
    await page.goto("./this-page-does-not-exist");
    await expect(page).toHaveTitle("Page Not Found");
    await expect(page.getByText("Not Found", { exact: true })).toBeVisible();
  });

  test("pages examples load", async ({ page }) => {
    await page.goto("./pages");
    await expect(page).toHaveTitle("Pages");
  });

  test("finds the component routes", () => {
    expect(componentPaths.length).toBeGreaterThan(40);
  });

  for (const path of componentPaths) {
    test.describe(`component ${path}`, () => {
      test.use({ allowedErrors: allowedErrorsByComponent[path] });

      test(`page loads without JS errors`, async ({ page }) => {
        await page.goto(`./components/${path}`);
        // Give images and fetches time to fail before the error check runs
        await page.waitForLoadState("networkidle");
        // Some examples contain the text "Not Found", so check the title only
        await expect(page).not.toHaveTitle("Page Not Found");
      });
    });
  }
});
