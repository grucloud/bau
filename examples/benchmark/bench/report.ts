import { summarize, type Results } from "./stats.ts";

// The report of a run: a standalone HTML page, neon style

const NEON = ["#00f0ff", "#ff2bd6", "#a6ff00", "#ffe600", "#ff8a00", "#8f5bff"];

const escape = (s: string) =>
  s.replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ]!
  );

const ms = (v: number) => (v < 10 ? v.toFixed(2) : v.toFixed(1));

// Lime when on par with the fastest, then yellow, orange, hot pink
const ratioColor = (ratio: number) =>
  ratio <= 1.1
    ? "#39ff14"
    : ratio <= 1.3
      ? "#ffe600"
      : ratio <= 1.6
        ? "#ff8a00"
        : "#ff2a6d";

export const renderReport = (results: Results) => {
  const { meta, frameworks, benchmarks } = results;
  const { cells, scores } = summarize(results);
  const colorOf = Object.fromEntries(
    frameworks.map(({ name }, i) => [name, NEON[i % NEON.length]])
  );
  const best = Math.min(...Object.values(scores).filter((s) => !isNaN(s)));

  const cards = frameworks
    .map(({ name, title, reference }) => {
      const score = scores[name];
      return `<div class="card" style="--c:${colorOf[name]}">
        <div class="card-title">${escape(title)}${
          reference ? `<span class="tag">reference</span>` : ""
        }</div>
        <div class="score" style="--r:${ratioColor(score)}">${
          isNaN(score) ? "–" : score.toFixed(2)
        }<span>×</span></div>
        <div class="card-sub">${
          score === best ? "fastest overall" : "geometric mean vs fastest"
        }</div>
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
      const slowest = Math.max(
        ...frameworks.map(({ name }) => cells[name][id]?.total ?? 0)
      );
      const tds = frameworks
        .map(({ name }) => {
          const cell = cells[name][id];
          if (!cell) return `<td class="empty">–</td>`;
          const width = (cell.total / slowest) * 100;
          return `<td style="--c:${colorOf[name]}" title="min ${ms(
            cell.min
          )} · max ${ms(cell.max)} · script ${ms(cell.script)} ms">
            <div class="value"><b>${ms(cell.total)}</b><small>ms</small>
              <span class="ratio" style="--r:${ratioColor(cell.ratio)}">${cell.ratio.toFixed(2)}×</span>
            </div>
            <div class="bar"><i style="width:${width.toFixed(1)}%"></i></div>
            <div class="detail">±${ms((cell.max - cell.min) / 2)} · js ${ms(
              cell.script
            )}</div>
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
      return `<td style="--c:${colorOf[name]}"><span class="ratio big" style="--r:${ratioColor(
        score
      )}">${isNaN(score) ? "–" : score.toFixed(2) + "×"}</span></td>`;
    })
    .join("");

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
    --bg: #07010f;
    --ink: #e8e6ff;
    --dim: #8a83b8;
    --line: rgba(255, 43, 214, 0.18);
    --pink: #ff2bd6;
    --cyan: #00f0ff;
    color-scheme: dark;
  }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    min-height: 100vh;
    color: var(--ink);
    font: 14px/1.4 ui-monospace, "SF Mono", Menlo, Consolas, monospace;
    background:
      radial-gradient(1200px 600px at 15% -10%, rgba(255, 43, 214, 0.22), transparent 60%),
      radial-gradient(1000px 600px at 100% 0%, rgba(0, 240, 255, 0.16), transparent 60%),
      var(--bg);
    overflow-x: hidden;
  }
  /* The synthwave floor */
  body::before {
    content: "";
    position: fixed;
    left: -50%;
    right: -50%;
    bottom: -10vh;
    height: 55vh;
    background:
      repeating-linear-gradient(90deg, var(--line) 0 2px, transparent 2px 80px),
      repeating-linear-gradient(0deg, var(--line) 0 2px, transparent 2px 80px);
    transform: perspective(400px) rotateX(70deg);
    transform-origin: bottom;
    mask-image: linear-gradient(to top, #000 10%, transparent 90%);
    pointer-events: none;
    z-index: -1;
  }
  main { max-width: 1200px; margin: 0 auto; padding: 48px 24px 120px; }
  h1 {
    margin: 0;
    font-size: clamp(36px, 6vw, 72px);
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: #fff;
    text-shadow:
      0 0 4px #fff,
      0 0 12px var(--pink),
      0 0 28px var(--pink),
      0 0 56px var(--pink);
  }
  .subtitle {
    margin: 8px 0 24px;
    color: var(--cyan);
    letter-spacing: 0.3em;
    text-transform: uppercase;
    text-shadow: 0 0 8px var(--cyan);
    animation: flicker 6s infinite;
  }
  @keyframes flicker {
    0%, 92%, 100% { opacity: 1; }
    93% { opacity: 0.4; }
    94% { opacity: 1; }
    96% { opacity: 0.6; }
  }
  @media (prefers-reduced-motion: reduce) { .subtitle { animation: none; } }
  .chips { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 40px; }
  .chip {
    padding: 4px 12px;
    border: 1px solid rgba(0, 240, 255, 0.5);
    border-radius: 999px;
    color: var(--dim);
    box-shadow: 0 0 8px rgba(0, 240, 255, 0.25) inset;
  }
  .cards {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 20px;
    margin-bottom: 48px;
  }
  .card {
    padding: 20px 24px;
    border: 2px solid var(--c);
    border-radius: 14px;
    background: rgba(10, 2, 24, 0.75);
    box-shadow: 0 0 14px var(--c), 0 0 32px color-mix(in srgb, var(--c) 40%, transparent) inset;
  }
  .card-title {
    color: var(--c);
    font-size: 18px;
    text-transform: uppercase;
    letter-spacing: 0.15em;
    text-shadow: 0 0 10px var(--c);
  }
  .tag {
    margin-left: 10px;
    padding: 1px 8px;
    font-size: 10px;
    border: 1px solid var(--c);
    border-radius: 4px;
    vertical-align: middle;
  }
  .score {
    margin-top: 12px;
    font-size: 48px;
    font-weight: 700;
    color: var(--r);
    text-shadow: 0 0 10px var(--r), 0 0 30px var(--r);
  }
  .score span { font-size: 24px; margin-left: 4px; }
  .card-sub { color: var(--dim); }
  .table-wrap {
    border: 1px solid rgba(255, 43, 214, 0.5);
    border-radius: 14px;
    background: rgba(10, 2, 24, 0.8);
    box-shadow: 0 0 24px rgba(255, 43, 214, 0.25);
    overflow-x: auto;
  }
  table { width: 100%; border-collapse: collapse; }
  thead th {
    position: sticky;
    top: 0;
    padding: 16px;
    text-align: left;
    background: #0d0320;
    border-bottom: 1px solid rgba(255, 43, 214, 0.5);
  }
  .fw {
    color: var(--c);
    text-transform: uppercase;
    letter-spacing: 0.15em;
    text-shadow: 0 0 10px var(--c);
  }
  tbody tr { border-bottom: 1px solid rgba(255, 255, 255, 0.06); }
  tbody tr:hover { background: rgba(0, 240, 255, 0.04); }
  th.bench { text-align: left; font-weight: normal; padding: 14px 16px; width: 34%; }
  .label { font-size: 15px; color: #fff; }
  .id { color: var(--dim); font-size: 12px; }
  .desc { color: var(--dim); font-size: 12px; opacity: 0.8; }
  .cpu {
    margin-left: 8px;
    padding: 0 6px;
    color: var(--pink);
    border: 1px solid rgba(255, 43, 214, 0.6);
    border-radius: 4px;
    font-size: 10px;
  }
  td { padding: 14px 16px; vertical-align: top; min-width: 200px; }
  td.empty { color: var(--dim); }
  .value b { font-size: 20px; color: #fff; }
  .value small { margin: 0 8px 0 2px; color: var(--dim); }
  .ratio {
    padding: 1px 8px;
    border: 1px solid var(--r);
    border-radius: 999px;
    color: var(--r);
    font-size: 12px;
    text-shadow: 0 0 6px var(--r);
    box-shadow: 0 0 6px color-mix(in srgb, var(--r) 60%, transparent);
  }
  .ratio.big { font-size: 18px; padding: 4px 14px; }
  .bar {
    height: 6px;
    margin: 10px 0 6px;
    border-radius: 3px;
    background: rgba(255, 255, 255, 0.06);
  }
  .bar i {
    display: block;
    height: 100%;
    border-radius: 3px;
    background: var(--c);
    box-shadow: 0 0 6px var(--c), 0 0 14px var(--c);
  }
  .detail { color: var(--dim); font-size: 11px; }
  tfoot th, tfoot td { padding: 18px 16px; border-top: 1px solid rgba(255, 43, 214, 0.5); }
  tfoot th { text-align: left; color: var(--pink); text-shadow: 0 0 8px var(--pink); }
  footer { margin-top: 32px; color: var(--dim); max-width: 80ch; }
  footer b { color: var(--cyan); font-weight: normal; }
</style>
</head>
<body>
<main>
  <h1>Benchmark</h1>
  <div class="subtitle">js-framework-benchmark · keyed · reproduced</div>
  <div class="chips">${chips}</div>
  <div class="cards">${cards}</div>
  <div class="table-wrap">
    <table>
      <thead><tr><th>duration · median</th>${head}</tr></thead>
      <tbody>${rows}</tbody>
      <tfoot><tr><th>geometric mean of the ratios</th>${geo}</tr></tfoot>
    </table>
  </div>
  <footer>
    <p><b>duration</b>: from the start of the click event to the end of the last
    paint, read from a Chrome trace, as js-framework-benchmark. The page is
    loaded again for each iteration; the warmup runs are not measured.</p>
    <p><b>ratio</b>: the median over the fastest median of the benchmark.
    <b>±</b>: half the spread between the fastest and slowest iteration.
    <b>js</b>: the time running JavaScript. Hover a cell for min and max.</p>
  </footer>
</main>
</body>
</html>
`;
};
