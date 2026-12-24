import type { Page } from "@playwright/test";
import { test, expect } from "./fixtures";

const heading = (page: Page) => page.getByRole("heading", { level: 1 });

// Other sites are answered empty: the Markdown page embeds an asciinema
// player, the tests don't depend on it
test.beforeEach(async ({ page }) => {
  await page.route(/^https?:\/\/(?!localhost[:/])/, (route) =>
    route.fulfill({ status: 200, contentType: "text/html", body: "" }),
  );
});
const sideNav = (page: Page) => page.getByRole("navigation").first();

test.describe("Landing page", () => {
  test("presents Bausaurus and its features", async ({ page }) => {
    await page.goto("./");
    await expect(page).toHaveTitle("Bausaurus - Static Site Generation");
    await expect(heading(page)).toHaveText("Bausaurus");
    await expect(page.getByText("Turn a folder of Markdown files into a fast, static documentation site.")).toBeVisible();
    // The commands to get started
    await expect(page.getByText("npm run dev", { exact: true })).toBeVisible();
    await expect(page.getByRole("heading", { level: 3 })).toHaveText([
      "Markdown in, HTML out",
      "Navigation built in",
      "Customize everything",
      "A landing page",
      "Instant feedback",
      "Built with Bau",
    ]);
    await expect(page.getByRole("link", { name: "View on GitHub" })).toHaveAttribute(
      "href",
      "https://github.com/grucloud/bau",
    );
  });

  test("Get started opens the documentation", async ({ page }) => {
    await page.goto("./");
    await page.getByRole("link", { name: "Get started" }).click();
    await expect(page).toHaveURL(/\/docs\/$/);
    await expect(heading(page)).toHaveText("Introduction");
  });

  test.describe("on mobile", () => {
    test.use({ viewport: { width: 375, height: 667 } });

    test("fits the screen", async ({ page }) => {
      await page.goto("./");
      await expect(heading(page)).toBeVisible();
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBe(0);
    });
  });
});

test.describe("Documentation", () => {
  test("the navigation tree opens each page", async ({ page }) => {
    await page.goto("./docs/");
    await expect(heading(page)).toHaveText("Introduction");
    for (const name of ["Installation", "Commands", "Configuration", "Markdown"]) {
      await sideNav(page).getByRole("link", { name, exact: true }).click();
      await expect(page).toHaveURL(new RegExp(`/docs/${name}$`));
      await expect(heading(page)).toHaveText(name);
    }
  });

  test("a page has its table of contents and breadcrumbs", async ({ page }) => {
    await page.goto("./docs/Installation");
    await expect(heading(page)).toHaveText("Installation");
    const toc = page.getByRole("navigation", { name: "Table of contents" });
    await expect(toc.getByRole("link")).toHaveText([
      "Grab the boilerplate code",
      "Install the dependencies",
      "Boilerplate content",
    ]);
    await expect(page.getByRole("heading", { name: "Install the dependencies", level: 2 })).toBeVisible();
    await expect(page.getByText("npm install", { exact: false }).first()).toBeVisible();

    // The home of the breadcrumbs is the landing page
    await page.getByRole("link", { name: "⌂" }).click();
    await expect(page).toHaveURL(/\/bau\/bausaurus\/$/);
    await expect(heading(page)).toHaveText("Bausaurus");
  });

  test("previous and next pages, back and forward", async ({ page }) => {
    await page.goto("./docs/Installation");
    const pager = page.getByRole("navigation", { name: "pages navigation" });

    await pager.getByRole("link", { name: /Next/ }).click();
    await expect(page).toHaveURL(/\/docs\/Commands$/);
    await expect(heading(page)).toHaveText("Commands");

    await pager.getByRole("link", { name: /Previous/ }).click();
    await expect(page).toHaveURL(/\/docs\/Installation$/);
    await expect(heading(page)).toHaveText("Installation");

    await page.goBack();
    await expect(page).toHaveURL(/\/docs\/Commands$/);
    await expect(heading(page)).toHaveText("Commands");
    await page.goForward();
    await expect(heading(page)).toHaveText("Installation");
  });

  test("a deep link opens the page", async ({ page }) => {
    await page.goto("./docs/Markdown");
    await expect(heading(page)).toHaveText("Markdown");
    await expect(page).toHaveTitle(/Bausaurus/);
  });

  test("the content has bullets and spacing, the footer the width of the page", async ({ page }) => {
    await page.goto("./docs/");
    const content = page.locator("#main-content");
    await expect(content.locator("ul").first()).toHaveCSS("list-style-type", "disc");
    await expect(content.locator("p").first()).toHaveCSS("margin-bottom", "16px");
    const footer = await page.locator("footer").boundingBox();
    expect(footer).toMatchObject({ x: 0, width: page.viewportSize()?.width });
  });

  test.describe("on mobile", () => {
    test.use({ viewport: { width: 375, height: 667 } });

    test("has a single column, with the navigation under the content", async ({ page }) => {
      await page.goto("./docs/Installation");
      await expect(heading(page)).toHaveText("Installation");
      await expect(page.locator(".tableOfContent")).toBeHidden();
      const content = await page.locator("#main-content").boundingBox();
      expect(content).toMatchObject({ x: 0, width: 375 });
      const navigation = await sideNav(page).boundingBox();
      expect(navigation?.y).toBeGreaterThan(content?.y ?? Infinity);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBe(0);
    });
  });

  test.describe("with a broken link", () => {
    test.use({ allowedErrors: /Missing|Failed to load resource/ });

    test("shows that the page is not found, then opens another one", async ({ page }) => {
      await page.goto("./docs/Installation");
      await expect(heading(page)).toHaveText("Installation");
      await page.evaluate(() => {
        const link = document.createElement("a");
        link.href = "/bau/bausaurus/docs/Missing";
        link.textContent = "Broken link";
        document.getElementById("main-content")?.prepend(link);
      });
      await page.getByRole("link", { name: "Broken link" }).click();
      await expect(page).toHaveURL(/\/docs\/Missing$/);
      await expect(page.locator("#main-content")).toContainText(/not found/i);

      // Close the error of Vite, over the page in development
      await page.locator("vite-error-overlay").waitFor();
      await page.keyboard.press("Escape");
      await sideNav(page).getByRole("link", { name: "Commands", exact: true }).click();
      await expect(heading(page)).toHaveText("Commands");
    });
  });
});
