# Benchmark

The CPU, memory and start-up benchmarks of [js-framework-benchmark](https://github.com/krausest/js-framework-benchmark),
reproduced here, and the size of each framework: the same operations, warmup runs, CPU slowdowns and
measure, without depending on it. Bau.js, the reference, is compared to
the React (`react-hooks`) and Vue (`vue`) keyed implementations of
js-framework-benchmark, and to a hand-optimized vanilla JS implementation,
the fastest possible.

```sh
pnpm bench                                  # build, run, write the report
pnpm bench --count 10                       # more iterations, 3 by default
pnpm bench --framework bau --benchmark 03   # some frameworks or benchmarks
pnpm bench --benchmark 2                    # the memory ones, 3: start-up
open results/report.html
```

`results/results.json` holds every sample, `results/report.html` the report.

## Layout

```
frameworks.js            the frameworks: name, title, keyed, reference
frameworks/<name>/       one implementation each: index.html, main.js
                         (main.jsx for React, App.vue for Vue)
frameworks/common/       the data of the rows, shared
bench/benchmarks.ts      the 9 CPU benchmarks: init (warmup), run (measured)
bench/trace.ts           the duration, from a Chrome trace
bench/memory.ts          the 5 memory benchmarks, the JS heap used
bench/startup.ts         the start-up: first paint and script bootup
bench/size.ts            the size of the JavaScript of a page
bench/run.ts             builds, serves with vite preview, runs, reports
bench/report.ts          the HTML report
e2e/                     the functional and keyed checks, for every framework
```

## Measure

Each iteration loads the page again, runs the warmup, sets the CPU slowdown,
then traces the measured click. The duration goes from the start of the
click event to the end of the last frame that paints, as js-framework-benchmark.
Chromium runs headless.

Memory: a new page per iteration, the operations, then the JS heap used
once idle and garbage collected. Start-up: a cold load in a new browser
context with a 4× CPU slowdown: the first contentful paint, and the time
the page's JavaScript runs while loading. Size: the page's JavaScript in
the production build, minified, gzip and brotli.

## Adding a framework

1. Add `frameworks/<name>/index.html` and `main.js`: the same buttons
   (`#run`, `#runlots`, `#add`, `#update`, `#clear`, `#swaprows`) and table
   as the others, with rows from `frameworks/common/data.js`.
   A framework copied from js-framework-benchmark keeps its code, with a
   header linking to the commit it comes from.
2. Add it to `frameworks.js`, and its dependencies to `package.json`; a
   compiler goes in `vite.config.js` (JSX by esbuild, `@vitejs/plugin-vue`).
3. `pnpm test:e2e` checks it works and is keyed; `pnpm bench` measures it.
