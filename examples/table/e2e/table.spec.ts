import { test, expect, type Page } from "@playwright/test";

// The dates and numbers are formatted in the language of the browser
test.use({ locale: "en-US" });

test.beforeEach(async ({ page }) => {
  await page.goto("");
});

test("the header comes from the schema", async ({ page }) => {
  const table = page.getByRole("table", { name: "Invoices to pay" });
  // The name of each column, next to its filter
  await expect(table.locator("thead th > div > span:first-child")).toHaveText([
    "Pay to",
    "Amount",
    "Currency",
    "Due date",
    "Status",
  ]);
});

test("a row per invoice, each value shown by its type", async ({ page }) => {
  const rows = page.getByRole("table").locator("tbody").getByRole("row");
  await expect(rows).toHaveCount(5);
  await expect(rows.first().getByRole("cell")).toHaveText([
    "Acme Hosting",
    "1,250.00",
    "USD",
    "Dec 15, 2026",
    "Unpaid",
  ]);
  await expect(rows.last().getByRole("cell")).toHaveText([
    "Umbrella Office",
    "15,320.50",
    "EUR",
    "Nov 28, 2026",
    "Paid",
  ]);
  // The date keeps its value for machines
  await expect(rows.first().locator("time")).toHaveAttribute(
    "datetime",
    "2026-12-15"
  );
});

test("the statuses: paid, processing, unpaid, in their colors", async ({
  page,
}) => {
  const status = (id: string) => page.locator(`tr[data-id="${id}"] .chip`);
  await expect(status("INV-002")).toHaveText("Paid");
  await expect(status("INV-002")).toHaveClass(/success/);
  await expect(status("INV-003")).toHaveText("Processing");
  await expect(status("INV-003")).toHaveClass(/warning/);
  await expect(status("INV-001")).toHaveText("Unpaid");
  await expect(status("INV-001")).toHaveClass(/danger/);
});

test("the amounts are aligned to the right", async ({ page }) => {
  const amount = page.locator("tbody tr").first().getByRole("cell").nth(1);
  await expect(amount).toHaveCSS("text-align", "right");
});

// The rows shown, by their payee; the filter of a column
const payees = (page: Page) => page.locator("tbody tr td:first-child");
const filterButton = (page: Page, column: string) =>
  page.getByRole("button", { name: `Filter ${column}` });
const filterPopover = (page: Page, column: string) =>
  page.getByRole("dialog", { name: `${column} filter` });
// Opens the filter of a column
const openFilter = async (page: Page, column: string) => {
  await filterButton(page, column).click();
  const popover = filterPopover(page, column);
  await expect(popover).toBeVisible();
  return popover;
};
const badge = (page: Page, column: string) =>
  page.locator("thead th", { hasText: column }).locator(".badge");
const query = (page: Page) => new URL(page.url()).search;

