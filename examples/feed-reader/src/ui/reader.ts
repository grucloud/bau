// Reader view: the content of the item when the feed has it, cleaned of
// scripts, ads and tracking; otherwise the excerpt and a link to the article.

import type { App } from "../app";
import { sanitizeHtml } from "../feeds/sanitize";
import { href, type Route } from "../router";
import { feedTitle, itemTime } from "../store";
import { fullDate } from "./format";
import { createItemParts } from "./itemList";

const listLabel = (route: Route, app: App) => {
  switch (route.name) {
    case "category":
      return route.category || "Uncategorized";
    case "feed": {
      const feed = app.store.getFeed(route.feedId);
      return feed ? feedTitle(feed) : "Feed";
    }
    case "saved":
      return "Saved";
    case "search":
      return "Search";
    case "digest":
      return "Digest";
    default:
      return "All items";
  }
};

export default function createReader(app: App) {
  const { store, Icon, lastList } = app;
  const { bau, css } = app.context;
  const { article, nav, header, div, h1, p, a, span, time, section } = bau.tags;
  const { Monogram, SaveButton, ReadButton } = createItemParts(app);

  const className = css`
    max-width: var(--content-max-width);
    margin: 0 auto;
    padding: var(--space-6) var(--space-6) var(--space-16);
    .reader-nav {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--space-2);
      margin-bottom: var(--space-8);
      font-size: var(--text-sm);
      .back {
        display: inline-flex;
        align-items: center;
        gap: var(--space-1);
        color: var(--color-text-secondary);
        text-decoration: none;
        &:hover {
          color: var(--color-accent);
        }
      }
      .pager {
        display: flex;
        gap: var(--space-2);
      }
      .btn[aria-disabled="true"] {
        opacity: 0.45;
        pointer-events: none;
      }
    }
    .source {
      display: flex;
      align-items: center;
      gap: var(--space-2);
      font-size: var(--text-sm);
      font-weight: var(--font-medium);
      color: var(--color-text-secondary);
      text-decoration: none;
    }
    h1 {
      margin-top: var(--space-3);
      font-size: var(--text-2xl);
      font-weight: var(--font-bold);
      line-height: var(--leading-tight);
      letter-spacing: -0.01em;
      &:focus {
        outline: none;
      }
    }
    .byline {
      margin-top: var(--space-3);
      font-size: var(--text-sm);
      color: var(--color-text-tertiary);
    }
    .reader-actions {
      display: flex;
      flex-wrap: wrap;
      gap: var(--space-2);
      margin-top: var(--space-5);
      padding-bottom: var(--space-6);
      border-bottom: 1px solid var(--color-border);
    }
    .prose {
      margin-top: var(--space-8);
      font-family: var(--font-serif);
      font-size: 1.125rem;
      line-height: 1.7;
      color: var(--color-text-primary);
      overflow-wrap: break-word;
      > * + * {
        margin-top: 1.1em;
      }
      h2,
      h3,
      h4,
      h5,
      h6 {
        margin-top: 1.6em;
        font-family: var(--font-sans);
        line-height: var(--leading-snug);
      }
      h2 {
        font-size: var(--text-xl);
      }
      h3 {
        font-size: var(--text-lg);
      }
      img {
        display: block;
        border-radius: var(--radius-md);
      }
      figcaption {
        margin-top: var(--space-2);
        font-family: var(--font-sans);
        font-size: var(--text-sm);
        color: var(--color-text-tertiary);
      }
      blockquote {
        margin-inline: 0;
        padding-left: var(--space-4);
        border-left: 3px solid var(--color-border);
        color: var(--color-text-secondary);
      }
      pre {
        padding: var(--space-4);
        border-radius: var(--radius-md);
        background-color: var(--color-bg-tertiary);
        overflow-x: auto;
        font-size: var(--text-sm);
        line-height: 1.6;
      }
      code {
        font-family: var(--font-mono);
        font-size: 0.875em;
      }
      :not(pre) > code {
        padding: 0.1em 0.3em;
        border-radius: var(--radius-sm);
        background-color: var(--color-bg-tertiary);
      }
      table {
        display: block;
        max-width: 100%;
        overflow-x: auto;
        border-collapse: collapse;
        font-family: var(--font-sans);
        font-size: var(--text-sm);
      }
      th,
      td {
        padding: var(--space-2);
        border: 1px solid var(--color-border);
      }
      ul,
      ol {
        padding-left: 1.4em;
      }
    }
    .excerpt-only {
      margin-top: var(--space-8);
      padding: var(--space-5);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-lg);
      background-color: var(--color-bg-secondary);
      p + p {
        margin-top: var(--space-3);
      }
      .summary {
        font-family: var(--font-serif);
        font-size: 1.125rem;
        line-height: 1.7;
      }
      .note {
        font-size: var(--text-sm);
        color: var(--color-text-secondary);
      }
    }
    .continue {
      margin-top: var(--space-10);
      padding-top: var(--space-6);
      border-top: 1px solid var(--color-border);
    }
    @media (max-width: 40rem) {
      padding-inline: var(--space-4);
      h1 {
        font-size: var(--text-xl);
      }
    }
  `;

  return function Reader(itemId: string) {
    const item = store.findItem(itemId);
    if (!item) {
      return section(
        { class: className, "aria-labelledby": "view-title" },
        h1({ id: "view-title", tabindex: "-1" }, "Article not found"),
        p("This item is no longer in your feeds."),
        a({ href: href({ name: "all" }) }, "Back to all items"),
      );
    }
    const feed = store.getFeed(item.feedId);
    const source = feed ? feedTitle(feed) : "Unsubscribed feed";
    // Previous / next within the list the user came from
    const ids = lastList.ids.includes(itemId)
      ? lastList.ids
      : store.allItems().sort((x, y) => itemTime(y) - itemTime(x)).map(({ id }) => id);
    const index = ids.indexOf(itemId);
    const previousId = index > 0 ? ids[index - 1] : undefined;
    const nextId = index >= 0 && index < ids.length - 1 ? ids[index + 1] : undefined;
    const backRoute = lastList.ids.includes(itemId) ? lastList.route : { name: "all" as const };

    const PagerLink = (id: string | undefined, rel: "prev" | "next") =>
      a(
        {
          class: "btn",
          rel,
          ...(id
            ? { href: href({ name: "item", itemId: id }) }
            : { "aria-disabled": "true", role: "link" }),
        },
        rel == "prev" ? Icon("left", { size: 16 }) : undefined,
        rel == "prev" ? "Previous" : "Next",
        rel == "next" ? Icon("right", { size: 16 }) : undefined,
      );

    const base = item.link || feed?.siteUrl || feed?.url || "";

    return article(
      {
        class: className,
        "aria-labelledby": "view-title",
        "data-id": item.id,
        // Opening an item marks it as read
        bauMounted: () => store.setRead([item.id], true),
      },
      nav(
        { class: "reader-nav", "aria-label": "Article navigation" },
        a({ class: "back", href: href(backRoute) }, Icon("left", { size: 16 }), `Back to ${listLabel(backRoute, app)}`),
        div({ class: "pager" }, PagerLink(previousId, "prev"), PagerLink(nextId, "next")),
      ),
      header(
        feed
          ? a({ class: "source", href: href({ name: "feed", feedId: feed.id }) }, Monogram(feed), source)
          : span({ class: "source" }, source),
        h1({ id: "view-title", tabindex: "-1" }, item.title),
        p(
          { class: "byline" },
          item.author ? `${item.author} · ` : "",
          time({ datetime: new Date(itemTime(item)).toISOString() }, fullDate(item.published)),
        ),
        div(
          { class: "reader-actions" },
          item.link
            ? a(
                { class: "btn btn-primary", href: item.link, target: "_blank", rel: "noopener noreferrer" },
                "Open original",
                Icon("external", { size: 16 }),
                span({ class: "visually-hidden" }, " (new tab)"),
              )
            : undefined,
          SaveButton(item, { label: true }),
          ReadButton(item, { label: true }),
        ),
      ),
      item.content
        ? div({ class: "prose", innerHTML: sanitizeHtml(item.content, base) })
        : div(
            { class: "excerpt-only" },
            item.summary ? p({ class: "summary" }, item.summary) : undefined,
            p({ class: "note" }, `${source} only publishes an excerpt in its feed. Read the full article on its site.`),
          ),
      item.link
        ? p(
            { class: "continue" },
            a({ href: item.link, target: "_blank", rel: "noopener noreferrer" }, `Read on ${source}`, span({ class: "visually-hidden" }, " (new tab)")),
          )
        : undefined,
    );
  };
}

