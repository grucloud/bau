// RSS 2.0, Atom 1.0 and RSS 1.0 (RDF) parsing, with the browser's DOMParser.
//
// Real feeds are messy: HTML entities that XML doesn't know (&nbsp;), stray
// ampersands, double encoded titles, dates in many formats, missing fields.
// The parser repairs what it can and keeps going; a document that is not a
// feed at all throws a FeedParseError.

import type { FeedFormat, ParsedFeed, ParsedItem } from "../types";

export class FeedParseError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "FeedParseError";
  }
}

const SUMMARY_LENGTH = 280;

// Elements are matched by local name, whatever their namespace prefix:
// <content:encoded>, <dc:creator>, <atom:link>... Case insensitive, and
// without namespaces, for the lenient HTML parse of a broken feed.
const localName = (el: Element) => el.localName.toLowerCase().split(":").pop();

const children = (el: Element | undefined, name: string) =>
  el
    ? [...el.children].filter((child) => localName(child) == name.toLowerCase())
    : [];

const child = (el: Element | undefined, ...names: string[]) => {
  for (const name of names) {
    const found = children(el, name)[0];
    if (found) return found;
  }
};

const text = (el: Element | undefined) => el?.textContent?.trim() ?? "";

const htmlParser = new DOMParser();

// Text of an HTML fragment: tags removed, entities decoded
export const htmlToText = (html: string) =>
  (htmlParser.parseFromString(html, "text/html").body.textContent ?? "")
    .replace(/\s+/g, " ")
    .trim();

// Titles may contain entities, sometimes encoded twice (&amp;#8217;), or tags
export const cleanText = (value: string) => {
  let result = value;
  for (let i = 0; i < 2 && /[<&]/.test(result); i++) {
    result = htmlToText(result);
  }
  return result.replace(/\s+/g, " ").trim();
};

const truncate = (value: string, length: number) =>
  value.length <= length
    ? value
    : `${value.slice(0, length).replace(/\s+\S*$/, "")}…`;

const resolveUrl = (href: string, base: string) => {
  if (!href) return "";
  try {
    return new URL(href.trim(), base || undefined).href;
  } catch {
    return "";
  }
};

const TIMEZONES: Record<string, string> = {
  UT: "+0000",
  UTC: "+0000",
  GMT: "+0000",
  Z: "+0000",
  EST: "-0500",
  EDT: "-0400",
  CST: "-0600",
  CDT: "-0500",
  MST: "-0700",
  MDT: "-0600",
  PST: "-0800",
  PDT: "-0700",
  CET: "+0100",
  CEST: "+0200",
  BST: "+0100",
  IST: "+0530",
  JST: "+0900",
  AEST: "+1000",
};

const MONTHS = "jan feb mar apr may jun jul aug sep oct nov dec".split(" ");

// ISO 8601, RFC 822 / 2822 and common variations.
// Returns milliseconds since epoch, or undefined.
export const parseDate = (value: string | undefined): number | undefined => {
  if (!value) return;
  const input = value.trim().replace(/\s*\([^)]*\)\s*$/, "");
  if (!input) return;

  // ISO 8601, also with a space instead of the T
  const iso = input.match(
    /^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2})(?::(\d{2})(?:\.\d+)?)?\s*(Z|[+-]\d{2}:?\d{2})?)?$/i,
  );
  if (iso) {
    const [, y, mo, d, h = "00", mi = "00", s = "00", tz] = iso;
    const zone = !tz ? "Z" : tz.toUpperCase() == "Z" ? "Z" : tz.replace(/^([+-]\d{2})(\d{2})$/, "$1:$2");
    const time = Date.parse(`${y}-${mo}-${d}T${h}:${mi}:${s}${zone}`);
    return isNaN(time) ? undefined : time;
  }

  // RFC 822: [Day,] DD Mon YYYY HH:MM[:SS] [zone]
  const rfc = input.match(
    /^(?:[a-z]+,?\s+)?(\d{1,2})\s+([a-z]+)\.?\s+(\d{2,4})(?:\s+(\d{1,2}):(\d{2})(?::(\d{2}))?)?\s*([a-z]+|[+-]\d{4}|[+-]\d{2}:\d{2})?$/i,
  );
  if (rfc) {
    const [, d, monthName, yearText, h = "0", mi = "0", s = "0", zoneText = "GMT"] = rfc;
    const month = MONTHS.indexOf(monthName.slice(0, 3).toLowerCase());
    if (month < 0) return;
    let year = Number(yearText);
    if (year < 100) year += year < 50 ? 2000 : 1900;
    const zone =
      TIMEZONES[zoneText.toUpperCase()] ??
      (/^[+-]\d{2}:?\d{2}$/.test(zoneText) ? zoneText.replace(":", "") : "+0000");
    const sign = zone[0] == "-" ? -1 : 1;
    const offset = sign * (Number(zone.slice(1, 3)) * 60 + Number(zone.slice(3, 5)));
    return (
      Date.UTC(year, month, Number(d), Number(h), Number(mi), Number(s)) -
      offset * 60_000
    );
  }

  // Anything else the browser understands
  const time = Date.parse(input);
  return isNaN(time) ? undefined : time;
};

