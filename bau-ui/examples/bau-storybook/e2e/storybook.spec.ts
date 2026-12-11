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
    await page.evaluate((base) => {
      history.pushState({}, "", base);
      dispatchEvent(new PopStateEvent("popstate"));
    }, BASE);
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

  test("virtual list: a chat thread", async ({ page }) => {
    await page.goto("./components/virtualList");
    const thread = page.locator('[aria-label="Thread"]');
    const fromEnd = () =>
      thread.evaluate((el) =>
        Math.round(el.scrollHeight - el.clientHeight - el.scrollTop)
      );
    // Opens at the end
    await expect.poll(fromEnd).toBe(0);

    // Follows the reply as it is streamed
    await page.getByRole("textbox", { name: "Message" }).fill("Hello");
    await page.getByRole("button", { name: "Send" }).click();
    await page.waitForTimeout(1000);
    await expect.poll(fromEnd).toBe(0);

    // Older messages load at the top, the view kept still: the row at the
    // top is 100 rows further, where it was
    const topOf = (position: number) =>
      thread.evaluate(
        (el, position) =>
          Math.round(
            el
              .querySelector(`li[aria-posinset="${position}"]`)!
              .getBoundingClientRect().top - el.getBoundingClientRect().top
          ),
        position
      );
    for (let load = 0; load < 3; load++) {
      await thread.evaluate((el) => (el.scrollTop = 0));
      await expect(thread.locator('li[aria-posinset="101"]')).toBeAttached();
      await page.waitForTimeout(300);
      expect(await topOf(101)).toBe(1);
    }
  });

  test("a modal opens from its button and closes from its own", async ({
    page,
  }) => {
    await page.goto("./components/modal");
    // The example: its button, then its dialog, in a section
    const dialog = page.locator("#my-dialog");
    const example = page.locator("section", { has: dialog }).last();
    await example.getByRole("button", { name: "OPEN MODAL" }).click();
    await expect(dialog).toBeVisible();
    await expect(page).toHaveURL(/[?&]modal=my-dialog/);
    await dialog.getByRole("button", { name: "Cancel" }).click();
    await expect(dialog).toBeHidden();
    // Each modal of the grid is its own: its button opens it, OK closes it
    const second = page.locator("#dialog-neutral-outline-undefined");
    await page
      .locator("section", { has: second })
      .last()
      .getByRole("button", { name: "OPEN MODAL" })
      .click();
    const opened = page.locator("dialog[open]");
    await expect(opened).toHaveCount(1);
    await expect(second).toBeVisible();
    await opened.getByRole("button", { name: "OK" }).click();
    await expect(page.locator("dialog[open]")).toHaveCount(0);
  });

  test("a popover opens under its button, Escape and the button close it", async ({
    page,
  }) => {
    await page.goto("./components/popover");
    const popover = page.locator("#my-popover-left");
    const trigger = page
      .locator("section", { has: popover })
      .last()
      .getByRole("button", { name: "Click" });
    await trigger.click();
    await expect(popover).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(popover).toBeHidden();
    await expect(trigger).toBeFocused();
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
