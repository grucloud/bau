import {
  summarize,
  summarizeMemory,
  summarizeStartup,
  summarizeSize,
  summarizeCode,
  type Results,
  type ValueCell,
} from "../stats.ts";

// What the report shows, from the results of a run: the frameworks, the
// tables and the data of the page. No HTML here.

// A color per framework without one of its own
const COLORS = ["#7dd3fc", "#c4b5fd", "#86efac", "#fcd34d", "#fda4af", "#5eead4"];

const ms = (v: number) => (v < 10 ? v.toFixed(2) : v.toFixed(1));
const kB = (bytes: number) => `${(bytes / 1024).toFixed(1)} kB`;
const MB = (mb: number) => `${mb.toFixed(2)} MB`;
const msOf = (v: number) => `${ms(v)} ms`;

export type Framework = {
  name: string;
  title: string;
  color: string;
  version?: string;
};
// A row of a table: its id, label and what it does
export type Row = { id: string; label: string; title: string };
// A table: its rows, the value of each framework on each row (v: the
// median, shown in the page as a difference to the reference), and a title
// per cell for the absolute values
export type Table = {
  key: string;
  // The section title
  title: string;
  // The word in the corner: slower, more, larger than the reference
  worse: string;
  rows: Row[];
  values: Record<string, Record<string, { v: number; title: string }>>;
  footer: boolean;
};
// A column of the summary: the overall difference of a table, or of one of
// its rows (the size: gzip; the code: characters)
export type Measure = {
  table: string;
  row: string;
  label: string;
  worse: string;
  better: string;
};

