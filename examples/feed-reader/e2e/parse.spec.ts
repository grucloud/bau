// Feed parsing, HTML cleaning and OPML, run in the browser: the modules use
// DOMParser. They are imported from the vite dev server.

import { readFileSync } from "node:fs";
import type { Page } from "@playwright/test";
import { test, expect } from "./fixtures";

const SRC = "/bau/frontendmentor/feed-reader/src/feeds";

// Run a function of a module in the page
const run = <T>(page: Page, module: string, fn: string, ...args: unknown[]): Promise<T> =>
  page.evaluate(
    async ({ url, fn, args }) => {
      const mod = await import(/* @vite-ignore */ url);
      const value = mod[fn](...args);
      return JSON.parse(JSON.stringify(value ?? null));
    },
    { url: `${SRC}/${module}.ts`, fn, args },
  );

const parseFeed = (page: Page, xml: string, url = "https://example.com/feed.xml") =>
  run<any>(page, "parse", "parseFeed", xml, url);

const parseError = (page: Page, xml: string) =>
  page.evaluate(
    async ({ url, xml }) => {
      const { parseFeed } = await import(/* @vite-ignore */ url);
      try {
        parseFeed(xml, "https://example.com/feed.xml");
        return "no error";
      } catch (error: any) {
        return `${error.name}: ${error.message}`;
      }
    },
    { url: `${SRC}/parse.ts`, xml },
  );

