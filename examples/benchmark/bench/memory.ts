import type { CDPSession, Page } from "@playwright/test";

// The memory benchmarks of js-framework-benchmark: the JS heap used once the
// operations are done, after a garbage collection

export type MemoryBenchmark = {
  id: string;
  label: string;
  description: string;
  run: (page: Page) => Promise<void>;
};

const rowCount = (page: Page, count: number) =>
  page.waitForFunction(
    (count) => document.querySelectorAll("tbody>tr").length === count,
    count,
    { polling: 10, timeout: 60_000 }
  );

const click = async (page: Page, id: string, rows?: number) => {
  await page.click(`#${id}`);
  rows !== undefined && (await rowCount(page, rows));
};

export const memoryBenchmarks: MemoryBenchmark[] = [
  {
    id: "21_ready-memory",
    label: "ready memory",
    description: "memory usage after the page loaded",
    run: async () => {},
  },
  {
    id: "22_run-memory",
    label: "run memory",
    description: "memory usage after adding 1,000 rows",
    run: (page) => click(page, "run", 1000),
  },
  {
    id: "23_update5-memory",
    label: "update every 10th row for 1k rows (5 cycles)",
    description: "memory usage after clicking update every 10th row 5 times",
    run: async (page) => {
      await click(page, "run", 1000);
      for (let i = 0; i < 5; i++) {
        await click(page, "update");
        await page.waitForFunction(
          (n) =>
            document
              .querySelector("tbody>tr:nth-of-type(991)>td:nth-of-type(2)>a")
              ?.textContent?.endsWith(" !!!".repeat(n)),
          i + 1,
          { polling: 10 }
        );
      }
    },
  },
  {
    id: "25_run-clear-memory",
    label: "creating/clearing 1k rows (5 cycles)",
    description: "memory usage after creating and clearing 1,000 rows 5 times",
    run: async (page) => {
      for (let i = 0; i < 5; i++) {
        await click(page, "run", 1000);
        await click(page, "clear", 0);
      }
    },
  },
  {
    id: "26_run-10k-memory",
    label: "run memory 10k",
    description: "memory usage after adding 10,000 rows",
    run: (page) => click(page, "runlots", 10000),
  },
];

// The JS heap used, in MB, once the page is idle and garbage collected. A
// few frames first: a framework may release memory a frame or two later
// (bau drops the bindings of removed elements a frame after).
export const heapUsed = async (page: Page, cdp: CDPSession) => {
  for (let i = 0; i < 3; i++)
    await page.evaluate(
      () =>
        new Promise((resolve) =>
          requestAnimationFrame(() => setTimeout(resolve, 20))
        )
    );
  await cdp.send("HeapProfiler.collectGarbage");
  await cdp.send("HeapProfiler.collectGarbage");
  const { metrics } = await cdp.send("Performance.getMetrics");
  const used = metrics.find(({ name }) => name === "JSHeapUsedSize");
  if (!used) throw new Error("No JSHeapUsedSize metric");
  return used.value / 1024 / 1024;
};
