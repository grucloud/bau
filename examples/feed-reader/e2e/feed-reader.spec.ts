import { readFileSync } from "node:fs";
import type { Page } from "@playwright/test";
import { test, expect } from "./fixtures";
import {
  SAMPLE_FEEDS,
  emptyState,
  mockFeeds,
  rss,
  sampleFeedXml,
  seedStorage,
  type MockOptions,
} from "./mockFeeds";

const TOTAL = SAMPLE_FEEDS.length * 3;
const CSS_TRICKS = "https://css-tricks.com/feed/";

const open = async (
  page: Page,
  { path = "./all", state, ...options }: MockOptions & { path?: string; state?: object } = {},
) => {
  if (state) await seedStorage(page, state);
  const requested = await mockFeeds(page, options);
  await page.goto(path);
  return requested;
};

const main = (page: Page) => page.getByRole("main");
const sidebar = (page: Page) => page.getByRole("complementary", { name: "Navigation" });
const navLink = (page: Page, name: string | RegExp) => sidebar(page).getByRole("link", { name });
const navCount = (page: Page, name: string | RegExp) => navLink(page, name).locator(".count");
const items = (page: Page) => main(page).locator(".item");
// The text of the titles, without the hidden ", unread"
const itemTitles = (page: Page) => main(page).locator(".item .title .text");
const itemLinks = (page: Page) => main(page).locator(".item .title a");
const heading = (page: Page) => main(page).getByRole("heading", { level: 1 });
const status = (page: Page) => page.locator('[role="status"][aria-live="polite"]');

// All the sample feeds are fetched and shown
const loaded = async (page: Page) => {
  await expect(navCount(page, /^All items/)).toHaveText(String(TOTAL));
  await expect(items(page)).toHaveCount(TOTAL > 40 ? 40 : TOTAL);
};

const screenshot = (page: Page, name: string) =>
  page.screenshot({ path: test.info().outputPath(`${name}.png`), fullPage: true });

test.describe("Landing page", () => {
  test("presents the product and opens the app", async ({ page }) => {
    const requested = await open(page, { path: "./" });
    await expect(page).toHaveTitle("Your front page for tech content · Frontpage");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Your personalized front page for tech content");
    await expect(page.getByRole("heading", { level: 3 })).toHaveCount(4);
    // No feed is fetched on the landing page
    expect(requested).toEqual([]);
    await screenshot(page, "landing");
    await page.getByRole("link", { name: "Open your front page" }).click();
    await expect(page).toHaveURL(/\/all$/);
    await loaded(page);
  });
});