// The character of an HTML entity, whitespace included (&nbsp;)
const decodeEntity = (entity: string) =>
  htmlParser.parseFromString(`<textarea>${entity}</textarea>`, "text/html").querySelector("textarea")
    ?.value ?? entity;

// XML only knows 5 named entities: replace the HTML ones by their character
const XML_ENTITIES = new Set(["amp", "lt", "gt", "quot", "apos"]);

const repairXml = (xml: string) =>
  xml
    // Stray ampersands: "Q&A"
    .replace(/&(?!(?:#\d+|#x[\da-f]+|[a-z][\w.-]*);)/gi, "&amp;")
    .replace(/&([a-z][\w.-]*);/gi, (entity, name) => {
      if (XML_ENTITIES.has(name)) return entity;
      const decoded = decodeEntity(entity);
      return decoded == entity || !decoded ? `&amp;${name};` : `&#${decoded.codePointAt(0)};`;
    })
    // Control characters are not allowed in XML
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "");

const parseXml = (xml: string) => {
  const doc = new DOMParser().parseFromString(xml, "application/xml");
  return doc.getElementsByTagName("parsererror").length ? undefined : doc;
};

const detectFormat = (root: Element): FeedFormat | undefined => {
  switch (localName(root)) {
    case "rss":
      return "rss2";
    case "feed":
      return "atom";
    case "rdf":
      return "rdf";
  }
};

// Atom text constructs (type "text", "html" or "xhtml") as plain text
const atomText = (el: Element | undefined) => cleanText(el?.textContent ?? "");

const atomHtml = (el: Element | undefined) => {
  if (!el) return "";
  if (el.getAttribute("type") == "xhtml") {
    // The content is a <div> in the XHTML namespace: keep its markup
    const container = child(el, "div") ?? el;
    const serializer = new XMLSerializer();
    return [...container.childNodes]
      .map((node) => serializer.serializeToString(node))
      .join("")
      .replace(/ xmlns(:\w+)?="[^"]*"/g, "");
  }
  if (el.getAttribute("type") == "text") {
    return (el.textContent ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .split(/\n{2,}/)
      .map((paragraph) => `<p>${paragraph}</p>`)
      .join("");
  }
  return el.textContent?.trim() ?? "";
};

const atomLink = (el: Element | undefined, base: string) => {
  const links = children(el, "link");
  const alternate =
    links.find((link) => (link.getAttribute("rel") ?? "alternate") == "alternate") ??
    links[0];
  return resolveUrl(alternate?.getAttribute("href") ?? "", base);
};

const firstImage = (html: string, base: string) => {
  const src = html.match(/<img[^>]+src\s*=\s*["']([^"']+)["']/i)?.[1];
  return src ? resolveUrl(src.replace(/&amp;/g, "&"), base) : undefined;
};

const mediaImage = (item: Element, base: string) => {
  const thumbnail = child(item, "thumbnail")?.getAttribute("url");
  if (thumbnail) return resolveUrl(thumbnail, base);
  for (const media of children(item, "content")) {
    const url = media.getAttribute("url");
    if (url && (media.getAttribute("medium") == "image" || /^image\//.test(media.getAttribute("type") ?? ""))) {
      return resolveUrl(url, base);
    }
  }
  for (const enclosure of children(item, "enclosure")) {
    const url = enclosure.getAttribute("url");
    if (url && /^image\//.test(enclosure.getAttribute("type") ?? "")) {
      return resolveUrl(url, base);
    }
  }
};

// "jane@example.com (Jane Doe)" -> "Jane Doe"
const cleanAuthor = (value: string) => {
  const name = value.match(/\(([^)]+)\)/)?.[1] ?? value;
  return cleanText(name) || undefined;
};

// The summary is plain text; the content is kept when it is more than the
// summary: a reader view is offered for it.
const summaryAndContent = (descriptionHtml: string, contentHtml: string) => {
  const descriptionText = htmlToText(descriptionHtml);
  const contentText = contentHtml ? htmlToText(contentHtml) : "";
  const summary = truncate(descriptionText || contentText, SUMMARY_LENGTH);
  if (contentHtml) {
    // A content element: kept unless it just repeats the summary
    const isMore =
      contentText.length > summary.length + 20 || /<(img|pre|ul|ol|table|h\d)\b/i.test(contentHtml);
    return { summary, content: isMore ? contentHtml : undefined };
  }
  // Only a description: a reader view when it is longer than an excerpt
  return {
    summary,
    content: descriptionText.length > SUMMARY_LENGTH ? descriptionHtml : undefined,
  };
};

const parseRssItem = (item: Element, base: string): ParsedItem => {
  const linkText = text(child(item, "link"));
  const guidEl = child(item, "guid");
  const guid = text(guidEl);
  const guidIsLink =
    guidEl && guidEl.getAttribute("isPermaLink") != "false" && /^https?:/.test(guid);
  const link = resolveUrl(linkText || (guidIsLink ? guid : ""), base);
  const description = child(item, "description")?.textContent ?? "";
  const encoded = child(item, "encoded")?.textContent ?? "";
  const { summary, content } = summaryAndContent(description, encoded);
  const title = cleanText(child(item, "title")?.textContent ?? "");
  return {
    guid: guid || link || title,
    title: title || truncate(summary, 80) || "Untitled",
    link,
    author: cleanAuthor(text(child(item, "creator", "author"))),
    published: parseDate(text(child(item, "pubDate", "date", "published", "updated"))),
    summary,
    content,
    image: mediaImage(item, base) ?? firstImage(encoded || description, base),
  };
};

const parseAtomEntry = (entry: Element, base: string): ParsedItem => {
  const link = atomLink(entry, base);
  const summaryHtml = atomHtml(child(entry, "summary"));
  const contentHtml = atomHtml(child(entry, "content"));
  const { summary, content } = summaryAndContent(summaryHtml, contentHtml);
  const title = atomText(child(entry, "title"));
  const author = text(child(child(entry, "author"), "name"));
  return {
    guid: text(child(entry, "id")) || link || title,
    title: title || truncate(summary, 80) || "Untitled",
    link,
    author: author ? cleanText(author) : undefined,
    published: parseDate(text(child(entry, "published", "updated", "issued", "modified"))),
    summary,
    content,
    image: mediaImage(entry, base) ?? firstImage(contentHtml || summaryHtml, base),
  };
};

const parseDocument = (doc: Document, feedUrl: string, partial: boolean): ParsedFeed => {
  const root = doc.documentElement;
  const format = root && detectFormat(root);
  if (!format) {
    throw new FeedParseError(
      root && localName(root) == "html" ? "This is a web page, not a feed" : "This is not an RSS or Atom feed",
    );
  }
  if (format == "atom") {
    const siteUrl = atomLink(root, feedUrl);
    const base = siteUrl || feedUrl;
    return {
      format,
      title: atomText(child(root, "title")),
      description: atomText(child(root, "subtitle", "tagline")),
      siteUrl,
      items: children(root, "entry").map((entry) => parseAtomEntry(entry, base)),
      partial,
    };
  }
  const channel = child(root, "channel");
  const siteUrl = resolveUrl(text(child(channel, "link")), feedUrl);
  const base = siteUrl || feedUrl;
  // RSS 2.0: <item> inside <channel>. RSS 1.0: <item> next to <channel>.
  const items = format == "rss2" ? children(channel, "item") : children(root, "item");
  return {
    format,
    title: cleanText(child(channel, "title")?.textContent ?? ""),
    description: cleanText(child(channel, "description")?.textContent ?? ""),
    siteUrl,
    items: items.map((item) => parseRssItem(item, base)),
    partial,
  };
};

export const parseFeed = (input: string, feedUrl: string): ParsedFeed => {
  const xml = input
    .replace(/^﻿/, "")
    .trimStart()
    // The text is already decoded: the declared encoding no longer applies
    .replace(/^<\?xml([^>]*?)\s+encoding\s*=\s*["'][^"']*["']/i, "<?xml$1");

  const doc = parseXml(xml) ?? parseXml(repairXml(xml));
  if (doc) return parseDocument(doc, feedUrl, false);

  // Still broken: the HTML parser accepts anything, items before the error
  // are kept (partial parse)
  if (/^\s*<!doctype html|^\s*<html/i.test(xml)) {
    throw new FeedParseError("This is a web page, not a feed");
  }
  const lenient = htmlParser.parseFromString(repairXml(xml), "text/html");
  const root = lenient.body.firstElementChild;
  if (root && detectFormat(root)) {
    const holder = document.implementation.createDocument(null, null);
    holder.appendChild(holder.importNode(root, true));
    const feed = parseDocument(holder, feedUrl, true);
    if (feed.items.length) return feed;
  }
  throw new FeedParseError("The feed is malformed and could not be read");
};

// A web page announces its feeds with <link rel="alternate">: when a site
// url is given instead of a feed url, find its feed.
export const discoverFeedUrl = (html: string, pageUrl: string) => {
  const doc = htmlParser.parseFromString(html, "text/html");
  const link = doc.querySelector<HTMLLinkElement>(
    'link[rel~="alternate"][type*="rss"], link[rel~="alternate"][type*="atom"], link[rel~="alternate"][type*="rdf"]',
  );
  const found = link?.getAttribute("href");
  return found ? resolveUrl(found, pageUrl) || undefined : undefined;
};
