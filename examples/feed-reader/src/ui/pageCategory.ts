// The items of the feeds of a category; "" is the feeds without category

import type { AppContext } from "../context";
import empty from "./empty";
import itemList from "./itemList";

export default function category(context: AppContext) {
  const { bau, config, stores } = context;
  const { data } = stores;
  const { a } = bau.tags;
  const { Empty } = empty(context);
  const { ItemList } = itemList(context);

  // No category: the feeds without one
  function PageCategory({ category = "" }: { category?: string }) {
    const feedIds = () => data.feeds.filter((feed) => feed.category == category).map((feed) => feed.id);
    return ItemList({
      title: category || "Uncategorized",
      getItems: () => data.itemsOfFeeds(feedIds()),
      feedIds,
      showCategory: false,
      empty: () =>
        Empty(
          "folder",
          feedIds().length ? (data.prefs.unreadOnly ? "All caught up" : "No items yet") : "No feeds in this category",
          feedIds().length ? "Nothing to read here for now." : "Assign feeds to this category from the feeds page.",
          a({ class: "btn", href: `${config.base}/feeds` }, "Manage feeds"),
        ),
    });
  }

  return { PageCategory };
}