test.describe("filtering", () => {
  test("the popover above its button: the rows stay in view", async ({
    page,
  }) => {
    const popover = await openFilter(page, "Pay to");
    const popoverBox = (await popover.boundingBox())!;
    const buttonBox = (await filterButton(page, "Pay to").boundingBox())!;
    expect(popoverBox.y + popoverBox.height).toBeLessThanOrEqual(buttonBox.y);
  });

  test("no room above: the popover below", async ({ page }) => {
    // The header at the top of the window
    await page.addStyleTag({
      content: "h1, caption { display: none } main { padding-top: 0 }",
    });
    const popover = await openFilter(page, "Status");
    const popoverBox = (await popover.boundingBox())!;
    const buttonBox = (await filterButton(page, "Status").boundingBox())!;
    expect(popoverBox.y).toBeGreaterThanOrEqual(buttonBox.y + buttonBox.height);
  });

  test("a filter button next to each column name", async ({ page }) => {
    for (const column of ["Pay to", "Amount", "Currency", "Due date", "Status"])
      await expect(filterButton(page, column)).toBeVisible();
    // Closed until clicked
    await expect(filterPopover(page, "Status")).toBeHidden();
  });

  test("each filter, by its type, focused when opened", async ({ page }) => {
    let popover = await openFilter(page, "Pay to");
    await expect(popover.getByLabel("Pay to")).toHaveAttribute(
      "type",
      "search"
    );
    await expect(popover.getByLabel("Pay to")).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(popover).toBeHidden();

    popover = await openFilter(page, "Amount");
    await expect(popover.getByLabel("Min")).toHaveAttribute("type", "number");
    await expect(popover.getByLabel("Max")).toHaveAttribute("type", "number");
    await expect(popover.getByLabel("Min")).toBeFocused();
    await page.keyboard.press("Escape");

    popover = await openFilter(page, "Due date");
    await expect(popover.getByLabel("From")).toHaveAttribute("type", "date");
    await expect(popover.getByLabel("To")).toHaveAttribute("type", "date");
    await page.keyboard.press("Escape");

    // A checkbox per value
    popover = await openFilter(page, "Status");
    await expect(popover.getByRole("checkbox")).toHaveCount(3);
    for (const name of ["Paid", "Processing", "Unpaid"])
      await expect(popover.getByLabel(name, { exact: true })).not.toBeChecked();
    await expect(popover.getByLabel("Paid", { exact: true })).toBeFocused();
  });

  test("several values of an enum", async ({ page }) => {
    const status = await openFilter(page, "Status");
    await status.getByLabel("Unpaid", { exact: true }).check();
    await status.getByLabel("Paid", { exact: true }).check();
    await expect(payees(page)).toHaveText([
      "Acme Hosting",
      "Northwind Supplies",
      "Initech Software",
      "Umbrella Office",
    ]);
    // In the order of the schema
    await expect(badge(page, "Status")).toHaveText("Paid, Unpaid");
    expect(query(page)).toBe("?status=paid%2Cunpaid");
    await status.getByLabel("Paid", { exact: true }).uncheck();
    await expect(badge(page, "Status")).toHaveText("Unpaid");
    await status.getByLabel("Unpaid", { exact: true }).uncheck();
    await expect(badge(page, "Status")).toHaveCount(0);
    expect(query(page)).toBe("");
  });

  test("filtered as typed: the rows, the query, a badge with its value", async ({
    page,
  }) => {
    const status = await openFilter(page, "Status");
    await status.getByLabel("Paid", { exact: true }).check();
    await expect(payees(page)).toHaveText([
      "Northwind Supplies",
      "Umbrella Office",
    ]);
    await expect(badge(page, "Status")).toHaveText("Paid");
    // Apply closes
    await status.getByRole("button", { name: "Apply" }).click();
    await expect(status).toBeHidden();

    const amount = await openFilter(page, "Amount");
    await amount.getByLabel("Min").fill("1000");
    await expect(badge(page, "Amount")).toHaveText("≥ 1000");
    await amount.getByLabel("Max").fill("20000");
    await expect(badge(page, "Amount")).toHaveText("1000 – 20000");
    await amount.getByRole("button", { name: "Apply" }).click();
    await expect(payees(page)).toHaveText(["Umbrella Office"]);

    // Enter closes too
    const dueDate = await openFilter(page, "Due date");
    await dueDate.getByLabel("To").fill("2026-11-30");
    await dueDate.getByLabel("To").press("Enter");
    await expect(dueDate).toBeHidden();
    await expect(badge(page, "Due date")).toHaveText("≤ Nov 30, 2026");

    const payee = await openFilter(page, "Pay to");
    await payee.getByLabel("Pay to").fill("umb");
    await payee.getByLabel("Pay to").press("Enter");
    await expect(badge(page, "Pay to")).toHaveText("umb");
    await expect(payees(page)).toHaveText(["Umbrella Office"]);
    expect(query(page)).toBe(
      "?status=paid&amount-min=1000&amount-max=20000&dueDate-to=2026-11-30&payee=umb"
    );

    // No badge without a value
    await expect(badge(page, "Currency")).toHaveCount(0);
  });

  test("a text: filtered once the typing pauses", async ({ page }) => {
    const payee = await openFilter(page, "Pay to");
    await payee.getByLabel("Pay to").pressSequentially("umb", { delay: 50 });
    // Not on each key
    expect(query(page)).toBe("");
    await expect.poll(() => query(page)).toBe("?payee=umb");
    await expect(payees(page)).toHaveText(["Umbrella Office"]);
  });

  test("closed by Escape: the filter stays", async ({ page }) => {
    const amount = await openFilter(page, "Amount");
    await amount.getByLabel("Min").fill("1000");
    await page.keyboard.press("Escape");
    await expect(amount).toBeHidden();
    await expect(badge(page, "Amount")).toHaveText("≥ 1000");
    expect(query(page)).toBe("?amount-min=1000");
    const reopened = await openFilter(page, "Amount");
    await expect(reopened.getByLabel("Min")).toHaveValue("1000");
  });

  test("the Clear of a filter clears it alone", async ({ page }) => {
    await page.goto("?status=paid&amount-min=1000&amount-max=20000");
    await expect(payees(page)).toHaveText(["Umbrella Office"]);
    const amount = await openFilter(page, "Amount");
    await amount.getByRole("button", { name: "Clear" }).click();
    // Cleared and closed
    await expect(amount).toBeHidden();
    await expect(badge(page, "Amount")).toHaveCount(0);
    await expect(badge(page, "Status")).toHaveText("Paid");
    await expect(payees(page)).toHaveText([
      "Northwind Supplies",
      "Umbrella Office",
    ]);
    expect(query(page)).toBe("?status=paid");
    const reopened = await openFilter(page, "Amount");
    await expect(reopened.getByLabel("Min")).toHaveValue("");
  });

  test("a badge below the name of its column, its × removes the filter", async ({
    page,
  }) => {
    await page.goto("?status=paid&amount-min=1000&amount-max=20000");
    const name = page
      .locator("thead th", { hasText: "Amount" })
      .locator(".name");
    const nameBox = (await name.boundingBox())!;
    const badgeBox = (await badge(page, "Amount").boundingBox())!;
    expect(badgeBox.y).toBeGreaterThanOrEqual(nameBox.y + nameBox.height);
    await page
      .getByRole("button", { name: "Remove the Amount filter" })
      .click();
    await expect(badge(page, "Amount")).toHaveCount(0);
    await expect(badge(page, "Status")).toHaveText("Paid");
    expect(query(page)).toBe("?status=paid");
    await expect(payees(page)).toHaveText([
      "Northwind Supplies",
      "Umbrella Office",
    ]);
  });

  test("no rows: the table tells it", async ({ page }) => {
    await page.goto("?status=paid&currency=GBP");
    await expect(page.locator("tbody tr")).toHaveCount(0);
    await expect(page.locator(".data-table-scroll > .empty")).toHaveText(
      "No rows"
    );
  });
});

