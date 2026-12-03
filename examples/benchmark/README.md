# Benchmark

The CPU benchmarks of [js-framework-benchmark](https://github.com/krausest/js-framework-benchmark),
reproduced here: the same operations, warmup runs, CPU slowdowns and
measure, without depending on it. Bau.js is compared to a hand-optimized
vanilla JS implementation, the reference, and to the React (`react-hooks`)
and Vue (`vue`) keyed implementations of js-framework-benchmark.

```sh
pnpm bench                                  # build, run, write the report
pnpm bench --count 10                       # more iterations, 3 by default
pnpm bench --framework bau --benchmark 03   # some frameworks or benchmarks
open results/report.html
```

`results/results.json` holds every sample, `results/report.html` the report.

## Layout

```
frameworks.js            the frameworks: name, title, keyed, reference
frameworks/<name>/       one implementation each: index.html, main.js
                         (main.jsx for React, App.vue for Vue)
frameworks/common/       the data of the rows, shared
bench/benchmarks.ts      the 9 benchmarks: init (warmup), run (measured)
bench/trace.ts           the duration, from a Chrome trace
bench/run.ts             builds, serves with vite preview, runs, reports
bench/report.ts          the HTML report
e2e/                     the functional and keyed checks, for every framework
```

## Measure

Each iteration loads the page again, runs the warmup, sets the CPU slowdown,
then traces the measured click. The duration goes from the start of the
click event to the end of the last frame that paints, as js-framework-benchmark.
Chromium runs headless.

## Adding a framework

1. Add `frameworks/<name>/index.html` and `main.js`: the same buttons
   (`#run`, `#runlots`, `#add`, `#update`, `#clear`, `#swaprows`) and table
   as the others, with rows from `frameworks/common/data.js`.
   A framework copied from js-framework-benchmark keeps its code, with a
   header linking to the commit it comes from.
2. Add it to `frameworks.js`, and its dependencies to `package.json`; a
   compiler goes in `vite.config.js` (JSX by esbuild, `@vitejs/plugin-vue`).
3. `pnpm test:e2e` checks it works and is keyed; `pnpm bench` measures it.
