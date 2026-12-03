import {
  summarize,
  summarizeMemory,
  summarizeStartup,
  summarizeSize,
  type Results,
  type ValueCell,
} from "./stats.ts";

// The report of a run: a standalone HTML page, dark theme

// A color per framework, muted on the dark background
const COLORS = ["#7dd3fc", "#c4b5fd", "#86efac", "#fcd34d", "#fda4af", "#5eead4"];

const escape = (s: string) =>
  s.replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ]!
  );

const ms = (v: number) => (v < 10 ? v.toFixed(2) : v.toFixed(1));

// The slowness of a ratio, on a log scale: 0 on par with the reference or
// faster, 1 at MAX_RATIO times as slow or more. Each doubling counts the
// same: 2.8× and 15× get different colors.
const MAX_RATIO = 16;
const slowness = (ratio: number) =>
  Math.min(1, Math.max(0, Math.log(ratio) / Math.log(MAX_RATIO)));
// Green, then yellow, orange, red. The power leaves green early: 1.25× is
// already yellowish, 2× orange.
const hue = (ratio: number) =>
  Math.round(140 * (1 - slowness(ratio) ** 0.35));
const ratioColor = (ratio: number) =>
  isNaN(ratio) ? "var(--dim)" : `hsl(${hue(ratio)} 80% 62%)`;
// The background of a cell: redder and stronger as it gets slower
const ratioBackground = (ratio: number) =>
  `hsl(${hue(ratio)} 75% 45% / ${(0.06 + 0.34 * Math.sqrt(slowness(ratio))).toFixed(2)})`;

const kB = (bytes: number) => `${(bytes / 1024).toFixed(1)} kB`;
const MB = (mb: number) => `${mb.toFixed(2)} MB`;

