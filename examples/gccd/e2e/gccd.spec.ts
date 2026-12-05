import type { Page } from "@playwright/test";
import { test, expect } from "./fixtures";

// The app runs against the mock of the API: `vite --mode mock`, see
// mock/mockApi.js. Each test has its own session, so its own data:
// - organisations acme (project website, workspaces production and staging)
//   and globex (no project)
// - in acme/website/production: an AWS authentication, runs run-1 (completed)
//   and run-2 (completed with an error)

// Log in: a new session for each test, so new data. The mock server keeps
// the sessions while it runs, across the runs of the tests.
const login = async (page: Page) => {
  await page.context().addCookies([
    {
      name: "mock_session",
      value: `test-${crypto.randomUUID()}`,
      url: test.info().project.use.baseURL!,
    },
  ]);
};

const main = (page: Page) => page.locator("main, form, .page").first();
const row = (page: Page, attribute: string, name: string) =>
  page.locator(`[data-${attribute}-list-item-name="${name}"]`);

test.describe("Authentication", () => {
  // Not logged in, the API answers 401
  test.use({ allowedErrors: /\b401\b/ });

  test("redirects to the login page, then logs in with GitHub", async ({ page }) => {
    await page.goto("/org/acme");
    await expect(page).toHaveURL(/\/login\?nextPath=\/org\/acme$/);
    await expect(page.getByRole("heading", { name: "Log in to Grucloud" })).toBeVisible();

    await page.getByRole("link", { name: "Log in with GitHub" }).click();
    await expect(page).toHaveURL(/\/$/);
    await expect(page.getByRole("heading", { name: "Organisations" })).toBeVisible();
    await expect(row(page, "org", "acme")).toContainText("1");
    await expect(row(page, "org", "globex")).toContainText("0");
    await expect(page.getByText("Demo User")).toBeVisible();
  });

  test("logs out", async ({ page }) => {
    await login(page);
    await page.goto("/");
    await expect(row(page, "org", "acme")).toBeVisible();

    await page.getByRole("link", { name: "Logout" }).click();
    await expect(page.getByText("Successfully logged out.")).toBeVisible();
    await page.goto("/");
    await expect(page).toHaveURL(/\/login\?nextPath=\/$/);
  });
});

