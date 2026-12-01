import type { Page } from "@playwright/test";
import { test, expect } from "./fixtures";

// Dates below are local to this timezone
test.use({ timezoneId: "America/Fortaleza" });

const open = async (page: Page, time: string) => {
  // Don't depend on Google Fonts
  await page.route(/fonts\.(googleapis|gstatic)\.com/, (route) =>
    route.fulfill({ contentType: "text/css", body: "" })
  );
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

// Each flip card shows the current value on its top half
// and the previous one on its bottom half while flipping
const current = (page: Page) => page.locator(".countdown .time .top");
const previous = (page: Page) => page.locator(".countdown .time .bottom");
const card = (page: Page, index: number) =>
  page.locator(".countdown .time").nth(index).locator(":scope > div").first();

test.describe("Launch Countdown Timer", () => {
  test("loads without JS errors", async ({ page }) => {
    await open(page, "2026-06-15T12:00:00-03:00");
    await expect(page).toHaveTitle("Launch Countdown timer");
    await expect(page.locator("h1")).toHaveText("We're launching soon");
    await expect(page.locator(".countdown small")).toHaveText([
      "days",
      "hours",
      "minutes",
      "seconds",
    ]);
  });

  test("shows the social links with their icons", async ({ page }) => {
    await open(page, "2026-06-15T12:00:00-03:00");
    const links = page.locator("footer a");
    await expect(links).toHaveCount(3);
    for (const name of ["facebook", "instagram", "pinterest"]) {
      const link = page.getByRole("link", { name });
      await expect(link).toHaveAttribute("href", `https://${name}.com`);
      expect(
        await link
          .getByRole("img")
          .evaluate((el: HTMLImageElement) => el.naturalWidth)
      ).toBeGreaterThan(0);
    }
  });

  test("counts down to next year", async ({ page }) => {
    // 1 day, 1 hour, 1 minute and 30 seconds before 2027
    await open(page, "2026-12-30T22:58:30-03:00");
    await expect(current(page)).toHaveText(["1", "01", "01", "30"]);
  });

  test("ticks every second and flips the cards that change", async ({
    page,
  }) => {
    await open(page, "2026-12-30T22:58:30-03:00");
    await expect(current(page)).toHaveText(["1", "01", "01", "30"]);

    await advance(page, 1000);
    await expect(current(page)).toHaveText(["1", "01", "01", "29"]);
    // The seconds card flips from 30 to 29
    await expect(previous(page).nth(3)).toHaveText("30");
    await expect(card(page, 3)).toHaveClass(/animate/);

    await advance(page, 30_000);
    await expect(current(page)).toHaveText(["1", "01", "00", "59"]);
    await expect(previous(page).nth(2)).toHaveText("01");
  });

  test("moves on to the following year at midnight", async ({ page }) => {
    await open(page, "2026-12-31T23:59:58-03:00");
    await expect(current(page)).toHaveText(["0", "00", "00", "02"]);

    // 00:00:01 on January 1st 2027, counting down to 2028
    await advance(page, 3000);
    await expect(current(page)).toHaveText(["364", "23", "59", "59"]);
  });
});
