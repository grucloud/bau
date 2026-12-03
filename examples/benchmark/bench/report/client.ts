// The client side of the report: the differences to the reference are
// computed in the page, for the reference chosen there. A framework is
// chosen as the reference on click, kept in the query string: ?reference=vue
export const CLIENT = String.raw`
const data = JSON.parse(document.getElementById("data").textContent);
const titleOf = Object.fromEntries(data.frameworks.map((f) => [f.name, f.title]));
const colorOf = Object.fromEntries(data.frameworks.map((f) => [f.name, f.color]));
const htmlOf = Object.fromEntries(data.frameworks.map((f) => [f.name, f.html]));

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
// A ratio in words, for the summary: 4% slower, 23% less, on par
const inWords = (r, worse, better) => {
  const d = difference(r);
  return Math.abs(d) + "<span>%</span><wbr><small>" +
    (d > 0 ? worse : d < 0 ? better : "on par") + "</small>";
};
// A ratio in a sentence, for the tooltips: "React uses 75% more memory than
// Bau.js". From twice as much: "React starts 3.2× slower than Bau.js".
const SENTENCES = {
  cpu: (a, b, d) => a + " is " + d(["slower", "faster"]) + " than " + b,
  memory: (a, b, d) => a + " uses " + d(["more memory", "less memory"]) + " than " + b,
  startup: (a, b, d) => a + " starts " + d(["slower", "faster"]) + " than " + b,
  size: (a, b, d) => a + " is " + d(["larger", "smaller"]) + " than " + b,
  code: (a, b, d) => a + "'s code is " + d(["longer", "shorter"]) + " than " + b + "'s",
};
const sentence = (table, name, reference, r) => {
  if (isNaN(r)) return "";
  const d = difference(r);
  const amount = ([worse, better]) =>
    r >= 2 ? r.toFixed(1) + "× " + worse
    : r <= 0.5 ? (1 / r).toFixed(1) + "× " + better
    : Math.abs(d) + "% " + (d > 0 ? worse : better);
  if (d === 0) return titleOf[name] + " is on par with " + titleOf[reference];
  return SENTENCES[table](titleOf[name], titleOf[reference], amount);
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
  for (const td of document.querySelectorAll("td.cell[data-table]")) {
    const { table, name, row } = td.dataset;
    const isReference = name === reference;
    td.classList.toggle("reference", isReference);
    if (isReference) {
      td.style.removeProperty("--bg-r");
      td.innerHTML = "";
      td.dataset.values ??= td.title;
      td.title = td.dataset.values;
      continue;
    }
    const r = row
      ? ratio(table, name, reference, row)
      : overall(table, name, reference);
    paint(td, r, '<div class="ratio' + (row ? "" : " big") + '">' + percent(r) + "</div>");
    // The sentence, the test, then the values of the framework
    const label = row
      ? td.closest("tr").querySelector(".label").textContent
      : "overall";
    td.dataset.values ??= td.title;
    td.title = [sentence(table, name, reference, r) + " · " + label, td.dataset.values]
      .filter(Boolean)
      .join("\n");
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
    metric.title = sentence(table, name, reference, r);
    metric.style.setProperty("--bg-r", isNaN(r) ? "transparent" : background(r));
  }
  for (const element of document.querySelectorAll("[data-name]"))
    element.classList.toggle("is-reference", element.dataset.name === reference);
  // The name of the reference, in its color, with its icon in the banner
  for (const element of document.querySelectorAll(".versus")) {
    if (element.classList.contains("with-icon")) element.innerHTML = htmlOf[reference];
    else element.textContent = titleOf[reference];
    element.style.setProperty("--c", colorOf[reference]);
  }
};

// The banner, stuck at the top: a border under it
const banner = document.querySelector(".banner");
new IntersectionObserver(([entry]) => banner.classList.toggle("stuck", entry.intersectionRatio < 1), {
  rootMargin: "-1px 0px 0px 0px",
  threshold: 1,
}).observe(banner);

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

for (const element of document.querySelectorAll("tr[data-name], th[data-name], button[data-name]")) {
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
