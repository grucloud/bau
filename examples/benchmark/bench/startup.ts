import type { Browser } from "@playwright/test";
import { TRACE_CATEGORIES } from "./trace.ts";

// The start-up of a page, as the startup metrics of js-framework-benchmark: a
// cold load with a 4x CPU slowdown, in a new browser context (no cache, no
// code cache). First paint: when the app is shown, the pages other than
// Vanilla JS render it all from JavaScript. Script bootup: the time the main
// thread runs JavaScript while loading, compiling and evaluating.

export const STARTUP_THROTTLE = 4;

export const startupMetrics = [
  {
    id: "31_first-paint",
    label: "first paint",
    description: `from the navigation to the first contentful paint: the app shown (${STARTUP_THROTTLE}× cpu slowdown)`,
  },
  {
    id: "32_script-bootup",
    label: "script boot-up",
    description: `the time running JavaScript while loading: compile and evaluate (${STARTUP_THROTTLE}× cpu slowdown)`,
  },
];

type TraceEvent = {
  name: string;
  ph: string;
  ts: number;
  dur?: number;
  pid: number;
  tid: number;
  args?: { name?: string; data?: { url?: string } };
};

// The events of the main thread that compile or run JavaScript
const SCRIPT = new Set([
  "EvaluateScript",
  "v8.compile",
  "v8.compileModule",
  "v8.evaluateModule",
  "FunctionCall",
  "TimerFire",
  "FireAnimationFrame",
  "RunMicrotasks",
  "V8.Execute",
  "EventDispatch",
]);

// The union of the script intervals of the main thread of the page, in ms:
// the events nest
const scriptBootup = (trace: Buffer, url: string) => {
  const json = JSON.parse(trace.toString());
  const events: TraceEvent[] = Array.isArray(json) ? json : json.traceEvents;
  // The main thread of the page: the one evaluating its module
  const main = events.find(
    (e) =>
      (e.name === "v8.compileModule" || e.name === "EvaluateScript") &&
      (e.args?.data?.url ?? (e.args as any)?.fileName ?? "").startsWith(url)
  );
  if (!main) throw new Error(`No script of ${url} in the trace`);
  const onMain = events.filter(
    (e) =>
      e.ph === "X" &&
      e.pid === main.pid &&
      e.tid === main.tid &&
      SCRIPT.has(e.name)
  );
  // The scripts Playwright injects to drive the page: no url. Left out,
  // with what runs inside them.
  const injected = onMain
    .filter((e) => e.name === "EvaluateScript" && !e.args?.data?.url)
    .map((e) => [e.ts, e.ts + (e.dur ?? 0)]);
  const scripts = onMain
    .map((e) => [e.ts, e.ts + (e.dur ?? 0)])
    .filter(([from, to]) => !injected.some(([a, b]) => from >= a && to <= b))
    .sort((a, b) => a[0] - b[0]);
  let script = 0;
  let until = 0;
  for (const [from, to] of scripts) {
    if (to <= until) continue;
    script += to - Math.max(from, until);
    until = to;
  }
  return script / 1000;
};

// One cold load: the first paint and the script bootup, in ms
export const measureStartup = async (browser: Browser, url: string) => {
  const context = await browser.newContext();
  try {
    const page = await context.newPage();
    const cdp = await context.newCDPSession(page);
    await cdp.send("Emulation.setCPUThrottlingRate", {
      rate: STARTUP_THROTTLE,
    });
    await browser.startTracing(page, {
      categories: [...TRACE_CATEGORIES, "v8"],
    });
    // The first paint, from the browser: no script run in the page before
    // it. A selector waited for injects the script of Playwright, which
    // could run between the layout of the app and its paint, delaying it.
    await cdp.send("Page.enable");
    await cdp.send("Page.setLifecycleEventsEnabled", { enabled: true });
    const painted = new Promise<void>((resolve) =>
      cdp.on("Page.lifecycleEvent", ({ name }) => {
        if (name === "firstContentfulPaint") resolve();
      })
    );
    await page.goto(url);
    await painted;
    await page.waitForSelector("#run", { state: "attached" });
    // The work started by the load: done once idle a little
    await page.waitForTimeout(100);
    const trace = await browser.stopTracing();
    // Reported once painted, read after the trace
    const firstPaint = await page.evaluate(
      () =>
        new Promise<number>((resolve) =>
          new PerformanceObserver((list, observer) => {
            const fcp = list.getEntriesByName("first-contentful-paint")[0];
            if (fcp) {
              observer.disconnect();
              resolve(fcp.startTime);
            }
          }).observe({ type: "paint", buffered: true })
        )
    );
    return {
      "31_first-paint": firstPaint,
      "32_script-bootup": scriptBootup(trace, new URL(url).origin),
    };
  } finally {
    await context.close();
  }
};