test.describe("the filters in the query", () => {
  test("a link opens the invoices filtered", async ({ page }) => {
    await page.goto("?status=unpaid&amount-min=500&dueDate-to=2026-12-31");
    await expect(payees(page)).toHaveText(["Acme Hosting"]);
    await expect(badge(page, "Status")).toHaveText("Unpaid");
    await expect(badge(page, "Amount")).toHaveText("≥ 500");
    await expect(badge(page, "Due date")).toHaveText("≤ Dec 31, 2026");
    const status = await openFilter(page, "Status");
    await expect(status.getByLabel("Unpaid", { exact: true })).toBeChecked();
    await expect(status.getByLabel("Paid", { exact: true })).not.toBeChecked();
  });

  test("a filter applied replaces the entry of the history", async ({
    page,
  }) => {
    await page.goto("about:blank");
    await page.goto("/");
    const payee = await openFilter(page, "Pay to");
    await payee.getByLabel("Pay to").fill("umb");
    await payee.getByLabel("Pay to").press("Enter");
    await expect(payees(page)).toHaveText(["Umbrella Office"]);
    expect(query(page)).toBe("?payee=umb");
    await page.goBack();
    await expect(page).toHaveURL("about:blank");
  });

  test("back and forward: the filters follow the query", async ({ page }) => {
    await page.goto("?status=paid");
    await page.goto("?status=processing");
    await expect(payees(page)).toHaveText(["Globex Consulting"]);
    await page.goBack();
    await expect(payees(page)).toHaveText([
      "Northwind Supplies",
      "Umbrella Office",
    ]);
    await expect(badge(page, "Status")).toHaveText("Paid");
  });
});

