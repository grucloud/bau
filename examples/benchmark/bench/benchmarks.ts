import type { Page } from "@playwright/test";

// The CPU benchmarks of js-framework-benchmark: the same operations, warmup
// runs and CPU slowdowns. init prepares the page and is not measured; run
// clicks and waits until the page shows the result, and is measured.

export type Benchmark = {
  id: string;
  label: string;
  description: string;
  // CPU slowdown while measuring: 4 runs the page 4 times slower
  throttle: number;
  init: (page: Page) => Promise<void>;
  run: (page: Page) => Promise<void>;
};

const WARMUP = 5;

const row = (n: number) => `tbody>tr:nth-of-type(${n})`;
const idCell = (n: number) => `${row(n)}>td:nth-of-type(1)`;
const labelLink = (n: number) => `${row(n)}>td:nth-of-type(2)>a`;
const removeLink = (n: number) => `${row(n)}>td:nth-of-type(3)>a>span`;

// A DOM event click, as a user: the trace measures from its start
const click = (page: Page, selector: string) =>
  page.click(selector, { noWaitAfter: true });

// Waits until the page shows the result. Polling with a timer, not on each
// animation frame: the trace has no frame but those the page requests.
const until = <A>(page: Page, check: (arg: A) => boolean, arg: A) =>
  page.waitForFunction(check, arg, { polling: 10, timeout: 60_000 });

const rowCount = (page: Page, count: number) =>
  until(
    page,
    (count) => document.querySelectorAll("tbody>tr").length === count,
    count
  );

const text = (page: Page, selector: string, value: string) =>
  until(
    page,
    ([selector, value]) =>
      document.querySelector(selector)?.textContent?.trim() === value,
    [selector, value]
  );

const endsWith = (page: Page, selector: string, value: string) =>
  until(
    page,
    ([selector, value]) =>
      !!document.querySelector(selector)?.textContent?.endsWith(value),
    [selector, value]
  );

const hasClass = (page: Page, selector: string, name: string) =>
  until(
    page,
    ([selector, name]) =>
      !!document.querySelector(selector)?.classList.contains(name),
    [selector, name]
  );

const create1k = async (page: Page) => {
  await click(page, "#run");
  await rowCount(page, 1000);
};

const createClear = async (page: Page, button: string, count: number) => {
  for (let i = 0; i < WARMUP; i++) {
    await click(page, button);
    await rowCount(page, count);
    await click(page, "#clear");
    await rowCount(page, 0);
  }
};

export const benchmarks: Benchmark[] = [
  {
    id: "01_run1k",
    label: "create 1,000 rows",
    description: "creating 1,000 rows (5 warmup runs)",
    throttle: 1,
    init: (page) => createClear(page, "#run", 1000),
    run: async (page) => {
      await click(page, "#run");
      await text(page, idCell(1000), String((WARMUP + 1) * 1000));
    },
  },
  {
    id: "02_replace1k",
    label: "replace 1,000 rows",
    description: "updating all 1,000 rows (5 warmup runs)",
    throttle: 1,
    init: async (page) => {
      for (let i = 0; i < WARMUP; i++) {
        await click(page, "#run");
        await text(page, idCell(1), String(i * 1000 + 1));
      }
    },
    run: async (page) => {
      await click(page, "#run");
      await text(page, idCell(1), String(WARMUP * 1000 + 1));
    },
  },
  {
    id: "03_update10th1k_x16",
    label: "update every 10th row",
    description: "updating every 10th row for 1,000 rows (3 warmup runs)",
    throttle: 16,
    init: async (page) => {
      await create1k(page);
      for (let i = 0; i < 3; i++) {
        await click(page, "#update");
        await endsWith(page, labelLink(991), " !!!".repeat(i + 1));
      }
    },
    run: async (page) => {
      await click(page, "#update");
      await endsWith(page, labelLink(991), " !!!".repeat(4));
    },
  },
  {
    id: "04_select1k",
    label: "select a row",
    description: "highlighting a selected row (5 warmup runs)",
    throttle: 16,
    init: async (page) => {
      await create1k(page);
      for (let i = 0; i < WARMUP; i++) {
        await click(page, labelLink(i + 5));
        await hasClass(page, row(i + 5), "danger");
      }
    },
    run: async (page) => {
      await click(page, labelLink(2));
      await hasClass(page, row(2), "danger");
    },
  },
  {
    id: "05_swap1k",
    label: "swap 2 rows",
    description: "swapping 2 rows of a table of 1,000 rows (5 warmup runs)",
    throttle: 4,
    init: async (page) => {
      await create1k(page);
      for (let i = 0; i < WARMUP; i++) {
        await click(page, "#swaprows");
        await text(page, idCell(2), i % 2 ? "2" : "999");
      }
    },
    run: async (page) => {
      await click(page, "#swaprows");
      await text(page, idCell(2), WARMUP % 2 ? "2" : "999");
    },
  },
  {
    id: "06_remove-one-1k",
    label: "remove a row",
    description: "removing one row (5 warmup runs)",
    throttle: 2,
    init: async (page) => {
      await create1k(page);
      // Removes the rows 10 to 6, from the end: row 4 is still id 4
      for (let i = 0; i < WARMUP; i++) {
        await click(page, removeLink(WARMUP + 5 - i));
        await rowCount(page, 1000 - i - 1);
      }
      await text(page, idCell(4), "4");
    },
    run: async (page) => {
      await click(page, removeLink(4));
      await text(page, idCell(4), "5");
    },
  },
  {
    id: "07_create10k",
    label: "create 10,000 rows",
    description: "creating 10,000 rows (5 warmup runs)",
    throttle: 1,
    init: (page) => createClear(page, "#runlots", 10000),
    run: async (page) => {
      await click(page, "#runlots");
      await rowCount(page, 10000);
    },
  },
  {
    id: "08_create1k-after1k_x2",
    label: "append 1,000 rows to 1,000",
    description: "appending 1,000 rows to a table of 1,000 rows (5 warmup runs)",
    throttle: 2,
    init: async (page) => {
      for (let i = 0; i < WARMUP; i++) {
        await create1k(page);
        await click(page, "#add");
        await rowCount(page, 2000);
        await click(page, "#clear");
        await rowCount(page, 0);
      }
      await create1k(page);
    },
    run: async (page) => {
      await click(page, "#add");
      await rowCount(page, 2000);
    },
  },
  {
    id: "09_clear1k_x8",
    label: "clear 1,000 rows",
    description: "clearing a table of 1,000 rows (5 warmup runs)",
    throttle: 8,
    init: async (page) => {
      await createClear(page, "#run", 1000);
      await create1k(page);
    },
    run: async (page) => {
      await click(page, "#clear");
      await rowCount(page, 0);
    },
  },
];
