import type { Page } from "@playwright/test";
import { test, expect } from "./fixtures";

// Dates below are local to this timezone
test.use({ timezoneId: "America/Fortaleza" });

// 1x1 transparent png
const PIXEL = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==",
  "base64"
);

// Don't depend on external services: background photo and Google Fonts
const mockExternal = async (page: Page) => {
  await page.route("https://images.unsplash.com/**", (route) =>
    route.fulfill({ contentType: "image/png", body: PIXEL })
  );
  await page.route(/fonts\.(googleapis|gstatic)\.com/, (route) =>
    route.fulfill({ contentType: "text/css", body: "" })
  );
};

const open = async (page: Page, time: string) => {
  await mockExternal(page);
  // Freeze Date and timers at `time`, the test then moves the clock forward.
  // install() alone lets time run, and loading the page takes a few seconds:
  // install just before `time`, then pause there.
  const at = new Date(time);
  await page.clock.install({ time: new Date(at.getTime() - 1000) });
  await page.clock.pauseAt(at);
  await page.goto("./");
};

// Move the paused clock forward by `ms`, plus one animation frame: bau
// updates the DOM in requestAnimationFrame, which page.clock also controls.
const advance = (page: Page, ms: number) => page.clock.runFor(ms + 20);

const countdown = (page: Page) => page.locator(".countdown .time h2");
const year = (page: Page) => page.locator(".year");

test.describe("New Year Countdown", () => {
  test("loads without JS errors", async ({ page }) => {
    await open(page, "2026-06-15T12:00:00-03:00");
    await expect(page).toHaveTitle("New Year Countdown");
    await expect(page.locator("h1")).toHaveText("New Year Countdown");
    await expect(page.locator(".countdown small")).toHaveText([
      "days",
      "hours",
      "minutes",
      "seconds",
    ]);
  });

  test("counts down to next year", async ({ page }) => {
    // 1 day, 1 hour, 1 minute and 30 seconds before 2027
    await open(page, "2026-12-30T22:58:30-03:00");
    await expect(year(page)).toHaveText("2027");
    await expect(countdown(page)).toHaveText(["1", "01", "01", "30"]);
  });

  test("ticks every second", async ({ page }) => {
    await open(page, "2026-12-30T22:58:30-03:00");
    await expect(countdown(page)).toHaveText(["1", "01", "01", "30"]);

    await advance(page, 1000);
    await expect(countdown(page)).toHaveText(["1", "01", "01", "29"]);

    await advance(page, 30_000);
    await expect(countdown(page)).toHaveText(["1", "01", "00", "59"]);
  });

  test("moves on to the following year at midnight", async ({ page }) => {
    await open(page, "2026-12-31T23:59:58-03:00");
    await expect(year(page)).toHaveText("2027");
    await expect(countdown(page)).toHaveText(["0", "00", "00", "02"]);

    // 00:00:01 on January 1st 2027
    await advance(page, 3000);
    await expect(year(page)).toHaveText("2028");
    await expect(countdown(page)).toHaveText(["364", "23", "59", "59"]);
  });

  test("counts the leap day", async ({ page }) => {
    // 2028 is a leap year: 366 days from January 1st 2028 to 2029
    await open(page, "2028-01-01T00:00:00-03:00");
    await expect(year(page)).toHaveText("2029");
    await expect(countdown(page)).toHaveText(["366", "00", "00", "00"]);
  });
});
