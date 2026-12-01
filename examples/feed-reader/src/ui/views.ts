// The list views: all items, a category, a feed, saved items, search, digest

import type { App } from "../app";
import { feedTitle, itemTime } from "../store";
import type { Item } from "../types";
import { fullDate, plural, relativeTime, searchTerms } from "./format";
import createItemList, { createEmpty, createItemParts } from "./itemList";

const byTime = (a: Item, b: Item) => itemTime(b) - itemTime(a);

export default function createViews(app: App) {
  const { store, Icon } = app;
  const { bau, css, config } = app.context;
  const { div, p, a, label, input, select, option, span, section, h1, h2, header, ul, li } = bau.tags;
  const { ItemList, listClass } = createItemList(app);
  const Empty = createEmpty(app);
  const { ItemRow } = createItemParts(app);

  const itemsOfFeeds = (feedIds: string[]) =>
    feedIds.flatMap((feedId) => store.feedItems(feedId)).sort(byTime);

  const NoFeeds = () =>
    Empty(
      "rss",
      "No feeds yet",
      "Add the feeds of the blogs and newsletters you follow, or start with a curated pack.",
      a({ class: "btn btn-primary", href: `${config.base}/feeds` }, Icon("plus", { size: 16 }), "Add feeds"),
    );

  const AllItems = () =>
    ItemList({
      title: "All items",
      getItems: () => itemsOfFeeds(store.feeds.map((feed) => feed.id)),
      feedIds: () => store.feeds.map((feed) => feed.id),
      empty: () =>
        store.feeds.length
          ? Empty("inbox", store.prefs.unreadOnly ? "All caught up" : "No items yet", store.prefs.unreadOnly ? "Every item is read. Turn off “Unread only” to see them again." : "The feeds have no items yet. Try to refresh them.")
          : NoFeeds(),
    });

  const Category = (category: string) => {
    const feedIds = () =>
      store.feeds.filter((feed) => feed.category == category).map((feed) => feed.id);
    return ItemList({
      title: category || "Uncategorized",
      getItems: () => itemsOfFeeds(feedIds()),
      feedIds,
      showCategory: false,
      empty: () =>
        Empty(
          "folder",
          feedIds().length ? (store.prefs.unreadOnly ? "All caught up" : "No items yet") : "No feeds in this category",
          feedIds().length ? "Nothing to read here for now." : "Assign feeds to this category from the feeds page.",
          a({ class: "btn", href: `${config.base}/feeds` }, "Manage feeds"),
        ),
    });
  };

  const FeedView = (feedId: string) => {
    const feed = store.getFeed(feedId);
    if (!feed) return NotFound("This feed is not in your subscriptions.");
    return ItemList({
      title: feedTitle(feed),
      intro: FeedIntro(feedId),
      getItems: () => store.feedItems(feedId).slice().sort(byTime),
      feedIds: () => [feedId],
      showCategory: false,
      empty: () => {
        const current = store.getFeed(feedId);
        return current?.error
          ? Empty("alert", "This feed could not be fetched", current.error.message)
          : Empty("inbox", store.prefs.unreadOnly ? "All caught up" : "No items yet", "Nothing to read here for now.");
      },
    });
  };

  // Description and health of a feed
  const FeedIntro = (feedId: string) =>
    div({ class: "feed-intro" }, () => {
      store.feedsRev.val;
      const feed = store.getFeed(feedId);
      if (!feed) return div();
      const status = store.health(feed);
      return div(
        feed.description ? p({ class: "description" }, feed.description) : undefined,
        p(
          { class: ["status", status] },
          status == "error" ? Icon("alert", { size: 14 }) : status == "stale" ? Icon("clock", { size: 14 }) : Icon("ok", { size: 14 }),
          span(
            status == "error"
              ? `${feed.error?.message}. Last success: ${feed.lastFetched ? relativeTime(feed.lastFetched) : "never"}`
              : status == "stale"
                ? `No new posts in 30+ days. Checked ${relativeTime(feed.lastFetched)}`
                : status == "pending"
                  ? "Not fetched yet"
                  : `Updated ${relativeTime(feed.lastFetched)}`,
          ),
          feed.siteUrl ? a({ href: feed.siteUrl, target: "_blank", rel: "noopener noreferrer" }, "Visit site") : undefined,
        ),
      );
    });

  const Saved = () => {
    const filter = bau.state("");
    const sort = bau.state(store.prefs.savedSort);
    const getItems = () => {
      const terms = searchTerms(filter.val);
      const entries = store
        .savedItems()
        .filter(({ item }) => terms.every((term) => `${item.title} ${item.summary}`.toLowerCase().includes(term)));
      entries.sort((a, b) => (sort.val == "saved" ? b.savedAt - a.savedAt : itemTime(b.item) - itemTime(a.item)));
      return entries.map(({ item }) => item);
    };
    return ItemList({
      title: "Saved",
      groupByDay: false,
      getItems: () => (store.marksRev.val, getItems()),
      intro: div(
        { class: "filters" },
        div(
          { class: "field" },
          label({ for: "saved-filter" }, "Search saved"),
          input({
            id: "saved-filter",
            class: "input",
            type: "search",
            placeholder: "Title or text",
            oninput: (event: any) => {
              filter.val = event.target.value;
              store.invalidateList();
            },
          }),
        ),
        div(
          { class: "field" },
          label({ for: "saved-sort" }, "Sort by"),
          select(
            {
              id: "saved-sort",
              class: "input",
              onchange: (event: any) => {
                sort.val = event.target.value;
                store.setPrefs({ savedSort: event.target.value });
                store.invalidateList();
              },
            },
            option({ value: "saved", selected: store.prefs.savedSort == "saved" }, "Date saved"),
            option({ value: "published", selected: store.prefs.savedSort == "published" }, "Date published"),
          ),
        ),
      ),
      empty: () =>
        filter.val
          ? Empty("search", "No saved item matches", `Nothing saved matches “${filter.val}”.`)
          : Empty("bookmark", "Nothing saved yet", "Use the bookmark button of an item, or press S, to keep it here for later."),
    });
  };

  const DATE_RANGES = [
    { value: "any", label: "Any time", ms: 0 },
    { value: "day", label: "Last 24 hours", ms: 24 * 3600_000 },
    { value: "week", label: "Last 7 days", ms: 7 * 24 * 3600_000 },
    { value: "month", label: "Last 30 days", ms: 30 * 24 * 3600_000 },
  ];

  const Search = (query: string) => {
    const scope = bau.state("");
    const range = bau.state("any");
    const terms = searchTerms(query);
    const getItems = () => {
      if (!terms.length) return [];
      const [kind, value] = scope.val.split(":");
      const since = DATE_RANGES.find((r) => r.value == range.val)?.ms ?? 0;
      const now = Date.now();
      return store
        .allItems()
        .filter((item) => {
          const feed = store.getFeed(item.feedId);
          if (kind == "feed" && item.feedId != value) return false;
          if (kind == "category" && feed?.category != value) return false;
          if (since && now - itemTime(item) > since) return false;
          const text = `${item.title} ${item.summary}`.toLowerCase();
          return terms.every((term) => text.includes(term));
        })
        .sort(byTime);
    };
    return ItemList({
      title: query ? `Results for “${query}”` : "Search",
      terms,
      getItems,
      intro: div(
        { class: "filters" },
        div(
          { class: "field" },
          label({ for: "search-scope" }, "In"),
          select(
            {
              id: "search-scope",
              class: "input",
              onchange: (event: any) => {
                scope.val = event.target.value;
                store.invalidateList();
              },
            },
            option({ value: "" }, "All feeds"),
            store.categories.map((category) => option({ value: `category:${category}` }, `Category: ${category}`)),
            store.feeds.map((feed) => option({ value: `feed:${feed.id}` }, `Feed: ${feedTitle(feed)}`)),
          ),
        ),
        div(
          { class: "field" },
          label({ for: "search-range" }, "Published"),
          select(
            {
              id: "search-range",
              class: "input",
              onchange: (event: any) => {
                range.val = event.target.value;
                store.invalidateList();
              },
            },
            DATE_RANGES.map(({ value, label }) => option({ value }, label)),
          ),
        ),
      ),
      empty: () =>
        terms.length
          ? Empty(
              "search",
              "No results",
              `Nothing matches “${query}”. Check the spelling, try fewer or other words, or widen the filters.`,
            )
          : Empty(
              "search",
              "Search your feeds",
              "Type in the search box above, or press / to focus it.",
              store.prefs.recentSearches.length
                ? div(
                    { class: "recent" },
                    p("Recent searches"),
                    ul(
                      { role: "list" },
                      store.prefs.recentSearches.map((recent) =>
                        li(a({ href: `${config.base}/search/${encodeURIComponent(recent)}` }, recent)),
                      ),
                    ),
                  )
                : "",
            ),
    });
  };

  // Digest: what's new since the previous visit, per category, the newest
  // unread items first. A quick "what did I miss?" before the full list.
  const Digest = () => {
    const lastVisit = store.prefs.lastVisit;
    // First visit: the last 24 hours
    const since = lastVisit ?? Date.now() - 24 * 3600_000;
    const period = lastVisit ? `since your last visit, ${relativeTime(since)} (${fullDate(since)})` : "in the last 24 hours";
    const PER_CATEGORY = 3;
    const className = css`
      .digest-header {
        padding: var(--space-5) var(--space-6) var(--space-4);
        border-bottom: 1px solid var(--color-border-subtle);
        h1 {
          font-size: var(--text-xl);
          font-weight: var(--font-semibold);
          &:focus {
            outline: none;
          }
        }
        p {
          margin-top: var(--space-1);
          color: var(--color-text-secondary);
          font-size: var(--text-sm);
        }
      }
      .digest-category {
        padding-bottom: var(--space-2);
        header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--space-3);
          padding: var(--space-5) var(--space-6) var(--space-1);
        }
        h2 {
          font-size: var(--text-lg);
          font-weight: var(--font-semibold);
          .count {
            font-size: var(--text-sm);
            font-weight: var(--font-regular);
            color: var(--color-text-tertiary);
          }
        }
        .more-link {
          font-size: var(--text-sm);
        }
      }
      .items {
        list-style: none;
        margin: 0;
        padding: 0;
      }
    `;
    return section(
      { class: [className, listClass, "list"], "aria-labelledby": "view-title" },
      () => {
        store.itemsRev.val;
        store.listRev.val;
        const groups = ["", ...store.categories]
          .map((category) => {
            const feedIds = store.feeds.filter((feed) => feed.category == category).map((feed) => feed.id);
            const fresh = itemsOfFeeds(feedIds).filter(
              (item) => itemTime(item) > since && !store.isRead(item.id),
            );
            return { category, fresh };
          })
          .filter(({ fresh }) => fresh.length);
        const total = groups.reduce((sum, { fresh }) => sum + fresh.length, 0);
        return div(
          header(
            { class: "digest-header" },
            h1({ id: "view-title", tabindex: "-1" }, "Digest"),
            p(
              total ? `${plural(total, "unread item")} published ${period}.` : `Nothing new ${period}.`,
            ),
          ),
          total
            ? groups.map(({ category, fresh }) =>
                section(
                  { class: "digest-category", "aria-label": category || "Uncategorized" },
                  header(
                    h2(category || "Uncategorized", " ", span({ class: "count" }, `· ${fresh.length} new`)),
                    a(
                      { class: "more-link", href: category ? `${config.base}/category/${encodeURIComponent(category)}` : `${config.base}/all` },
                      `See all in ${category || "Uncategorized"}`,
                    ),
                  ),
                  div(
                    { class: "list" },
                    ul(
                      { class: "items", role: "list" },
                      fresh.slice(0, PER_CATEGORY).map((item) => ItemRow(item, { layout: "list", showCategory: false, terms: [] })),
                    ),
                  ),
                ),
              )
            : Empty("ok", "You're all caught up", "Come back later, or browse all items.", a({ class: "btn", href: `${config.base}/all` }, "All items")),
        );
      },
    );
  };

  const NotFound = (message = "This page doesn't exist.") =>
    section(
      { "aria-labelledby": "view-title" },
      header({ class: "plain-header" }, h1({ id: "view-title", tabindex: "-1" }, "Not found")),
      Empty("alert", "Nothing here", message, a({ class: "btn", href: `${config.base}/all` }, "Back to all items")),
    );

  return { AllItems, Category, FeedView, Saved, Search, Digest, NotFound };
}
