// What is new since the previous visit, per category

import type { AppContext } from "../context";
import { itemTime } from "../stores/dataStore";
import empty from "./empty";
import { fullDate, plural, relativeTime } from "./format";
import itemList, { itemParts } from "./itemList";

export default function digest(context: AppContext) {
  const { bau, css, config, stores } = context;
  const { data } = stores;
  const { div, p, a, span, section, h1, h2, header, ul } = bau.tags;
  const { Empty } = empty(context);
  const { listClass } = itemList(context);
  const { ItemRow } = itemParts(context);

  // Digest: what's new since the previous visit, per category, the newest
  // unread items first. A quick "what did I miss?" before the full list.
  function PageDigest() {
    const lastVisit = data.prefs.lastVisit;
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
        data.itemsRev.val;
        data.listRev.val;
        const groups = ["", ...data.categories]
          .map((category) => {
            const feedIds = data.feeds.filter((feed) => feed.category == category).map((feed) => feed.id);
            const fresh = data.itemsOfFeeds(feedIds).filter(
              (item) => itemTime(item) > since && !data.isRead(item.id),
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
  }

  return { PageDigest };
}
