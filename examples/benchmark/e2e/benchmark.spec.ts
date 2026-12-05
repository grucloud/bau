import type { Page } from "@playwright/test";
import { test, expect } from "./fixtures";
import { frameworks } from "../frameworks.js";
import { fingerprint, readVerified } from "./verified";

// The operations of js-framework-benchmark, checked on every framework
const rows = (page: Page) => page.locator("tbody tr");
const row = (page: Page, index: number) => rows(page).nth(index);
const idOf = (page: Page, index: number) =>
  row(page, index).locator("td").first();
const labelOf = (page: Page, index: number) =>
  row(page, index).locator("td:nth-child(2) a");
const removeOf = (page: Page, index: number) =>
  row(page, index).locator("td:nth-child(3) a");

const click = (page: Page, id: string) => page.locator(`#${id}`).click();
// Creates 1,000 rows and waits for them: some frameworks render a little
// after the click, Angular without zone.js in its own scheduled update
const create1k = async (page: Page) => {
  await click(page, "run");
  await expect(rows(page)).toHaveCount(1000);
};

// Tags the row elements at these indexes, then reads the tags at others:
// a keyed implementation keeps the element of a row when it moves
const mark = (page: Page, indexes: number[]) =>
  page.evaluate((indexes) => {
    const trs = document.querySelectorAll("tbody tr");
    for (const i of indexes) (trs[i] as any).__mark = i;
  }, indexes);
const marks = (page: Page, indexes: number[]) =>
  page.evaluate((indexes) => {
    const trs = document.querySelectorAll("tbody tr");
    return indexes.map((i) => (trs[i] as any).__mark);
  }, indexes);

test("home page lists the frameworks", async ({ page }) => {
  await page.goto("./");
  await expect(page.locator("#frameworks a")).toHaveText(
    frameworks.map(({ title }) => title)
  );
});

// Bau.js, the reference, on every run. The others once they changed: their
// tests passed before, saved by `pnpm test:e2e:all`, which runs them all.
const verified = readVerified();
const all = !!process.env.E2E_ALL;

for (const framework of frameworks) {
  const { name, title, keyed, reference } = framework;
  const unchanged =
    !all && !reference && verified[name] === fingerprint(framework);
  test.describe(title, () => {
    test.skip(unchanged, "passed before, unchanged since: pnpm test:e2e:all");

    test.beforeEach(async ({ page }) => {
      await page.goto(`./frameworks/${name}/`);
    });

    test("loads without JS errors", async ({ page }) => {
      await expect(page.locator("h1")).toHaveText(title);
      for (const id of [
        "run",
        "runlots",
        "add",
        "update",
        "clear",
        "swaprows",
      ]) {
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
      await click(page, "update");
      await expect(labelOf(page, 990)).toHaveText(/ !!! !!!$/);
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
      await removeOf(page, 1).click();
      await expect(rows(page)).toHaveCount(999);
      await expect(idOf(page, 0)).toHaveText("1");
      await expect(idOf(page, 1)).toHaveText("3");
    });

    test("swaps rows 2 and 999", async ({ page }) => {
      await click(page, "run");
      await click(page, "swaprows");
      await expect(idOf(page, 1)).toHaveText("999");
      await expect(idOf(page, 998)).toHaveText("2");
      await click(page, "swaprows");
      await expect(idOf(page, 1)).toHaveText("2");
      await expect(idOf(page, 998)).toHaveText("999");
    });

    test("clears all rows", async ({ page }) => {
      await click(page, "run");
      await click(page, "clear");
      await expect(rows(page)).toHaveCount(0);
    });

    if (keyed) {
      // The isKeyed checks of js-framework-benchmark
      test("is keyed: swapping rows moves their elements", async ({
        page,
      }) => {
        await create1k(page);
        await mark(page, [1, 998]);
        await click(page, "swaprows");
        await expect(idOf(page, 1)).toHaveText("999");
        expect(await marks(page, [1, 998])).toEqual([998, 1]);
      });

      test("is keyed: removing a row keeps the others", async ({ page }) => {
        await create1k(page);
        await mark(page, [2]);
        await removeOf(page, 1).click();
        await expect(rows(page)).toHaveCount(999);
        expect(await marks(page, [1])).toEqual([2]);
      });

      test("is keyed: replacing the rows renders new ones", async ({
        page,
      }) => {
        await create1k(page);
        await mark(page, [0]);
        await click(page, "run");
        await expect(idOf(page, 0)).toHaveText("1001");
        expect(await marks(page, [0])).toEqual([undefined]);
      });
    }
  });
}
