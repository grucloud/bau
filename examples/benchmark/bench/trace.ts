// The duration of a benchmark from a Chrome trace, as js-framework-benchmark:
// from the start of the click event to the end of the last paint after it.
// The end is the commit of the last frame that paints: the frames after it,
// requested while waiting for the result, commit without painting.

type TraceEvent = {
  name: string;
  ph: string;
  ts: number;
  dur?: number;
  pid: number;
  tid: number;
  args?: { data?: { type?: string } };
};

export const TRACE_CATEGORIES = [
  "devtools.timeline",
  "disabled-by-default-devtools.timeline",
  "blink.user_timing",
  "v8.execute",
];

// The events of the main thread that run JavaScript
const SCRIPT = new Set([
  "EventDispatch",
  "FunctionCall",
  "TimerFire",
  "FireAnimationFrame",
  "RunMicrotasks",
  "V8.Execute",
]);

export type Durations = {
  // From the click to the end of the last paint, in ms
  total: number;
  // The time running JavaScript in between, in ms
  script: number;
};

export const durations = (trace: Buffer): Durations => {
  const json = JSON.parse(trace.toString());
  const events: TraceEvent[] = Array.isArray(json) ? json : json.traceEvents;
  const click = events.find(
    (e) => e.name === "EventDispatch" && e.args?.data?.type === "click"
  );
  if (!click) throw new Error("No click event in the trace");
  const { pid, tid, ts: start } = click;
  // The complete events of the renderer's main thread, from the click on
  const main = events.filter(
    (e) => e.ph === "X" && e.pid === pid && e.tid === tid && e.ts >= start
  );
  const paints = main.filter((e) => e.name === "Paint");
  if (!paints.length) throw new Error("No paint after the click in the trace");
  const lastPaint = paints.reduce((a, b) => (b.ts > a.ts ? b : a));
  const paintEnd = lastPaint.ts + (lastPaint.dur ?? 0);
  // The commit of the frame of the last paint, the first one after it
  const commit = main
    .filter((e) => e.name === "Commit" && e.ts >= lastPaint.ts)
    .reduce<TraceEvent | undefined>((a, b) => (a && a.ts <= b.ts ? a : b), undefined);
  const end = Math.max(paintEnd, commit ? commit.ts + (commit.dur ?? 0) : 0);
  // The union of the script intervals: the events nest
  const scripts = main
    .filter((e) => SCRIPT.has(e.name) && e.ts < end)
    .map((e) => [e.ts, Math.min(e.ts + (e.dur ?? 0), end)])
    .sort((a, b) => a[0] - b[0]);
  let script = 0;
  let until = start;
  for (const [from, to] of scripts) {
    if (to <= until) continue;
    script += to - Math.max(from, until);
    until = to;
  }
  return { total: (end - start) / 1000, script: script / 1000 };
};
