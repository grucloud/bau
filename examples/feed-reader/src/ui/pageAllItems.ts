// All the items of all the feeds

import type { AppContext } from "../context";
import empty from "./empty";
import icon from "./icons";
import itemList from "./itemList";

export default function allItems(context: AppContext) {
  const { bau, config, stores } = context;
  const { data } = stores;
  const { a } = bau.tags;
  const { Icon } = icon(context);
  const { Empty } = empty(context);
  const { ItemList } = itemList(context);

  const NoFeeds = () =>
    Empty(
      "rss",
      "No feeds yet",
      "Add the feeds of the blogs and newsletters you follow, or start with a curated pack.",
      a({ class: "btn btn-primary", href: `${config.base}/feeds` }, Icon("plus", { size: 16 }), "Add feeds"),
    );

  function PageAllItems() {
    return ItemList({
      title: "All items",
      getItems: () => data.itemsOfFeeds(data.feeds.map((feed) => feed.id)),
      feedIds: () => data.feeds.map((feed) => feed.id),
      empty: () =>
        data.feeds.length
          ? Empty(
              "inbox",
              data.prefs.unreadOnly ? "All caught up" : "No items yet",
              data.prefs.unreadOnly
                ? "Every item is read. Turn off “Unread only” to see them again."
                : "The feeds have no items yet. Try to refresh them.",
            )
          : NoFeeds(),
    });
  }

  return { PageAllItems };
}
