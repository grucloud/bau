const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

// The unit of a time elapsed, in ms, the largest under it: 5 minutes, not
// 300 seconds
const UNITS = [
  ["year", 365 * DAY],
  ["month", 30 * DAY],
  ["day", DAY],
  ["hour", HOUR],
  ["minute", MINUTE],
];

// The formats, by locale and style: one created for each, slow to create
const formats = new Map();
const formatOf = ({ locale, style }) => {
  const key = `${locale}|${style}`;
  let format = formats.get(key);
  if (!format) {
    format = new Intl.RelativeTimeFormat(locale, { style, numeric: "auto" });
    formats.set(key, format);
  }
  return format;
};

// The text of a date from now: "now", "5m ago", "3h ago", "yesterday", "in
// 2d". date: a Date, a time in ms or an ISO string; "" when invalid. Under a
// minute: "now".
export const formatRelativeTime = ({
  date,
  now = Date.now(),
  locale,
  style = "narrow",
}) => {
  const time = new Date(date).getTime();
  if (Number.isNaN(time)) return "";
  const elapsed = now - time;
  const format = formatOf({ locale, style });
  for (const [unit, ms] of UNITS) {
    const count = Math.trunc(elapsed / ms);
    if (count) return format.format(-count, unit);
  }
  return format.format(0, "second");
};

// A function giving the text of a date from now, kept up to date: read in a
// reactive function, it is computed again on each tick of one clock. Create
// it once for the app: one timer, however many dates.
export default function relativeTime(context, options = {}) {
  const { bau, window } = context;
  // A minute is the smallest unit: every 30s, a text is at most 30s late
  const { interval = 30_000, locale, style } = options;
  const now = bau.state(Date.now());
  window.setInterval(() => (now.val = Date.now()), interval);
  return (date) => formatRelativeTime({ date, now: now.val, locale, style });
}
