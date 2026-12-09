// Runs the benchmarks of js-framework-benchmark on the frameworks of
// frameworks.js, in headless Chromium: the CPU benchmarks, the memory ones,
// the start-up, and the size of their JavaScript. Writes
// results/results.json and results/report.html.
//
//   node bench/run.ts [--count 3] [--framework bau] [--benchmark 01_run1k]
//                     [--no-build] [--port 5188]
//
// The code of each implementation is counted too: its characters.
import { chromium, type Browser } from "@playwright/test";
import { spawn } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import os from "node:os";
import { frameworks as allFrameworks } from "../frameworks.js";
import { withVersions } from "./versions.ts";
import { benchmarks as allBenchmarks, type Benchmark } from "./benchmarks.ts";
import { durations, TRACE_CATEGORIES, type Durations } from "./trace.ts";
import { measureStartup, startupMetrics } from "./startup.ts";
import { renderReport } from "./report.ts";
import {
  summarize,
  summarizeMemory,
  summarizeStartup,
  summarizeSize,
  summarizeCode,
  type Results,
} from "./stats.ts";
import { memoryBenchmarks as allMemoryBenchmarks, heapUsed } from "./memory.ts";
import { sizeOf, type Size } from "./size.ts";
import { codeOf, type Code } from "./code.ts";

const root = fileURLToPath(new URL("..", import.meta.url));
const vite = `${root}node_modules/.bin/vite`;

