// The app layout: top bar, sidebar with categories and feeds, the current
// view, keyboard shortcuts, live region and toast.

import type { App } from "../app";
import { href, type Route } from "../router";
import { feedTitle } from "../store";
import { badgeCount, plural, relativeTime } from "./format";
import { createItemParts } from "./itemList";
import createManage from "./manage";
import createReader from "./reader";
import createViews from "./views";

export const sameRoute = (a: Route, b: Route) => JSON.stringify(a) == JSON.stringify(b);

export default function createShell(app: App) {
  const { store, router, refresher, Icon, navOpen } = app;
  const { bau, css, window } = app.context;
  const {
    div,
    header,
    a,
    nav,
    ul,
    li,
    span,
    button,
    form,
    label,
    input,
    kbd,
    aside,
    main,
    h2,
    p,
    dialog,
    table,
    tbody,
    tr,
    th,
    td,
  } = bau.tags;

  const views = createViews(app);
  const Reader = createReader(app);
  const Manage = createManage(app);
  const { Monogram } = createItemParts(app);

  const className = css`
    --topbar-height: 3.5rem;
    min-height: 100vh;
    .skip-link {
      position: absolute;
      left: var(--space-2);
      top: -10rem;
      z-index: 100;
      padding: var(--space-2) var(--space-3);
      border-radius: var(--radius-md);
      background-color: var(--color-accent);
      color: #fff;
      &:focus {
        top: var(--space-2);
      }
    }
    .topbar {
      position: sticky;
      top: 0;
      z-index: 20;
      display: flex;
      align-items: center;
      gap: var(--space-3);
      height: var(--topbar-height);
      padding: 0 var(--space-4);
      border-bottom: 1px solid var(--color-border);
      background-color: color-mix(in srgb, var(--color-bg-primary) 92%, transparent);
      backdrop-filter: blur(8px);
    }
    .logo {
      display: flex;
      align-items: center;
      gap: var(--space-2);
      color: var(--color-text-primary);
      font-weight: var(--font-bold);
      font-size: 1.125rem;
      text-decoration: none;
      .mark {
        display: grid;
        place-items: center;
        width: 1.75rem;
        height: 1.75rem;
        border-radius: var(--radius-md);
        background-color: var(--color-accent);
        color: #fff;
      }
    }
    .menu-button {
      display: none;
    }
    .search {
      position: relative;
      flex: 1;
      max-width: 26rem;
      margin-left: auto;
      .icon {
        position: absolute;
        left: var(--space-3);
        top: 50%;
        translate: 0 -50%;
        color: var(--color-text-tertiary);
        pointer-events: none;
      }
      input {
        width: 100%;
        padding-left: 2.25rem;
        padding-right: 2rem;
        background-color: var(--color-bg-secondary);
      }
      kbd {
        position: absolute;
        right: var(--space-2);
        top: 50%;
        translate: 0 -50%;
        padding: 0 0.35rem;
        border: 1px solid var(--color-border);
        border-radius: var(--radius-sm);
        font: var(--text-xs) var(--font-mono);
        color: var(--color-text-tertiary);
      }
    }
    .topbar-actions {
      display: flex;
      gap: var(--space-2);
    }
    .layout {
      display: grid;
      grid-template-columns: var(--sidebar-width) minmax(0, 1fr);
    }
    .sidebar {
      position: sticky;
      top: var(--topbar-height);
      height: calc(100vh - var(--topbar-height));
      overflow-y: auto;
      padding: var(--space-3);
      border-right: 1px solid var(--color-border);
      background-color: var(--color-bg-secondary);
      font-size: var(--text-sm);
      h2 {
        margin: var(--space-5) var(--space-3) var(--space-2);
        font-size: var(--text-xs);
        font-weight: var(--font-semibold);
        letter-spacing: 0.06em;
        text-transform: uppercase;
        color: var(--color-text-tertiary);
      }
      ul {
        list-style: none;
        margin: 0;
        padding: 0;
      }
      .feeds {
        margin-left: var(--space-4);
      }
    }
    .nav-link {
      display: flex;
      align-items: center;
      gap: var(--space-2);
      min-height: 2rem;
      padding: var(--space-1) var(--space-3);
      border-radius: var(--radius-md);
      color: var(--color-text-secondary);
      text-decoration: none;
      .label {
        flex: 1;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .count {
        font-size: var(--text-xs);
        color: var(--color-text-tertiary);
        font-variant-numeric: tabular-nums;
      }
      .warn {
        color: var(--color-error);
      }
      &:hover {
        background-color: var(--color-bg-tertiary);
        color: var(--color-text-primary);
      }
      &[aria-current="page"] {
        background-color: var(--color-accent-subtle);
        color: var(--color-accent);
        font-weight: var(--font-medium);
        .count {
          color: var(--color-accent);
        }
      }
      &.category {
        font-weight: var(--font-medium);
        color: var(--color-text-primary);
      }
      .dot {
        width: 0.5rem;
        height: 0.5rem;
        border-radius: var(--radius-full);
      }
    }
    .sidebar-footer {
      margin-top: var(--space-5);
      padding: var(--space-3);
      border-top: 1px solid var(--color-border);
      font-size: var(--text-xs);
      color: var(--color-text-tertiary);
      a {
        display: flex;
        align-items: center;
        gap: var(--space-2);
        color: var(--color-text-secondary);
        text-decoration: none;
        &:hover {
          color: var(--color-accent);
        }
      }
      .ok {
        color: var(--color-success);
      }
      .error {
        color: var(--color-error);
      }
      p {
        margin-top: var(--space-2);
      }
    }
    .backdrop {
      display: none;
    }
    main {
      min-width: 0;
      &:focus {
        outline: none;
      }
    }
    .feed-intro {
      font-size: var(--text-sm);
      color: var(--color-text-secondary);
      .status {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: var(--space-2);
        margin-top: var(--space-1);
        color: var(--color-text-tertiary);
        &.active .icon {
          color: var(--color-success);
        }
        &.stale .icon {
          color: var(--color-warning);
        }
        &.error {
          color: var(--color-error);
        }
      }
    }
    .filters {
      display: flex;
      flex-wrap: wrap;
      gap: var(--space-3);
      .field {
        min-width: 12rem;
      }
    }
    .recent ul {
      list-style: none;
      padding: 0;
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: var(--space-2);
      margin-top: var(--space-2);
    }
    .plain-header {
      padding: var(--space-5) var(--space-6) var(--space-4);
      h1 {
        font-size: var(--text-xl);
        &:focus {
          outline: none;
        }
      }
    }
    .toast {
      position: fixed;
      left: 50%;
      bottom: var(--space-6);
      z-index: 50;
      translate: -50% 0;
      display: flex;
      align-items: center;
      gap: var(--space-4);
      padding: var(--space-3) var(--space-4);
      border-radius: var(--radius-lg);
      background-color: var(--color-text-primary);
      color: var(--color-bg-primary);
      box-shadow: var(--shadow-lg);
      font-size: var(--text-sm);
      animation: toast-in 0.2s ease-out;
      button {
        border: none;
        background: none;
        color: inherit;
        font-weight: var(--font-semibold);
        text-decoration: underline;
        cursor: pointer;
      }
    }
    @keyframes toast-in {
      from {
        opacity: 0;
        translate: -50% 0.5rem;
      }
    }
    dialog {
      width: min(32rem, calc(100% - 2rem));
      padding: var(--space-6);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-lg);
      background-color: var(--color-surface);
      color: var(--color-text-primary);
      box-shadow: var(--shadow-lg);
      &::backdrop {
        background-color: rgb(0 0 0 / 0.4);
      }
      h2 {
        font-size: var(--text-lg);
        font-weight: var(--font-semibold);
      }
      table {
        width: 100%;
        margin-top: var(--space-4);
        border-collapse: collapse;
        font-size: var(--text-sm);
      }
      th {
        text-align: left;
        font-weight: var(--font-regular);
        padding: var(--space-1) 0;
      }
      td {
        color: var(--color-text-secondary);
      }
      kbd {
        display: inline-block;
        min-width: 1.5rem;
        padding: 0 0.35rem;
        border: 1px solid var(--color-border);
        border-bottom-width: 2px;
        border-radius: var(--radius-sm);
        font: var(--text-xs) var(--font-mono);
        text-align: center;
      }
      .close {
        position: absolute;
        top: var(--space-3);
        right: var(--space-3);
      }
    }

    @media (max-width: 64rem) {
      .menu-button {
        display: inline-flex;
      }
      .layout {
        grid-template-columns: minmax(0, 1fr);
      }
      .sidebar {
        position: fixed;
        z-index: 40;
        top: 0;
        left: 0;
        height: 100vh;
        width: min(var(--sidebar-width), 85vw);
        translate: -100% 0;
        visibility: hidden;
        transition:
          translate 0.2s ease-out,
          visibility 0.2s;
        box-shadow: var(--shadow-lg);
      }
      &.nav-open .sidebar {
        translate: 0 0;
        visibility: visible;
      }
      &.nav-open .backdrop {
        display: block;
        position: fixed;
        inset: 0;
        z-index: 30;
        border: none;
        background-color: rgb(0 0 0 / 0.35);
      }
    }
    @media (max-width: 40rem) {
      .topbar {
        gap: var(--space-2);
        padding: 0 var(--space-2);
      }
      .logo .name {
        display: none;
      }
      .search kbd {
        display: none;
      }
      .topbar-actions .label {
        display: none;
      }
    }
  `;

  const isCurrent = (target: Route) => sameRoute(router.route.val, target);

  const NavLink = (
    target: Route,
    {
      icon,
      label: text,
      count,
      extra,
      className: linkClass = "",
    }: {
      icon?: Element;
      label: string | (() => string);
      count?: () => string;
      extra?: () => HTMLElement | string;
      className?: string;
    },
  ) =>
    a(
      {
        class: ["nav-link", linkClass],
        href: href(target),
        "aria-current": () => (isCurrent(target) ? "page" : "false"),
      },
      icon,
      span({ class: "label" }, text),
      extra ? span(extra) : undefined,
      count ? span({ class: "count" }, count) : undefined,
    );

  const counts = () => store.counts.val;

  const Sidebar = () =>
    aside(
      {
        id: "sidebar",
        class: "sidebar",
        "aria-label": "Navigation",
        onclick: (event: MouseEvent) => {
          if ((event.target as HTMLElement).closest("a")) navOpen.val = false;
        },
      },
      nav(
        { "aria-label": "Main" },
        ul(
          { role: "list" },
          li(NavLink({ name: "all" }, { icon: Icon("inbox"), label: "All items", count: () => badgeCount(counts().unread) })),
          li(NavLink({ name: "digest" }, { icon: Icon("digest"), label: "Digest" })),
          li(NavLink({ name: "saved" }, { icon: Icon("bookmark"), label: "Saved", count: () => badgeCount(counts().saved) })),
          li(
            NavLink(
              { name: "feeds" },
              {
                icon: Icon("settings"),
                label: "Manage feeds",
                extra: () => {
                  store.feedsRev.val;
                  const errors = store.feeds.filter((feed) => store.health(feed) == "error").length;
                  return errors ? span({ class: "warn", title: `${plural(errors, "feed")} with errors` }, Icon("alert", { size: 14 }), span({ class: "visually-hidden" }, `, ${plural(errors, "feed")} with errors`)) : "";
                },
              },
            ),
          ),
        ),
      ),
      nav({ "aria-labelledby": "categories-heading" }, h2({ id: "categories-heading" }, "Categories"), () => {
        store.feedsRev.val;
        const groups = [...store.categories, ""]
          .map((category) => ({ category, feeds: store.feeds.filter((feed) => feed.category == category) }))
          .filter(({ category, feeds }) => category || feeds.length);
        return ul(
          { role: "list" },
          groups.map(({ category, feeds }) =>
            li(
              NavLink(
                { name: "category", category },
                {
                  className: "category",
                  icon: span({ class: "dot", style: `background-color: ${categoryColor(category)}`, "aria-hidden": "true" }),
                  label: category || "Uncategorized",
                  count: () => badgeCount(counts().byCategory.get(category)?.unread ?? 0),
                },
              ),
              feeds.length
                ? ul(
                    { class: "feeds", role: "list" },
                    feeds.map((feed) =>
                      li(
                        NavLink(
                          { name: "feed", feedId: feed.id },
                          {
                            icon: Monogram(feed),
                            label: feedTitle(feed),
                            extra: () => {
                              store.feedsRev.val;
                              const current = store.getFeed(feed.id);
                              return current && store.health(current) == "error"
                                ? span({ class: "warn", title: current.error?.message }, Icon("alert", { size: 12 }), span({ class: "visually-hidden" }, ", fetch error"))
                                : "";
                            },
                            count: () => badgeCount(counts().byFeed.get(feed.id)?.unread ?? 0),
                          },
                        ),
                      ),
                    ),
                  )
                : undefined,
            ),
          ),
        );
      }),
      div({ class: "sidebar-footer" }, () => {
        store.feedsRev.val;
        const errors = store.feeds.filter((feed) => store.health(feed) == "error").length;
        const lastFetched = Math.max(0, ...store.feeds.map((feed) => feed.lastFetched ?? 0));
        return div(
          a(
            { href: href({ name: "feeds" }) },
            errors
              ? span({ class: "error" }, Icon("alert", { size: 16 }))
              : span({ class: "ok" }, Icon("ok", { size: 16 })),
            errors ? `${plural(errors, "feed")} with errors` : "All feeds healthy",
          ),
          p(lastFetched ? `Updated ${relativeTime(lastFetched)}` : "Not updated yet"),
        );
      }),
    );

  const CATEGORY_COLORS = ["#3b82f6", "#ec4899", "#f59e0b", "#6366f1", "#a855f7", "#14b8a6", "#ef4444", "#84cc16"];
  const categoryColor = (category: string) => {
    const index = store.categories.indexOf(category);
    return index < 0 ? "#94a3b8" : CATEGORY_COLORS[index % CATEGORY_COLORS.length];
  };

  // Typing in the search box shows the results as you type; the focus
  // stays in the box
  let keepFocus = false;
  let searchTimer: ReturnType<typeof setTimeout> | undefined;

  const SearchBox = () =>
    form(
      {
        class: "search",
        role: "search",
        onsubmit: (event: SubmitEvent) => {
          event.preventDefault();
          const value = ((event.currentTarget as HTMLFormElement).elements.namedItem("q") as HTMLInputElement).value.trim();
          clearTimeout(searchTimer);
          store.addRecentSearch(value);
          router.navigate({ name: "search", query: value });
        },
      },
      label({ for: "search-input", class: "visually-hidden" }, "Search articles"),
      Icon("search", { size: 16 }),
      input({
        id: "search-input",
        name: "q",
        class: "input",
        type: "search",
        placeholder: "Search articles…",
        autocomplete: "off",
        value: (() => {
          const route = router.current();
          return route.name == "search" ? route.query : "";
        })(),
        oninput: (event: any) => {
          const value = event.target.value;
          clearTimeout(searchTimer);
          searchTimer = setTimeout(() => {
            keepFocus = true;
            router.navigate({ name: "search", query: value.trim() }, { replace: router.current().name == "search" });
          }, 200);
        },
      }),
      kbd({ "aria-hidden": "true" }, "/"),
    );

  const refreshAll = async () => {
    app.announce("Refreshing all feeds…");
    const added = await refresher.refreshAll();
    const errors = store.feeds.filter((feed) => store.health(feed) == "error").length;
    const message = `Refresh complete: ${plural(added, "new item")}${errors ? `, ${plural(errors, "feed")} with errors` : ""}`;
    app.announce(message);
    app.showToast({ message });
  };

  const TopBar = () =>
    header(
      { class: "topbar" },
      button(
        {
          type: "button",
          class: "btn btn-ghost btn-icon menu-button",
          "aria-label": "Menu",
          "aria-controls": "sidebar",
          "aria-expanded": () => String(navOpen.val),
          onclick: () => (navOpen.val = !navOpen.val),
        },
        Icon("menu"),
      ),
      a({ class: "logo", href: href({ name: "landing" }) }, span({ class: "mark" }, Icon("rss", { size: 16 })), span({ class: "name" }, "Frontpage")),
      SearchBox(),
      div(
        { class: "topbar-actions" },
        button(
          {
            type: "button",
            class: "btn",
            "aria-label": "Refresh all feeds",
            disabled: () => store.fetching.val.length > 0,
            onclick: refreshAll,
          },
          () => span({ class: store.fetching.val.length ? "spin" : "", style: "display: inline-flex" }, Icon("refresh", { size: 16 })),
          span({ class: "label", "aria-hidden": "true" }, "Refresh"),
        ),
        a({ class: "btn btn-icon", href: href({ name: "feeds" }), title: "Add a feed", "aria-label": "Add a feed" }, Icon("plus", { size: 16 })),
        button(
          {
            type: "button",
            class: "btn btn-icon",
            title: "Keyboard shortcuts (?)",
            "aria-label": "Keyboard shortcuts",
            onclick: () => shortcuts.showModal(),
          },
          Icon("keyboard", { size: 16 }),
        ),
      ),
    );

  const SHORTCUTS: [string[], string][] = [
    [["j"], "Next item"],
    [["k"], "Previous item"],
    [["o", "Enter"], "Open the selected item"],
    [["s"], "Save or unsave the selected item"],
    [["m"], "Mark the selected item read or unread"],
    [["g", "h"], "Go to all items"],
    [["g", "d"], "Go to the digest"],
    [["g", "s"], "Go to saved items"],
    [["g", "f"], "Go to the feeds page"],
    [["/"], "Search"],
    [["?"], "Show this help"],
  ];

  const shortcuts = dialog(
    { "aria-labelledby": "shortcuts-title" },
    h2({ id: "shortcuts-title" }, "Keyboard shortcuts"),
    button(
      {
        type: "button",
        class: "btn btn-ghost btn-icon close",
        "aria-label": "Close",
        onclick: () => shortcuts.close(),
      },
      Icon("close"),
    ),
    table(
      tbody(
        SHORTCUTS.map(([keys, text]) =>
          tr(
            th({ scope: "row" }, keys.map((key, index) => [index ? (keys[0] == "g" ? " then " : " or ") : "", kbd(key)])),
            td(text),
          ),
        ),
      ),
    ),
  ) as HTMLDialogElement;

  // Keyboard navigation in the item list
  const selectable = () => [...document.querySelectorAll<HTMLElement>("main .item[data-id]")];
  let selectedId: string | undefined;
  const currentRow = () => {
    const focused = document.activeElement?.closest<HTMLElement>("main [data-id]");
    if (focused) return focused;
    return selectedId ? document.querySelector<HTMLElement>(`main [data-id="${CSS.escape(selectedId)}"]`) : null;
  };
  const select = (row: HTMLElement) => {
    selectedId = row.dataset.id;
    const link = row.querySelector<HTMLElement>(".title a");
    link?.focus({ preventScroll: true });
    row.scrollIntoView({ block: "nearest" });
  };
  const move = (delta: number) => {
    if (router.current().name == "item") {
      document.querySelector<HTMLAnchorElement>(`main a[rel="${delta > 0 ? "next" : "prev"}"][href]`)?.click();
      return;
    }
    const rows = selectable();
    if (!rows.length) return;
    const current = currentRow();
    const index = current ? rows.indexOf(current) : -1;
    const next = rows[Math.min(Math.max(index + delta, 0), rows.length - 1)] ?? rows[0];
    select(index < 0 ? rows[0] : next);
  };
  const selectedItem = () => {
    const id = currentRow()?.dataset.id;
    return id ? store.findItem(id) : undefined;
  };

  let pendingG = false;
  let pendingTimer: ReturnType<typeof setTimeout> | undefined;
  const onKeydown = (event: KeyboardEvent) => {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
    if (router.current().name == "landing" || shortcuts.open) return;
    const target = event.target as HTMLElement;
    if (target.closest("input, textarea, select, [contenteditable]")) {
      if (event.key == "Escape" && target.id == "search-input") target.blur();
      return;
    }
    if (event.key == "Escape" && navOpen.val) {
      navOpen.val = false;
      document.querySelector<HTMLElement>(".menu-button")?.focus();
      return;
    }
    if (pendingG) {
      pendingG = false;
      clearTimeout(pendingTimer);
      const destinations: Record<string, Route> = {
        h: { name: "all" },
        d: { name: "digest" },
        s: { name: "saved" },
        f: { name: "feeds" },
      };
      const destination = destinations[event.key];
      if (destination) {
        event.preventDefault();
        router.navigate(destination);
      }
      return;
    }
    switch (event.key) {
      case "j":
        move(1);
        break;
      case "k":
        move(-1);
        break;
      case "o": {
        const link = currentRow()?.querySelector<HTMLAnchorElement>(".title a");
        if (link) link.click();
        else return;
        break;
      }
      case "s": {
        const item = selectedItem();
        if (!item) return;
        app.announce(store.toggleSaved(item) ? "Saved" : "Removed from saved");
        break;
      }
      case "m": {
        const item = selectedItem();
        if (!item) return;
        const read = !store.isRead(item.id);
        store.setRead([item.id], read);
        app.announce(read ? "Marked as read" : "Marked as unread");
        break;
      }
      case "/":
        document.getElementById("search-input")?.focus();
        break;
      case "?":
        shortcuts.showModal();
        break;
      case "g":
        pendingG = true;
        pendingTimer = setTimeout(() => (pendingG = false), 1500);
        break;
      default:
        return;
    }
    event.preventDefault();
  };

  const titleOf = (route: Route) => {
    switch (route.name) {
      case "all":
        return "All items";
      case "digest":
        return "Digest";
      case "saved":
        return "Saved";
      case "feeds":
        return "Feeds";
      case "category":
        return route.category || "Uncategorized";
      case "feed": {
        const feed = store.getFeed(route.feedId);
        return feed ? feedTitle(feed) : "Feed";
      }
      case "item":
        return store.findItem(route.itemId)?.title ?? "Article";
      case "search":
        return route.query ? `Search: ${route.query}` : "Search";
      default:
        return "Not found";
    }
  };

  const View = (route: Route) => {
    switch (route.name) {
      case "all":
        return views.AllItems();
      case "digest":
        return views.Digest();
      case "saved":
        return views.Saved();
      case "category":
        return views.Category(route.category);
      case "feed":
        return views.FeedView(route.feedId);
      case "item":
        return Reader(route.itemId);
      case "search":
        return views.Search(route.query);
      case "feeds":
        return Manage();
      default:
        return views.NotFound();
    }
  };

  return function Shell() {
    let first = true;
    window.document.addEventListener("keydown", onKeydown);
    refresher.start();
    return div(
      {
        class: () => [className, navOpen.val ? "nav-open" : ""],
        bauUnmounted: () => {
          window.document.removeEventListener("keydown", onKeydown);
          refresher.stop();
        },
      },
      a(
        {
          class: "skip-link",
          href: "#main",
          onclick: (event: MouseEvent) => {
            event.preventDefault();
            document.getElementById("main")?.focus();
          },
        },
        "Skip to content",
      ),
      TopBar(),
      div(
        { class: "layout" },
        Sidebar(),
        button({ type: "button", class: "backdrop", "aria-label": "Close the menu", tabindex: "-1", onclick: () => (navOpen.val = false) }),
        main({ id: "main", tabindex: "-1" }, () => {
          const route = router.route.val;
          window.document.title = `${titleOf(route)} · Frontpage`;
          const view = View(route);
          // Move the focus to the title of the new view, for keyboard and
          // screen reader users; not on the first load, not while typing a
          // search
          if (!first && !keepFocus) {
            requestAnimationFrame(() => {
              window.scrollTo(0, 0);
              document.getElementById("view-title")?.focus({ preventScroll: true });
            });
          }
          first = false;
          keepFocus = false;
          selectedId = undefined;
          return view;
        }),
      ),
      shortcuts,
      div({ class: "visually-hidden", role: "status", "aria-live": "polite" }, app.announcement),
      () =>
        app.toast.val
          ? div(
              { class: "toast" },
              span(app.toast.val.message),
              app.toast.val.action
                ? button(
                    {
                      type: "button",
                      onclick: () => {
                        app.toast.val?.action?.();
                        app.hideToast();
                      },
                    },
                    app.toast.val.actionLabel,
                  )
                : undefined,
            )
          : div(),
    );
  };
}
