import type { Page } from "@playwright/test";
import { test, expect } from "./fixtures";

// Same operations as the js-framework-benchmark
const rows = (page: Page) => page.locator("tbody tr");
const row = (page: Page, index: number) => rows(page).nth(index);
const idOf = (page: Page, index: number) =>
  row(page, index).locator("td").first();
const labelOf = (page: Page, index: number) =>
  row(page, index).locator("td:nth-child(2) a");

const click = (page: Page, id: string) => page.locator(`#${id}`).click();

test.describe("Bau benchmark", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("./");
  });

  test("loads without JS errors", async ({ page }) => {
    await expect(page).toHaveTitle("Bau.js Benchmark");
    await expect(page.locator("h1")).toHaveText("Bau Benchmark Local");
    for (const id of ["run", "runlots", "add", "update", "clear", "swaprows"]) {
      await expect(page.locator(`#${id}`)).toBeVisible();
    }
    await expect(rows(page)).toHaveCount(0);
  });

  test("creates 1,000 rows, then replaces them", async ({ page }) => {
    await click(page, "run");
    await expect(rows(page)).toHaveCount(1000);
    await expect(idOf(page, 0)).toHaveText("1");
    await expect(idOf(page, 999)).toHaveText("1000");
    await expect(labelOf(page, 0)).toHaveText(/^\w+ \w+ \w+$/);

    await click(page, "run");
    await expect(rows(page)).toHaveCount(1000);
    await expect(idOf(page, 0)).toHaveText("1001");
  });

  test("creates 10,000 rows", async ({ page }) => {
    await click(page, "runlots");
    await expect(rows(page)).toHaveCount(10000);
  });

  test("appends 1,000 rows", async ({ page }) => {
    await click(page, "run");
    await click(page, "add");
    await expect(rows(page)).toHaveCount(2000);
    await expect(idOf(page, 1999)).toHaveText("2000");
  });

  test("updates every 10th row", async ({ page }) => {
    await click(page, "run");
    await click(page, "update");
    await expect(labelOf(page, 0)).toHaveText(/ !!!$/);
    await expect(labelOf(page, 1)).not.toHaveText(/ !!!$/);
    await expect(labelOf(page, 10)).toHaveText(/ !!!$/);
  });

  test("selects a row", async ({ page }) => {
    await click(page, "run");
    await labelOf(page, 1).click();
    await expect(row(page, 1)).toHaveClass("danger");
    await expect(page.locator("tbody tr.danger")).toHaveCount(1);

    await labelOf(page, 2).click();
    await expect(row(page, 2)).toHaveClass("danger");
    await expect(page.locator("tbody tr.danger")).toHaveCount(1);
  });

  test("removes a row", async ({ page }) => {
    await click(page, "run");
    await row(page, 1).locator("td:nth-child(3) a").click();
    await expect(rows(page)).toHaveCount(999);
    await expect(idOf(page, 0)).toHaveText("1");
    await expect(idOf(page, 1)).toHaveText("3");
  });

  test("swaps rows 2 and 999", async ({ page }) => {
    await click(page, "run");
    await click(page, "swaprows");
    await expect(idOf(page, 1)).toHaveText("999");
    await expect(idOf(page, 998)).toHaveText("2");
  });

  // The isKeyed checks of js-framework-benchmark: the rows keep their
  // element when they are moved or another row is removed
  test("is keyed: swapping rows moves their elements", async ({ page }) => {
    await click(page, "run");
    await page.evaluate(() => {
      const trs = document.querySelectorAll("tbody tr");
      (trs[1] as any).__mark = "a";
      (trs[998] as any).__mark = "b";
    });
    await click(page, "swaprows");
    await expect(idOf(page, 1)).toHaveText("999");
    const marks = await page.evaluate(() => {
      const trs = document.querySelectorAll("tbody tr");
      return [(trs[1] as any).__mark, (trs[998] as any).__mark];
    });
    expect(marks).toEqual(["b", "a"]);
  });

  test("is keyed: removing a row keeps the others", async ({ page }) => {
    await click(page, "run");
    await page.evaluate(() => {
      (document.querySelectorAll("tbody tr")[2] as any).__mark = "c";
    });
    await row(page, 1).locator("td:nth-child(3) a").click();
    await expect(rows(page)).toHaveCount(999);
    const mark = await page.evaluate(
      () => (document.querySelectorAll("tbody tr")[1] as any).__mark
    );
    expect(mark).toBe("c");
  });

  test("clears all rows", async ({ page }) => {
    await click(page, "run");
    await click(page, "clear");
    await expect(rows(page)).toHaveCount(0);
  });
});
