// Runs the benchmarks of js-framework-benchmark on the frameworks of
// frameworks.js, in headless Chromium, and writes results/results.json and
// results/report.html.
//
//   node bench/run.ts [--count 3] [--framework bau] [--benchmark 01_run1k]
//                     [--no-build] [--port 5188]
import { chromium, type Browser } from "@playwright/test";
import { spawn } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import os from "node:os";
import { frameworks as allFrameworks } from "../frameworks.js";
import { benchmarks as allBenchmarks, type Benchmark } from "./benchmarks.ts";
import { durations, TRACE_CATEGORIES, type Durations } from "./trace.ts";
import { renderReport } from "./report.ts";
import { summarize, type Results } from "./stats.ts";

const root = fileURLToPath(new URL("..", import.meta.url));
const vite = `${root}node_modules/.bin/vite`;

const { values: args } = parseArgs({
  options: {
    count: { type: "string", default: "3" },
    framework: { type: "string", multiple: true },
    benchmark: { type: "string", multiple: true },
    port: { type: "string", default: "5188" },
    "no-build": { type: "boolean", default: false },
  },
});

const count = Number(args.count);
const frameworks = allFrameworks.filter(
  ({ name }) => !args.framework || args.framework.includes(name)
);
// A benchmark is chosen by its id or its prefix: --benchmark 01
const benchmarks = allBenchmarks.filter(
  ({ id }) =>
    !args.benchmark || args.benchmark.some((prefix) => id.startsWith(prefix))
);
if (!frameworks.length || !benchmarks.length || !(count > 0)) {
  console.error("Nothing to run: check --framework, --benchmark and --count");
  process.exit(1);
}

const exec = (cmd: string, cmdArgs: string[]) =>
  new Promise<void>((resolve, reject) =>
    spawn(cmd, cmdArgs, { cwd: root, stdio: "inherit" }).on("exit", (code) =>
      code ? reject(new Error(`${cmd} exited with ${code}`)) : resolve()
    )
  );

// The production build, served by vite preview
const serve = async (port: string) => {
  const server = spawn(vite, ["preview", "--port", port, "--strictPort"], {
    cwd: root,
    stdio: "ignore",
  });
  const url = `http://localhost:${port}/`;
  for (let i = 0; i < 100; i++) {
    try {
      if ((await fetch(url)).ok) return { url, close: () => server.kill() };
    } catch {}
    await new Promise((r) => setTimeout(r, 100));
  }
  server.kill();
  throw new Error(`vite preview did not start on ${url}`);
};

// One iteration: a fresh page, the warmup, then the measured run
const measure = async (
  browser: Browser,
  url: string,
  benchmark: Benchmark
): Promise<Durations> => {
  const page = await browser.newPage();
  try {
    await page.goto(url);
    await page.waitForSelector("#run");
    await benchmark.init(page);
    const cdp = await page.context().newCDPSession(page);
    await cdp.send("Emulation.setCPUThrottlingRate", {
      rate: benchmark.throttle,
    });
    await browser.startTracing(page, { categories: TRACE_CATEGORIES });
    await benchmark.run(page);
    // Lets the page paint the result
    await page.evaluate(
      () =>
        new Promise((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(resolve))
        )
    );
    await page.waitForTimeout(50);
    const trace = await browser.stopTracing();
    await cdp.send("Emulation.setCPUThrottlingRate", { rate: 1 });
    return durations(trace);
  } finally {
    await page.close();
  }
};

const pad = (s: string, n: number) => s.padEnd(n);

const main = async () => {
  if (!args["no-build"]) await exec(vite, ["build", "--logLevel", "warn"]);
  const server = await serve(args.port);
  const browser = await chromium.launch({ headless: true });
  const browserName = `Chromium ${browser.version()}`;
  const samples: Results["samples"] = {};
  try {
    for (const { name, title } of frameworks) {
      samples[name] = {};
      for (const benchmark of benchmarks) {
        const runs: Durations[] = [];
        for (let i = 0; i < count; i++) {
          runs.push(
            await measure(browser, `${server.url}frameworks/${name}/`, benchmark)
          );
        }
        samples[name][benchmark.id] = runs;
        console.log(
          `${pad(title, 12)} ${pad(benchmark.id, 24)} ${runs
            .map((r) => r.total.toFixed(1).padStart(7))
            .join(" ")} ms`
        );
      }
    }
  } finally {
    await browser.close();
    server.close();
  }

  const results: Results = {
    meta: {
      date: new Date().toISOString(),
      browser: browserName,
      cpu: os.cpus()[0]?.model ?? os.arch(),
      os: `${os.type()} ${os.release()}`,
      node: process.versions.node,
      count,
    },
    frameworks,
    benchmarks: benchmarks.map(({ id, label, description, throttle }) => ({
      id,
      label,
      description,
      throttle,
    })),
    samples,
  };

  const dir = `${root}results/`;
  await mkdir(dir, { recursive: true });
  await writeFile(`${dir}results.json`, JSON.stringify(results, null, 2));
  await writeFile(`${dir}report.html`, renderReport(results));

  // The summary, fastest first: median in ms, and the ratio to the reference
  const { cells, scores, ranked } = summarize(results);
  console.log(
    `\n${pad("median ms (ratio)", 28)}${ranked
      .map(({ title }) => pad(title, 18))
      .join("")}`
  );
  for (const { id } of benchmarks) {
    console.log(
      pad(id, 28) +
        ranked
          .map(({ name }) => {
            const c = cells[name][id];
            return pad(`${c.total.toFixed(1)} (${c.ratio.toFixed(2)})`, 18);
          })
          .join("")
    );
  }
  console.log(
    pad("geometric mean", 28) +
      ranked
        .map(({ name }) => pad(`${scores[name].toFixed(2)}`, 18))
        .join("")
  );
  console.log(`\nReport: ${dir}report.html`);
};

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
