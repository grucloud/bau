import {
  summarize,
  summarizeMemory,
  summarizeStartup,
  summarizeSize,
  summarizeCode,
  type Results,
  type ValueCell,
} from "./stats.ts";

// The report of a run: a standalone HTML page, dark theme

// A color per framework without one of its own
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

// The client side of the report: the differences to the reference are
// computed in the page, for the reference chosen there. A framework is
// chosen as the reference on click, kept in the query string: ?reference=vue
const CLIENT = String.raw`
const data = JSON.parse(document.getElementById("data").textContent);
const titleOf = Object.fromEntries(data.frameworks.map((f) => [f.name, f.title]));

// The scale is two-sided, on a log scale: each doubling counts the same, up
// to MAX_RATIO times as slow or as fast. Slower: green, then yellow,
// orange, red. Faster: green, then teal, blue, violet. The further from on
// par, the brighter the color and the stronger the background. The power
// leaves green early: 25% slower is already yellowish.
const MAX_RATIO = 16;
// 0 on par, 1 at MAX_RATIO or more. Faster spreads more evenly: teal at 2
// times as fast, blue at 4, violet at 16.
const strength = (r) =>
  Math.min(1, Math.abs(Math.log(r)) / Math.log(MAX_RATIO)) ** (r >= 1 ? 0.35 : 0.6);
const hue = (r) =>
  r >= 1 ? Math.round(140 * (1 - strength(r))) : Math.round(140 + 130 * strength(r));
const color = (r) =>
  "hsl(" + hue(r) + " " + Math.round(55 + 30 * strength(r)) + "% " +
  Math.round(r >= 1 ? 62 : 62 + 10 * strength(r)) + "%)";
const background = (r) =>
  "hsl(" + hue(r) + " 75% " + (r >= 1 ? 45 : 50) + "% / " +
  (0.04 + 0.36 * strength(r) ** (r >= 1 ? 1.5 : 1)).toFixed(2) + ")";
const difference = (r) => Math.round((r - 1) * 100);
// A ratio in percent: 1.04 is +4%, 0.91 is -9%
const percent = (r) => {
  const d = difference(r);
  return (d > 0 ? "+" + d : d < 0 ? "−" + -d : "0") + "<small>%</small>";
};
// A ratio in words, for the cards: 4% slower, 23% less, on par
const inWords = (r, worse, better) => {
  const d = difference(r);
  return Math.abs(d) + "<span>%</span><wbr><small>" +
    (d > 0 ? worse : d < 0 ? better : "on par") + "</small>";
};
const geometricMean = (values) =>
  Math.exp(values.reduce((sum, v) => sum + Math.log(v), 0) / values.length);

// The ratio of a framework to the reference on a row of a table
const ratio = (table, name, reference, row) => {
  const values = data.values[table];
  const v = values[name]?.[row]?.v;
  const base = values[reference]?.[row]?.v;
  return v > 0 && base > 0 ? v / base : NaN;
};
// Over all the rows of a table: the geometric mean
const overall = (table, name, reference) => {
  const ratios = data.rows[table]
    .map((row) => ratio(table, name, reference, row))
    .filter((r) => !isNaN(r));
  return ratios.length ? geometricMean(ratios) : NaN;
};

const paint = (element, r, html) => {
  element.style.setProperty("--r", isNaN(r) ? "var(--dim)" : color(r));
  element.style.setProperty("--bg-r", isNaN(r) ? "transparent" : background(r));
  element.innerHTML = isNaN(r) ? "–" : html;
};

const render = (reference) => {
  for (const td of document.querySelectorAll("td[data-table]")) {
    const { table, name, row } = td.dataset;
    const isReference = name === reference;
    td.classList.toggle("reference", isReference);
    if (isReference) {
      td.style.removeProperty("--bg-r");
      td.innerHTML = "";
      continue;
    }
    const r = row
      ? ratio(table, name, reference, row)
      : overall(table, name, reference);
    paint(td, r, '<div class="ratio' + (row ? "" : " big") + '">' + percent(r) + "</div>");
  }
  for (const metric of document.querySelectorAll(".metric")) {
    const { table, name, row, worse, better } = metric.dataset;
    const score = metric.querySelector(".score");
    const isReference = name === reference;
    metric.classList.toggle("reference", isReference);
    if (isReference) {
      metric.style.removeProperty("--bg-r");
      score.innerHTML = "";
      continue;
    }
    const r = row
      ? ratio(table, name, reference, row)
      : overall(table, name, reference);
    paint(score, r, inWords(r, worse, better));
    metric.style.setProperty("--bg-r", isNaN(r) ? "transparent" : background(r));
  }
  for (const element of document.querySelectorAll("[data-name]"))
    element.classList.toggle("is-reference", element.dataset.name === reference);
  for (const element of document.querySelectorAll(".versus"))
    element.textContent = titleOf[reference];
};

// The legend: from 16 times as fast to 16 times as slow
document.getElementById("scale").innerHTML = [1 / 16, 1 / 4, 1 / 2, 0.8, 1, 1.25, 1.5, 2, 4, 16]
  .map((r) => {
    const d = difference(r);
    return '<span class="swatch" style="--r:' + color(r) + ";--bg-r:" + background(r) + '">' +
      (d > 0 ? "+" + d : d < 0 ? "\u2212" + -d : "0") + "%" + (r === 16 ? "+" : "") + "</span>";
  })
  .join("");

// The reference: from the query string, else the default
const fromQuery = new URLSearchParams(location.search).get("reference");
let chosen = titleOf[fromQuery] ? fromQuery : data.reference;
render(chosen);

for (const element of document.querySelectorAll(".card[data-name], th[data-name]")) {
  const { name } = element.dataset;
  element.addEventListener("click", () => {
    chosen = name;
    const url = new URL(location.href);
    url.searchParams.set("reference", name);
    history.replaceState(null, "", url);
    render(chosen);
  });
}
`;

