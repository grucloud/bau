// The items of a feed, with its description and health

import type { AppContext } from "../context";
import { byTime, feedTitle } from "../stores/dataStore";
import empty from "./empty";
import { relativeTime } from "./format";
import icon from "./icons";
import itemList from "./itemList";
import notFound from "./pageNotFound";

export default function feedView(context: AppContext) {
  const { bau, stores } = context;
  const { data } = stores;
  const { div, p, a, span } = bau.tags;
  const { Icon } = icon(context);
  const { Empty } = empty(context);
  const { PageNotFound } = notFound(context);
  const { ItemList } = itemList(context);

  // Description and health of a feed
  const FeedIntro = (feedId: string) =>
    div({ class: "feed-intro" }, () => {
      data.feedsRev.val;
      const feed = data.getFeed(feedId);
      if (!feed) return div();
      const status = data.health(feed);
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

  function PageFeedView({ feedId }: { feedId: string }) {
    const feed = data.getFeed(feedId);
    if (!feed) return PageNotFound({ message: "This feed is not in your subscriptions." });
    return ItemList({
      title: feedTitle(feed),
      intro: FeedIntro(feedId),
      getItems: () => data.feedItems(feedId).slice().sort(byTime),
      feedIds: () => [feedId],
      showCategory: false,
      empty: () => {
        const current = data.getFeed(feedId);
        return current?.error
          ? Empty("alert", "This feed could not be fetched", current.error.message)
          : Empty("inbox", data.prefs.unreadOnly ? "All caught up" : "No items yet", "Nothing to read here for now.");
      },
    });
  }

  return { PageFeedView };
}