test.describe("feed parsing", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("./");
  });

  test("RSS 2.0", async ({ page }) => {
    const feed = await parseFeed(
      page,
      `<?xml version="1.0" encoding="ISO-8859-1"?>
      <rss version="2.0" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:dc="http://purl.org/dc/elements/1.1/">
        <channel>
          <title>CSS &amp;amp; More</title>
          <link>https://example.com/</link>
          <description>Tips &mdash; and tricks</description>
          <item>
            <title>It&amp;#8217;s a &lt;b&gt;bold&lt;/b&gt; move</title>
            <link>/posts/bold</link>
            <guid isPermaLink="false">post-1</guid>
            <pubDate>Mon, 15 Jan 2024 10:30:00 GMT</pubDate>
            <dc:creator>Jane Doe</dc:creator>
            <description><![CDATA[<p>The <em>short</em> version.</p>]]></description>
            <content:encoded><![CDATA[<p>The long version.</p><img src="/img/a.png"><p>More.</p>]]></content:encoded>
          </item>
          <item>
            <title>Second</title>
            <guid>https://example.com/posts/second</guid>
            <author>john@example.com (John Smith)</author>
          </item>
        </channel>
      </rss>`,
    );
    expect(feed.format).toBe("rss2");
    expect(feed.title).toBe("CSS & More");
    expect(feed.description).toBe("Tips — and tricks");
    expect(feed.siteUrl).toBe("https://example.com/");
    expect(feed.items).toHaveLength(2);
    const [first, second] = feed.items;
    expect(first.title).toBe("It’s a bold move");
    expect(first.link).toBe("https://example.com/posts/bold");
    expect(first.guid).toBe("post-1");
    expect(first.author).toBe("Jane Doe");
    expect(new Date(first.published).toISOString()).toBe("2024-01-15T10:30:00.000Z");
    expect(first.summary).toBe("The short version.");
    expect(first.content).toContain("The long version.");
    expect(first.image).toBe("https://example.com/img/a.png");
    // guid as permalink, no date, no description
    expect(second.link).toBe("https://example.com/posts/second");
    expect(second.author).toBe("John Smith");
    expect(second.published).toBeUndefined();
    expect(second.summary).toBe("");
  });

  test("Atom 1.0", async ({ page }) => {
    const feed = await parseFeed(
      page,
      `<?xml version="1.0" encoding="utf-8"?>
      <feed xmlns="http://www.w3.org/2005/Atom">
        <title type="html">Simon &amp;amp; friends</title>
        <subtitle>Weblog</subtitle>
        <link href="https://example.org/" rel="alternate"/>
        <link href="https://example.org/atom" rel="self"/>
        <entry>
          <title>Atom entry</title>
          <link href="https://example.org/self" rel="self"/>
          <link href="https://example.org/2024/entry"/>
          <id>tag:example.org,2024:1</id>
          <updated>2024-01-16T08:00:00Z</updated>
          <published>2024-01-15T10:30:00+02:00</published>
          <author><name>Simon</name></author>
          <summary>Short</summary>
          <content type="xhtml"><div xmlns="http://www.w3.org/1999/xhtml"><p>Full <strong>XHTML</strong> content.</p><pre><code>x = 1</code></pre></div></content>
        </entry>
      </feed>`,
    );
    expect(feed.format).toBe("atom");
    expect(feed.title).toBe("Simon & friends");
    expect(feed.description).toBe("Weblog");
    expect(feed.siteUrl).toBe("https://example.org/");
    const [entry] = feed.items;
    expect(entry.link).toBe("https://example.org/2024/entry");
    expect(entry.guid).toBe("tag:example.org,2024:1");
    expect(entry.author).toBe("Simon");
    expect(new Date(entry.published).toISOString()).toBe("2024-01-15T08:30:00.000Z");
    expect(entry.summary).toBe("Short");
    expect(entry.content).toContain("<p>Full <strong>XHTML</strong> content.</p>");
    expect(entry.content).not.toContain("xmlns");
  });

  test("RSS 1.0 / RDF", async ({ page }) => {
    const feed = await parseFeed(
      page,
      `<?xml version="1.0"?>
      <rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#" xmlns="http://purl.org/rss/1.0/" xmlns:dc="http://purl.org/dc/elements/1.1/">
        <channel rdf:about="https://example.net/">
          <title>RDF feed</title>
          <link>https://example.net/</link>
          <description>An old format</description>
        </channel>
        <item rdf:about="https://example.net/1">
          <title>RDF item</title>
          <link>https://example.net/1</link>
          <dc:date>2024-01-15T10:30:00Z</dc:date>
          <description>Plain text</description>
        </item>
      </rdf:RDF>`,
    );
    expect(feed.format).toBe("rdf");
    expect(feed.title).toBe("RDF feed");
    expect(feed.items).toHaveLength(1);
    expect(feed.items[0]).toMatchObject({
      title: "RDF item",
      link: "https://example.net/1",
      summary: "Plain text",
    });
    expect(new Date(feed.items[0].published).toISOString()).toBe("2024-01-15T10:30:00.000Z");
  });

  test("repairs HTML entities and stray ampersands", async ({ page }) => {
    const feed = await parseFeed(
      page,
      `<rss version="2.0"><channel><title>Q&A &nbsp;weekly</title>
        <item><title>Tom &amp; Jerry&hellip; &copy; 2024</title><link>https://example.com/1</link></item>
      </channel></rss>`,
    );
    expect(feed.title).toBe("Q&A weekly");
    expect(feed.items[0].title).toBe("Tom & Jerry… © 2024");
  });

  test("keeps the items before a fatal XML error", async ({ page }) => {
    const feed = await parseFeed(
      page,
      `<rss version="2.0"><channel><title>Broken</title>
        <item><title>First</title><link>https://example.com/1</link></item>
        <item><title>Second</title><link>https://example.com/2</link></item>
        <item><title>Cut off <unclosed`,
    );
    expect(feed.partial).toBe(true);
    expect(feed.items.map((item: any) => item.title).slice(0, 2)).toEqual(["First", "Second"]);
  });

  test("rejects documents that are not feeds", async ({ page }) => {
    expect(await parseError(page, "<!DOCTYPE html><html><body><p>Hello</p></body></html>")).toBe(
      "FeedParseError: This is a web page, not a feed",
    );
    expect(await parseError(page, "<note><to>Tove</to></note>")).toBe(
      "FeedParseError: This is not an RSS or Atom feed",
    );
    expect(await parseError(page, "not xml at all")).toMatch(/FeedParseError/);
  });

  test("items without title or link", async ({ page }) => {
    const feed = await parseFeed(
      page,
      `<rss version="2.0"><channel><title>T</title>
        <item><description>Only a description, no title</description></item>
        <item></item>
      </channel></rss>`,
    );
    expect(feed.items[0].title).toBe("Only a description, no title");
    expect(feed.items[1].title).toBe("Untitled");
    expect(feed.items[1].link).toBe("");
  });

  test("dates in many formats", async ({ page }) => {
    const dates: Record<string, string | null> = {
      "2024-01-15T10:30:00Z": "2024-01-15T10:30:00.000Z",
      "2024-01-15T10:30:00.123+01:00": "2024-01-15T09:30:00.000Z",
      "2024-01-15T10:30:00+0100": "2024-01-15T09:30:00.000Z",
      "2024-01-15 10:30:00": "2024-01-15T10:30:00.000Z",
      "2024-01-15": "2024-01-15T00:00:00.000Z",
      "Mon, 15 Jan 2024 10:30:00 GMT": "2024-01-15T10:30:00.000Z",
      "Mon, 15 Jan 2024 10:30:00 +0000": "2024-01-15T10:30:00.000Z",
      "Mon, 15 Jan 2024 05:30:00 EST": "2024-01-15T10:30:00.000Z",
      "15 Jan 24 10:30 PST": "2024-01-15T18:30:00.000Z",
      "Monday, 15 January 2024 10:30:00 -0500": "2024-01-15T15:30:00.000Z",
      "Mon, 5 Feb 2024 9:05:00 GMT": "2024-02-05T09:05:00.000Z",
      "not a date": null,
      "": null,
    };
    for (const [input, expected] of Object.entries(dates)) {
      const time = await run<number | null>(page, "parse", "parseDate", input);
      expect(time == null ? null : new Date(time).toISOString(), input).toBe(expected);
    }
  });

  test("finds the feed of a web page", async ({ page }) => {
    const found = await run<string>(
      page,
      "parse",
      "discoverFeedUrl",
      '<html><head><link rel="alternate" type="application/rss+xml" href="/feed.xml"></head></html>',
      "https://blog.example.com/about",
    );
    expect(found).toBe("https://blog.example.com/feed.xml");
  });
});