test.describe("Reading", () => {
  test("starts with the 19 curated feeds, newest first", async ({ page }) => {
    // Noon, so the newest item, 1 hour old, is from today whatever the time of the run
    const now = new Date().setHours(12, 0, 0, 0);
    await page.clock.setFixedTime(now);
    const requested = await open(page, { now });
    await loaded(page);
    expect(new Set(requested)).toEqual(new Set(SAMPLE_FEEDS.map((feed) => feed.feedUrl)));
    await expect(heading(page)).toContainText("All items");
    await expect(heading(page).locator(".count")).toHaveText(`${TOTAL} unread`);
    for (const category of ["Frontend", "Design", "Backend & DevOps", "General Tech", "AI & ML"]) {
      const feeds = SAMPLE_FEEDS.filter((feed) => feed.category == category).length;
      await expect(navCount(page, new RegExp(`^${category.replace(/&/g, "&")}`))).toHaveText(String(feeds * 3));
    }
    await expect(navLink(page, /^All items/)).toHaveAttribute("aria-current", "page");
    // Newest first: the first items of the sample feeds, one hour apart
    await expect(itemTitles(page).first()).toHaveText("Notes on container queries #0.0");
    await expect(itemTitles(page).nth(1)).toHaveText("Notes on the view transitions API #1.0");
    await expect(main(page).getByRole("heading", { level: 2 }).first()).toHaveText("Today");
    // Source, date and category of an item
    const first = items(page).first();
    await expect(first.locator(".source")).toHaveText("CSS-Tricks");
    await expect(first.locator("time")).toHaveText("1 hr. ago");
    await expect(first.locator(".tag")).toHaveText("Frontend");
    await screenshot(page, "all-items");
  });

  test("shows more items on demand", async ({ page }) => {
    await open(page);
    await loaded(page);
    await page.getByRole("button", { name: `Show more (${TOTAL - 40} left)` }).click();
    await expect(items(page)).toHaveCount(TOTAL);
    await expect(itemLinks(page).nth(40)).toBeFocused();
  });

  test("filters by category and by feed", async ({ page }) => {
    await open(page);
    await loaded(page);
    await navLink(page, /^Design/).click();
    await expect(page).toHaveURL(/\/category\/Design$/);
    await expect(heading(page)).toContainText("Design");
    await expect(heading(page)).toBeFocused();
    await expect(page).toHaveTitle("Design · Frontpage");
    await expect(items(page)).toHaveCount(15);
    await expect(items(page).locator(".tag")).toHaveCount(0);
    await expect(navLink(page, /^Design/)).toHaveAttribute("aria-current", "page");

    await navLink(page, /^Hacker News Best/).click();
    await expect(heading(page)).toContainText("Hacker News Best");
    await expect(items(page)).toHaveCount(3);
    await expect(main(page).locator(".feed-intro")).toContainText("Updated just now");
  });

  test("clean urls: deep links, back and forward", async ({ page }) => {
    await open(page, { path: "./category/Backend%20%26%20DevOps" });
    await expect(heading(page)).toContainText("Backend & DevOps");
    await itemLinks(page).first().click();
    await expect(page).toHaveURL(/\/feed-reader\/item\/[^/]+$/);
    const title = await heading(page).textContent();
    // The reader view survives a reload
    await page.reload();
    await expect(heading(page)).toHaveText(title!);
    await page.goBack();
    await expect(heading(page)).toContainText("Backend & DevOps");
    await page.goForward();
    await expect(heading(page)).toHaveText(title!);
    // The base url without its trailing slash is the landing page. The vite
    // dev server answers 404 for it: check the router client-side
    await page.evaluate(() => {
      history.pushState({}, "", "/bau/frontendmentor/feed-reader");
      dispatchEvent(new PopStateEvent("popstate"));
    });
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Your personalized front page for tech content");
    await page.goto("./no/such/page");
    await expect(heading(page)).toHaveText("Not found");
  });

  test("opens an item in the reader view, cleaned", async ({ page }) => {
    await open(page);
    await loaded(page);
    await itemLinks(page).first().click();
    await expect(page).toHaveURL(/\/item\//);
    const reader = main(page).locator("article");
    await expect(heading(page)).toHaveText("Notes on container queries #0.0");
    await expect(reader.locator(".source")).toHaveText("CCSS-Tricks");
    await expect(reader.locator(".prose h2")).toHaveText("Why it matters");
    await expect(reader.locator(".prose pre code")).toHaveText("const answer = 42;");
    // No script, share button or tracking pixel
    expect(await page.evaluate(() => (window as any).hacked)).toBeUndefined();
    await expect(reader.locator(".prose")).not.toContainText("Share");
    await expect(reader.locator(".prose img")).toHaveCount(0);
    await expect(reader.getByRole("link", { name: /Open original/ })).toHaveAttribute(
      "href",
      "https://css-tricks.com/posts/0-0",
    );
    // Opened: read
    await expect(navCount(page, /^All items/)).toHaveText(String(TOTAL - 1));
    await expect(reader.getByRole("button", { name: "Mark as unread" })).toHaveAttribute("aria-pressed", "true");
    await screenshot(page, "reader");

    // Next and previous within the list
    await reader.getByRole("link", { name: "Next" }).click();
    await expect(heading(page)).toHaveText("Notes on the view transitions API #1.0");
    await main(page).getByRole("link", { name: "Previous" }).click();
    await expect(heading(page)).toHaveText("Notes on container queries #0.0");
    await main(page).getByRole("link", { name: "Back to All items" }).click();
    await expect(page).toHaveURL(/\/all$/);
    await expect(items(page).first()).toHaveClass(/\bread\b/);
  });

  test("an excerpt-only item links to the article", async ({ page }) => {
    await open(page);
    await loaded(page);
    await itemTitles(page).filter({ hasText: "Notes on edge caching #0.1" }).click();
    await expect(main(page).locator(".excerpt-only")).toContainText("What we learned about edge caching");
    await expect(main(page).locator(".excerpt-only")).toContainText("CSS-Tricks only publishes an excerpt");
    await expect(main(page).getByRole("link", { name: /Read on CSS-Tricks/ })).toHaveAttribute(
      "href",
      "https://css-tricks.com/posts/0-1",
    );
    await expect(main(page).locator(".byline")).toContainText("Ada Lovelace");
  });

  test("read and unread marks, kept after a reload", async ({ page }) => {
    await open(page);
    await loaded(page);
    const first = items(page).first();
    await first.hover();
    await first.getByRole("button", { name: /^Mark .* as read$/ }).click();
    await expect(first).toHaveClass(/\bread\b/);
    await expect(first.getByRole("link", { name: /unread$/ })).toHaveCount(0);
    await expect(navCount(page, /^All items/)).toHaveText(String(TOTAL - 1));
    await expect(navCount(page, /^CSS-Tricks/)).toHaveText("2");
    await expect(navCount(page, /^Frontend/)).toHaveText("17");

    await page.reload();
    await expect(navCount(page, /^All items/)).toHaveText(String(TOTAL - 1));
    await expect(items(page).first()).toHaveClass(/\bread\b/);
    await items(page).first().getByRole("button", { name: /^Mark .* as read$/ }).click();
    await expect(navCount(page, /^All items/)).toHaveText(String(TOTAL));
  });

  test("marks everything as read, with undo", async ({ page }) => {
    await open(page);
    await loaded(page);
    await navLink(page, /^Frontend/).click();
    await page.getByRole("button", { name: "Mark all as read" }).click();
    await expect(navCount(page, /^Frontend/)).toHaveText("0");
    await expect(navCount(page, /^All items/)).toHaveText(String(TOTAL - 18));
    await expect(status(page)).toHaveText("Marked 18 items as read");
    await page.locator(".toast").getByRole("button", { name: "Undo" }).click();
    await expect(navCount(page, /^Frontend/)).toHaveText("18");

    await navLink(page, /^All items/).click();
    await page.getByRole("button", { name: "Mark all as read" }).click();
    await expect(navCount(page, /^All items/)).toHaveText("0");
    await expect(heading(page).locator(".count")).toHaveText("0 unread");
  });

  test("unread only", async ({ page }) => {
    await open(page);
    await loaded(page);
    await navLink(page, /^Hacker News Best/).click();
    await items(page).first().getByRole("button", { name: /^Mark .* as read$/ }).click();
    const toggle = page.getByRole("button", { name: "Unread only" });
    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-pressed", "true");
    await expect(items(page)).toHaveCount(2);
    await page.getByRole("button", { name: "Mark all as read" }).click();
    // Marked items stay until the list is shown again
    await expect(items(page)).toHaveCount(2);
    await navLink(page, /^Hacker News Best/).click();
    await page.reload();
    await expect(main(page).getByRole("heading", { name: "All caught up" })).toBeVisible();
    await toggle.click();
    await expect(items(page)).toHaveCount(3);
  });

  test("three layouts, the choice is kept", async ({ page }) => {
    await open(page);
    await loaded(page);
    const layout = (name: string) => main(page).getByRole("group", { name: "Layout" }).getByRole("button", { name });
    await expect(layout("List")).toHaveAttribute("aria-pressed", "true");
    await layout("Compact").click();
    await expect(main(page).locator("section.compact")).toBeVisible();
    await expect(main(page).locator(".excerpt")).toHaveCount(0);
    await screenshot(page, "layout-compact");
    await layout("Cards").click();
    await expect(main(page).locator("section.cards")).toBeVisible();
    await expect(layout("Cards")).toHaveAttribute("aria-pressed", "true");
    await screenshot(page, "layout-cards");
    await page.reload();
    await expect(main(page).locator("section.cards")).toBeVisible();
  });

  test("new items are announced, not inserted", async ({ page }) => {
    let extra = false;
    await open(page, {
      feeds: {
        [CSS_TRICKS]: () =>
          extra
            ? rss({
                title: "CSS-Tricks",
                link: "https://css-tricks.com/",
                items: [
                  { title: "Brand new post", link: "https://css-tricks.com/new", date: new Date() },
                  ...[0, 1, 2].map((n) => ({
                    title: ["Notes on container queries #0.0", "Notes on edge caching #0.1", "Notes on CSS anchor positioning #0.2"][n],
                    link: `https://css-tricks.com/posts/0-${n}`,
                  })),
                ],
              })
            : sampleFeedXml(CSS_TRICKS)!,
      },
    });
    await loaded(page);
    extra = true;
    await page.getByRole("button", { name: "Refresh all feeds" }).click();
    const banner = page.getByRole("button", { name: "1 new item — show" });
    await expect(banner).toBeVisible();
    await expect(itemTitles(page).first()).toHaveText("Notes on container queries #0.0");
    await expect(status(page)).toHaveText("Refresh complete: 1 new item");
    await banner.click();
    await expect(itemTitles(page).first()).toHaveText("Brand new post");
    await expect(banner).toBeHidden();
  });
});

test.describe("Saved items", () => {
  test("save, list, sort, search and remove", async ({ page }) => {
    await open(page);
    await loaded(page);
    const save = (title: string) =>
      main(page).locator(".item", { hasText: title }).getByRole("button", { name: `Save “${title}”` });
    await save("Notes on edge caching #3.0").click();
    await save("Notes on container queries #0.0").click();
    await expect(save("Notes on container queries #0.0")).toHaveAttribute("aria-pressed", "true");
    await expect(navCount(page, /^Saved/)).toHaveText("2");

    await navLink(page, /^Saved/).click();
    await expect(itemTitles(page)).toHaveText(["Notes on container queries #0.0", "Notes on edge caching #3.0"]);
    await page.getByLabel("Sort by").selectOption("published");
    await expect(itemTitles(page)).toHaveText(["Notes on container queries #0.0", "Notes on edge caching #3.0"]);
    await page.getByLabel("Sort by").selectOption("saved");
    await page.getByLabel("Search saved").fill("edge");
    await expect(itemTitles(page)).toHaveText(["Notes on edge caching #3.0"]);
    await page.getByLabel("Search saved").fill("nothing like this");
    await expect(main(page).getByRole("heading", { name: "No saved item matches" })).toBeVisible();
    await page.getByLabel("Search saved").fill("");

    // Kept after a reload
    await page.reload();
    await expect(itemTitles(page)).toHaveCount(2);
    await save("Notes on edge caching #3.0").click();
    await expect(navCount(page, /^Saved/)).toHaveText("1");
  });
});

test.describe("Search", () => {
  test("finds items as you type, with highlighted terms", async ({ page }) => {
    await open(page);
    await loaded(page);
    await page.keyboard.press("/");
    const box = page.getByRole("searchbox", { name: "Search articles" });
    await expect(box).toBeFocused();
    await box.pressSequentially("anchor");
    await expect(page).toHaveURL(/\/search\/anchor$/);
    await expect(heading(page)).toContainText("Results for “anchor”");
    await expect(box).toBeFocused();
    const count = await items(page).count();
    expect(count).toBeGreaterThan(0);
    await expect(items(page).first().locator(".title mark")).toHaveText("anchor");
    await screenshot(page, "search");

    // Filter by category
    await page.getByLabel("In", { exact: true }).selectOption("category:Design");
    for (const tag of await items(page).locator(".tag").allTextContents()) expect(tag).toBe("Design");

    await box.fill("no such words here");
    await expect(main(page).getByRole("heading", { name: "No results" })).toBeVisible();
    await expect(main(page)).toContainText("Check the spelling");
  });

  test("remembers the recent searches", async ({ page }) => {
    await open(page);
    await loaded(page);
    const box = page.getByRole("searchbox", { name: "Search articles" });
    await box.fill("caching");
    await box.press("Enter");
    await expect(heading(page)).toContainText("Results for “caching”");
    await box.fill("");
    await box.press("Enter");
    await expect(heading(page)).toHaveText(/^Search/);
    await expect(main(page).locator(".recent").getByRole("link", { name: "caching", exact: true })).toBeVisible();
  });
});

test.describe("Managing feeds", () => {
  const NEW_FEED = "https://new.example/feed.xml";
  const newFeedXml = rss({
    title: "New &amp; Noteworthy",
    link: "https://new.example/",
    description: "A new blog",
    items: [
      { title: "Hello world", link: "https://new.example/hello", date: new Date() },
      { title: "Second post", link: "https://new.example/second", date: new Date(Date.now() - 3600_000) },
    ],
  });

  test("adds a feed after checking it", async ({ page }) => {
    await open(page, { path: "./feeds", feeds: { [NEW_FEED]: newFeedXml } });
    await expect(heading(page)).toHaveText("Feeds");
    const url = page.getByLabel("Feed or site address");
    const add = page.getByRole("button", { name: "Add feed" });

    await url.fill("not a url");
    await add.click();
    await expect(url).toHaveAttribute("aria-invalid", "true");
    await expect(page.locator("#feed-url-message")).toHaveText(
      "Enter the address of a feed, like https://example.com/feed.xml",
    );
    await expect(url).toBeFocused();

    await url.fill(CSS_TRICKS);
    await add.click();
    await expect(page.locator("#feed-url-message")).toHaveText("You already follow this feed");

    await url.fill(NEW_FEED);
    await page.getByLabel("Category", { exact: true }).selectOption("General Tech");
    await add.click();
    await expect(page.locator(".added")).toContainText("New & Noteworthy");
    await expect(page.locator(".added")).toContainText("A new blog");
    await expect(url).toHaveValue("");
    await expect(navLink(page, /^New & Noteworthy/)).toBeVisible();
    await expect(navCount(page, /^New & Noteworthy/)).toHaveText("2");
    await expect(navCount(page, /^General Tech/)).toHaveText("8");
    await page.locator(".added").getByRole("link", { name: "Read 2 items" }).click();
    await expect(itemTitles(page)).toHaveText(["Hello world", "Second post"]);
  });

  test("explains why a feed can't be added", async ({ page }) => {
    await open(page, {
      path: "./feeds",
      feeds: {
        "https://gone.example/feed": { status: 404 },
        "https://page.example/": "<!DOCTYPE html><html><head><title>A site</title></head><body>Hi</body></html>",
        "https://slow.example/feed": { kind: "timeout" },
      },
    });
    const url = page.getByLabel("Feed or site address");
    const message = page.locator("#feed-url-message");
    await url.fill("https://gone.example/feed");
    await url.press("Enter");
    await expect(message).toContainText("Feed not found (404): it may have moved or been removed");
    await url.fill("https://page.example/");
    await url.press("Enter");
    await expect(message).toContainText("This is a web page, not a feed");
    await url.fill("https://slow.example/feed");
    await url.press("Enter");
    await expect(message).toContainText("The feed took too long to answer");
    await expect(status(page)).toContainText("Could not add the feed");
  });

  test("finds the feed of a site address", async ({ page }) => {
    await open(page, {
      path: "./feeds",
      feeds: {
        "https://new.example/": '<html><head><link rel="alternate" type="application/rss+xml" href="/feed.xml"></head></html>',
        [NEW_FEED]: newFeedXml,
      },
    });
    await page.getByLabel("Feed or site address").fill("new.example");
    await page.getByRole("button", { name: "Add feed" }).click();
    await expect(page.locator(".added")).toContainText("New & Noteworthy");
    await expect(page.locator(`[data-feed] .url`, { hasText: NEW_FEED })).toBeVisible();
  });

  test("edits and removes a feed", async ({ page }) => {
    await open(page, { path: "./feeds" });
    await expect(navCount(page, /^CSS-Tricks/)).toHaveText("3");
    const row = page.locator(".feed-row", { hasText: "css-tricks.com/feed" });
    await row.getByRole("button", { name: "Edit CSS-Tricks" }).click();
    await expect(row.getByLabel("Title")).toBeFocused();
    await row.getByLabel("Title").fill("CSS Tricks (renamed)");
    await row.getByLabel("Category").selectOption("Design");
    await row.getByRole("button", { name: "Save" }).click();
    await expect(navLink(page, /^CSS Tricks \(renamed\)/)).toBeVisible();
    await expect(navCount(page, /^Design/)).toHaveText("18");

    const moved = page.locator(".feed-row", { hasText: "css-tricks.com/feed" });
    await moved.getByRole("button", { name: "Remove CSS Tricks (renamed)" }).click();
    await expect(moved).toContainText("Remove “CSS Tricks (renamed)” and its items?");
    await moved.getByRole("button", { name: "Cancel" }).click();
    await moved.getByRole("button", { name: "Remove CSS Tricks (renamed)" }).click();
    await moved.getByRole("button", { name: "Remove", exact: true }).click();
    await expect(navLink(page, /^CSS Tricks/)).toHaveCount(0);
    await expect(navCount(page, /^All items/)).toHaveText(String(TOTAL - 3));
    await expect(status(page)).toHaveText("Removed CSS Tricks (renamed)");
  });

  test("a feed being fetched for the first time shows a skeleton", async ({ page }) => {
    await mockFeeds(page);
    // CSS-Tricks answers when released; the other feeds at once
    let release = () => {};
    const held = new Promise<void>((resolve) => (release = resolve));
    await page.route(/\/api\/feed\?url=https%3A%2F%2Fcss-tricks/, async (route) => {
      await held;
      await route.fallback();
    });
    await page.goto("./all");
    await expect(navCount(page, /^All items/)).toHaveText(String(TOTAL - 3));

    await navLink(page, /^CSS-Tricks/).click();
    await expect(main(page).locator(".skeleton").first()).toBeVisible();
    await expect(main(page).getByText("No items yet")).toHaveCount(0);

    release();
    await expect(items(page)).toHaveCount(3);
    await expect(main(page).locator(".skeleton")).toHaveCount(0);
  });

  test("removing a feed being fetched aborts its request", async ({ page }) => {
    await mockFeeds(page);
    // CSS-Tricks doesn't answer until released
    let release = () => {};
    const held = new Promise<void>((resolve) => (release = resolve));
    await page.route(/\/api\/feed\?url=https%3A%2F%2Fcss-tricks/, async (route) => {
      await held;
      await route.fulfill({ json: { ok: false, error: { kind: "network", message: "late" } } }).catch(() => {});
    });
    const aborted = page.waitForEvent("requestfailed", (request) => request.url().includes("css-tricks"));
    await page.goto("./feeds");

    const row = page.locator(".feed-row", { hasText: "css-tricks.com/feed" });
    await row.getByRole("button", { name: "Remove CSS-Tricks" }).click();
    await row.getByRole("button", { name: "Remove", exact: true }).click();
    expect((await aborted).failure()?.errorText).toMatch(/aborted/i);
    release();
    await expect(navLink(page, /^CSS-Tricks/)).toHaveCount(0);
    await expect(status(page)).toHaveText("Removed CSS-Tricks");
  });

  test("feed health: errors, stale feeds, retry", async ({ page }) => {
    let simonUp = false;
    const old = new Date(Date.now() - 60 * 24 * 3600_000);
    await open(page, {
      path: "./feeds",
      feeds: {
        "https://hnrss.org/best": { status: 404 },
        "https://simonwillison.net/atom/everything/": () => (simonUp ? sampleFeedXml("https://simonwillison.net/atom/everything/")! : { status: 503 }),
        "https://alistapart.com/main/feed/": rss({
          title: "A List Apart",
          link: "https://alistapart.com/",
          items: [{ title: "An old article", link: "https://alistapart.com/old", date: old }],
        }),
      },
    });
    const row = (url: string) => page.locator(".feed-row", { hasText: url });
    await expect(row("hnrss.org/best").locator(".status .badge")).toHaveText("Error");
    await expect(row("hnrss.org/best").locator(".status")).toContainText(
      "Feed not found (404): it may have moved or been removed",
    );
    await expect(row("hnrss.org/best").locator(".status")).toContainText("Not retried automatically");
    await expect(row("simonwillison.net").locator(".status")).toContainText("The feed's server had an error (503)");
    await expect(row("simonwillison.net").locator(".status")).toContainText("Next retry in 1 min.");
    await expect(row("alistapart.com").locator(".status")).toContainText("Stale");
    await expect(page.locator(".health-summary .badge")).toHaveText(["16 active", "1 stale", "2 with errors"]);
    await expect(sidebar(page).locator(".sidebar-footer")).toContainText("2 feeds with errors");
    await expect(navLink(page, /^Hacker News Best/).locator(".warn")).toBeVisible();
    await screenshot(page, "feeds");

    // Manual retry
    simonUp = true;
    await row("simonwillison.net").getByRole("button", { name: /^Refresh Simon/ }).click();
    await expect(row("simonwillison.net").locator(".status")).toContainText("Active");
    await expect(status(page)).toHaveText("Simon Willison's Weblog refreshed");
    await expect(page.locator(".health-summary .badge")).toHaveText(["17 active", "1 stale", "1 with errors"]);
  });

  test("retries a temporary error with backoff", async ({ page }) => {
    await page.clock.install();
    let up = false;
    await open(page, {
      feeds: { "https://hnrss.org/best": () => (up ? sampleFeedXml("https://hnrss.org/best")! : { kind: "network" }) },
    });
    await expect(navLink(page, /^Hacker News Best/).locator(".warn")).toBeVisible();
    up = true;
    // First retry after one minute, checked every 30 seconds
    await page.clock.runFor(95_000);
    await expect(navLink(page, /^Hacker News Best/).locator(".warn")).toHaveCount(0);
    await expect(navCount(page, /^Hacker News Best/)).toHaveText("3");
  });

  test("a permanent redirect updates the feed address", async ({ page }) => {
    await open(page, {
      path: "./feeds",
      feeds: {
        [CSS_TRICKS]: { url: "https://css-tricks.com/new-feed/", body: sampleFeedXml(CSS_TRICKS)!, permanentRedirect: true },
      },
    });
    await expect(page.locator(".feed-row .url", { hasText: "https://css-tricks.com/new-feed/" })).toBeVisible();
  });

  test("organizes categories", async ({ page }) => {
    await open(page, { path: "./feeds" });
    const categories = page.locator(".categories .name");
    await page.getByLabel("New category").fill("Newsletters");
    await page.getByRole("button", { name: "Add category" }).click();
    await expect(categories.last()).toContainText("Newsletters");
    await expect(navLink(page, /^Newsletters/)).toBeVisible();

    await page.getByRole("button", { name: "Move Newsletters up" }).click();
    await expect(categories.nth(4)).toContainText("Newsletters");
    await expect(page.getByRole("button", { name: "Move Newsletters up" })).toBeFocused();
    await expect(sidebar(page).locator(".nav-link.category").nth(4)).toContainText("Newsletters");

    await page.getByRole("button", { name: "Rename Design" }).click();
    await page.getByLabel("New name for Design").fill("UX");
    await page.getByRole("button", { name: "Rename", exact: true }).click();
    await expect(navLink(page, /^UX \d/)).toBeVisible();
    await expect(page.locator(".feeds-group h3", { hasText: "UX" })).toBeVisible();

    await page.getByRole("button", { name: "Delete UX" }).click();
    await expect(page.locator(".categories")).toContainText("Delete “UX”? Its 5 feeds will be uncategorized.");
    await page.getByRole("button", { name: "Delete", exact: true }).click();
    await expect(navLink(page, /^UX \d/)).toHaveCount(0);
    await expect(navCount(page, /^Uncategorized/)).toHaveText("15");
  });
});

test.describe("OPML", () => {
  test("imports the sample file into an empty reader", async ({ page }) => {
    await open(page, {
      state: emptyState,
      path: "./all",
      feeds: { "https://example.com/this-feed-does-not-exist.xml": { status: 404 } },
    });
    await expect(main(page).getByRole("heading", { name: "No feeds yet" })).toBeVisible();
    await main(page).getByRole("link", { name: "Add feeds" }).click();

    await page.getByLabel("Import an OPML file").setInputFiles({
      name: "sample-feeds.opml",
      mimeType: "text/xml",
      buffer: readFileSync(new URL("../challenge/data/sample-feeds.opml", import.meta.url)),
    });
    await expect(page.locator(".import-preview .import-summary")).toHaveText(
      "25 feeds in the file: 20 new, 0 already subscribed, 5 duplicated, 0 invalid.",
    );
    await expect(page.locator(".import-preview tr", { hasText: "Smashing (nested)" })).toContainText(
      "Nested Category / SubcategoryDuplicate in file",
    );
    await page.getByRole("button", { name: "Import 20 feeds" }).click();
    await expect(page.locator(".import-summary[role=status]")).toContainText(
      "Import done: 19 feeds added, 5 duplicates skipped, 1 invalid feed.",
    );
    await expect(page.locator(".result-list")).toContainText(
      "Defunct Tech Blog: Feed not found (404): it may have moved or been removed",
    );
    await expect(navCount(page, /^All items/)).toHaveText(String(TOTAL));
    await expect(navCount(page, /^Backend & DevOps/)).toHaveText("12");
  });

  test("exports the subscriptions", async ({ page }) => {
    await open(page, { path: "./feeds" });
    await expect(page.locator(".feed-row")).toHaveCount(19);
    const download = page.waitForEvent("download");
    await page.getByRole("button", { name: "Export OPML" }).click();
    const file = await download;
    expect(file.suggestedFilename()).toBe("frontpage-subscriptions.opml");
    const text = readFileSync(await file.path(), "utf8");
    expect(text).toContain('<outline text="Backend &amp; DevOps" title="Backend &amp; DevOps">');
    expect(text.match(/xmlUrl=/g)).toHaveLength(19);
  });
});

test.describe("Onboarding", () => {
  test("starter packs fill an empty reader", async ({ page }) => {
    await open(page, { state: emptyState, path: "./feeds" });
    await expect(page.locator(".pack")).toHaveCount(5);
    await page.locator(".pack", { hasText: "AI & ML" }).getByRole("button", { name: "Add 2 feeds" }).click();
    await expect(page.locator(".pack", { hasText: "AI & ML" })).toContainText("Added");
    await expect(navCount(page, /^AI & ML/)).toHaveText("6");
    await navLink(page, /^All items/).click();
    await expect(items(page)).toHaveCount(6);
  });
});

test.describe("Digest", () => {
  test("shows what's new, by category", async ({ page }) => {
    // First visit: the last 24 hours; the newest item of each feed
    await open(page, { path: "./digest" });
    await expect(heading(page)).toHaveText("Digest");
    await expect(main(page).locator(".digest-header p")).toHaveText("19 unread items published in the last 24 hours.");
    await expect(main(page).locator(".digest-category")).toHaveCount(5);
    await expect(main(page).locator(".digest-category").first().locator(".item")).toHaveCount(3);
    await expect(main(page).getByRole("link", { name: "See all in Frontend" })).toBeVisible();
    await screenshot(page, "digest");
  });
});

test.describe("Keyboard", () => {
  test("j, k, m, s, o and g shortcuts", async ({ page }) => {
    await open(page);
    await loaded(page);
    await page.locator("body").click({ position: { x: 1, y: 1 } });
    await page.keyboard.press("j");
    await expect(itemLinks(page).first()).toBeFocused();
    await page.keyboard.press("j");
    await expect(itemLinks(page).nth(1)).toBeFocused();
    await page.keyboard.press("k");
    await expect(itemLinks(page).first()).toBeFocused();

    await page.keyboard.press("m");
    await expect(items(page).first()).toHaveClass(/\bread\b/);
    await expect(status(page)).toHaveText("Marked as read");
    await page.keyboard.press("s");
    await expect(navCount(page, /^Saved/)).toHaveText("1");

    await page.keyboard.press("o");
    await expect(heading(page)).toHaveText("Notes on container queries #0.0");
    await page.keyboard.press("j");
    await expect(heading(page)).toHaveText("Notes on the view transitions API #1.0");

    await page.keyboard.press("g");
    await page.keyboard.press("s");
    await expect(page).toHaveURL(/\/saved$/);
    await page.keyboard.press("g");
    await page.keyboard.press("f");
    await expect(page).toHaveURL(/\/feeds$/);
    await page.keyboard.press("g");
    await page.keyboard.press("h");
    await expect(page).toHaveURL(/\/all$/);
  });

  test("? shows the shortcuts", async ({ page }) => {
    await open(page);
    await loaded(page);
    await page.keyboard.press("?");
    const dialog = page.getByRole("dialog", { name: "Keyboard shortcuts" });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("row")).toHaveCount(11);
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
  });

  test("skip link", async ({ page }) => {
    await open(page);
    await loaded(page);
    await page.keyboard.press("Tab");
    const skip = page.getByRole("link", { name: "Skip to content" });
    await expect(skip).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(main(page)).toBeFocused();
  });
});

test.describe("Mobile", () => {
  test.use({ viewport: { width: 375, height: 812 } });

  test("the navigation is a drawer", async ({ page }) => {
    await open(page);
    await expect(heading(page).locator(".count")).toHaveText(`${TOTAL} unread`);
    await expect(sidebar(page)).toBeHidden();
    await screenshot(page, "mobile");
    const menu = page.getByRole("button", { name: "Menu", exact: true });
    await menu.click();
    await expect(menu).toHaveAttribute("aria-expanded", "true");
    await expect(sidebar(page)).toBeVisible();
    await screenshot(page, "mobile-menu");
    await navLink(page, /^Design/).click();
    await expect(heading(page)).toContainText("Design");
    await expect(sidebar(page)).toBeHidden();
    await menu.click();
    await page.keyboard.press("Escape");
    await expect(sidebar(page)).toBeHidden();
    await expect(menu).toBeFocused();
  });

  test("no horizontal scrolling", async ({ page }) => {
    for (const path of ["./", "./all", "./feeds", "./digest"]) {
      await open(page, { path });
      await page.waitForTimeout(200);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow, path).toBeLessThanOrEqual(0);
    }
  });
});