test.describe("Browsing", () => {
  test.beforeEach(async ({ page }) => login(page));

  test("from an organisation to a run", async ({ page }) => {
    await page.goto("/");
    await row(page, "org", "acme").getByRole("link", { name: "acme" }).click();
    await expect(page).toHaveURL(/\/org\/acme$/);
    await expect(page).toHaveTitle("Organisation Details - GruCloud");
    await expect(row(page, "project", "website")).toContainText("2");

    await row(page, "project", "website").getByRole("link", { name: "website" }).click();
    await expect(page).toHaveURL(/\/org\/acme\/projects\/website$/);
    await expect(page.getByRole("heading", { name: "Project Details" })).toBeVisible();
    await expect(row(page, "workspace", "production")).toBeVisible();
    await expect(row(page, "workspace", "staging")).toBeVisible();

    await row(page, "workspace", "production").getByRole("link", { name: "production" }).click();
    await expect(page).toHaveURL(/\/workspaces\/production$/);
    // The newest run first
    await expect(page.locator("[data-run-list-item-name]")).toHaveCount(2);
    await expect(page.locator("[data-run-list-item-name]").first()).toHaveAttribute(
      "data-run-list-item-name",
      "run-2",
    );

    await row(page, "run", "run-1").getByRole("link", { name: "run-1" }).click();
    await expect(page).toHaveURL(/\/runs\/run-1$/);
    await expect(page.getByRole("heading", { name: "Run Details" })).toBeVisible();
    await expect(page.getByText("completed")).toBeVisible();
    await expect(page.getByRole("link", { name: "Download state file" })).toBeVisible();

    // The breadcrumbs lead back
    await page.locator("header").getByRole("link", { name: "website" }).click();
    await expect(page).toHaveURL(/\/org\/acme\/projects\/website$/);
  });

  test("the lists of the navigation", async ({ page }) => {
    await page.goto("/");
    const nav = page.locator("nav").filter({ hasText: "Organisations" }).last();

    await nav.getByRole("link", { name: "Runs" }).click();
    await expect(page).toHaveURL(/\/runs$/);
    await expect(row(page, "run", "run-1")).toBeVisible();
    await expect(row(page, "run", "run-2")).toBeVisible();

    await nav.getByRole("link", { name: "Workspaces" }).click();
    await expect(page).toHaveURL(/\/workspaces$/);
    await expect(row(page, "workspace", "production")).toBeVisible();
    await expect(row(page, "workspace", "staging")).toBeVisible();

    await nav.getByRole("link", { name: "Projects" }).click();
    await expect(page).toHaveURL(/\/projects$/);
    await expect(row(page, "project", "website")).toContainText("2");

    await nav.getByRole("link", { name: "Profile" }).click();
    await expect(page).toHaveURL(/\/profile$/);
  });

  test("a run: summary, resources and diagram", async ({ page }) => {
    await page.goto("/org/acme/projects/website/workspaces/production/runs/run-1");
    await expect(page.getByText("Duration")).toBeVisible();

    await page.getByRole("tab", { name: "Resources" }).or(page.getByText("Resources", { exact: true })).first().click();
    await expect(page.getByText("EC2::Instance", { exact: true })).toBeVisible();
    await expect(page.getByText("EC2::Vpc", { exact: true })).toBeVisible();

    await page.getByText("Diagram", { exact: true }).first().click();
    await expect(page.locator("img[src$='diagram.svg']")).toBeVisible();
  });

  test("a run with an error", async ({ page }) => {
    await page.goto("/org/acme/projects/website/workspaces/production/runs/run-2");
    await expect(page.getByText("Duration")).toBeVisible();
    // No resources graph for a run with an error
    await expect(page.getByRole("link", { name: "Download log file" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Download resources graph" })).toHaveCount(0);
  });

  test("the cloud authentications of a workspace", async ({ page }) => {
    await page.goto("/org/acme/projects/website/workspaces/production");
    await page.getByText("Cloud Authentication", { exact: true }).first().click();
    await expect(row(page, "cloud-authentication", "aws-1")).toContainText("us-east-1");
  });

  test("shows the last organisation when the previous one answers late", async ({ page }) => {
    // The projects of acme answer after the ones of globex
    let releaseAcme = () => {};
    const acmeHeld = new Promise<void>((resolve) => (releaseAcme = resolve));
    await page.route(/\/api\/v1\/org\/acme\/project/, async (route) => {
      await acmeHeld;
      // The request may have been aborted by then
      await route.continue().catch(() => {});
    });

    await page.goto("/org/acme");
    await expect(page.getByRole("heading", { name: "Organisation acme" })).toBeVisible();
    // globex, while the projects of acme are still loading: its projects
    // are fetched too, and it has none
    const globexProjects = page.waitForResponse(/\/api\/v1\/org\/globex\/project/);
    await page.evaluate(() => {
      window.history.pushState({}, "", "/org/globex");
      dispatchEvent(new PopStateEvent("popstate"));
    });
    await expect(page.getByRole("heading", { name: "Organisation globex" })).toBeVisible();
    await globexProjects;

    // The late answer of acme doesn't replace the projects of globex
    releaseAcme();
    await page.waitForTimeout(500);
    await expect(row(page, "project", "website")).toHaveCount(0);
  });

  test("an unknown page", async ({ page }) => {
    await page.goto("/nowhere/to/be/found");
    await expect(page.getByText(/not found/i).first()).toBeVisible();
  });
});

test.describe("Changes", () => {
  test.beforeEach(async ({ page }) => login(page));

  test("creates an organisation and its project", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: "+ New Organisation" }).click();
    await expect(page).toHaveURL(/\/org\/create$/);

    await page.getByPlaceholder("Organisation", { exact: true }).fill("initech");
    await page.getByPlaceholder("Organisation Description").fill("Initech");
    await page.getByRole("button", { name: "Create Organisation" }).click();
    // The next step of the wizard
    await expect(page).toHaveURL(/wizardOrg=project/);
    await expect(page).toHaveURL(/org_id=initech/);

    await page.getByPlaceholder("Project Id").fill("tps-reports");
    await page.getByRole("button", { name: "Create Project" }).click();
    await expect(page).toHaveURL(/wizardOrg=gitCredential/);

    await page.goto("/");
    await expect(row(page, "org", "initech")).toContainText("1");
    await page.goto("/org/initech");
    await expect(row(page, "project", "tps-reports")).toBeVisible();
  });

  test.describe("an organisation that exists", () => {
    test.use({ allowedErrors: /\b409\b/ });

    test("is not created again", async ({ page }) => {
      await page.goto("/org/create");
      await page.getByPlaceholder("Organisation", { exact: true }).fill("acme");
      await page.getByRole("button", { name: "Create Organisation" }).click();
      await expect(page.getByText("Organisation acme already exists")).toBeVisible();
      await expect(page).toHaveURL(/\/org\/create$/);
    });
  });

  test("creates a workspace", async ({ page }) => {
    await page.goto("/org/acme/projects/website");
    await page.getByRole("link", { name: "+ New Workspace" }).click();
    await expect(page).toHaveURL(/\/workspaces\/create$/);

    await page.getByPlaceholder("Workspace Name").fill("qa");
    await page.getByRole("button", { name: "Create Workspace" }).click();
    await expect(page).toHaveURL(/workspace_id=qa/);

    await page.goto("/org/acme/projects/website");
    await expect(row(page, "workspace", "qa")).toBeVisible();
  });

  test("removes a workspace", async ({ page }) => {
    await page.goto("/org/acme/projects/website/workspaces/staging");
    await page.getByText("Workspace Details", { exact: true }).first().click();
    await page.getByRole("link", { name: "Danger Zone" }).click();
    await expect(page).toHaveURL(/\/workspaces\/staging\/destroy$/);

    await page.getByPlaceholder("Type 'delete'").fill("delete");
    await page.getByRole("button", { name: "Remove" }).click();
    await expect(page).toHaveURL(/\/org\/acme\/projects\/website$/);
    await expect(row(page, "workspace", "production")).toBeVisible();
    await expect(row(page, "workspace", "staging")).toHaveCount(0);
  });

  test("removes an organisation", async ({ page }) => {
    await page.goto("/org/globex/destroy");
    await page.getByPlaceholder("Type 'delete'").fill("delete");
    await page.getByRole("button", { name: "Remove" }).click();
    await expect(page).toHaveURL(/\/$/);
    await expect(row(page, "org", "acme")).toBeVisible();
    await expect(row(page, "org", "globex")).toHaveCount(0);
  });

  test("creates a run and shows its logs", async ({ page }) => {
    await page.goto("/org/acme/projects/website/workspaces/production");
    await page.getByRole("link", { name: "+ New Run" }).click();
    await expect(page).toHaveURL(/\/runs\/create$/);

    await page.getByLabel("Plan").check();
    await page.getByPlaceholder("Reason").fill("Check the changes");
    await page.getByRole("button", { name: "Create" }).click();

    // The logs, from the WebSocket
    await expect(page).toHaveURL(/\/runs\/run-[^/]+\/logs\?/);
    const dialog = page.locator("#run-dialog");
    await expect(dialog.getByText("Listing the resources")).toBeVisible();
    await expect(dialog.getByText("2 resources")).toBeVisible();

    await dialog.getByRole("button", { name: "Close" }).click();
    await expect(page).toHaveURL(/\/runs\/run-[^/]+$/);
    await expect(page.getByText("plan", { exact: true })).toBeVisible();
    await expect(page.getByText("completed")).toBeVisible();
  });
});