const kB = (bytes: number) => `${(bytes / 1024).toFixed(1)} kB`;
const MB = (mb: number) => `${mb.toFixed(2)} MB`;
const msOf = (v: number) => `${ms(v)} ms`;

// A row of a table: its id, label and what it does
type Row = { id: string; label: string; title: string };
// A table: its rows, the value of each framework on each row (v: the
// median, shown in the page as a difference to the reference), and a title
// per cell for the absolute values
type Table = {
  key: string;
  // The word in the corner: slower, more, larger than the reference
  worse: string;
  rows: Row[];
  values: Record<string, Record<string, { v: number; title: string }>>;
  footer: boolean;
};

export const renderReport = (results: Results) => {
  const { meta, benchmarks } = results;
  const { cells, ranked: frameworks } = summarize(results);
  const memory = summarizeMemory(results);
  const size = summarizeSize(results);
  const startup = summarizeStartup(results);
  const code = summarizeCode(results);
  const hasStartup = !!results.startupMetrics?.length;
  const hasMemory = !!results.memoryBenchmarks?.length;
  const hasSize = !!Object.keys(results.size ?? {}).length;
  const hasCode = !!Object.keys(results.code ?? {}).length;
  // A framework keeps its color whatever its rank
  const colorOf = Object.fromEntries(
    results.frameworks.map(({ name, color }, i) => [
      name,
      color ?? COLORS[i % COLORS.length],
    ])
  );
  // The reference by default, else the fastest
  const reference = (frameworks.find((f) => f.reference) ?? frameworks[0]).name;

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
    ...(hasMemory
      ? [
          {
            key: "memory",
            worse: "more",
            rows: results.memoryBenchmarks!.map(({ id, label, description }) => ({
              id,
              label,
              title: `${id} · ${description}`,
            })),
            values: valuesOf(memory.cells, MB),
            footer: true,
          },
        ]
      : []),
    ...(hasStartup
      ? [
          {
            key: "startup",
            worse: "slower",
            rows: results.startupMetrics!.map(({ id, label, description }) => ({
              id,
              label,
              title: `${id} · ${description}`,
            })),
            values: valuesOf(startup.cells, msOf),
            footer: true,
          },
        ]
      : []),
    ...(hasSize
      ? [
          {
            key: "size",
            worse: "larger",
            rows: [
              { id: "minified", label: "minified", title: "the JavaScript of the page, minified" },
              { id: "gzip", label: "gzip", title: "minified, then gzip, level 9" },
              { id: "brotli", label: "brotli", title: "minified, then brotli, quality 11" },
            ],
            values: valuesOf(size.cells, kB),
            footer: false,
          },
        ]
      : []),
    ...(hasCode
      ? [
          {
            key: "code",
            worse: "longer",
            rows: [
              {
                id: "characters",
                label: "characters",
                title: "the characters of its html, js, jsx and vue files, without comments nor blank lines",
              },
            ],
            values: valuesOf(code.cells, (v) => String(v)),
            footer: false,
          },
        ]
      : []),
  ];
  const tableOf = Object.fromEntries(tables.map((t) => [t.key, t]));

  // The data of the page: the differences are computed there
  const data = {
    frameworks: frameworks.map(({ name, title }) => ({ name, title })),
    reference,
    rows: Object.fromEntries(tables.map((t) => [t.key, t.rows.map((r) => r.id)])),
    values: Object.fromEntries(
      tables.map((t) => [
        t.key,
        Object.fromEntries(
          Object.entries(t.values).map(([name, byRow]) => [
            name,
            Object.fromEntries(Object.entries(byRow).map(([id, { v }]) => [id, { v }])),
          ])
        ),
      ])
    ),
  };

  // A card per framework: CPU, memory, start-up, size and code side by side, each
  // its overall difference to the reference. The size: gzip; the code: characters.
  const cards = frameworks
    .map(({ name, title }) => {
      const metrics = [
        ["cpu", "", "CPU", "slower", "faster"],
        ["memory", "", "memory", "more", "less"],
        ["startup", "", "start-up", "slower", "faster"],
        ["size", "gzip", "size", "larger", "smaller"],
        ["code", "characters", "code", "longer", "shorter"],
      ].filter(([table]) => tableOf[table]);
      return `<div class="card" data-name="${name}" style="--c:${colorOf[name]}">
        <div class="card-title">${escape(title)}<span class="tag">reference</span></div>
        <div class="metrics">${metrics
          .map(
            ([table, row, label, worse, better]) => `<div class="metric" data-table="${table}" data-name="${name}"${
              row ? ` data-row="${row}"` : ""
            } data-worse="${worse}" data-better="${better}">
            <div class="metric-label">${label}</div>
            <div class="score"></div>
          </div>`
          )
          .join("")}</div>
        <div class="reference-note">The reference: the other frameworks are compared to it.</div>
      </div>`;
    })
    .join("");

  const head = frameworks
    .map(
      ({ name, title }) =>
        `<th data-name="${name}" style="--c:${colorOf[name]}"><span class="fw">${escape(
          title
        )}</span></th>`
    )
    .join("");

  // A table: a row per test, a cell per framework, filled in the page
  const renderTable = ({ key, worse, rows, values, footer }: Table) => {
    const body = rows
      .map(({ id, label, title }) => {
        const tds = frameworks
          .map(({ name }) => {
            const cell = values[name]?.[id];
            if (!cell) return `<td class="empty">–</td>`;
            return `<td class="cell" data-table="${key}" data-name="${name}" data-row="${id}" title="${escape(
              cell.title
            )}"></td>`;
          })
          .join("");
        return `<tr><th class="bench" title="${escape(title)}"><div class="label">${escape(
          label
        )}</div></th>${tds}</tr>`;
      })
      .join("");
    const foot = footer
      ? `<tfoot><tr><th>overall · geometric mean</th>${frameworks
          .map(
            ({ name }) =>
              `<td class="cell" data-table="${key}" data-name="${name}"></td>`
          )
          .join("")}</tr></tfoot>`
      : "";
    return `<div class="table-wrap"><table>
      <thead><tr><th>${worse} than <span class="versus"></span></th>${head}</tr></thead>
      <tbody>${body}</tbody>${foot}
    </table></div>`;
  };

  const sections = [
    ["cpu", "CPU"],
    ["memory", "Memory"],
    ["startup", "Start-up"],
    ["size", "Size"],
    ["code", "Code"],
  ]
    .filter(([key]) => tableOf[key])
    .map(
      ([key, title]) =>
        `<h2>${title}</h2>\n  ${renderTable(tableOf[key])}${
          key === "cpu" ? `\n  <div class="legend">faster, smaller <span id="scale"></span> slower, larger</div>` : ""
        }`
    )
    .join("\n  ");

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
  .num, .value, .score, .chip, .ratio {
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
    padding: 14px 16px 16px;
    border: 1px solid var(--border);
    border-top: 3px solid var(--c);
    border-radius: 10px;
    background: var(--panel);
  }
  .card { cursor: pointer; transition: border-color 0.15s; }
  .card.is-reference { border-color: var(--c); }
  .card-title { color: var(--c); font-weight: 600; }
  .card .tag { display: none; }
  .card.is-reference .tag { display: inline; }
  .reference-note { display: none; margin-top: 12px; color: var(--dim); font-size: 13px; }
  .card.is-reference .metrics { display: none; }
  .card.is-reference .reference-note { display: block; }
  .hint { margin: -20px 0 8px; color: var(--dim); font-size: 12px; }
  thead th[data-name] { cursor: pointer; }
  thead th.is-reference .fw { text-decoration: underline; text-underline-offset: 4px; }
  td.cell.reference { background: rgba(255, 255, 255, 0.03); cursor: default; }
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
  .metrics { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; margin-top: 12px; }
  .metric { padding: 8px 8px; border-radius: 8px; background: var(--bg-r); }
  /* An odd one out, on the last row: the whole width */
  .metric:last-child:nth-child(odd) { grid-column: 1 / -1; }
  .metric-label { color: var(--dim); font-size: 12px; }
  .score { font-size: 20px; font-weight: 700; color: var(--r); }
  .score span { font-size: 13px; margin-left: 1px; }
  .score small { margin-left: 4px; font: 600 12px system-ui, -apple-system, sans-serif; white-space: nowrap; }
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
  th.bench { text-align: left; font-weight: normal; padding: 7px 16px; width: 30%; cursor: help; }
  .label { font-weight: 600; }
  td { padding: 7px 16px; vertical-align: middle; min-width: 110px; }
  td.cell { cursor: help; }
  td.empty { color: var(--dim); }
  td.cell { background: var(--bg-r); border-left: 1px solid var(--bg); }
  .ratio { color: var(--r); font-size: 18px; font-weight: 700; line-height: 1.2; }
  .ratio small { font-size: 12px; margin-left: 1px; font-weight: 600; }
  .ratio.big { font-size: 22px; }
  #scale { display: flex; gap: 6px; }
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
  <div class="subtitle">The CPU, memory and start-up benchmarks of js-framework-benchmark, keyed, reproduced, the size of each framework, and the code of each implementation</div>
  <div class="chips">${chips}</div>
  <div class="cards">${cards}</div>
  <div class="hint">Click a framework to compare to it.</div>
  ${sections}
  <footer>
    <p><b>duration</b>: from the start of the click event to the end of the last
    paint, read from a Chrome trace, as js-framework-benchmark. The page is
    loaded again for each iteration; the warmup runs are not measured.</p>
    <p><b>%</b>: the median compared to the median of <span class="versus"></span>: 0% is
    on par, +100% twice as slow, −50% twice as fast. Hover a cell for the median, min
    and max, and the time running JavaScript; hover a test for what it does.</p>
    <p><b>memory</b>: the JS heap used after the operations, the page idle
    for a few frames, then garbage collected, read from Chrome.
    <b>start-up</b>: a cold load in a new browser context, the CPU slowed
    down 4×. First paint: the first contentful paint, the app shown. Script
    bootup: the time the page's JavaScript runs while loading, compiling and
    evaluating, read from a Chrome trace.
    <b>size</b>: the JavaScript of the page in the production build: its
    module and the chunks it preloads. The cards show the gzip size.
    <b>code</b>: the characters of the html, js, jsx and vue files of each implementation,
    without comments, license headers included, nor blank lines; the data
    shared by all left out.</p>
  </footer>
</main>
<script type="application/json" id="data">${JSON.stringify(data).replace(
    /</g,
    "\\u003c"
  )}</script>
<script>${CLIENT}</script>
</body>
</html>
`;
};
