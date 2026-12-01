import type { Page, Route } from "@playwright/test";
import { test, expect } from "./fixtures";

const SOURCE = "https://raw.githubusercontent.com/grucloud/bau/main/bau/bau.js";
const CODE = `// A comment
export default function Bau() {
  const name = "bau";
  return name;
}
`;

// Fake GitHub, so the tests don't depend on it
const mockSource = (page: Page, handler: (route: Route) => unknown) =>
  page.route(SOURCE, handler);
const text = (body: string, status = 200) => ({
  status,
  contentType: "text/plain",
  headers: { "Access-Control-Allow-Origin": "*" },
  body,
});

const staticCode = (page: Page) => page.locator("pre").first();
const dynamicCode = (page: Page) => page.locator("pre").nth(1);

// The school-book theme: keywords #059 and bold, strings #2c009f
const KEYWORD_COLOR = "rgb(0, 85, 153)";
const STRING_COLOR = "rgb(44, 0, 159)";

test.describe("Syntax highlight", () => {
  test("loads without JS errors", async ({ page }) => {
    await mockSource(page, (route) => route.fulfill(text(CODE)));
    await page.goto("./");
    await expect(page).toHaveTitle("Syntax Highlight");
    await expect(page.locator("h1")).toHaveText("highlight.js");
    await expect(page.locator("h2")).toHaveText(["Static Content", "Dynamic loading Syntax"]);
  });

  test("highlights the static content", async ({ page }) => {
    await mockSource(page, (route) => route.fulfill(text(CODE)));
    await page.goto("./");
    await expect(staticCode(page)).toHaveText('import Bau from "@grucloud/bau";');
    const keyword = staticCode(page).locator(".hljs-keyword").first();
    await expect(keyword).toHaveText("import");
    await expect(staticCode(page).locator(".hljs-string")).toHaveText('"@grucloud/bau"');
  });

  test("applies the highlight.js theme", async ({ page }) => {
    await mockSource(page, (route) => route.fulfill(text(CODE)));
    await page.goto("./");
    const keyword = staticCode(page).locator(".hljs-keyword").first();
    await expect(keyword).toHaveCSS("color", KEYWORD_COLOR);
    await expect(keyword).toHaveCSS("font-weight", "700");
    await expect(staticCode(page).locator(".hljs-string")).toHaveCSS("color", STRING_COLOR);
  });

  test("fetches and highlights the source", async ({ page }) => {
    await mockSource(page, (route) => route.fulfill(text(CODE)));
    await page.goto("./");
    await expect(page.getByRole("link", { name: SOURCE })).toHaveAttribute("href", SOURCE);
    await expect(dynamicCode(page)).toHaveText(CODE.trim());
    await expect(dynamicCode(page).locator(".hljs-comment")).toHaveText("// A comment");
    await expect(dynamicCode(page).locator(".hljs-keyword").first()).toHaveText("export");
    await expect(dynamicCode(page).locator(".hljs-string")).toHaveText('"bau"');
  });

  test("shows Loading while fetching", async ({ page }) => {
    let respond!: () => void;
    const responded = new Promise<void>((resolve) => (respond = resolve));
    await mockSource(page, async (route) => {
      await responded;
      await route.fulfill(text(CODE));
    });
    await page.goto("./");
    await expect(page.getByText("Loading...", { exact: true })).toBeVisible();
    respond();
    await expect(dynamicCode(page)).toContainText("export default function");
    await expect(page.getByText("Loading...", { exact: true })).toBeHidden();
  });

  test("escapes HTML in the source", async ({ page }) => {
    // highlight.js escapes the code: it is shown, not run
    await mockSource(page, (route) =>
      route.fulfill(text(`const html = "<img src=x onerror=alert(1)>";`))
    );
    await page.goto("./");
    await expect(dynamicCode(page)).toContainText("<img src=x onerror=alert(1)>");
    await expect(dynamicCode(page).locator("img")).toHaveCount(0);
  });
});

test.describe("Syntax highlight - errors", () => {
  test.use({ allowedErrors: /raw\.githubusercontent\.com|Failed to load resource/ });

  test("shows the error status", async ({ page }) => {
    await mockSource(page, (route) => route.fulfill(text("Not Found", 404)));
    await page.goto("./");
    await expect(page.getByText(`Error Loading ${SOURCE}`)).toBeVisible();
    await expect(page.getByText("Status: 404")).toBeVisible();
  });
});