test.describe("the order of the columns", () => {
  const names = (page: Page) =>
    page.locator("thead th > div > span:first-child");
  const header = (page: Page, column: string) =>
    page.locator("thead th", { hasText: column });

  test("a header dragged onto another: the column moved, kept on reload", async ({
    page,
  }) => {
    await names(page)
      .filter({ hasText: "Status" })
      .dragTo(header(page, "Pay to"));
    const order = ["Status", "Pay to", "Amount", "Currency", "Due date"];
    await expect(names(page)).toHaveText(order);
    // The cells follow their header
    await expect(page.locator("tbody tr").first().getByRole("cell")).toHaveText(
      ["Unpaid", "Acme Hosting", "1,250.00", "USD", "Dec 15, 2026"]
    );
    await page.reload();
    await expect(names(page)).toHaveText(order);
  });

  test("Alt and an arrow move the focused header", async ({ page }) => {
    // Moved, then focused again once its column is rendered
    const press = async (key: string) => {
      await page.keyboard.press(key);
      await expect(header(page, "Pay to")).toBeFocused();
    };
    await header(page, "Pay to").focus();
    await press("Alt+ArrowRight");
    await expect(names(page)).toHaveText([
      "Amount",
      "Pay to",
      "Currency",
      "Due date",
      "Status",
    ]);
    await press("Alt+ArrowRight");
    await press("Alt+ArrowLeft");
    await press("Alt+ArrowLeft");
    // The first stays first
    await press("Alt+ArrowLeft");
    await expect(names(page)).toHaveText([
      "Pay to",
      "Amount",
      "Currency",
      "Due date",
      "Status",
    ]);
    // Without Alt, nothing moves
    await page.keyboard.press("ArrowRight");
    await expect(names(page).first()).toHaveText("Pay to");
  });
});

test.describe("the widths of the columns", () => {
  // The right edge of a header, for the mouse
  const resizer = (page: Page, column: string) =>
    page.locator("thead th", { hasText: column }).locator(".resizer");
  // Rounded up, like the table does
  const width = async (page: Page, column: string) =>
    Math.ceil(
      (await page.locator("thead th", { hasText: column }).boundingBox())!.width
    );

  test("the edge of a header dragged: the column resized, kept on reload", async ({
    page,
  }) => {
    const before = await width(page, "Pay to");
    const currency = await width(page, "Currency");
    const box = (await resizer(page, "Pay to").boundingBox())!;
    const x = box.x + box.width / 2;
    const y = box.y + box.height / 2;
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(x + 40, y, { steps: 4 });
    await page.mouse.up();
    await expect.poll(() => width(page, "Pay to")).toBe(before + 40);
    // The others keep theirs
    expect(await width(page, "Currency")).toBe(currency);
    await page.reload();
    await expect.poll(() => width(page, "Pay to")).toBe(before + 40);

    // Narrower than its content: cut
    await page.mouse.move(x + 40, y);
    await page.mouse.down();
    await page.mouse.move(x - 400, y, { steps: 4 });
    await page.mouse.up();
    await expect.poll(() => width(page, "Pay to")).toBe(48);
  });

  test("Shift and an arrow resize the focused header", async ({ page }) => {
    const amount = page.locator("thead th", { hasText: "Amount" });
    const before = await width(page, "Amount");
    await amount.focus();
    await page.keyboard.press("Shift+ArrowRight");
    await expect.poll(() => width(page, "Amount")).toBe(before + 16);
    await page.keyboard.press("Shift+ArrowLeft");
    await page.keyboard.press("Shift+ArrowLeft");
    await expect.poll(() => width(page, "Amount")).toBe(before - 16);
    await expect(amount).toBeFocused();
  });
});

