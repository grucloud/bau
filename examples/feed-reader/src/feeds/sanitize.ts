// Clean the HTML of a feed item for the reader view.
//
// Feed HTML comes from other sites: it is parsed with DOMParser (scripts
// don't run), then rebuilt with an allow list of elements and attributes.
// Everything else is dropped or unwrapped:
// - scripts, styles, iframes, forms, navigation: removed with their content
// - ads, share buttons, newsletter boxes, tracking pixels: removed
// - unknown wrappers (div, span, section...): replaced by their content
// - links open in a new tab, images load lazily, relative urls are resolved
// - headings are shifted below the article title (h1)

const ALLOWED = new Set([
  "p", "br", "hr", "h2", "h3", "h4", "h5", "h6",
  "ul", "ol", "li", "dl", "dt", "dd",
  "a", "img", "figure", "figcaption", "picture",
  "pre", "code", "kbd", "samp", "blockquote", "q", "cite",
  "em", "strong", "b", "i", "u", "s", "del", "ins", "mark", "small", "sub", "sup", "abbr", "time",
  "table", "thead", "tbody", "tfoot", "tr", "th", "td", "caption",
  "details", "summary",
]);

const REMOVED = new Set([
  "script", "style", "noscript", "template", "iframe", "frame", "frameset", "object", "embed",
  "applet", "form", "input", "button", "select", "textarea", "label", "nav", "aside", "footer",
  "header", "menu", "dialog", "link", "meta", "base", "svg", "math", "canvas", "audio", "video",
  "source", "track", "map", "area",
]);

// Class or id of a non-content block
const CLUTTER =
  /(^|[\s_-])(ad|ads|advert\w*|sponsor\w*|promo\w*|share|sharing|social|related|newsletter|subscribe|signup|feedflare|comments?|author-bio|breadcrumbs?)($|[\s_-])/i;

const ATTRIBUTES: Record<string, string[]> = {
  a: ["href", "title"],
  img: ["src", "alt", "title", "width", "height"],
  abbr: ["title"],
  time: ["datetime"],
  th: ["colspan", "rowspan", "scope"],
  td: ["colspan", "rowspan"],
  ol: ["start", "reversed"],
  q: ["cite"],
  blockquote: ["cite"],
  code: ["class"],
  pre: ["class"],
};

const HEADING_SHIFT: Record<string, string> = { h1: "h2" };

const safeUrl = (value: string, base: string, protocols: string[]) => {
  try {
    const url = new URL(value.trim(), base || undefined);
    return protocols.includes(url.protocol) ? url.href : undefined;
  } catch {
    return undefined;
  }
};

const isTrackingPixel = (img: Element) =>
  Number(img.getAttribute("width")) == 1 ||
  Number(img.getAttribute("height")) == 1 ||
  /(\/_\/stat\?|feedburner|pixel|tracking|\/beacon)/i.test(img.getAttribute("src") ?? "");

const cleanElement = (
  source: Element,
  target: Document,
  base: string,
): Node[] => {
  const tag = source.localName;
  if (REMOVED.has(tag)) return [];
  const marker = `${source.getAttribute("class") ?? ""} ${source.id}`;
  if (CLUTTER.test(marker)) return [];

  const content = () =>
    [...source.childNodes].flatMap((node) => cleanNode(node, target, base));

  const name = HEADING_SHIFT[tag] ?? tag;
  if (!ALLOWED.has(name)) return content();

  if (name == "img") {
    if (isTrackingPixel(source)) return [];
    const src = safeUrl(
      source.getAttribute("src") ?? source.getAttribute("data-src") ?? "",
      base,
      ["https:", "http:"],
    );
    if (!src) return [];
  }

  const element = target.createElement(name);
  for (const attribute of ATTRIBUTES[name] ?? []) {
    const value = source.getAttribute(attribute);
    if (value == null) continue;
    if (attribute == "href" || attribute == "src" || attribute == "cite") {
      const url = safeUrl(value, base, ["https:", "http:", "mailto:"]);
      if (url) element.setAttribute(attribute, url);
    } else if (attribute == "class") {
      // Keep only language hints of code blocks
      const language = value.match(/\blang(?:uage)?-[\w-]+/)?.[0];
      if (language) element.setAttribute("class", language);
    } else {
      element.setAttribute(attribute, value);
    }
  }
  if (name == "img") {
    if (!element.hasAttribute("src")) {
      element.setAttribute("src", safeUrl(source.getAttribute("data-src") ?? "", base, ["https:", "http:"]) ?? "");
    }
    element.setAttribute("alt", source.getAttribute("alt") ?? "");
    element.setAttribute("loading", "lazy");
    element.setAttribute("decoding", "async");
    element.setAttribute("referrerpolicy", "no-referrer");
  }
  if (name == "a") {
    if (!element.hasAttribute("href")) return content();
    element.setAttribute("target", "_blank");
    element.setAttribute("rel", "noopener noreferrer");
  }
  element.append(...content());

  // Drop elements left empty by the cleaning, except the void ones
  const isVoid = ["br", "hr", "img"].includes(name);
  if (!isVoid && !element.textContent?.trim() && !element.querySelector("img")) {
    return [];
  }
  return [element];
};

const cleanNode = (node: Node, target: Document, base: string): Node[] => {
  if (node.nodeType == Node.TEXT_NODE) {
    return [target.createTextNode(node.textContent ?? "")];
  }
  if (node.nodeType == Node.ELEMENT_NODE) {
    return cleanElement(node as Element, target, base);
  }
  return [];
};

export const sanitizeHtml = (html: string, base: string): string => {
  const source = new DOMParser().parseFromString(html, "text/html");
  const target = document.implementation.createHTMLDocument("");
  const container = target.createElement("div");
  container.append(
    ...[...source.body.childNodes].flatMap((node) => cleanNode(node, target, base)),
  );
  return container.innerHTML;
};
