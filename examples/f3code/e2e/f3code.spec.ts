import { test, expect, type Page } from "@playwright/test";

const heading = (page: Page) => page.getByRole("heading", { level: 1 });

test.describe("the routes", () => {
  for (const [path, name] of [
    ["", "Chat"],
    ["new", "New thread"],
    ["draft/d1", "Draft"],
    ["pull-requests", "Pull requests"],
    ["issues", "Issues"],
    ["workflows", "Workflows"],
    ["usage", "Usage"],
    ["linked/e1/e2/t1", "Linked thread"],
    ["e1/t1", "Thread"],
    ["settings/general", "General"],
    ["settings/open-source-licenses", "Open source licenses"],
    ["welcome", "Welcome"],
    ["pair", "Pair"],
    ["guest", "Guest"],
    ["connect", "Connect"],
    ["connect-agent", "Connect agent"],
    ["approve-agent", "Approve agent"],
    ["a/b/c/d", "Page not found"],
    ["settings/nope", "Settings not found"],
  ]) {
    test(`/${path}: ${name}`, async ({ page }) => {
      await page.goto(path);
      await expect(heading(page)).toHaveText(name);
      await expect(page).toHaveTitle(`${name} · F3 Code`);
    });
  }

  test("outside the layout of the app: no sidebar", async ({ page }) => {
    await page.goto("welcome");
    await expect(heading(page)).toHaveText("Welcome");
    await expect(page.getByRole("navigation", { name: "Main" })).toHaveCount(0);
  });
});

test.describe("the redirects", () => {
  for (const [from, to, name] of [
    ["settings", "/settings/general", "General"],
    ["settings/integrations", "/settings/browser", "Browser"],
    ["settings/storage", "/settings/maintenance", "Maintenance"],
    ["settings/beta", "/settings/labs", "Labs"],
    ["threads/e1/t1", "/e1/t1", "Thread"],
    ["projects/p1", "/settings/projects?project=p1", "Projects"],
  ]) {
    test(`/${from} goes to ${to}`, async ({ page }) => {
      await page.goto(from);
      await expect(heading(page)).toHaveText(name);
      const url = new URL(page.url());
      expect(url.pathname + url.search).toBe(to);
    });
  }

  test("replaces the entry of the history", async ({ page }) => {
    await page.goto("issues");
    await page.getByRole("link", { name: "Settings" }).click();
    await expect(heading(page)).toHaveText("General");
    await page.goBack();
    await expect(heading(page)).toHaveText("Issues");
  });
});

test.describe("the links", () => {
  test("the sidebar and the settings, the current link marked", async ({
    page,
  }) => {
    await page.goto("");
    const main = page.getByRole("navigation", { name: "Main" });
    await expect(main.getByRole("link", { name: "Chat" })).toHaveAttribute(
      "aria-current",
      "page"
    );

    await main.getByRole("link", { name: "Pull requests" }).click();
    await expect(heading(page)).toHaveText("Pull requests");
    await expect(main.getByRole("link", { name: "Chat" })).toHaveAttribute(
      "aria-current",
      "false"
    );

    await main.getByRole("link", { name: "Settings" }).click();
    const settings = page.getByRole("navigation", { name: "Settings" });
    await settings.getByRole("link", { name: "Keybindings" }).click();
    await expect(heading(page)).toHaveText("Keybindings");
    await expect(page).toHaveURL(/\/settings\/keybindings$/);
    // Settings stays marked on any settings page
    await expect(main.getByRole("link", { name: "Settings" })).toHaveAttribute(
      "aria-current",
      "page"
    );
    await expect(
      settings.getByRole("link", { name: "Keybindings" })
    ).toHaveAttribute("aria-current", "page");
  });

  test("the settings layout is kept from one settings page to the next", async ({
    page,
  }) => {
    await page.goto("settings/general");
    const settings = page.getByRole("navigation", { name: "Settings" });
    await settings.evaluate((element) => ((element as any).kept = true));
    await settings.getByRole("link", { name: "Diffs" }).click();
    await expect(heading(page)).toHaveText("Diffs");
    expect(await settings.evaluate((element) => (element as any).kept)).toBe(
      true
    );
  });
});
