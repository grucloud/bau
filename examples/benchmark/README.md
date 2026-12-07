# Benchmark

The CPU, memory and start-up benchmarks of [js-framework-benchmark](https://github.com/krausest/js-framework-benchmark),
reproduced here, the size of each framework and the code of each
implementation: the same operations, warmup runs, CPU slowdowns and measure,
without depending on it. Bau.js, the reference, is compared to the React
(`react-hooks`), Vue (`vue`), Svelte (`svelte`), SolidJS (`solid-next`) and
Angular (`angular-cf-signals-nozone`) keyed implementations of
js-framework-benchmark,
and to a hand-optimized vanilla JS implementation, the fastest possible.

```sh
pnpm bench                                  # build, run, write the report
pnpm bench --count 10                       # more iterations, 3 by default
pnpm bench --framework bau --benchmark 03   # some frameworks or benchmarks
pnpm bench --benchmark 2                    # the memory ones, 3: start-up
pnpm report                                 # the report again, from results.json
open results/report.html
```

`results/results.json` holds every sample, `results/report.html` the report.

## GitHub Pages

The report of the last run is published at
<https://grucloud.github.io/bau/benchmark/>, with the other sites, when a
version is released: the Pages workflow renders it from
`results/results.json`, committed after a full run:

```sh
pnpm bench   # a full run: every framework and benchmark
git add results/results.json
```

To publish it right away, alone: `pnpm run deploy` replaces only the
`benchmark` folder of the `gh-pages` branch.

The numbers are those of the machine the benchmark ran on.

## Layout

```
frameworks.js            the frameworks: name, title, color, keyed, reference
frameworks/<name>/       one implementation each: index.html, main.js
                         (main.jsx for React and SolidJS, App.vue for Vue, Main.svelte
                         for Svelte, main.ts and app.component.ts/html for
                         Angular)
frameworks/common/       the data of the rows, shared
bench/benchmarks.ts      the 9 CPU benchmarks: init (warmup), run (measured)
bench/trace.ts           the duration, from a Chrome trace
bench/memory.ts          the 5 memory benchmarks, the JS heap used
bench/startup.ts         the start-up: first paint and script bootup
bench/size.ts            the size of the JavaScript of a page
bench/code.ts            the characters of the code of an implementation
bench/run.ts             builds, serves with vite preview, runs, reports
bench/report.ts          the HTML report: built with Bau.js in happy-dom, written
                         as HTML, no Bau.js in the page
bench/report/            its components, data, style and the script of the page
bench/report-render.ts   pnpm report: the report from results/results.json
bench/versions.ts        the version of each framework, recorded with the results
e2e/                     the functional and keyed checks, for every framework
```

## Measure

Each iteration loads the page again, runs the warmup, sets the CPU slowdown,
then traces the measured click. The duration goes from the start of the
click event to the end of the last frame that paints, as js-framework-benchmark.
Chromium runs headless.

For each CPU sample, the runner starts the trace after warmup, waits 50 ms,
then forces synchronous major garbage collection before the timed click.
This matches the order used by js-framework-benchmark's Puppeteer runner.

Memory: a new page per iteration, the operations, then the JS heap used
once idle and garbage collected. Start-up: a cold load in a new browser
context with a 4× CPU slowdown: the first contentful paint, and the time
the page's JavaScript runs while loading. Size: the page's JavaScript in
the production build, minified, gzip and brotli. Code: the characters of
the html, js, jsx, svelte, ts and vue files of an implementation, without comments
nor blank lines.

## Adding a framework

1. Add `frameworks/<name>/index.html` and `main.js`: the same buttons
   (`#run`, `#runlots`, `#add`, `#update`, `#clear`, `#swaprows`) and table
   as the others, with rows from `frameworks/common/data.js`.
   A framework copied from js-framework-benchmark keeps its code, with a
   header linking to the commit it comes from.
2. Add it to `frameworks.js`, and its dependencies to `package.json`; a
   compiler goes in `vite.config.js` (JSX by Oxc, `@vitejs/plugin-vue`,
   `@sveltejs/vite-plugin-svelte`, `@solidjs/vite-plugin`,
   `@analogjs/vite-plugin-angular` for Angular, ahead of time).
3. `pnpm test:e2e:all` checks it works and is keyed, and saves it as
   verified; `pnpm bench` measures it.

## Tests

`pnpm test:e2e` tests Bau.js, and the other frameworks only when they changed
since their tests last passed: their folder, the tests, `vite.config.js`, the
dependencies or the version installed. `pnpm test:e2e:all` tests them all and,
once they pass, saves their fingerprints in `e2e/verified.json`: commit it.