export const renderReport = (results: Results) => {
  const { meta, benchmarks } = results;
  const { cells, scores, ranked: frameworks } = summarize(results);
  const memory = summarizeMemory(results);
  const size = summarizeSize(results);
  const startup = summarizeStartup(results);
  const hasStartup = !!results.startupMetrics?.length;
  const hasMemory = !!results.memoryBenchmarks?.length;
  const hasSize = !!Object.keys(results.size ?? {}).length;
  // A framework keeps its color whatever its rank
  const colorOf = Object.fromEntries(
    results.frameworks.map(({ name }, i) => [name, COLORS[i % COLORS.length]])
  );
  const referenceName = frameworks.find((f) => f.reference)?.name;
  const versus =
    frameworks.find((f) => f.reference)?.title ?? "the fastest";

  const cards = frameworks
    .map(({ name, title, reference }) => {
      const score = scores[name];
      return `<div class="card" style="--c:${colorOf[name]};--bg-r:${ratioBackground(score)}">
        <div class="card-title">${escape(title)}${
          reference ? `<span class="tag">reference</span>` : ""
        }</div>
        <div class="score" style="--r:${ratioColor(score)}">${
          isNaN(score) ? "–" : score.toFixed(2)
        }<span>×</span></div>
        <div class="card-sub">${
          name === referenceName
            ? "the reference"
            : score < 1
              ? `faster than ${escape(versus)}`
              : `slower than ${escape(versus)}`
        }</div>
        <div class="card-more">${[
          hasMemory && ["memory", memory.scores[name]],
          hasStartup && ["start-up", startup.scores[name]],
          hasSize && ["size", size.cells[name]?.gzip?.ratio],
        ]
          .filter((m) => m)
          .map(
            ([label, r]) =>
              `<span>${label} <b style="--r:${ratioColor(r as number)}">${
                isNaN(r as number) || r == null ? "–" : `${(r as number).toFixed(2)}×`
              }</b></span>`
          )
          .join("")}</div>
      </div>`;
    })
    .join("");

  const head = frameworks
    .map(
      ({ name, title }) =>
        `<th style="--c:${colorOf[name]}"><span class="fw">${escape(
          title
        )}</span></th>`
    )
    .join("");

  const rows = benchmarks
    .map(({ id, label, description, throttle }) => {
      const tds = frameworks
        .map(({ name }) => {
          const cell = cells[name][id];
          if (!cell) return `<td class="empty">–</td>`;
          return `<td class="cell" style="--r:${ratioColor(cell.ratio)};--bg-r:${ratioBackground(
            cell.ratio
          )}" title="min ${ms(cell.min)} · max ${ms(cell.max)} · script ${ms(
            cell.script
          )} ms">
            <div class="ratio">${cell.ratio.toFixed(2)}<small>×</small></div>
            <div class="detail">${ms(cell.total)} ms · ±${ms(
              (cell.max - cell.min) / 2
            )} · js ${ms(cell.script)}</div>
          </td>`;
        })
        .join("");
      return `<tr>
        <th class="bench">
          <div class="label">${escape(label)}</div>
          <div class="id">${escape(id)}${
            throttle > 1 ? `<span class="cpu">${throttle}× cpu slowdown</span>` : ""
          }</div>
          <div class="desc">${escape(description)}</div>
        </th>${tds}
      </tr>`;
    })
    .join("");

  const geo = frameworks
    .map(({ name }) => {
      const score = scores[name];
      return `<td class="cell" style="--r:${ratioColor(score)};--bg-r:${ratioBackground(
        score
      )}"><div class="ratio big">${
        isNaN(score) ? "–" : `${score.toFixed(2)}<small>×</small>`
      }</div></td>`;
    })
    .join("");

  // The color scale, from on par to twice as slow
  const legend = [1, 1.25, 1.5, 2, 4, 8, 16]
    .map(
      (r) =>
        `<span class="swatch" style="--r:${ratioColor(r)};--bg-r:${ratioBackground(
          r
        )}">${r === MAX_RATIO ? `${r}×+` : `${r}×`}</span>`
    )
    .join("");

  // A table of a measure other than time: memory, size
  const valueTable = (
    corner: string,
    rowsOf: { id: string; label: string; description: string }[],
    valueCells: Record<string, Record<string, ValueCell>>,
    format: (v: number) => string,
    footer?: { label: string; scores: Record<string, number> }
  ) => {
    const body = rowsOf
      .map(({ id, label, description }) => {
        const tds = frameworks
          .map(({ name }) => {
            const cell = valueCells[name]?.[id];
            if (!cell) return `<td class="empty">–</td>`;
            return `<td class="cell" style="--r:${ratioColor(cell.ratio)};--bg-r:${ratioBackground(
              cell.ratio
            )}" title="min ${format(cell.min)} · max ${format(cell.max)}">
              <div class="ratio">${cell.ratio.toFixed(2)}<small>×</small></div>
              <div class="detail">${format(cell.value)}</div>
            </td>`;
          })
          .join("");
        return `<tr><th class="bench"><div class="label">${escape(
          label
        )}</div><div class="id">${escape(id)}</div><div class="desc">${escape(
          description
        )}</div></th>${tds}</tr>`;
      })
      .join("");
    const foot = footer
      ? `<tfoot><tr><th>${escape(footer.label)}</th>${frameworks
          .map(({ name }) => {
            const score = footer.scores[name];
            return `<td class="cell" style="--r:${ratioColor(score)};--bg-r:${ratioBackground(
              score
            )}"><div class="ratio big">${
              isNaN(score) ? "–" : `${score.toFixed(2)}<small>×</small>`
            }</div></td>`;
          })
          .join("")}</tr></tfoot>`
      : "";
    return `<div class="table-wrap"><table>
      <thead><tr><th>${escape(corner)}</th>${head}</tr></thead>
      <tbody>${body}</tbody>${foot}
    </table></div>`;
  };

  const memorySection = hasMemory
    ? `<h2>Memory</h2>
  ${valueTable(
    `more than ${versus}`,
    results.memoryBenchmarks!,
    memory.cells,
    MB,
    { label: "overall · geometric mean", scores: memory.scores }
  )}`
    : "";

  const startupSection = hasStartup
    ? `<h2>Start-up</h2>
  ${valueTable(
    `slower than ${versus}`,
    results.startupMetrics!,
    startup.cells,
    (ms: number) => `${ms.toFixed(1)} ms`,
    { label: "overall · geometric mean", scores: startup.scores }
  )}`
    : "";

  const sizeSection = hasSize
    ? `<h2>Size</h2>
  ${valueTable(
    `larger than ${versus}`,
    [
      { id: "minified", label: "minified", description: "the JavaScript of the page, minified" },
      { id: "gzip", label: "gzip", description: "minified, then gzip, level 9" },
      { id: "brotli", label: "brotli", description: "minified, then brotli, quality 11" },
    ],
    size.cells,
    kB
  )}`
    : "";

  const chips = [
    new Date(meta.date).toLocaleString("en-GB"),
    meta.browser,
    meta.cpu,
    meta.os,
    `node ${meta.node}`,
    `${meta.count} iteration${meta.count > 1 ? "s" : ""}`,
  ]
    .map((c) => `<span class="chip">${escape(c)}</span>`)
    .join("");

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Benchmark · ${escape(frameworks.map((f) => f.title).join(" vs "))}</title>
<style>
  :root {
    --bg: #0f1117;
    --panel: #161a23;
    --border: #262b36;
    --ink: #e6e8ee;
    --dim: #8b93a7;
    --accent: #7dd3fc;
    color-scheme: dark;
  }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    color: var(--ink);
    background: var(--bg);
    font: 14px/1.45 system-ui, -apple-system, "Segoe UI", sans-serif;
  }
  .num, .value, .score, .id, .chip, .detail, .ratio {
    font-family: ui-monospace, "SF Mono", Menlo, Consolas, monospace;
  }
  main { max-width: 1200px; margin: 0 auto; padding: 40px 24px 80px; }
  h1 { margin: 0; font-size: 32px; font-weight: 650; letter-spacing: -0.01em; }
  .subtitle { margin: 4px 0 20px; color: var(--dim); }
  .chips { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 32px; }
  .chip {
    padding: 3px 10px;
    border: 1px solid var(--border);
    border-radius: 999px;
    color: var(--dim);
    font-size: 12px;
  }
  .cards {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 16px;
    margin-bottom: 32px;
  }
  .card {
    padding: 16px 20px;
    border: 1px solid var(--border);
    border-top: 3px solid var(--c);
    border-radius: 10px;
    background: linear-gradient(var(--bg-r), var(--bg-r)), var(--panel);
  }
  .card-title { color: var(--c); font-weight: 600; }
  .tag {
    margin-left: 8px;
    padding: 1px 6px;
    font-size: 11px;
    font-weight: normal;
    color: var(--dim);
    border: 1px solid var(--border);
    border-radius: 4px;
    vertical-align: middle;
  }
  .score { margin-top: 8px; font-size: 40px; font-weight: 700; color: var(--r); }
  .score span { font-size: 20px; margin-left: 2px; }
  .card-sub { color: var(--dim); font-size: 12px; }
  .card-more { display: flex; gap: 14px; margin-top: 8px; color: var(--dim); font-size: 12px; }
  .card-more b { color: var(--r); font-family: ui-monospace, "SF Mono", Menlo, Consolas, monospace; }
  h2 { margin: 36px 0 12px; font-size: 20px; font-weight: 650; }
  .table-wrap {
    border: 1px solid var(--border);
    border-radius: 10px;
    background: var(--panel);
    overflow-x: auto;
  }
  table { width: 100%; border-collapse: collapse; }
  thead th {
    padding: 12px 16px;
    text-align: left;
    font-weight: 600;
    color: var(--dim);
    border-bottom: 1px solid var(--border);
  }
  .fw { color: var(--c); }
  tbody tr { border-bottom: 1px solid var(--border); }
  tbody tr:last-child { border-bottom: none; }
  tbody tr:hover { background: rgba(255, 255, 255, 0.02); }
  th.bench { text-align: left; font-weight: normal; padding: 12px 16px; width: 30%; }
  .label { font-weight: 600; }
  .id { color: var(--dim); font-size: 12px; }
  .desc { color: var(--dim); font-size: 12px; }
  .cpu {
    margin-left: 6px;
    padding: 0 5px;
    color: var(--dim);
    border: 1px solid var(--border);
    border-radius: 4px;
    font-size: 11px;
  }
  td { padding: 12px 16px; vertical-align: middle; min-width: 150px; }
  td.empty { color: var(--dim); }
  td.cell { background: var(--bg-r); border-left: 1px solid var(--bg); }
  .ratio { color: var(--r); font-size: 24px; font-weight: 700; line-height: 1.1; }
  .ratio small { font-size: 14px; margin-left: 1px; font-weight: 600; }
  .ratio.big { font-size: 28px; }
  .detail { margin-top: 4px; color: var(--dim); font-size: 11px; }
  .legend { display: flex; align-items: center; gap: 6px; margin: 16px 0 0; color: var(--dim); font-size: 12px; }
  .swatch {
    padding: 4px 10px;
    border-radius: 6px;
    color: var(--r);
    background: var(--bg-r);
    font-family: ui-monospace, "SF Mono", Menlo, Consolas, monospace;
    font-weight: 600;
  }
  tfoot th, tfoot td { padding: 14px 16px; border-top: 1px solid var(--border); }
  tfoot th { text-align: left; font-weight: 600; }
  footer { margin-top: 24px; color: var(--dim); font-size: 13px; max-width: 80ch; }
  footer b { color: var(--ink); font-weight: 600; }
