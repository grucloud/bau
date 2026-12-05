import { describe, it, expect, vi } from "vitest";

import relativeTime, { formatRelativeTime } from "../relativeTime";
import { context, mount, nextFrame } from "./helpers";

describe("relativeTime", () => {
  const now = Date.parse("2026-12-05T12:00:00Z");
  const ago = (ms, options) =>
    formatRelativeTime({ date: now - ms, now, locale: "en", ...options });
  const MINUTE = 60_000;
  const HOUR = 60 * MINUTE;
  const DAY = 24 * HOUR;

  it("gives the time from now in its largest unit", () => {
    expect(ago(0)).toBe("now");
    expect(ago(59_000)).toBe("now");
    expect(ago(MINUTE)).toBe("1m ago");
    expect(ago(59 * MINUTE + 59_000)).toBe("59m ago");
    expect(ago(3 * HOUR)).toBe("3h ago");
    expect(ago(DAY)).toBe("yesterday");
    expect(ago(2 * DAY)).toBe("2d ago");
    expect(ago(45 * DAY)).toBe("last mo.");
    expect(ago(800 * DAY)).toBe("2y ago");
    // To come
    expect(ago(-5 * MINUTE)).toBe("in 5m");
  });

  it("takes a Date, a time or an ISO string, a locale and a style", () => {
    const date = new Date(now - 5 * MINUTE);
    expect(formatRelativeTime({ date, now, locale: "en" })).toBe("5m ago");
    expect(
      formatRelativeTime({ date: date.toISOString(), now, locale: "en" })
    ).toBe("5m ago");
    expect(ago(5 * MINUTE, { style: "long" })).toBe("5 minutes ago");
    expect(ago(5 * MINUTE, { locale: "fr", style: "long" })).toBe(
      "il y a 5 minutes"
    );
    expect(formatRelativeTime({ date: "not a date", now })).toBe("");
    // Now by default
    expect(formatRelativeTime({ date: Date.now(), locale: "en" })).toBe("now");
  });

  it("keeps the texts up to date, with one clock", async () => {
    vi.useFakeTimers({ toFake: ["setInterval", "Date"] });
    vi.setSystemTime(now);
    const { bau } = context;
    const { span } = bau.tags;
    const ago = relativeTime(context, { locale: "en", interval: 1000 });
    const el = mount(span(() => ago(now - 50_000)));
    expect(el.textContent).toBe("now");
    vi.advanceTimersByTime(10_000);
    vi.useRealTimers();
    await nextFrame();
    expect(el.textContent).toBe("1m ago");
  });

  it("is the browser's locale and narrow by default", () => {
    const ago = relativeTime(context);
    expect(ago(Date.now() - 2 * HOUR)).toBe(
      new Intl.RelativeTimeFormat(undefined, { style: "narrow" }).format(
        -2,
        "hour"
      )
    );
  });
});