export const toModel = (results: Results) => {
  const { meta, benchmarks } = results;
  const { cells, ranked, scores: cpuScores } = summarize(results);
  const memory = summarizeMemory(results);
  const size = summarizeSize(results);
  const startup = summarizeStartup(results);
  const code = summarizeCode(results);
  // A framework keeps its color whatever its rank
  const colorOf = Object.fromEntries(
    results.frameworks.map(({ name, color }, i) => [
      name,
      color ?? COLORS[i % COLORS.length],
    ])
  );
  // The reference by default, else the fastest: first in the tables, the
  // others by rank
  const referenceFramework = ranked.find((f) => f.reference) ?? ranked[0];
  const frameworks: Framework[] = [
    referenceFramework,
    ...ranked.filter((f) => f !== referenceFramework),
  ].map(({ name, title, version }) => ({
    name,
    title,
    color: colorOf[name],
    version,
  }));

  const podiums = [
    { key: "cpu", title: "CPU", worse: "slower", scores: cpuScores },
    { key: "memory", title: "Memory", worse: "more memory", scores: memory.scores },
    { key: "startup", title: "Startup time", worse: "slower", scores: startup.scores },
    {
      key: "size",
      title: "Size",
      detail: "Brotli-compressed JavaScript",
      worse: "larger",
      scores: Object.fromEntries(
        frameworks.map(({ name }) => [name, size.cells[name]?.brotli?.value])
      ),
    },
  ].map(({ key, title, detail, worse, scores }) => {
    const ranked = frameworks
      .filter(({ name }) => name !== "vanillajs")
      .map((framework) => ({ framework, score: scores[framework.name] ?? NaN }))
      .filter(({ score }) => Number.isFinite(score) && score > 0)
      .sort((a, b) => a.score - b.score)
      .slice(0, 3);
    const winner = ranked[0]?.score ?? 1;
    const places = ranked.map(({ framework, score }) => ({
      framework,
      gap: (score / winner - 1) * 100,
      tied: score < winner * 1.02,
    }));
    return { key, title, detail, worse, places };
  });

  const valuesOf = (
    valueCells: Record<string, Record<string, ValueCell>>,
    format: (v: number) => string
  ) =>
    Object.fromEntries(
      frameworks.map(({ name }) => [
        name,
        Object.fromEntries(
          Object.entries(valueCells[name] ?? {}).map(([id, c]) => [
            id,
            {
              v: c.value,
              title:
                c.min === c.max
                  ? format(c.value)
                  : `${format(c.value)} median · min ${format(c.min)} · max ${format(c.max)}`,
            },
          ])
        ),
      ])
    );

  const tables: Table[] = [
    {
      key: "cpu",
      title: "CPU",
      worse: "slower",
      rows: benchmarks.map(({ id, label, description, throttle }) => ({
        id,
        label,
        title: `${id} · ${description}${throttle > 1 ? ` · ${throttle}× CPU slowdown` : ""}`,
      })),
      values: Object.fromEntries(
        frameworks.map(({ name }) => [
          name,
          Object.fromEntries(
            Object.entries(cells[name] ?? {}).map(([id, c]) => [
              id,
              {
                v: c.total,
                title: `${ms(c.total)} ms median · min ${ms(c.min)} · max ${ms(
                  c.max
                )} · JavaScript ${ms(c.script)} ms`,
              },
            ])
          ),
        ])
      ),
      footer: true,
    },
  ];
  if (results.memoryBenchmarks?.length)
    tables.push({
      key: "memory",
      title: "Memory",
      worse: "more",
      rows: results.memoryBenchmarks.map(({ id, label, description }) => ({
        id,
        label,
        title: `${id} · ${description}`,
      })),
      values: valuesOf(memory.cells, MB),
      footer: true,
    });
  if (results.startupMetrics?.length)
    tables.push({
      key: "startup",
      title: "Start-up",
      worse: "slower",
      rows: results.startupMetrics.map(({ id, label, description }) => ({
        id,
        label,
        title: `${id} · ${description}`,
      })),
      values: valuesOf(startup.cells, msOf),
      footer: true,
    });
  if (Object.keys(results.size ?? {}).length)
    tables.push({
      key: "size",
      title: "Size",
      worse: "larger",
      rows: [
        { id: "minified", label: "minified", title: "the JavaScript of the page, minified" },
        { id: "gzip", label: "gzip", title: "minified, then gzip, level 9" },
        { id: "brotli", label: "brotli", title: "minified, then brotli, quality 11" },
      ],
      values: valuesOf(size.cells, kB),
      footer: false,
    });
  if (Object.keys(results.code ?? {}).length)
    tables.push({
      key: "code",
      title: "Code",
      worse: "longer",
      rows: [
        {
          id: "characters",
          label: "characters",
          title: "the characters of its html, js, jsx, svelte, ts and vue files, without comments nor blank lines",
        },
      ],
      values: valuesOf(code.cells, (v) => String(v)),
      footer: false,
    });
  const tableOf = Object.fromEntries(tables.map((t) => [t.key, t]));

  const measures: Measure[] = (
    [
      ["cpu", "", "CPU", "slower", "faster"],
      ["memory", "", "memory", "more", "less"],
      ["startup", "", "start-up", "slower", "faster"],
      ["size", "gzip", "size", "larger", "smaller"],
      ["code", "characters", "code", "longer", "shorter"],
    ] as const
  )
    .filter(([table]) => tableOf[table])
    .map(([table, row, label, worse, better]) => ({ table, row, label, worse, better }));

  // The values of the page, by table, framework and row: the differences
  // are computed there
  const values = Object.fromEntries(
    tables.map((t) => [
      t.key,
      Object.fromEntries(
        Object.entries(t.values).map(([name, byRow]) => [
          name,
          Object.fromEntries(Object.entries(byRow).map(([id, { v }]) => [id, { v }])),
        ])
      ),
    ])
  );

  const chips = [
    new Date(meta.date).toLocaleString("en-GB"),
    meta.browser,
    meta.cpu,
    meta.os,
    `node ${meta.node}`,
    `${meta.count} iteration${meta.count > 1 ? "s" : ""}`,
  ];

  return {
    heading: `${referenceFramework.title} Benchmark`,
    reference: referenceFramework.name,
    frameworks,
    podiums,
    tables,
    measures,
    values,
    rows: Object.fromEntries(tables.map((t) => [t.key, t.rows.map((r) => r.id)])),
    chips,
  };
};

export type Model = ReturnType<typeof toModel>;
