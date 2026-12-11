// A list of feed items: all items, a category, a feed, saved items, search
// results. Three layouts: list, compact and cards.
//
// The list shows a snapshot: items arriving from a refresh don't move what
// the user is reading. A banner tells how many new items there are, and
// shows them on demand.

import type { AppContext } from "../context";
import icon from "./icons";
import { feedTitle, itemTime } from "../stores/dataStore";
import type { Feed, Item, Layout } from "../types";
import { badgeCount, colorOf, dayLabel, fullDate, plural, relativeTime, splitMatches } from "./format";

const PAGE_SIZE = 40;

export const itemParts = (context: AppContext) => {
  const { bau, config, announce, stores } = context;
  const { data } = stores;
  const { Icon } = icon(context);
  const { li, article, div, span, h3, a, p, img, time, button, mark } = bau.tags;

  const Monogram = (feed: Feed | undefined, size = "sm") => {
    const name = feed ? feedTitle(feed) : "?";
    return span(
      {
        class: ["monogram", size],
        style: `background-color: ${colorOf(feed?.id ?? name)}`,
        "aria-hidden": "true",
      },
      name.replace(/^(the|a)\s+/i, "").charAt(0).toUpperCase(),
    );
  };

  const Highlighted = (text: string, terms: string[]) =>
    splitMatches(text, terms).map((part) => (part.match ? mark(part.text) : part.text));

  const isRead = (id: string) => (data.marksRev.val, data.isRead(id));
  const isSaved = (id: string) => (data.marksRev.val, data.isSaved(id));

  const SaveButton = (item: Item, { label = false } = {}) =>
    button(
      {
        type: "button",
        class: ["btn", label ? "" : "btn-ghost btn-icon", "save"],
        "aria-pressed": () => String(isSaved(item.id)),
        "aria-label": label ? undefined : `Save “${item.title}”`,
        title: () => (isSaved(item.id) ? "Remove from saved" : "Save for later"),
        onclick: () => {
          const saved = data.toggleSaved(item);
          announce(saved ? "Saved" : "Removed from saved");
        },
      },
      () => Icon("bookmark", { filled: isSaved(item.id) }),
      label ? span(() => (isSaved(item.id) ? "Saved" : "Save")) : undefined,
    );

  const ReadButton = (item: Item, { label = false } = {}) =>
    button(
      {
        type: "button",
        class: ["btn", label ? "" : "btn-ghost btn-icon", "mark-read"],
        "aria-pressed": () => String(isRead(item.id)),
        "aria-label": label ? undefined : `Mark “${item.title}” as read`,
        title: () => (isRead(item.id) ? "Mark as unread" : "Mark as read"),
        onclick: () => data.setRead([item.id], !data.isRead(item.id)),
      },
      Icon("check"),
      label ? span(() => (isRead(item.id) ? "Mark as unread" : "Mark as read")) : undefined,
    );

  const ItemRow = (
    item: Item,
    { layout, showCategory, terms }: { layout: Layout; showCategory: boolean; terms: string[] },
  ) => {
    const feed = data.getFeed(item.feedId);
    const source = feed ? feedTitle(feed) : "Unsubscribed feed";
    const titleId = `title-${item.id.replace(/[^\w-]/g, "-")}`;
    const date = itemTime(item);
    return li(
      {
        class: () => ["item", isRead(item.id) ? "read" : "unread"],
        "data-id": item.id,
      },
      article(
        { "aria-labelledby": titleId },
        layout == "cards" && item.image
          ? img({
              class: "thumbnail",
              src: item.image,
              alt: "",
              loading: "lazy",
              decoding: "async",
              referrerpolicy: "no-referrer",
              onerror: (event: any) => event.target.remove(),
            })
          : undefined,
        div(
          { class: "meta" },
          span({ class: "unread-dot", "aria-hidden": "true" }),
          Monogram(feed),
          span({ class: "source" }, source),
          span({ "aria-hidden": "true" }, "·"),
          time(
            { datetime: new Date(date).toISOString(), title: fullDate(item.published) },
            relativeTime(item.published ?? item.fetchedAt),
          ),
          showCategory && feed?.category
            ? span({ class: "tag" }, feed.category)
            : undefined,
        ),
        h3(
          { class: "title" },
          a(
            { id: titleId, href: `${config.base}/item/${encodeURIComponent(item.id)}` },
            span({ class: "text" }, Highlighted(item.title, terms)),
            span({ class: "visually-hidden" }, () => (isRead(item.id) ? "" : ", unread")),
          ),
        ),
        layout != "compact" && item.summary
          ? p({ class: "excerpt" }, Highlighted(item.summary, terms))
          : undefined,
        div(
          { class: "actions" },
          SaveButton(item),
          ReadButton(item),
          item.link
            ? a(
                {
                  class: "btn btn-ghost btn-icon",
                  href: item.link,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  title: `Open on ${source}`,
                  "aria-label": `Open “${item.title}” on ${source} (new tab)`,
                  onclick: () => data.setRead([item.id], true),
                },
                Icon("external"),
              )
            : undefined,
        ),
      ),
    );
  };

  return { Monogram, Highlighted, SaveButton, ReadButton, ItemRow };
};

