// Dates and text for display

const units: [Intl.RelativeTimeFormatUnit, number][] = [
  ["year", 365 * 24 * 3600],
  ["month", 30 * 24 * 3600],
  ["week", 7 * 24 * 3600],
  ["day", 24 * 3600],
  ["hour", 3600],
  ["minute", 60],
];

const relative = new Intl.RelativeTimeFormat("en", { numeric: "auto", style: "short" });

// "2 hr. ago", "yesterday", "just now"
export const relativeTime = (time: number | undefined, now = Date.now()) => {
  if (!time) return "no date";
  const seconds = Math.round((time - now) / 1000);
  // Days count in calendar days, like the day headings: "yesterday" is the
  // day before today, not 24 to 48 hours ago
  if (Math.abs(seconds) >= 24 * 3600 && Math.abs(seconds) < 7 * 24 * 3600) {
    const day = (value: number) => {
      const date = new Date(value);
      return Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
    };
    return relative.format(Math.round((day(time) - day(now)) / (24 * 3600_000)), "day");
  }
  for (const [unit, length] of units) {
    if (Math.abs(seconds) >= length) {
      return relative.format(Math.trunc(seconds / length), unit);
    }
  }
  return "just now";
};

export const fullDate = (time: number | undefined) =>
  time
    ? new Date(time).toLocaleString("en", { dateStyle: "full", timeStyle: "short" })
    : "No publication date";

// Group label of a day: "Today", "Yesterday", "Monday, March 2"
export const dayLabel = (time: number, now = Date.now()) => {
  const day = new Date(time);
  day.setHours(0, 0, 0, 0);
  const today = new Date(now);
  today.setHours(0, 0, 0, 0);
  const days = Math.round((today.getTime() - day.getTime()) / (24 * 3600 * 1000));
  if (days <= 0) return "Today";
  if (days == 1) return "Yesterday";
  return day.toLocaleDateString("en", {
    weekday: "long",
    month: "long",
    day: "numeric",
    ...(day.getFullYear() != today.getFullYear() && { year: "numeric" }),
  });
};

// Counts over 99 are shown as "99+"
export const badgeCount = (count: number) => (count > 99 ? "99+" : String(count));

export const plural = (count: number, word: string, words = `${word}s`) =>
  `${count} ${count == 1 ? word : words}`;

// Split a text around the search terms, for <mark> highlighting
export const splitMatches = (text: string, terms: string[]) => {
  const wanted = terms.filter(Boolean);
  if (!wanted.length) return [{ text, match: false }];
  const pattern = new RegExp(
    `(${wanted.map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`,
    "gi",
  );
  return text
    .split(pattern)
    .filter(Boolean)
    .map((part) => ({ text: part, match: wanted.some((term) => term.toLowerCase() == part.toLowerCase()) }));
};

export const searchTerms = (query: string) =>
  query
    .toLowerCase()
    .split(/\s+/)
    .map((term) => term.trim())
    .filter(Boolean);

// A stable color for the monogram of a source
const COLORS = ["#2563eb", "#dc2626", "#7c3aed", "#0891b2", "#ea580c", "#16a34a", "#db2777", "#4f46e5", "#0d9488", "#b45309"];

export const colorOf = (value: string) => {
  let sum = 0;
  for (const char of value) sum = (sum * 31 + char.charCodeAt(0)) >>> 0;
  return COLORS[sum % COLORS.length];
};
