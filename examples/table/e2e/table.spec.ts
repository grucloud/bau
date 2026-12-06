import { test, expect, type Page } from "@playwright/test";

// The dates and numbers are formatted in the language of the browser
test.use({ locale: "en-US" });

test.beforeEach(async ({ page }) => {
  await page.goto("");
});

test("the header comes from the schema", async ({ page }) => {
  const table = page.getByRole("table", { name: "Invoices to pay" });
  await expect(table.getByRole("columnheader")).toHaveText([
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

test.describe("filtering", () => {
  // The payee of each row shown, waited for
  const payees = (page: Page) => page.locator("tbody tr td:first-child");
  // The filters, under the headers
  const filters = (page: Page) => page.locator("thead tr.filters");

  test("under each header, the filter of its type", async ({ page }) => {
    const row = filters(page);
    await expect(row.getByLabel("Filter Pay to")).toHaveAttribute(
      "type",
      "search"
    );
    await expect(row.getByLabel("Amount min")).toHaveAttribute(
      "placeholder",
      "Min"
    );
    await expect(row.getByLabel("Amount max")).toHaveAttribute(
      "type",
      "number"
    );
    await expect(row.getByLabel("Due date from")).toHaveAttribute(
      "type",
      "date"
    );
    await expect(row.getByLabel("Due date to")).toHaveAttribute("type", "date");
    await expect(row.getByLabel("Filter Currency")).toHaveJSProperty(
      "tagName",
      "SELECT"
    );
    await expect(row.getByLabel("Filter Status").locator("option")).toHaveText([
      "All",
      "Paid",
      "Processing",
      "Unpaid",
    ]);
  });

  test("by text, amount, date and status, together", async ({ page }) => {
    const row = filters(page);
    await row.getByLabel("Filter Pay to").fill("glo");
    await expect(payees(page)).toHaveText(["Globex Consulting"]);
    await row.getByLabel("Filter Pay to").fill("");

    await row.getByLabel("Amount min").fill("1000");
    await expect(payees(page)).toHaveText([
      "Acme Hosting",
      "Globex Consulting",
      "Umbrella Office",
    ]);

    await row.getByLabel("Due date to").fill("2026-12-15");
    await expect(payees(page)).toHaveText(["Acme Hosting", "Umbrella Office"]);

    await row.getByLabel("Filter Status").selectOption("paid");
    await expect(payees(page)).toHaveText(["Umbrella Office"]);

    await row.getByLabel("Filter Currency").selectOption("USD");
    await expect(page.locator("tbody td")).toHaveText("No rows");

    await page.getByRole("button", { name: "Clear" }).click();
    await expect(page.locator("tbody tr")).toHaveCount(5);
    await expect(row.getByLabel("Filter Status")).toHaveValue("");
    await expect(row.getByLabel("Amount min")).toHaveValue("");
  });
});