test.describe("sorting", () => {
  const sortButton = (page: Page, column: string) =>
    page.getByRole("button", { name: column, exact: true });
  const header = (page: Page, column: string) =>
    page.locator("thead th", { hasText: column });

  test("a click on a name: ascending, descending, then not sorted", async ({
    page,
  }) => {
    const unsorted = [
      "Acme Hosting",
      "Northwind Supplies",
      "Globex Consulting",
      "Initech Software",
      "Umbrella Office",
    ];
    await expect(payees(page)).toHaveText(unsorted);
    await expect(header(page, "Amount")).not.toHaveAttribute("aria-sort");

    await sortButton(page, "Amount").click();
    await expect(payees(page)).toHaveText([
      "Northwind Supplies",
      "Initech Software",
      "Acme Hosting",
      "Globex Consulting",
      "Umbrella Office",
    ]);
    await expect(header(page, "Amount")).toHaveAttribute(
      "aria-sort",
      "ascending"
    );
    expect(query(page)).toBe("?sort=amount");

    await sortButton(page, "Amount").click();
    await expect(payees(page)).toHaveText([
      "Umbrella Office",
      "Globex Consulting",
      "Acme Hosting",
      "Initech Software",
      "Northwind Supplies",
    ]);
    await expect(header(page, "Amount")).toHaveAttribute(
      "aria-sort",
      "descending"
    );
    expect(query(page)).toBe("?sort=-amount");

    await sortButton(page, "Amount").click();
    await expect(payees(page)).toHaveText(unsorted);
    await expect(header(page, "Amount")).not.toHaveAttribute("aria-sort");
    expect(query(page)).toBe("");
  });

  test("another column: sorted by it alone", async ({ page }) => {
    await sortButton(page, "Amount").click();
    await sortButton(page, "Pay to").click();
    await expect(payees(page)).toHaveText([
      "Acme Hosting",
      "Globex Consulting",
      "Initech Software",
      "Northwind Supplies",
      "Umbrella Office",
    ]);
    await expect(header(page, "Amount")).not.toHaveAttribute("aria-sort");
    await expect(header(page, "Pay to")).toHaveAttribute(
      "aria-sort",
      "ascending"
    );
  });

  test("an enum: in the order of its values", async ({ page }) => {
    await page.goto("?sort=status");
    // Paid, processing, unpaid; in their order otherwise
    await expect(payees(page)).toHaveText([
      "Northwind Supplies",
      "Umbrella Office",
      "Globex Consulting",
      "Acme Hosting",
      "Initech Software",
    ]);
  });

  test("a link opens the invoices filtered and sorted", async ({ page }) => {
    await page.goto("?status=paid%2Cunpaid&sort=-dueDate");
    await expect(payees(page)).toHaveText([
      "Initech Software",
      "Acme Hosting",
      "Northwind Supplies",
      "Umbrella Office",
    ]);
    await expect(header(page, "Due date")).toHaveAttribute(
      "aria-sort",
      "descending"
    );
    // A filter keeps the sort
    const status = await openFilter(page, "Status");
    await status.getByLabel("Paid", { exact: true }).uncheck();
    await expect(payees(page)).toHaveText(["Initech Software", "Acme Hosting"]);
    expect(query(page)).toBe("?status=unpaid&sort=-dueDate");
  });
});

test.describe("many invoices, the rows in view only", () => {
  test("50,000 invoices: sorted, filtered, scrolled", async ({ page }) => {
    await page.goto("?count=50000");
    const table = page.getByRole("table", { name: "Invoices to pay" });
    await expect(table).toHaveAttribute("aria-rowcount", "50001");
    // A few rows in the page, not 50,000
    expect(await page.locator("tbody tr").count()).toBeLessThan(40);
    await expect(
      page.locator("tbody tr").first().getByRole("cell").first()
    ).toHaveText("Acme Hosting 1");

    await page.getByRole("button", { name: "Amount", exact: true }).click();
    await page.getByRole("button", { name: "Amount", exact: true }).click();
    await expect(
      page.locator("tbody tr").first().getByRole("cell").nth(1)
    ).toHaveText("9,999.70");

    const status = await openFilter(page, "Status");
    await status.getByLabel("Processing", { exact: true }).check();
    await page.keyboard.press("Escape");
    await expect(table).toHaveAttribute("aria-rowcount", "16667");
    await expect(
      page.locator("tbody tr").first().getByRole("cell").last()
    ).toHaveText("Processing");

    // The last rows, once scrolled to the end
    await page
      .getByRole("region", { name: "Invoices to pay" })
      .evaluate((scroll) => (scroll.scrollTop = scroll.scrollHeight));
    await expect(page.locator('tbody tr[aria-rowindex="16667"]')).toBeVisible();
  });
});
