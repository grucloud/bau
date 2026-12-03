import type { Locator, Page } from "@playwright/test";
import { expect, test } from "./fixtures";

// The sample boards of src/data/data.json are shown on the first visit: each
// test starts with an empty localStorage.

const column = (page: Page, name: string) =>
  page.locator("section.column").filter({ has: page.getByRole("heading", { name: new RegExp(`^${name} \\(`) }) });

const card = (page: Page, title: string) => page.locator("li[data-task]").filter({ hasText: title });

const cardTitles = (list: Locator) => list.locator("li[data-task] h3").allTextContents();

const sidebar = (page: Page) => page.getByRole("complementary", { name: "Sidebar" });

const dialog = (page: Page) => page.getByRole("dialog");

test.describe("boards", () => {
  test("shows the first board, its columns and tasks", async ({ page }) => {
    await page.goto("./");
    await expect(page).toHaveTitle("Product Launch · Kanban");
    await expect(page.getByRole("heading", { level: 1, name: "Product Launch" })).toBeVisible();
    await expect(sidebar(page).getByRole("heading", { name: "All boards (3)" })).toBeVisible();
    await expect(sidebar(page).getByRole("link", { name: "Product Launch" })).toHaveAttribute("aria-current", "page");
    await expect(page.getByRole("heading", { name: "Todo (3)" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Doing (2)" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Done (2)" })).toBeVisible();
    await expect(card(page, "Design the pricing page")).toContainText("1 of 3 subtasks");
    await expect(card(page, "Buy the domain name")).toContainText("No subtasks");
  });

  test("goes to another board from the sidebar", async ({ page }) => {
    await page.goto("./");
    await sidebar(page).getByRole("link", { name: "Roadmap" }).click();
    await expect(page).toHaveURL(/\/board\/roadmap$/);
    await expect(page).toHaveTitle("Roadmap · Kanban");
    await expect(page.getByRole("heading", { level: 1, name: "Roadmap" })).toBeVisible();
    await expect(sidebar(page).getByRole("link", { name: "Roadmap" })).toHaveAttribute("aria-current", "page");
    await expect(sidebar(page).getByRole("link", { name: "Product Launch" })).toHaveAttribute("aria-current", "false");
    await page.goBack();
    await expect(page.getByRole("heading", { level: 1, name: "Product Launch" })).toBeVisible();
  });

  test("creates a board, with validation", async ({ page }) => {
    await page.goto("./");
    await sidebar(page).getByRole("button", { name: "+ Create New Board" }).click();
    const form = dialog(page);
    await expect(form.getByRole("heading", { name: "Add New Board" })).toBeVisible();
    await expect(form.getByLabel("Board Name")).toBeFocused();

    // Empty name, empty column
    await form.getByRole("textbox", { name: "Column 2" }).fill("");
    await form.getByRole("button", { name: "Create New Board" }).click();
    await expect(form.getByLabel("Board Name")).toHaveAttribute("aria-invalid", "true");
    await expect(form.getByText("Can't be empty")).toHaveCount(2);
    await expect(form.getByLabel("Board Name")).toBeFocused();

    // A name already used, two columns with the same name
    await form.getByLabel("Board Name").fill("roadmap");
    await form.getByRole("textbox", { name: "Column 2" }).fill("todo");
    await form.getByRole("button", { name: "Create New Board" }).click();
    await expect(form.getByText("Already used")).toHaveCount(2);

    await form.getByLabel("Board Name").fill("Hiring Plan");
    await expect(form.getByText("Already used")).toHaveCount(1);
    await form.getByRole("textbox", { name: "Column 2" }).fill("Interviews");
    await form.getByRole("button", { name: "Add New Column" }).click();
    await expect(form.getByRole("textbox", { name: "Column 3" })).toBeFocused();
    await form.getByRole("textbox", { name: "Column 3" }).fill("Hired");
    await form.getByRole("button", { name: "Create New Board" }).click();

    await expect(dialog(page)).toHaveCount(0);
    await expect(page).toHaveURL(/\/board\/hiring-plan$/);
    await expect(page.getByRole("heading", { level: 1, name: "Hiring Plan" })).toBeVisible();
    await expect(sidebar(page).getByRole("heading", { name: "All boards (4)" })).toBeVisible();
    for (const name of ["Todo (0)", "Interviews (0)", "Hired (0)"]) {
      await expect(page.getByRole("heading", { name })).toBeVisible();
    }
  });

  test("edits a board: renames it, adds and removes columns", async ({ page }) => {
    await page.goto("./board/marketing-plan");
    await page.getByRole("button", { name: "Board actions" }).click();
    await page.getByRole("menuitem", { name: "Edit Board" }).click();
    const form = dialog(page);
    await expect(form.getByLabel("Board Name")).toHaveValue("Marketing Plan");
    await form.getByLabel("Board Name").fill("Marketing");
    // Removes "Ideas" and its two tasks
    await form.getByRole("button", { name: "Remove column 1" }).click();
    await expect(form.getByRole("textbox", { name: "Column 1" })).toHaveValue("Planned");
    await expect(form.getByRole("textbox", { name: "Column 1" })).toBeFocused();
    await form.getByRole("button", { name: "Add New Column" }).click();
    await form.getByRole("textbox", { name: "Column 3" }).fill("Archived");
    await form.getByRole("button", { name: "Save Changes" }).click();

    await expect(page.getByRole("heading", { level: 1, name: "Marketing" })).toBeVisible();
    await expect(sidebar(page).getByRole("link", { name: "Marketing", exact: true })).toBeVisible();
    await expect(page.getByRole("heading", { name: /^Ideas/ })).toHaveCount(0);
    await expect(page.getByRole("heading", { name: "Planned (1)" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Archived (0)" })).toBeVisible();
    await expect(card(page, "Pitch three podcasts")).toHaveCount(0);
    // The url keeps the id of the board
    await expect(page).toHaveURL(/\/board\/marketing-plan$/);
  });

  test("adds a column with + New Column", async ({ page }) => {
    await page.goto("./board/roadmap");
    await page.getByRole("button", { name: "+ New Column" }).click();
    const form = dialog(page);
    await expect(form.getByRole("textbox", { name: "Column 4" })).toBeFocused();
    await form.getByRole("textbox", { name: "Column 4" }).fill("Shipped");
    await form.getByRole("button", { name: "Save Changes" }).click();
    await expect(page.getByRole("heading", { name: "Shipped (0)" })).toBeVisible();
  });

  test("deletes a board after a confirmation", async ({ page }) => {
    await page.goto("./board/roadmap");
    await page.getByRole("button", { name: "Board actions" }).click();
    await page.getByRole("menuitem", { name: "Delete Board" }).click();
    const confirm = dialog(page);
    await expect(confirm.getByRole("heading", { name: "Delete this board?" })).toBeVisible();
    await expect(confirm).toContainText("‘Roadmap’");
    // Cancel has the focus, and keeps the board
    await expect(confirm.getByRole("button", { name: "Cancel" })).toBeFocused();
    await confirm.getByRole("button", { name: "Cancel" }).click();
    await expect(page.getByRole("heading", { level: 1, name: "Roadmap" })).toBeVisible();

    await page.getByRole("button", { name: "Board actions" }).click();
    await page.getByRole("menuitem", { name: "Delete Board" }).click();
    await dialog(page).getByRole("button", { name: "Delete" }).click();
    await expect(page).toHaveURL(/kanban-task-management\/$/);
    await expect(page.getByRole("heading", { level: 1, name: "Product Launch" })).toBeVisible();
    await expect(sidebar(page).getByRole("link", { name: "Roadmap" })).toHaveCount(0);
    await expect(sidebar(page).getByRole("heading", { name: "All boards (2)" })).toBeVisible();
  });

  test("an empty board asks for a column; no board asks for a board", async ({ page }) => {
    await page.goto("./board/roadmap");
    await page.getByRole("button", { name: "Board actions" }).click();
    await page.getByRole("menuitem", { name: "Edit Board" }).click();
    for (let i = 0; i < 3; i++) await dialog(page).getByRole("button", { name: "Remove column 1" }).click();
    await dialog(page).getByRole("button", { name: "Save Changes" }).click();
    await expect(page.getByText("This board is empty. Create a new column to get started.")).toBeVisible();
    await expect(page.getByRole("button", { name: "Add New Task" })).toBeDisabled();
    await page.getByRole("button", { name: "+ Add New Column" }).click();
    await dialog(page).getByRole("textbox", { name: "Column 1" }).fill("Now");
    await dialog(page).getByRole("button", { name: "Save Changes" }).click();
    await expect(page.getByRole("heading", { name: "Now (0)" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Add New Task" })).toBeEnabled();

    // Deletes all the boards
    for (const name of ["Roadmap", "Product Launch", "Marketing Plan"]) {
      await sidebar(page).getByRole("link", { name }).click();
      await page.getByRole("button", { name: "Board actions" }).click();
      await page.getByRole("menuitem", { name: "Delete Board" }).click();
      await dialog(page).getByRole("button", { name: "Delete" }).click();
      await expect(sidebar(page).getByRole("link", { name })).toHaveCount(0);
    }
    await expect(page.getByText("There is no board yet. Create one to get started.")).toBeVisible();
    await page.getByRole("main").getByRole("button", { name: "+ Create New Board" }).click();
    await dialog(page).getByLabel("Board Name").fill("Fresh start");
    await dialog(page).getByRole("button", { name: "Create New Board" }).click();
    await expect(page.getByRole("heading", { level: 1, name: "Fresh start" })).toBeVisible();
  });

  test("an unknown board or path says so", async ({ page }) => {
    await page.goto("./board/nope");
    await expect(page.getByText("This board doesn't exist.")).toBeVisible();
    await page.getByRole("link", { name: "Go to the first board" }).click();
    await expect(page.getByRole("heading", { level: 1, name: "Product Launch" })).toBeVisible();
    await page.goto("./nowhere/at/all");
    await expect(page.getByRole("heading", { level: 1, name: "Page not found" })).toBeVisible();
  });
});

test.describe("tasks", () => {
  test("adds a task, with validation", async ({ page }) => {
    await page.goto("./");
    await page.getByRole("button", { name: "Add New Task" }).click();
    const form = dialog(page);
    await expect(form.getByRole("heading", { name: "Add New Task" })).toBeVisible();
    await expect(form.getByLabel("Title")).toBeFocused();
    await form.getByRole("button", { name: "Create Task" }).click();
    await expect(form.getByText("Can't be empty")).toHaveCount(1);
    await expect(form.getByLabel("Title")).toBeFocused();

    await form.getByLabel("Title").fill("Write the changelog");
    await form.getByLabel("Description").fill("For the launch day.");
    await form.getByRole("textbox", { name: "Subtask 1" }).fill("Collect the changes");
    await expect(form.getByText("Can't be empty")).toHaveCount(0);
    await form.getByLabel("Status").selectOption("Doing");
    await form.getByRole("button", { name: "Create Task" }).click();

    await expect(dialog(page)).toHaveCount(0);
    await expect(page.getByRole("heading", { name: "Doing (3)" })).toBeVisible();
    expect(await cardTitles(column(page, "Doing"))).toEqual([
      "Build the sign up flow",
      "Finish the landing page copy",
      "Write the changelog",
    ]);
    await expect(card(page, "Write the changelog")).toContainText("0 of 1 subtasks");
  });

  test("adds a task without subtasks: the empty ones are left out", async ({ page }) => {
    await page.goto("./");
    await page.getByRole("button", { name: "Add New Task" }).click();
    const form = dialog(page);
    await form.getByLabel("Title").fill("Call the printer");
    await form.getByRole("button", { name: "Create Task" }).click();
    await expect(dialog(page)).toHaveCount(0);
    await expect(card(page, "Call the printer")).toContainText("No subtasks");
    await card(page, "Call the printer").getByRole("button").click();
    await expect(dialog(page).getByRole("checkbox")).toHaveCount(0);

    // Removes all the subtasks of a task
    await dialog(page).getByRole("button", { name: "Task actions" }).click();
    await page.getByRole("menuitem", { name: "Edit Task" }).click();
    await dialog(page).getByRole("button", { name: "Add New Subtask" }).click();
    await dialog(page).getByRole("button", { name: "Save Changes" }).click();
    await expect(card(page, "Call the printer")).toContainText("No subtasks");
    await card(page, "Set up product analytics").getByRole("button").click();
    await dialog(page).getByRole("button", { name: "Task actions" }).click();
    await page.getByRole("menuitem", { name: "Edit Task" }).click();
    await dialog(page).getByRole("button", { name: "Remove subtask 1" }).click();
    await dialog(page).getByRole("button", { name: "Remove subtask 1" }).click();
    await dialog(page).getByRole("button", { name: "Save Changes" }).click();
    await expect(card(page, "Set up product analytics")).toContainText("No subtasks");
  });

  test("checks subtasks and changes the status in the task view", async ({ page }) => {
    await page.goto("./");
    await card(page, "Design the pricing page").getByRole("button").click();
    const view = dialog(page);
    await expect(view.getByRole("heading", { name: "Design the pricing page" })).toBeVisible();
    await expect(view.getByText("Subtasks (1 of 3)")).toBeVisible();
    await view.getByRole("checkbox", { name: "High fidelity mockup" }).check();
    await expect(view.getByText("Subtasks (2 of 3)")).toBeVisible();
    await expect(view.getByRole("checkbox", { name: "High fidelity mockup" })).toBeFocused();
    await expect(card(page, "Design the pricing page")).toContainText("2 of 3 subtasks");
    await view.getByRole("checkbox", { name: "Wireframe" }).uncheck();
    await expect(view.getByText("Subtasks (1 of 3)")).toBeVisible();

    await view.getByLabel("Current Status").selectOption("Done");
    await expect(page.getByRole("heading", { name: "Done (3)" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Todo (2)" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog(page)).toHaveCount(0);
    expect((await cardTitles(column(page, "Done"))).at(-1)).toBe("Design the pricing page");
  });

  test("edits a task", async ({ page }) => {
    await page.goto("./");
    await card(page, "Set up product analytics").getByRole("button").click();
    await dialog(page).getByRole("button", { name: "Task actions" }).click();
    await page.getByRole("menuitem", { name: "Edit Task" }).click();
    const form = dialog(page);
    await expect(form.getByRole("heading", { name: "Edit Task" })).toBeVisible();
    await expect(form.getByLabel("Title")).toHaveValue("Set up product analytics");
    await form.getByLabel("Title").fill("Set up analytics");
    await form.getByRole("button", { name: "Remove subtask 1" }).click();
    await form.getByRole("button", { name: "Add New Subtask" }).click();
    await form.getByRole("textbox", { name: "Subtask 2" }).fill("Build the dashboard");
    await form.getByLabel("Status", { exact: true }).selectOption("Doing");
    await form.getByRole("button", { name: "Save Changes" }).click();

    await expect(card(page, "Set up product analytics")).toHaveCount(0);
    expect((await cardTitles(column(page, "Doing"))).at(-1)).toBe("Set up analytics");
    await card(page, "Set up analytics").getByRole("button").click();
    await expect(dialog(page).getByRole("checkbox")).toHaveCount(2);
    await expect(dialog(page).getByRole("checkbox", { name: "Add the tracking calls" })).toBeVisible();
    await expect(dialog(page).getByRole("checkbox", { name: "Build the dashboard" })).toBeVisible();
  });

  test("keeps the checked subtasks when a task is edited", async ({ page }) => {
    await page.goto("./");
    await card(page, "Build the sign up flow").getByRole("button").click();
    await dialog(page).getByRole("button", { name: "Task actions" }).click();
    await page.getByRole("menuitem", { name: "Edit Task" }).click();
    await dialog(page).getByRole("textbox", { name: "Subtask 1" }).fill("Sign up form, with the terms");
    await dialog(page).getByRole("button", { name: "Save Changes" }).click();
    await expect(card(page, "Build the sign up flow")).toContainText("2 of 3 subtasks");
  });

  test("deletes a task after a confirmation", async ({ page }) => {
    await page.goto("./");
    await card(page, "Write the onboarding emails").getByRole("button").click();
    await dialog(page).getByRole("button", { name: "Task actions" }).click();
    await page.getByRole("menuitem", { name: "Delete Task" }).click();
    await expect(dialog(page).getByRole("heading", { name: "Delete this task?" })).toBeVisible();
    await dialog(page).getByRole("button", { name: "Delete" }).click();
    await expect(card(page, "Write the onboarding emails")).toHaveCount(0);
    await expect(page.getByRole("heading", { name: "Todo (2)" })).toBeVisible();
  });

  test("the menu closes with Escape, the dialog stays open", async ({ page }) => {
    await page.goto("./");
    await card(page, "Design the pricing page").getByRole("button").click();
    const actions = dialog(page).getByRole("button", { name: "Task actions" });
    await actions.click();
    await expect(page.getByRole("menuitem", { name: "Edit Task" })).toBeFocused();
    await page.keyboard.press("ArrowDown");
    await expect(page.getByRole("menuitem", { name: "Delete Task" })).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("menu")).toHaveCount(0);
    await expect(actions).toBeFocused();
    await expect(dialog(page)).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog(page)).toHaveCount(0);
  });

  test("a click on the backdrop closes the dialog", async ({ page }) => {
    await page.goto("./");
    await card(page, "Design the pricing page").getByRole("button").click();
    await expect(dialog(page)).toBeVisible();
    await page.mouse.click(5, 5);
    await expect(dialog(page)).toHaveCount(0);
  });
});

test.describe("drag and drop", () => {
  test("moves a task to another column", async ({ page }) => {
    await page.goto("./");
    await card(page, "Write the onboarding emails").dragTo(column(page, "Done").locator("ul"), {
      targetPosition: { x: 50, y: 5 },
    });
    await expect(page.getByRole("heading", { name: "Done (3)" })).toBeVisible();
    expect(await cardTitles(column(page, "Done"))).toEqual([
      "Write the onboarding emails",
      "Choose the brand colors",
      "Buy the domain name",
    ]);
    expect(await cardTitles(column(page, "Todo"))).toEqual(["Design the pricing page", "Set up product analytics"]);
  });

  test("reorders the tasks of a column", async ({ page }) => {
    await page.goto("./");
    // The last task above the first one
    await card(page, "Set up product analytics").dragTo(card(page, "Design the pricing page"), {
      targetPosition: { x: 50, y: 5 },
    });
    await expect
      .poll(() => cardTitles(column(page, "Todo")))
      .toEqual(["Set up product analytics", "Design the pricing page", "Write the onboarding emails"]);
  });

  test("drops a task in an empty column", async ({ page }) => {
    await page.goto("./board/marketing-plan");
    await card(page, "Launch blog post").dragTo(column(page, "Published").locator("ul"));
    await expect(page.getByRole("heading", { name: "Published (1)" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Planned (0)" })).toBeVisible();
  });
});

test.describe("layout", () => {
  test("hides and shows the sidebar", async ({ page }) => {
    await page.goto("./");
    await sidebar(page).getByRole("button", { name: "Hide Sidebar" }).click();
    await expect(sidebar(page)).toBeHidden();
    const show = page.getByRole("button", { name: "Show Sidebar" });
    await expect(show).toBeFocused();
    await show.click();
    await expect(sidebar(page)).toBeVisible();
    await expect(show).toBeHidden();
  });

  test("switches the theme, and keeps it after a reload", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "light" });
    await page.goto("./");
    const html = page.locator("html");
    await expect(html).toHaveAttribute("data-theme", "light");
    const toggle = sidebar(page).getByRole("switch", { name: "Dark theme" });
    await expect(toggle).toHaveAttribute("aria-checked", "false");
    await toggle.click();
    await expect(html).toHaveAttribute("data-theme", "dark");
    await expect(toggle).toHaveAttribute("aria-checked", "true");
    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await expect(sidebar(page).getByRole("switch", { name: "Dark theme" })).toHaveAttribute("aria-checked", "true");
  });

  test("follows the system theme on the first visit", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto("./");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  });

  test("keeps the changes after a reload", async ({ page }) => {
    await page.goto("./");
    await card(page, "Design the pricing page").getByRole("button").click();
    await dialog(page).getByRole("checkbox", { name: "High fidelity mockup" }).check();
    await dialog(page).getByLabel("Current Status").selectOption("Doing");
    await page.keyboard.press("Escape");
    await page.reload();
    await expect(page.getByRole("heading", { name: "Doing (3)" })).toBeVisible();
    await expect(card(page, "Design the pricing page")).toContainText("2 of 3 subtasks");
  });
});

test.describe("mobile", () => {
  test.use({ viewport: { width: 375, height: 740 } });

  test("the boards are in the menu of the header", async ({ page }) => {
    await page.goto("./");
    await expect(sidebar(page)).toBeHidden();
    await page.getByRole("button", { name: "Product Launch" }).click();
    const menu = dialog(page);
    await expect(menu.getByRole("heading", { name: "All boards (3)" })).toBeVisible();
    await expect(menu.getByRole("switch", { name: "Dark theme" })).toBeVisible();
    await menu.getByRole("link", { name: "Marketing Plan" }).click();
    await expect(dialog(page)).toHaveCount(0);
    await expect(page.getByRole("button", { name: "Marketing Plan" })).toBeVisible();
    await expect(page).toHaveURL(/\/board\/marketing-plan$/);
  });

  test("creates a board from the menu of the header", async ({ page }) => {
    await page.goto("./");
    await page.getByRole("button", { name: "Product Launch" }).click();
    await dialog(page).getByRole("button", { name: "+ Create New Board" }).click();
    // The form takes the place of the menu
    await expect(dialog(page)).toHaveCount(1);
    await expect(dialog(page).getByLabel("Board Name")).toBeFocused();
    await dialog(page).getByLabel("Board Name").fill("Side project");
    await dialog(page).getByRole("button", { name: "Create New Board", exact: true }).click();
    await expect(page.getByRole("button", { name: "Side project" })).toBeVisible();
  });

  test("the theme switch of the menu and of the sidebar agree", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "light" });
    await page.goto("./");
    await page.getByRole("button", { name: "Product Launch" }).click();
    await dialog(page).getByRole("switch", { name: "Dark theme" }).click();
    await page.keyboard.press("Escape");
    await page.setViewportSize({ width: 1024, height: 768 });
    await expect(sidebar(page).getByRole("switch", { name: "Dark theme" })).toHaveAttribute("aria-checked", "true");
  });

  test("adds a task with the + button", async ({ page }) => {
    await page.goto("./");
    await page.getByRole("button", { name: "Add New Task" }).click();
    await expect(dialog(page).getByRole("heading", { name: "Add New Task" })).toBeVisible();
  });
});
