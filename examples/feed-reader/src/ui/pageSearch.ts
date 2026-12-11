// Search the items of the feeds, in a category or a feed, and a date range

import type { AppContext } from "../context";
import { byTime, feedTitle, itemTime } from "../stores/dataStore";
import empty from "./empty";
import { searchTerms } from "./format";
import itemList from "./itemList";

const DATE_RANGES = [
  { value: "any", label: "Any time", ms: 0 },
  { value: "day", label: "Last 24 hours", ms: 24 * 3600_000 },
  { value: "week", label: "Last 7 days", ms: 7 * 24 * 3600_000 },
  { value: "month", label: "Last 30 days", ms: 30 * 24 * 3600_000 },
];

export default function search(context: AppContext) {
  const { bau, config, window, stores } = context;
  const { data } = stores;
  const { div, p, a, label, select, option, ul, li } = bau.tags;
  const { Empty } = empty(context);
  const { ItemList } = itemList(context);

  function PageSearch({ query = "" }: { query?: string }) {
    // The search box shows the query of the url, unless the user is typing in it
    const searchInput = window.document.getElementById("search-input") as HTMLInputElement | null;
    if (searchInput && window.document.activeElement != searchInput) searchInput.value = query;

    const scope = bau.state("");
    const range = bau.state("any");
    const terms = searchTerms(query);
    const getItems = () => {
      if (!terms.length) return [];
      const [kind, value] = scope.val.split(":");
      const since = DATE_RANGES.find((r) => r.value == range.val)?.ms ?? 0;
      const now = Date.now();
      return data
        .allItems()
        .filter((item) => {
          const feed = data.getFeed(item.feedId);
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
                data.invalidateList();
              },
            },
            option({ value: "" }, "All feeds"),
            data.categories.map((category) => option({ value: `category:${category}` }, `Category: ${category}`)),
            data.feeds.map((feed) => option({ value: `feed:${feed.id}` }, `Feed: ${feedTitle(feed)}`)),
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
                data.invalidateList();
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
              data.prefs.recentSearches.length
                ? div(
                    { class: "recent" },
                    p("Recent searches"),
                    ul(
                      { role: "list" },
                      data.prefs.recentSearches.map((recent) =>
                        li(a({ href: `${config.base}/search/${encodeURIComponent(recent)}` }, recent)),
                      ),
                    ),
                  )
                : "",
            ),
    });
  }

  return { PageSearch };
}
