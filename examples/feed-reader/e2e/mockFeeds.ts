// Feeds for the tests: the app's feed endpoint (api/feed) is answered here,
// no network is used. Every sample feed gets a few generated items; a test
// can replace any feed by its own XML or error.

import type { Page, Route } from "@playwright/test";
import { readFileSync } from "node:fs";

const sample = JSON.parse(
  readFileSync(new URL("../src/data/sample-feeds.json", import.meta.url), "utf8"),
) as {
  categories: { name: string; feeds: { title: string; feedUrl: string; siteUrl: string; format: string }[] }[];
};

export const SAMPLE_FEEDS = sample.categories.flatMap((category) =>
  category.feeds.map((feed) => ({ ...feed, category: category.name })),
);

const HOUR = 3600_000;

const escape = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export type MockItem = {
  title: string;
  link: string;
  guid?: string;
  date?: Date;
  description?: string;
  content?: string;
  author?: string;
};

export const rss = ({
  title,
  link,
  description = "",
  items,
}: {
  title: string;
  link: string;
  description?: string;
  items: MockItem[];
}) => `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:dc="http://purl.org/dc/elements/1.1/">
<channel>
<title>${escape(title)}</title>
<link>${link}</link>
<description>${escape(description)}</description>
${items
  .map(
    (item) => `<item>
<title>${escape(item.title)}</title>
<link>${item.link}</link>
<guid>${item.guid ?? item.link}</guid>
${item.date ? `<pubDate>${item.date.toUTCString()}</pubDate>` : ""}
${item.author ? `<dc:creator>${escape(item.author)}</dc:creator>` : ""}
${item.description ? `<description><![CDATA[${item.description}]]></description>` : ""}
${item.content ? `<content:encoded><![CDATA[${item.content}]]></content:encoded>` : ""}
</item>`,
  )
  .join("\n")}
</channel>
</rss>`;

export const atom = ({
  title,
  link,
  items,
}: {
  title: string;
  link: string;
  items: MockItem[];
}) => `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
<title>${escape(title)}</title>
<link href="${link}" rel="alternate"/>
<id>${link}</id>
${items
  .map(
    (item) => `<entry>
<title type="html">${escape(item.title)}</title>
<link href="${item.link}" rel="alternate"/>
<id>${item.guid ?? item.link}</id>
${item.date ? `<published>${item.date.toISOString()}</published>` : ""}
${item.author ? `<author><name>${escape(item.author)}</name></author>` : ""}
${item.description ? `<summary type="html">${escape(item.description)}</summary>` : ""}
${item.content ? `<content type="html">${escape(item.content)}</content>` : ""}
</entry>`,
  )
  .join("\n")}
</feed>`;

const TOPICS = [
  "container queries",
  "the view transitions API",
  "accessible color palettes",
  "edge caching",
  "server components",
  "design tokens",
  "type-safe APIs",
  "CSS anchor positioning",
  "local-first apps",
  "observability",
];

// A few items per sample feed, the newest a few hours old
export const sampleItems = (feedIndex: number, siteUrl: string, now = Date.now()): MockItem[] =>
  [0, 1, 2].map((n) => {
    const topic = TOPICS[(feedIndex + n * 3) % TOPICS.length];
    const date = new Date(now - (feedIndex + 1) * HOUR - n * 26 * HOUR);
    const link = new URL(`posts/${feedIndex}-${n}`, siteUrl).href;
    return {
      title: `Notes on ${topic} #${feedIndex}.${n}`,
      link,
      date,
      author: n == 1 ? "Ada Lovelace" : undefined,
      description: `<p>What we learned about ${topic}, with examples.</p>`,
      content:
        n == 0
          ? `<p>A long read about ${topic}.</p><h2>Why it matters</h2><p>${"Plenty of details. ".repeat(30)}</p><pre><code>const answer = 42;</code></pre><script>window.hacked = true</script><div class="share-buttons"><a href="https://twitter.com/share">Share</a></div><img src="https://tracker.example/pixel.gif" width="1" height="1">`
          : undefined,
    };
  });

export const sampleFeedXml = (url: string, now = Date.now()) => {
  const index = SAMPLE_FEEDS.findIndex((feed) => feed.feedUrl == url);
  if (index < 0) return;
  const feed = SAMPLE_FEEDS[index];
  const items = sampleItems(index, feed.siteUrl, now);
  return feed.format == "atom"
    ? atom({ title: feed.title, link: feed.siteUrl, items })
    : rss({ title: feed.title, link: feed.siteUrl, description: `${feed.title} blog`, items });
};

export type MockAnswer =
  | string
  | { status: number }
  | { kind: "timeout" | "network" }
  | { url: string; body: string; permanentRedirect?: boolean };

const envelope = (feedUrl: string, answer: MockAnswer | undefined) => {
  if (answer === undefined) {
    return { ok: false, error: { kind: "http", status: 404, message: "The server answered 404 Not Found" } };
  }
  if (typeof answer == "string") {
    return { ok: true, status: 200, url: feedUrl, permanentRedirect: false, notModified: false, body: answer };
  }
  if ("status" in answer) {
    return { ok: false, error: { kind: "http", status: answer.status, message: `The server answered ${answer.status}` } };
  }
  if ("kind" in answer) {
    return { ok: false, error: { kind: answer.kind, message: answer.kind == "timeout" ? "No answer after 10 seconds" : "The server could not be reached" } };
  }
  return { ok: true, status: 200, url: answer.url, permanentRedirect: !!answer.permanentRedirect, notModified: false, body: answer.body };
};

export type MockOptions = {
  // Feed url -> answer; replaces the sample feeds
  feeds?: Record<string, MockAnswer | (() => MockAnswer)>;
  now?: number;
};

// Answer the app's feed endpoint. Returns the list of requested feed urls.
export const mockFeeds = async (page: Page, { feeds = {}, now = Date.now() }: MockOptions = {}) => {
  const requested: string[] = [];
  await page.route(/\/api\/feed\?/, async (route: Route) => {
    const feedUrl = new URL(route.request().url()).searchParams.get("url") ?? "";
    requested.push(feedUrl);
    const custom = feeds[feedUrl];
    const answer = typeof custom == "function" ? custom() : custom ?? sampleFeedXml(feedUrl, now);
    await route.fulfill({ json: envelope(feedUrl, answer) });
  });
  // Images and links of the feeds: no network
  await page.route(/^https?:\/\/(?!localhost)/, (route) =>
    route.fulfill({
      contentType: "image/svg+xml",
      body: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="9"/>',
    }),
  );
  return requested;
};

// Start with the given state instead of the sample feeds
export const seedStorage = async (page: Page, state: object) => {
  await page.addInitScript((value) => {
    if (!sessionStorage.getItem("seeded")) {
      localStorage.setItem("frontpage:v1", JSON.stringify(value));
      sessionStorage.setItem("seeded", "1");
    }
  }, state);
};

export const emptyState = {
  feeds: [],
  categories: [],
  items: {},
  read: [],
  saved: [],
  prefs: { layout: "list", unreadOnly: false, autoRefresh: 30, savedSort: "saved", recentSearches: [] },
};
