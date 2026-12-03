import type { Durations } from "./trace.ts";
import type { Size } from "./size.ts";
import type { Code } from "./code.ts";

export type Framework = {
  name: string;
  title: string;
  keyed?: boolean;
  // Of its logo, for the report
  color?: string;
  reference?: boolean;
  // Its npm package, and the version installed when it ran
  package?: string;
  version?: string;
};

export type BenchmarkInfo = {
  id: string;
  label: string;
  description: string;
  throttle: number;
};

export type Results = {
  meta: {
    date: string;
    browser: string;
    cpu: string;
    os: string;
    node: string;
    count: number;
  };
  frameworks: Framework[];
  benchmarks: BenchmarkInfo[];
  // samples[framework][benchmark]: one per iteration
  samples: Record<string, Record<string, Durations[]>>;
  // The memory benchmarks, and memory[framework][benchmark]: the MB of JS
  // heap used, one per iteration
  memoryBenchmarks?: { id: string; label: string; description: string }[];
  memory?: Record<string, Record<string, number[]>>;
  // The start-up metrics, and startup[framework][metric]: in ms, one per
  // iteration
  startupMetrics?: { id: string; label: string; description: string }[];
  startup?: Record<string, Record<string, number[]>>;
  // size[framework]: the size of its JavaScript
  size?: Record<string, Size>;
  // code[framework]: the code of its implementation
  code?: Record<string, Code>;
};

export const median = (values: number[]) => {
  const sorted = [...values].sort((a, b) => a - b);
  const mid = sorted.length >> 1;
  return sorted.length % 2
    ? sorted[mid]
    : (sorted[mid - 1] + sorted[mid]) / 2;
};

export const geometricMean = (values: number[]) =>
  Math.exp(values.reduce((sum, v) => sum + Math.log(v), 0) / values.length);

export type Cell = {
  total: number;
  script: number;
  min: number;
  max: number;
  // The median total over the median total of the reference, or of the
  // fastest when the reference did not run
  ratio: number;
};

// The median of each framework on each benchmark, compared to the reference
export const summarize = ({ frameworks, benchmarks, samples }: Results) => {
  const reference = frameworks.find((f) => f.reference)?.name;
  const cells: Record<string, Record<string, Cell>> = {};
  for (const { name } of frameworks) cells[name] = {};
  for (const { id } of benchmarks) {
    const ran = frameworks.filter(({ name }) => samples[name]?.[id]?.length);
    const totals = ran.map(({ name }) =>
      median(samples[name][id].map((s) => s.total))
    );
    const at = ran.findIndex(({ name }) => name === reference);
    const base = at >= 0 ? totals[at] : Math.min(...totals);
    ran.forEach(({ name }, i) => {
      const runs = samples[name][id];
      cells[name][id] = {
        total: totals[i],
        script: median(runs.map((s) => s.script)),
        min: Math.min(...runs.map((s) => s.total)),
        max: Math.max(...runs.map((s) => s.total)),
        ratio: totals[i] / base,
      };
    });
  }
  const scores = Object.fromEntries(
    frameworks.map(({ name }) => {
      const ratios = Object.values(cells[name]).map((c) => c.ratio);
      return [name, ratios.length ? geometricMean(ratios) : NaN];
    })
  );
  // The frameworks by speed, the fastest overall first
  const ranked = [...frameworks].sort(
    (a, b) => (scores[a.name] || Infinity) - (scores[b.name] || Infinity)
  );
  return { cells, scores, ranked };
};

export type ValueCell = {
  value: number;
  min: number;
  max: number;
  // The median over the median of the reference
  ratio: number;
};

// The median of each framework for each id of a measure (memory, size),
// compared to the reference, and their geometric mean
export const summarizeValues = (
  frameworks: Framework[],
  ids: string[],
  values: Record<string, Record<string, number[]>>
) => {
  const reference = frameworks.find((f) => f.reference)?.name;
  const cells: Record<string, Record<string, ValueCell>> = {};
  for (const { name } of frameworks) cells[name] = {};
  for (const id of ids) {
    const ran = frameworks.filter(({ name }) => values[name]?.[id]?.length);
    const medians = ran.map(({ name }) => median(values[name][id]));
    const at = ran.findIndex(({ name }) => name === reference);
    const base = at >= 0 ? medians[at] : Math.min(...medians);
    ran.forEach(({ name }, i) => {
      const runs = values[name][id];
      cells[name][id] = {
        value: medians[i],
        min: Math.min(...runs),
        max: Math.max(...runs),
        ratio: medians[i] / base,
      };
    });
  }
  const scores = Object.fromEntries(
    frameworks.map(({ name }) => {
      const ratios = Object.values(cells[name]).map((c) => c.ratio);
      return [name, ratios.length ? geometricMean(ratios) : NaN];
    })
  );
  return { cells, scores };
};

// The memory, start-up and size of each framework, summarized as the CPU benchmarks
export const summarizeMemory = ({ frameworks, memoryBenchmarks, memory }: Results) =>
  summarizeValues(
    frameworks,
    (memoryBenchmarks ?? []).map(({ id }) => id),
    memory ?? {}
  );

export const summarizeStartup = ({ frameworks, startupMetrics, startup }: Results) =>
  summarizeValues(
    frameworks,
    (startupMetrics ?? []).map(({ id }) => id),
    startup ?? {}
  );

export const summarizeSize = ({ frameworks, size }: Results) =>
  summarizeValues(
    frameworks.filter(({ name }) => size?.[name]),
    ["minified", "gzip", "brotli"],
    Object.fromEntries(
      Object.entries(size ?? {}).map(([name, s]) => [
        name,
        { minified: [s.minified], gzip: [s.gzip], brotli: [s.brotli] },
      ])
    )
  );

export const summarizeCode = ({ frameworks, code }: Results) =>
  summarizeValues(
    frameworks.filter(({ name }) => code?.[name]),
    ["characters"],
    Object.fromEntries(
      Object.entries(code ?? {}).map(([name, c]) => [
        name,
        { characters: [c.characters] },
      ])
    )
  );