test.describe("HTML cleaning for the reader view", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("./");
  });

  const sanitize = (page: Page, html: string) =>
    run<string>(page, "sanitize", "sanitizeHtml", html, "https://example.com/posts/1");

  test("removes scripts, handlers and dangerous urls", async ({ page }) => {
    const html = await sanitize(
      page,
      `<p onclick="alert(1)" style="color:red">Hello <a href="javascript:alert(1)">bad</a> <a href="/good">good</a></p>
       <script>alert(1)</script><style>p{}</style><iframe src="https://ads.example"></iframe>
       <img src="x" onerror="alert(1)">`,
    );
    expect(html).toBe(
      '<p>Hello bad <a href="https://example.com/good" target="_blank" rel="noopener noreferrer">good</a></p>\n       \n       <img src="https://example.com/posts/x" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">',
    );
  });

  test("removes ads, share buttons, newsletter boxes and tracking pixels", async ({ page }) => {
    const html = await sanitize(
      page,
      `<div class="post"><p>Content</p>
        <div class="share-buttons"><a href="https://twitter.com">Tweet</a></div>
        <aside>Related</aside><div id="newsletter-signup">Subscribe!</div>
        <div class="ad-slot">Buy</div><nav>Menu</nav>
        <img src="https://example.com/pixel.gif" width="1" height="1">
        <img src="https://medium.com/_/stat?event=post">
      </div>`,
    );
    expect(html.replace(/\s+/g, " ").trim()).toBe("<p>Content</p>");
  });

  test("keeps the content structure", async ({ page }) => {
    const html = await sanitize(
      page,
      `<h1>Title</h1><h3>Sub</h3><ul><li>one</li></ul><blockquote>quote</blockquote>
       <pre class="language-js"><code class="language-js">let a = 1;</code></pre>
       <figure><img src="a.png" alt="A chart"><figcaption>Chart</figcaption></figure>
       <table><tr><th>a</th></tr><tr><td colspan="2">b</td></tr></table>
       <span>unwrapped</span><font color="red">text</font>`,
    );
    expect(html).toContain("<h2>Title</h2><h3>Sub</h3><ul><li>one</li></ul><blockquote>quote</blockquote>");
    expect(html).toContain('<pre class="language-js"><code class="language-js">let a = 1;</code></pre>');
    expect(html).toContain('<img src="https://example.com/posts/a.png" alt="A chart"');
    expect(html).toContain("<figcaption>Chart</figcaption>");
    expect(html).toContain('<td colspan="2">b</td>');
    expect(html).toContain("unwrapped");
    expect(html).not.toContain("<span");
    expect(html).not.toContain("<font");
  });
});

test.describe("OPML", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("./");
  });

  test("reads the sample file and its edge cases", async ({ page }) => {
    const opml = readFileSync(new URL("../challenge/data/sample-feeds.opml", import.meta.url), "utf8");
    const feeds = await run<any[]>(page, "opml", "parseOpml", opml);
    expect(feeds).toHaveLength(25);
    expect(feeds[0]).toEqual({
      url: "https://css-tricks.com/feed/",
      title: "CSS-Tricks",
      siteUrl: "https://css-tricks.com/",
      category: "Frontend",
    });
    expect(feeds.filter((feed) => feed.category == "Backend & DevOps")).toHaveLength(4);
    // Lowercase attribute names
    expect(feeds.find((feed) => feed.title == "CSS-Tricks (alt attr)")?.url).toBe("https://css-tricks.com/feed/");
    // Nested categories are flattened
    expect(feeds.find((feed) => feed.title == "Smashing (nested)")?.category).toBe("Nested Category / Subcategory");
    // Only an url
    expect(feeds[24]).toEqual({ url: "https://blog.cloudflare.com/rss/", category: "" });
  });

  test("export, then import again", async ({ page }) => {
    const opml = await run<string>(
      page,
      "opml",
      "exportOpml",
      [
        { url: "https://a.example/feed", title: "A & B", siteUrl: "https://a.example/", category: "News" },
        { url: "https://c.example/feed", title: "C", siteUrl: "", category: "" },
      ],
      ["News", "Empty"],
    );
    expect(opml).toContain('<outline text="News" title="News">');
    expect(opml).not.toContain("Empty");
    const feeds = await run<any[]>(page, "opml", "parseOpml", opml);
    expect(feeds).toEqual([
      { url: "https://a.example/feed", title: "A & B", siteUrl: "https://a.example/", category: "News" },
      { url: "https://c.example/feed", title: "C", category: "" },
    ]);
  });

  test("rejects a file that is not OPML", async ({ page }) => {
    const message = await page.evaluate(async (url) => {
      const { parseOpml } = await import(/* @vite-ignore */ url);
      try {
        parseOpml("<rss/>");
      } catch (error: any) {
        return error.message;
      }
    }, `${SRC}/opml.ts`);
    expect(message).toBe("This file is not an OPML file");
  });
});