const { values: args } = parseArgs({
  options: {
    count: { type: "string", default: "8" },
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
// A benchmark is chosen by its id or its prefix: --benchmark 01, 2 for the
// memory ones, 3 for the start-up
const chosen = ({ id }: { id: string }) =>
  !args.benchmark || args.benchmark.some((prefix) => id.startsWith(prefix));
const benchmarks = allBenchmarks.filter(chosen);
const memoryBenchmarks = allMemoryBenchmarks.filter(chosen);
// The start-up metrics are measured together: --benchmark 3
const withStartup = startupMetrics.some(chosen);
if (
  !frameworks.length ||
  !(benchmarks.length + memoryBenchmarks.length || withStartup) ||
  !(count > 0)
) {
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
    // Match js-framework-benchmark's collection before the measured click.
    await page.waitForTimeout(50);
    await page.evaluate(
      "window.gc({ type: 'major', execution: 'sync', flavor: 'last-resort' })"
    );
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
  const browser = await chromium.launch({
    headless: true,
    args: ["--js-flags=--expose-gc"],
  });
  const browserName = `Chromium ${browser.version()}`;
  const samples: Results["samples"] = {};
  const memory: NonNullable<Results["memory"]> = {};
  const startup: NonNullable<Results["startup"]> = {};
  try {
    for (const { name, title } of frameworks) {
      samples[name] = {};
      for (const benchmark of benchmarks) {
        const runs: Durations[] = [];
        for (let i = 0; i < count; i++) {
          runs.push(
            await measure(
              browser,
              `${server.url}frameworks/${name}/`,
              benchmark
            )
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
    // Memory: a fresh page per iteration, the operations, then the heap
    for (const { name, title } of frameworks) {
      memory[name] = {};
      for (const benchmark of memoryBenchmarks) {
        const runs: number[] = [];
        for (let i = 0; i < count; i++) {
          const page = await browser.newPage();
          try {
            const cdp = await page.context().newCDPSession(page);
            await cdp.send("Performance.enable");
            await page.goto(`${server.url}frameworks/${name}/`);
            await page.waitForSelector("#run");
            await benchmark.run(page);
            runs.push(await heapUsed(page, cdp));
          } finally {
            await page.close();
          }
        }
        memory[name][benchmark.id] = runs;
        console.log(
          `${pad(title, 12)} ${pad(benchmark.id, 24)} ${runs
            .map((r) => r.toFixed(2).padStart(7))
            .join(" ")} MB`
        );
      }
    }
    // Start-up: a cold load per iteration
    if (withStartup)
      for (const { name, title } of frameworks) {
        startup[name] = {};
        for (const { id } of startupMetrics) startup[name][id] = [];
        for (let i = 0; i < count; i++) {
          const metrics = await measureStartup(
            browser,
            `${server.url}frameworks/${name}/`
          );
          for (const { id } of startupMetrics)
            startup[name][id].push(metrics[id as keyof typeof metrics]);
        }
        for (const { id } of startupMetrics)
          console.log(
            `${pad(title, 12)} ${pad(id, 24)} ${startup[name][id]
              .map((r) => r.toFixed(1).padStart(7))
              .join(" ")} ms`
          );
      }
  } finally {
    await browser.close();
    server.close();
  }

  // The size of the JavaScript of each framework, from the build
  const size: Record<string, Size> = {};
  for (const { name } of frameworks)
    size[name] = await sizeOf(`${root}dist/`, name);
  // The code of each implementation, as written
  const code: Record<string, Code> = {};
  for (const { name } of frameworks) code[name] = await codeOf(root, name);

  const results: Results = {
    meta: {
      date: new Date().toISOString(),
      browser: browserName,
      cpu: os.cpus()[0]?.model ?? os.arch(),
      os: `${os.type()} ${os.release()}`,
      node: process.versions.node,
      count,
    },
    // With the versions measured
    frameworks: withVersions(frameworks),
    benchmarks: benchmarks.map(({ id, label, description, throttle }) => ({
      id,
      label,
      description,
      throttle,
    })),
    samples,
    memoryBenchmarks: memoryBenchmarks.map(({ id, label, description }) => ({
      id,
      label,
      description,
    })),
    memory,
    ...(withStartup && { startupMetrics, startup }),
    size,
    code,
  };

  const dir = `${root}results/`;
  await mkdir(dir, { recursive: true });
  await writeFile(`${dir}results.json`, JSON.stringify(results, null, 2));
  await writeFile(`${dir}report.html`, renderReport(results));

  // The summary, fastest first: median in ms, and the ratio to the reference
  const { cells, scores, ranked } = summarize(results);
  if (benchmarks.length) {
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
        ranked.map(({ name }) => pad(`${scores[name].toFixed(2)}`, 18)).join("")
    );
  }
  if (memoryBenchmarks.length) {
    const { cells: mem, scores: memScores } = summarizeMemory(results);
    console.log(
      `\n${pad("memory MB (ratio)", 28)}${ranked
        .map(({ title }) => pad(title, 18))
        .join("")}`
    );
    for (const { id } of memoryBenchmarks)
      console.log(
        pad(id, 28) +
          ranked
            .map(({ name }) => {
              const c = mem[name][id];
              return pad(`${c.value.toFixed(2)} (${c.ratio.toFixed(2)})`, 18);
            })
            .join("")
      );
    console.log(
      pad("geometric mean", 28) +
        ranked.map(({ name }) => pad(memScores[name].toFixed(2), 18)).join("")
    );
  }
  if (withStartup) {
    const { cells: st, scores: stScores } = summarizeStartup(results);
    console.log(
      `\n${pad("startup ms (ratio)", 28)}${ranked
        .map(({ title }) => pad(title, 18))
        .join("")}`
    );
    for (const { id } of startupMetrics)
      console.log(
        pad(id, 28) +
          ranked
            .map(({ name }) => {
              const c = st[name][id];
              return pad(`${c.value.toFixed(1)} (${c.ratio.toFixed(2)})`, 18);
            })
            .join("")
      );
    console.log(
      pad("geometric mean", 28) +
        ranked.map(({ name }) => pad(stScores[name].toFixed(2), 18)).join("")
    );
  }
  const { cells: sz } = summarizeSize(results);
  console.log(
    `\n${pad("size kB (ratio)", 28)}${ranked
      .map(({ title }) => pad(title, 18))
      .join("")}`
  );
  for (const id of ["minified", "gzip", "brotli"])
    console.log(
      pad(id, 28) +
        ranked
          .map(({ name }) => {
            const c = sz[name][id];
            return pad(
              `${(c.value / 1024).toFixed(1)} (${c.ratio.toFixed(2)})`,
              18
            );
          })
          .join("")
    );
  const { cells: cd } = summarizeCode(results);
  console.log(
    `\n${pad("code (ratio)", 28)}${ranked
      .map(({ title }) => pad(title, 18))
      .join("")}`
  );
  for (const id of ["characters"])
    console.log(
      pad(id, 28) +
        ranked
          .map(({ name }) => {
            const c = cd[name][id];
            return pad(`${c.value} (${c.ratio.toFixed(2)})`, 18);
          })
          .join("")
    );
  console.log(`\nReport: ${dir}report.html`);
};

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
