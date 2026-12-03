import type { Durations } from "./trace.ts";

export type Framework = {
  name: string;
  title: string;
  keyed?: boolean;
  reference?: boolean;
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