export type ItemListProps = {
  title: string;
  // The items of the view, newest first; can read states (filters)
  getItems: () => Item[];
  // Shown above the list: filters, description
  intro?: HTMLElement;
  empty: () => HTMLElement;
  showCategory?: boolean;
  terms?: string[];
  // Feeds refreshed by the refresh button of the view
  feedIds?: () => string[];
  // Group the items by day
  groupByDay?: boolean;
};

export default function itemList(context: AppContext) {
  const { bau, css, window, refresher, announce, showToast, stores } = context;
  const { data, list } = stores;
  const { Icon } = icon(context);
  const { section, header, div, h1, h2, ul, span, button } = bau.tags;
  const { ItemRow } = itemParts(context);

  const className = css`
    .list-header {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: var(--space-3);
      padding: var(--space-5) var(--space-6) var(--space-4);
      border-bottom: 1px solid var(--color-border-subtle);
      h1 {
        display: flex;
        align-items: baseline;
        gap: var(--space-3);
        font-size: var(--text-xl);
        font-weight: var(--font-semibold);
        line-height: var(--leading-snug);
        &:focus {
          outline: none;
        }
      }
      .count {
        font-size: var(--text-sm);
        font-weight: var(--font-regular);
        color: var(--color-text-tertiary);
      }
    }
    .toolbar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: var(--space-2);
    }
    .segmented {
      display: inline-flex;
      border: 1px solid var(--color-border);
      border-radius: var(--radius-md);
      overflow: hidden;
      .btn {
        border: none;
        border-radius: 0;
        min-height: 2.125rem;
      }
      .btn + .btn {
        border-left: 1px solid var(--color-border);
      }
    }
    .intro {
      padding: var(--space-4) var(--space-6) 0;
    }
    .new-items {
      display: flex;
      justify-content: center;
      padding: var(--space-2);
      background-color: var(--color-accent-subtle);
      border-bottom: 1px solid var(--color-border-subtle);
      button {
        display: inline-flex;
        align-items: center;
        gap: var(--space-2);
        border: none;
        background: none;
        color: var(--color-accent);
        font-size: var(--text-sm);
        font-weight: var(--font-medium);
        cursor: pointer;
      }
    }
    .day {
      padding: var(--space-5) var(--space-6) var(--space-1);
      font-size: var(--text-xs);
      font-weight: var(--font-semibold);
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: var(--color-text-tertiary);
    }
    .items {
      list-style: none;
      margin: 0;
      padding: 0;
    }
    .item {
      position: relative;
      content-visibility: auto;
      contain-intrinsic-size: auto 7rem;
      border-bottom: 1px solid var(--color-border-subtle);
      transition: background-color 0.15s;
      article {
        display: grid;
        grid-template-columns: 1fr auto;
        column-gap: var(--space-3);
        padding: var(--space-4) var(--space-6) var(--space-4) var(--space-8);
      }
      &:hover,
      &:focus-within {
        background-color: var(--color-bg-secondary);
      }
      &:focus-within {
        box-shadow: inset 3px 0 0 var(--color-accent);
      }
    }
    .meta {
      grid-column: 1;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: var(--space-2);
      font-size: var(--text-xs);
      color: var(--color-text-tertiary);
      .source {
        font-weight: var(--font-medium);
        color: var(--color-text-secondary);
      }
    }
    .unread-dot {
      position: absolute;
      left: var(--space-3);
      top: 1.45rem;
      width: 0.5rem;
      height: 0.5rem;
      border-radius: var(--radius-full);
      background-color: var(--color-unread-indicator);
      transition: opacity 0.2s, transform 0.2s;
    }
    .tag {
      padding: 0 var(--space-2);
      border-radius: var(--radius-sm);
      background-color: var(--color-bg-tertiary);
      color: var(--color-text-secondary);
      font-size: var(--text-xs);
    }
    .title {
      grid-column: 1;
      margin-top: var(--space-1);
      font-size: var(--text-base);
      font-weight: var(--font-semibold);
      line-height: var(--leading-normal);
      a {
        color: var(--color-text-primary);
        text-decoration: none;
        &:hover {
          color: var(--color-accent);
          text-decoration: underline;
        }
      }
    }
    .excerpt {
      grid-column: 1;
      margin-top: var(--space-1);
      font-size: var(--text-sm);
      line-height: var(--leading-relaxed);
      color: var(--color-text-secondary);
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
    mark {
      background-color: color-mix(in srgb, var(--color-warning) 30%, transparent);
      color: inherit;
      border-radius: 2px;
    }
    .actions {
      grid-column: 2;
      grid-row: 1 / span 3;
      display: flex;
      align-items: flex-start;
      gap: var(--space-1);
      opacity: 0;
      transition: opacity 0.15s;
      .btn[aria-pressed="true"] {
        border-color: transparent;
        background: none;
      }
    }
    .item:hover .actions,
    .item:focus-within .actions,
    .actions:has([aria-pressed="true"]) {
      opacity: 1;
    }
    .item.read {
      .unread-dot {
        opacity: 0;
        transform: scale(0);
      }
      .title a {
        font-weight: var(--font-medium);
        color: var(--color-text-secondary);
      }
      .excerpt {
        color: var(--color-text-tertiary);
      }
    }

    /* Compact: one line per item */
    &.compact {
      .item article {
        grid-template-columns: auto 1fr auto;
        align-items: center;
        padding-block: var(--space-2);
      }
      .item {
        contain-intrinsic-size: auto 2.5rem;
      }
      .unread-dot {
        top: 50%;
        translate: 0 -50%;
      }
      .meta {
        grid-column: 1;
        flex-wrap: nowrap;
        width: 13rem;
        .tag,
        .source + span {
          display: none;
        }
        .source {
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          max-width: 7rem;
        }
      }
      .title {
        grid-column: 2;
        margin: 0;
        font-size: var(--text-sm);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .actions {
        grid-column: 3;
        grid-row: 1;
      }
    }

    /* Cards: a grid, with the image of the item */
    &.cards {
      .items {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(16rem, 1fr));
        gap: var(--space-4);
        padding: var(--space-2) var(--space-6) var(--space-4);
      }
      .item {
        border: 1px solid var(--color-border);
        border-radius: var(--radius-lg);
        background-color: var(--color-surface);
        overflow: hidden;
        contain-intrinsic-size: auto 18rem;
        &:hover,
        &:focus-within {
          box-shadow: var(--shadow-md);
        }
        article {
          height: 100%;
          grid-template-columns: 1fr auto;
          grid-template-rows: auto auto auto 1fr;
          padding: 0 var(--space-4) var(--space-4);
        }
      }
      .thumbnail {
        grid-column: 1 / -1;
        justify-self: stretch;
        width: auto;
        max-width: none;
        margin: 0 calc(-1 * var(--space-4)) var(--space-3);
        aspect-ratio: 16 / 9;
        object-fit: cover;
        background-color: var(--color-bg-tertiary);
      }
      .item article > .meta:first-child {
        margin-top: var(--space-4);
      }
      .unread-dot {
        position: static;
      }
      .excerpt {
        -webkit-line-clamp: 3;
      }
      .actions {
        grid-column: 1 / -1;
        grid-row: auto;
        align-self: end;
        margin-top: var(--space-3);
        opacity: 1;
      }
    }

    .more {
      display: flex;
      justify-content: center;
      padding: var(--space-6);
    }
    .empty {
      display: grid;
      justify-items: center;
      gap: var(--space-3);
      max-width: 28rem;
      margin: var(--space-16) auto;
      padding: 0 var(--space-6);
      text-align: center;
      color: var(--color-text-secondary);
      .icon {
        color: var(--color-text-tertiary);
      }
      h2 {
        font-size: var(--text-lg);
        font-weight: var(--font-semibold);
        color: var(--color-text-primary);
      }
    }
    .skeleton {
      padding: var(--space-4) var(--space-6) var(--space-4) var(--space-8);
      border-bottom: 1px solid var(--color-border-subtle);
      span {
        display: block;
        height: 0.75rem;
        margin-top: var(--space-2);
        border-radius: var(--radius-sm);
        background: linear-gradient(90deg, var(--color-bg-tertiary), var(--color-bg-secondary), var(--color-bg-tertiary));
        background-size: 200% 100%;
        animation: shimmer 1.4s infinite;
      }
      span:nth-child(1) {
        width: 30%;
      }
      span:nth-child(2) {
        width: 70%;
        height: 1rem;
      }
      span:nth-child(3) {
        width: 90%;
      }
    }
    @keyframes shimmer {
      to {
        background-position: -200% 0;
      }
    }

    @media (max-width: 40rem) {
      .list-header,
      .intro,
      .day {
        padding-inline: var(--space-4);
      }
      .item article {
        padding-inline: var(--space-8) var(--space-4);
      }
      .item article {
        grid-template-columns: 1fr;
      }
      .actions {
        grid-column: 1;
        grid-row: auto;
        margin: var(--space-2) 0 0 calc(-1 * var(--space-2));
        opacity: 1;
      }
      &.compact .item article {
        grid-template-columns: auto 1fr;
      }
      &.compact .actions {
        display: none;
      }
      &.compact .meta {
        width: auto;
        .source {
          display: none;
        }
      }
      &.cards .items {
        padding-inline: var(--space-4);
      }
    }
  `;

  const LAYOUTS: { layout: "list" | "compact" | "cards"; label: string; icon: "list" | "compact" | "cards" }[] = [
    { layout: "list", label: "List", icon: "list" },
    { layout: "compact", label: "Compact", icon: "compact" },
    { layout: "cards", label: "Cards", icon: "cards" },
  ];

  const Skeleton = () =>
    div(
      { "aria-hidden": "true" },
      [1, 2, 3, 4, 5].map(() => div({ class: "skeleton" }, span(), span(), span())),
    );

  function ItemList({
    title,
    getItems,
    intro,
    empty,
    showCategory = true,
    terms = [],
    feedIds,
    groupByDay = true,
  }: ItemListProps) {
    // The snapshot shown
    let snapshot: Item[] = [];
    let snapshotIds = new Set<string>();
    // Feeds that had items when the snapshot was taken: the items of the
    // others are their first fetch, shown without asking
    let feedsWithItems = new Set<string>();
    let revision = 0;
    const applied = bau.state(0);
    const shown = bau.state(PAGE_SIZE);
    // The list, for the back link of the reader
    const hrefAtCreation = window.location.pathname;

    const filtered = () => {
      const list = getItems();
      return data.prefs.unreadOnly ? list.filter((item) => !data.isRead(item.id)) : list;
    };

    // The first fetch of the feeds of the view is running: they have no
    // items yet, read or not. A view without feeds, like the saved items,
    // waits for the first fetch of any feed.
    const firstLoad = () => {
      const fetching = data.fetching.val;
      if (!feedIds) return fetching.length > 0 && !data.allItems().length;
      const ids = feedIds();
      return ids.some((id) => fetching.includes(id)) && !data.itemsOfFeeds(ids).length;
    };

    const apply = () => {
      shown.val = PAGE_SIZE;
      applied.val = ++revision;
    };

    // The snapshot is recomputed when the list is invalidated or applied.
    // Both the banner and the list call this: whichever renders first
    // computes it.
    let snapshotKey = "";
    const ensureSnapshot = () => {
      const key = `${data.listRev.val}:${applied.val}`;
      if (key == snapshotKey) return;
      snapshotKey = key;
      snapshot = filtered();
      snapshotIds = new Set(snapshot.map((item) => item.id));
      feedsWithItems = new Set(data.feeds.filter((feed) => data.feedItems(feed.id).length).map((feed) => feed.id));
      list.last.val = { href: hrefAtCreation, title, ids: snapshot.map((item) => item.id) };
    };

    const markAllRead = () => {
      const ids = filtered()
        .map((item) => item.id)
        .filter((id) => !data.isRead(id));
      if (!ids.length) {
        announce("Nothing to mark: everything is read");
        return;
      }
      data.setRead(ids, true);
      const message = `Marked ${plural(ids.length, "item")} as read`;
      announce(message);
      showToast({
        message,
        actionLabel: "Undo",
        action: () => {
          data.setRead(ids, false);
          announce("Undone");
        },
      });
    };

    const refreshing = bau.state(false);
    const refresh = async () => {
      if (!feedIds) return;
      refreshing.val = true;
      announce("Refreshing…");
      const added = await refresher.refreshAll(feedIds());
      refreshing.val = false;
      announce(added ? `Refresh complete: ${plural(added, "new item")}` : "Refresh complete: no new items");
    };

    const Groups = (items: Item[], layout: Layout) => {
      if (!groupByDay) {
        return ul(
          { class: "items", role: "list" },
          items.map((item) => ItemRow(item, { layout, showCategory, terms })),
        );
      }
      const groups: { label: string; items: Item[] }[] = [];
      for (const item of items) {
        const label = dayLabel(itemTime(item));
        const last = groups[groups.length - 1];
        if (last?.label == label) last.items.push(item);
        else groups.push({ label, items: [item] });
      }
      return groups.map(({ label, items }) =>
        section(
          { "aria-label": label },
          h2({ class: "day" }, label),
          ul(
            { class: "items", role: "list" },
            items.map((item) => ItemRow(item, { layout, showCategory, terms })),
          ),
        ),
      );
    };

    const Items = () => {
      ensureSnapshot();
      const limit = shown.val;
      if (!snapshot.length) {
        return div(() => (firstLoad() ? Skeleton() : empty()));
      }
      const layout = data.prefs.layout;
      return div(
        { class: "list" },
        Groups(snapshot.slice(0, limit), layout),
        snapshot.length > limit
          ? div(
              { class: "more" },
              button(
                {
                  type: "button",
                  class: "btn",
                  onclick: () => {
                    const first = limit;
                    shown.val = limit + PAGE_SIZE;
                    // Keep the keyboard focus: move it to the first new item
                    requestAnimationFrame(() =>
                      requestAnimationFrame(() =>
                        (document.querySelectorAll<HTMLElement>("main .item .title a")[first])?.focus(),
                      ),
                    );
                  },
                },
                `Show more (${snapshot.length - limit} left)`,
              ),
            )
          : undefined,
      );
    };

    const NewItemsBanner = () => {
      data.itemsRev.val;
      ensureSnapshot();
      const missing = filtered().filter((item) => !snapshotIds.has(item.id));
      if (!missing.length) return div();
      if (!snapshot.length || missing.some((item) => !feedsWithItems.has(item.feedId))) {
        // First items of a feed: shown as they arrive
        queueMicrotask(apply);
        return div();
      }
      const fresh = missing.length;
      return div(
        { class: "new-items" },
        button(
          {
            type: "button",
            onclick: () => {
              apply();
              announce(`Showing ${plural(fresh, "new item")}`);
            },
          },
          Icon("up", { size: 16 }),
          `${plural(fresh, "new item")} — show`,
        ),
      );
    };

    const unreadCount = () => {
      data.marksRev.val;
      data.itemsRev.val;
      return getItems().filter((item) => !data.isRead(item.id)).length;
    };

    return section(
      {
        class: () => {
          data.listRev.val;
          return [className, data.prefs.layout];
        },
        "aria-labelledby": "view-title",
      },
      header(
        { class: "list-header" },
        h1(
          { id: "view-title", tabindex: "-1" },
          title,
          span({ class: "count" }, () => `${badgeCount(unreadCount())} unread`),
        ),
        div(
          { class: "toolbar" },
          div(
            { class: "segmented", role: "group", "aria-label": "Layout" },
            LAYOUTS.map(({ layout, label, icon }) =>
              button(
                {
                  type: "button",
                  class: "btn btn-icon",
                  title: `${label} layout`,
                  "aria-label": label,
                  "aria-pressed": () => (data.listRev.val, String(data.prefs.layout == layout)),
                  onclick: () => {
                    data.setPrefs({ layout });
                    announce(`${label} layout`);
                  },
                },
                Icon(icon),
              ),
            ),
          ),
          button(
            {
              type: "button",
              class: "btn",
              "aria-pressed": () => (data.listRev.val, String(data.prefs.unreadOnly)),
              onclick: () => data.setPrefs({ unreadOnly: !data.prefs.unreadOnly }),
            },
            "Unread only",
          ),
          feedIds
            ? button(
                {
                  type: "button",
                  class: "btn",
                  disabled: () => refreshing.val,
                  onclick: refresh,
                },
                () => Icon("refresh", { size: 16 }),
                () => (refreshing.val ? "Refreshing…" : "Refresh"),
              )
            : undefined,
          button({ type: "button", class: "btn", onclick: markAllRead }, Icon("checkAll", { size: 16 }), "Mark all as read"),
        ),
      ),
      intro ? div({ class: "intro" }, intro) : undefined,
      NewItemsBanner,
      Items,
    );
  }

  // The class styles the items, also outside of an ItemList (digest)
  return { ItemList, listClass: className };
}

