// OPML import and export.
//
// OPML files vary: xmlUrl or xmlurl, with or without type="rss", categories
// nested at any depth, feeds with only an url. Nested categories are
// flattened: "Nested Category / Subcategory".

export type OpmlFeed = {
  url: string;
  title?: string;
  siteUrl?: string;
  category: string;
};

const attribute = (el: Element, name: string) => {
  for (const attr of el.attributes) {
    if (attr.name.toLowerCase() == name.toLowerCase()) return attr.value.trim();
  }
  return "";
};

export const parseOpml = (text: string): OpmlFeed[] => {
  const doc = new DOMParser().parseFromString(text, "application/xml");
  if (doc.getElementsByTagName("parsererror").length) {
    throw new Error("This file is not valid OPML");
  }
  const body = [...doc.documentElement.children].find(
    (el) => el.localName.toLowerCase() == "body",
  );
  if (doc.documentElement.localName.toLowerCase() != "opml" || !body) {
    throw new Error("This file is not an OPML file");
  }
  const feeds: OpmlFeed[] = [];
  const walk = (el: Element, path: string[]) => {
    for (const outline of el.children) {
      if (outline.localName.toLowerCase() != "outline") continue;
      const url = attribute(outline, "xmlUrl");
      const title = attribute(outline, "title") || attribute(outline, "text");
      if (url) {
        feeds.push({
          url,
          title: title || undefined,
          siteUrl: attribute(outline, "htmlUrl") || undefined,
          category: path.join(" / "),
        });
      } else {
        walk(outline, title ? [...path, title] : path);
      }
    }
  };
  walk(body, []);
  return feeds;
};

const escape = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export const exportOpml = (
  feeds: { url: string; title: string; siteUrl: string; category: string }[],
  categories: string[],
) => {
  const outline = (feed: (typeof feeds)[number], indent: string) =>
    `${indent}<outline type="rss" text="${escape(feed.title)}" title="${escape(feed.title)}" xmlUrl="${escape(feed.url)}"${feed.siteUrl ? ` htmlUrl="${escape(feed.siteUrl)}"` : ""}/>`;
  const groups = categories
    .map((category) => ({
      category,
      feeds: feeds.filter((feed) => feed.category == category),
    }))
    .filter(({ feeds }) => feeds.length)
    .map(
      ({ category, feeds }) =>
        `    <outline text="${escape(category)}" title="${escape(category)}">\n${feeds
          .map((feed) => outline(feed, "      "))
          .join("\n")}\n    </outline>`,
    );
  const uncategorized = feeds
    .filter((feed) => !feed.category || !categories.includes(feed.category))
    .map((feed) => outline(feed, "    "));
  return `<?xml version="1.0" encoding="UTF-8"?>
<opml version="2.0">
  <head>
    <title>Frontpage subscriptions</title>
    <dateCreated>${new Date().toUTCString()}</dateCreated>
  </head>
  <body>
${[...groups, ...uncategorized].join("\n")}
  </body>
</opml>
`;
};