</style>
</head>
<body>
<main>
  <h1>Benchmark</h1>
  <div class="subtitle">The CPU, memory and start-up benchmarks of js-framework-benchmark, keyed, reproduced, and the size of each framework</div>
  <div class="chips">${chips}</div>
  <div class="cards">${cards}</div>
  <h2>CPU</h2>
  <div class="table-wrap">
    <table>
      <thead><tr><th>slower than ${escape(versus)}</th>${head}</tr></thead>
      <tbody>${rows}</tbody>
      <tfoot><tr><th>overall · geometric mean</th>${geo}</tr></tfoot>
    </table>
  </div>
  <div class="legend">on par ${legend} slower, larger</div>
  ${memorySection}
  ${startupSection}
  ${sizeSection}
  <footer>
    <p><b>duration</b>: from the start of the click event to the end of the last
    paint, read from a Chrome trace, as js-framework-benchmark. The page is
    loaded again for each iteration; the warmup runs are not measured.</p>
    <p><b>ratio</b>: the median duration over the median of ${escape(versus)}:
    1.00× is on par, 2.00× twice as slow. Below it, the median in ms, <b>±</b>
    half the spread between the fastest and slowest iteration, and <b>js</b>
    the time running JavaScript. Hover a cell for min and max.</p>
    <p><b>memory</b>: the JS heap used after the operations, the page idle
    for a few frames, then garbage collected, read from Chrome.
    <b>start-up</b>: a cold load in a new browser context, the CPU slowed
    down 4×. First paint: the first contentful paint, the app shown. Script
    bootup: the time the page's JavaScript runs while loading, compiling and
    evaluating, read from a Chrome trace.
    <b>size</b>: the JavaScript of the page in the production build: its
    module and the chunks it preloads. The cards show the gzip ratio.</p>
  </footer>
</main>
</body>
</html>
`;
};
