import type { Page, Route } from "@playwright/test";
import { test, expect } from "./fixtures";

const API = "https://api.github.com/repos/grucloud/bau";

// Fake the GitHub API, so the tests don't depend on it
const mockApi = (page: Page, handler: (route: Route) => unknown) =>
  page.route(API, handler);
const json = (body: unknown, status = 200) => ({
  status,
  headers: { "Access-Control-Allow-Origin": "*" },
  contentType: "application/json",
  body: JSON.stringify(body),
});

test.describe("Fetch data", () => {
  test("shows the star count", async ({ page }) => {
    await mockApi(page, (route) => route.fulfill(json({ stargazers_count: 1234 })));
    await page.goto("./");
    await expect(page).toHaveTitle("Fetch data");
    await expect(page.locator("h1")).toHaveText("Fetch Data example");
    await expect(page.getByText(/^Star Count: /)).toHaveText("Star Count: 1234");
  });

  test("shows Loading while waiting", async ({ page }) => {
    let respond!: () => void;
    const responded = new Promise<void>((resolve) => (respond = resolve));
    await mockApi(page, async (route) => {
      await responded;
      await route.fulfill(json({ stargazers_count: 42 }));
    });
    await page.goto("./");
    await expect(page.getByText("Loading", { exact: true })).toBeVisible();

    respond();
    await expect(page.getByText(/^Star Count: /)).toHaveText("Star Count: 42");
    await expect(page.getByText("Loading", { exact: true })).toBeHidden();
  });

  test("requests the bau repository", async ({ page }) => {
    const requests: string[] = [];
    await mockApi(page, (route) => {
      requests.push(route.request().url());
      return route.fulfill(json({ stargazers_count: 1 }));
    });
    await page.goto("./");
    await expect(page.getByText(/^Star Count: /)).toBeVisible();
    expect(requests).toEqual([API]);
  });
});

test.describe("Fetch data - errors", () => {
  // The failed requests are expected here
  test.use({ allowedErrors: /api\.github\.com|Failed to load resource/ });

  test("shows the status of an error response", async ({ page }) => {
    await mockApi(page, (route) =>
      route.fulfill(json({ message: "Not Found" }, 404))
    );
    await page.goto("./");
    await expect(page.getByText(/^Error Loading Data: /)).toContainText("status 404");
  });

  test("shows a network error", async ({ page }) => {
    await mockApi(page, (route) => route.abort("internetdisconnected"));
    await page.goto("./");
    // fetch() throws a TypeError, which has no status
    await expect(page.getByText(/^Error Loading Data: /)).toHaveText(
      "Error Loading Data: Failed to fetch"
    );
  });
});
