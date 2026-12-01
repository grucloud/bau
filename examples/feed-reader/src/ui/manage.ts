// The feeds page: add a feed, discover curated packs, import and export
// OPML, organize categories, see the health of each feed.

import type { App } from "../app";
import { exportOpml, parseOpml } from "../feeds/opml";
import { fetchAndParse } from "../feeds/refresh";
import { href } from "../router";
import { feedIdOf, feedTitle, normalizeUrl, sampleCategories, sampleFeeds } from "../store";
import type { Feed } from "../types";
import { plural, relativeTime } from "./format";
import { createItemParts } from "./itemList";

type ImportEntry = {
  url: string;
  title?: string;
  category: string;
  status: "new" | "subscribed" | "duplicate" | "invalid";
};

type ImportResult = {
  added: number;
  skipped: number;
  invalid: { title: string; url: string; message: string }[];
};

// Run the tasks, at most `limit` at once
const pool = async <T>(tasks: (() => Promise<T>)[], limit = 4) => {
  const results: T[] = [];
  let next = 0;
  const worker = async () => {
    while (next < tasks.length) {
      const index = next++;
      results[index] = await tasks[index]();
    }
  };
  await Promise.all(Array.from({ length: Math.min(limit, tasks.length) }, worker));
  return results;
};

export default function createManage(app: App) {
  const { store, refresher, Icon } = app;
  const { bau, css } = app.context;
  const {
    section,
    header,
    div,
    h1,
    h2,
    h3,
    p,
    form,
    label,
    input,
    select,
    option,
    button,
    ul,
    li,
    a,
    span,
    table,
    thead,
    tbody,
    tr,
    th,
    td,
    strong,
  } = bau.tags;
  const { Monogram } = createItemParts(app);

  // Re-render the lists only when feeds or categories are added, removed,
  // moved or renamed, not on every fetch status change
  const structure = bau.derive(() => {
    store.feedsRev.val;
    return [
      store.categories.join("\n"),
      store.feeds.map((feed) => `${feed.id}:${feed.category}`).join(","),
    ].join("|");
  });

  const className = css`
    max-width: var(--feed-max-width);
    padding: var(--space-5) var(--space-6) var(--space-16);
    > header {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: var(--space-3);
      h1 {
        font-size: var(--text-xl);
        font-weight: var(--font-semibold);
        &:focus {
          outline: none;
        }
      }
      .toolbar {
        display: flex;
        flex-wrap: wrap;
        gap: var(--space-2);
      }
    }
    .health-summary {
      display: flex;
      flex-wrap: wrap;
      gap: var(--space-4);
      margin-top: var(--space-3);
      font-size: var(--text-sm);
      color: var(--color-text-secondary);
      span {
        display: inline-flex;
        align-items: center;
        gap: var(--space-1);
      }
    }
    > section {
      margin-top: var(--space-10);
      > h2 {
        font-size: var(--text-lg);
        font-weight: var(--font-semibold);
      }
      > p {
        margin-top: var(--space-1);
        font-size: var(--text-sm);
        color: var(--color-text-secondary);
      }
    }
    .panel {
      margin-top: var(--space-4);
      padding: var(--space-5);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-lg);
      background-color: var(--color-bg-secondary);
    }
    .add-form {
      display: grid;
      grid-template-columns: 1fr 12rem auto;
      align-items: end;
      gap: var(--space-3);
      .field:first-child .error-text,
      .field:first-child .hint {
        margin-top: var(--space-1);
      }
      @media (max-width: 40rem) {
        grid-template-columns: 1fr;
      }
    }
    .added {
      display: flex;
      align-items: flex-start;
      gap: var(--space-3);
      margin-top: var(--space-4);
      padding: var(--space-3) var(--space-4);
      border-radius: var(--radius-md);
      background-color: var(--color-surface);
      border: 1px solid var(--color-border);
      font-size: var(--text-sm);
      p {
        color: var(--color-text-secondary);
      }
    }
    .packs {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(15rem, 1fr));
      gap: var(--space-4);
      margin-top: var(--space-4);
      list-style: none;
      padding: 0;
    }
    .pack {
      display: grid;
      gap: var(--space-2);
      align-content: space-between;
      padding: var(--space-4);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-lg);
      h3 {
        font-size: var(--text-base);
        font-weight: var(--font-semibold);
      }
      p {
        font-size: var(--text-sm);
        color: var(--color-text-secondary);
      }
    }
    .monogram {
      display: inline-grid;
      place-items: center;
      flex-shrink: 0;
      width: 1.25rem;
      height: 1.25rem;
      border-radius: var(--radius-sm);
      color: #fff;
      font-size: 0.6875rem;
      font-weight: var(--font-bold);
    }
    table {
      width: 100%;
      margin-top: var(--space-3);
      border-collapse: collapse;
      font-size: var(--text-sm);
    }
    th {
      text-align: left;
      font-weight: var(--font-medium);
      color: var(--color-text-tertiary);
    }
    th,
    td {
      padding: var(--space-2) var(--space-2);
      border-bottom: 1px solid var(--color-border-subtle);
      vertical-align: top;
    }
    .feeds-group {
      margin-top: var(--space-6);
      h3 {
        font-size: var(--text-sm);
        font-weight: var(--font-semibold);
        text-transform: uppercase;
        letter-spacing: 0.06em;
        color: var(--color-text-tertiary);
      }
    }
    .feed-row {
      display: grid;
      grid-template-columns: auto 1fr auto;
      gap: var(--space-3);
      align-items: start;
      padding: var(--space-3) 0;
      border-bottom: 1px solid var(--color-border-subtle);
      .name {
        font-weight: var(--font-medium);
        color: var(--color-text-primary);
        text-decoration: none;
        &:hover {
          color: var(--color-accent);
        }
      }
      .url {
        font-size: var(--text-xs);
        color: var(--color-text-tertiary);
        word-break: break-all;
      }
      .actions {
        display: flex;
        flex-wrap: wrap;
        justify-content: flex-end;
        gap: var(--space-1);
      }
      .edit-form,
      .confirm {
        grid-column: 2 / -1;
        display: flex;
        flex-wrap: wrap;
        align-items: end;
        gap: var(--space-2);
      }
      .confirm p {
        flex-basis: 100%;
        font-size: var(--text-sm);
      }
      @media (max-width: 40rem) {
        grid-template-columns: auto 1fr;
        .actions {
          grid-column: 2;
          justify-content: flex-start;
        }
      }
    }
    .status {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: var(--space-1) var(--space-2);
      margin-top: var(--space-1);
      font-size: var(--text-xs);
      color: var(--color-text-tertiary);
      .badge {
        display: inline-flex;
        align-items: center;
        gap: var(--space-1);
        font-weight: var(--font-medium);
      }
      &.active .badge {
        color: var(--color-success);
      }
      &.stale .badge {
        color: var(--color-warning);
      }
      &.error .badge {
        color: var(--color-error);
      }
    }
    .categories {
      list-style: none;
      margin: var(--space-3) 0 0;
      padding: 0;
      li {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: var(--space-2);
        padding: var(--space-2) 0;
        border-bottom: 1px solid var(--color-border-subtle);
      }
      .name {
        flex: 1;
        font-weight: var(--font-medium);
      }
      .count {
        font-size: var(--text-xs);
        color: var(--color-text-tertiary);
      }
    }
    .inline-form {
      display: flex;
      flex-wrap: wrap;
      align-items: end;
      gap: var(--space-2);
      margin-top: var(--space-3);
    }
    .import-summary {
      margin-top: var(--space-3);
      font-size: var(--text-sm);
    }
    .status-new {
      color: var(--color-success);
    }
    .status-subscribed,
    .status-duplicate {
      color: var(--color-text-tertiary);
    }
    .status-invalid {
      color: var(--color-error);
    }
    .result-list {
      margin-top: var(--space-2);
      font-size: var(--text-sm);
    }
    @media (max-width: 40rem) {
      padding-inline: var(--space-4);
    }
  `;

  const StatusIcon = (status: string) =>
    status == "error"
      ? Icon("alert", { size: 14 })
      : status == "active"
        ? Icon("ok", { size: 14 })
        : Icon("clock", { size: 14 });

  const STATUS_LABEL: Record<string, string> = {
    active: "Active",
    stale: "Stale",
    error: "Error",
    pending: "Not fetched yet",
  };

  const CategorySelect = (id: string, value: string, onchange?: (value: string) => void) =>
    select(
      {
        id,
        name: "category",
        class: "input",
        onchange: (event: any) => onchange?.(event.target.value),
      },
      option({ value: "", selected: value == "" }, "Uncategorized"),
      store.categories.map((category) => option({ value: category, selected: value == category }, category)),
    );

  // Add a feed by url, after checking it is a feed
  const AddFeed = () => {
    const status = bau.state<
      | { name: "idle" }
      | { name: "checking" }
      | { name: "error"; message: string }
      | { name: "added"; feedId: string }
    >({ name: "idle" });
    const onsubmit = async (event: SubmitEvent) => {
      event.preventDefault();
      const formEl = event.currentTarget as HTMLFormElement;
      const urlInput = formEl.elements.namedItem("url") as HTMLInputElement;
      const category = (formEl.elements.namedItem("category") as HTMLSelectElement).value;
      let value = urlInput.value.trim();
      if (value && !/^[a-z]+:\/\//i.test(value)) value = `https://${value}`;
      let url: URL | undefined;
      try {
        url = new URL(value);
      } catch {
        url = undefined;
      }
      if (!url || !/^https?:$/.test(url.protocol) || !url.hostname.includes(".") && url.hostname != "localhost") {
        status.val = { name: "error", message: "Enter the address of a feed, like https://example.com/feed.xml" };
        urlInput.focus();
        return;
      }
      if (store.hasFeed(url.href)) {
        status.val = { name: "error", message: "You already follow this feed" };
        urlInput.focus();
        return;
      }
      status.val = { name: "checking" };
      app.announce("Checking the feed…");
      const result = await fetchAndParse(url.href, undefined, { discover: true });
      if (!result.ok || !result.feed) {
        const message = result.ok ? "This is not an RSS or Atom feed" : result.error.message;
        status.val = {
          name: "error",
          message: `${message}. Check the address: it should point to an RSS or Atom feed.`,
        };
        app.announce(`Could not add the feed: ${message}`);
        urlInput.focus();
        return;
      }
      const finalUrl = result.envelope.url;
      if (store.hasFeed(finalUrl)) {
        status.val = { name: "error", message: "You already follow this feed" };
        return;
      }
      const now = Date.now();
      const feed: Feed = {
        ...store.newFeed({
          url: finalUrl,
          title: result.feed.title,
          siteUrl: result.feed.siteUrl,
          description: result.feed.description,
          category,
        }),
        format: result.feed.format,
        lastFetched: now,
        lastAttempt: now,
        etag: result.envelope.etag,
        lastModified: result.envelope.lastModified,
      };
      store.addFeed(feed);
      store.mergeItems(feed.id, result.feed.items);
      store.invalidateList();
      formEl.reset();
      status.val = { name: "added", feedId: feed.id };
      app.announce(`Added ${feedTitle(feed)}, ${plural(result.feed.items.length, "item")}`);
    };
    return div(
      { class: "panel" },
      form(
        { class: "add-form", onsubmit, novalidate: true },
        div(
          { class: "field" },
          label({ for: "feed-url" }, "Feed or site address"),
          input({
            id: "feed-url",
            name: "url",
            class: "input",
            type: "url",
            inputmode: "url",
            autocomplete: "url",
            placeholder: "https://example.com/feed.xml",
            required: true,
            "aria-required": "true",
            "aria-invalid": () => String(status.val.name == "error"),
            "aria-describedby": "feed-url-message",
            oninput: () => {
              if (status.val.name == "error") status.val = { name: "idle" };
            },
          }),
          div({ id: "feed-url-message" }, () =>
            status.val.name == "error"
              ? p({ class: "error-text" }, Icon("alert", { size: 14 }), status.val.message)
              : p({ class: "hint" }, "A site address works too when the site links to its feed."),
          ),
        ),
        div({ class: "field" }, label({ for: "feed-category" }, "Category"), () => (structure.val, CategorySelect("feed-category", ""))),
        button(
          { type: "submit", class: "btn btn-primary", disabled: () => status.val.name == "checking" },
          () => (status.val.name == "checking" ? "Checking…" : "Add feed"),
        ),
      ),
      () => {
        if (status.val.name != "added") return div();
        const feed = store.getFeed(status.val.feedId);
        if (!feed) return div();
        return div(
          { class: "added", role: "status" },
          Monogram(feed, "md"),
          div(
            strong(feedTitle(feed)),
            feed.description ? p(feed.description) : undefined,
            a({ href: href({ name: "feed", feedId: feed.id }) }, `Read ${plural(store.feedItems(feed.id).length, "item")}`),
          ),
        );
      },
    );
  };

  // Curated starter packs: the categories of the sample feeds
  const Discover = () =>
    div(() => {
      structure.val;
      const packs = sampleCategories()
        .map((category) => ({
          category,
          feeds: sampleFeeds().filter((feed) => feed.category == category),
        }))
        .map((pack) => ({ ...pack, missing: pack.feeds.filter((feed) => !store.hasFeed(feed.url)) }));
      if (packs.every((pack) => !pack.missing.length)) {
        return p({ class: "hint" }, "You follow every feed of the starter packs.");
      }
      return ul(
        { class: "packs", role: "list" },
        packs.map(({ category, feeds, missing }) =>
          li(
            { class: "pack" },
            h3(category),
            p(feeds.map((feed) => feed.title).join(", ")),
            missing.length
              ? button(
                  {
                    type: "button",
                    class: "btn",
                    onclick: async () => {
                      for (const feed of missing) store.addFeed(store.newFeed(feed));
                      app.announce(`Added ${plural(missing.length, "feed")} to ${category}`);
                      await refresher.refreshAll(missing.map((feed) => feedIdOf(feed.url)));
                      store.invalidateList();
                    },
                  },
                  Icon("plus", { size: 16 }),
                  `Add ${plural(missing.length, "feed")}`,
                )
              : p({ class: "hint" }, "Added"),
          ),
        ),
      );
    });

  const ImportOpml = () => {
    const preview = bau.state<ImportEntry[] | undefined>(undefined);
    const progress = bau.state("");
    const result = bau.state<ImportResult | undefined>(undefined);
    const error = bau.state("");

    const onFile = async (event: any) => {
      const file: File | undefined = event.target.files?.[0];
      result.val = undefined;
      error.val = "";
      if (!file) return;
      try {
        const entries = parseOpml(await file.text());
        const seen = new Set<string>();
        preview.val = entries.map((entry) => {
          let status: ImportEntry["status"] = "new";
          let url = "";
          try {
            url = normalizeUrl(new URL(entry.url).href);
          } catch {
            status = "invalid";
          }
          const key = url.toLowerCase();
          if (status == "new" && store.hasFeed(url)) status = "subscribed";
          else if (status == "new" && seen.has(key)) status = "duplicate";
          seen.add(key);
          return { url: url || entry.url, title: entry.title, category: entry.category, status };
        });
        app.announce(`${plural(entries.length, "feed")} found in the file`);
      } catch (e: any) {
        preview.val = undefined;
        error.val = e.message;
      }
      event.target.value = "";
    };

    const runImport = async () => {
      const entries = preview.val ?? [];
      const toAdd = entries.filter((entry) => entry.status == "new");
      const invalid: ImportResult["invalid"] = entries
        .filter((entry) => entry.status == "invalid")
        .map((entry) => ({ title: entry.title ?? entry.url, url: entry.url, message: "Not a valid URL" }));
      let done = 0;
      let added = 0;
      progress.val = `Checking 0 of ${toAdd.length} feeds…`;
      await pool(
        toAdd.map((entry) => async () => {
          const fetched = await fetchAndParse(entry.url);
          done++;
          progress.val = `Checking ${done} of ${toAdd.length} feeds…`;
          if (!fetched.ok || !fetched.feed) {
            invalid.push({
              title: entry.title ?? entry.url,
              url: entry.url,
              message: fetched.ok ? "Not an RSS or Atom feed" : fetched.error.message,
            });
            return;
          }
          const now = Date.now();
          const feed: Feed = {
            ...store.newFeed({
              url: entry.url,
              title: entry.title || fetched.feed.title,
              siteUrl: fetched.feed.siteUrl,
              description: fetched.feed.description,
              category: entry.category,
            }),
            title: fetched.feed.title || entry.title || "",
            customTitle: undefined,
            format: fetched.feed.format,
            lastFetched: now,
            lastAttempt: now,
          };
          if (store.addFeed(feed)) {
            store.mergeItems(feed.id, fetched.feed.items);
            added++;
          }
        }),
      );
      store.invalidateList();
      progress.val = "";
      preview.val = undefined;
      const skipped = entries.filter((entry) => entry.status == "subscribed" || entry.status == "duplicate").length;
      result.val = { added, skipped, invalid };
      app.announce(
        `Import done: ${plural(added, "feed")} added, ${plural(skipped, "duplicate")} skipped, ${plural(invalid.length, "invalid feed")}`,
      );
    };

    const STATUS_TEXT = {
      new: "New",
      subscribed: "Already subscribed",
      duplicate: "Duplicate in file",
      invalid: "Invalid URL",
    };

    return div(
      { class: "panel" },
      div(
        { class: "inline-form" },
        div(
          { class: "field" },
          label({ for: "opml-file" }, "Import an OPML file"),
          input({ id: "opml-file", type: "file", accept: ".opml,.xml,text/xml,text/x-opml", onchange: onFile }),
        ),
        button({ type: "button", class: "btn", onclick: exportFile }, Icon("download", { size: 16 }), "Export OPML"),
      ),
      () => (error.val ? p({ class: "error-text", role: "alert" }, Icon("alert", { size: 14 }), error.val) : div()),
      () => {
        const entries = preview.val;
        if (!entries) return div();
        const count = (status: ImportEntry["status"]) => entries.filter((entry) => entry.status == status).length;
        const newCount = count("new");
        return div(
          { class: "import-preview" },
          p(
            { class: "import-summary" },
            `${plural(entries.length, "feed")} in the file: ${newCount} new, ${count("subscribed")} already subscribed, ${count("duplicate")} duplicated, ${count("invalid")} invalid.`,
          ),
          table(
            thead(tr(th({ scope: "col" }, "Feed"), th({ scope: "col" }, "Category"), th({ scope: "col" }, "Status"))),
            tbody(
              entries.map((entry) =>
                tr(
                  td(strong(entry.title ?? "(no title)"), div({ class: "hint" }, entry.url)),
                  td(entry.category || "Uncategorized"),
                  td({ class: `status-${entry.status}` }, STATUS_TEXT[entry.status]),
                ),
              ),
            ),
          ),
          div(
            { class: "inline-form" },
            button(
              { type: "button", class: "btn btn-primary", disabled: () => !!progress.val || !newCount, onclick: runImport },
              () => progress.val || `Import ${plural(newCount, "feed")}`,
            ),
            button({ type: "button", class: "btn", onclick: () => (preview.val = undefined) }, "Cancel"),
          ),
        );
      },
      () => {
        const value = result.val;
        if (!value) return div();
        return div(
          { class: "import-summary", role: "status" },
          p(
            strong("Import done: "),
            `${plural(value.added, "feed")} added, ${plural(value.skipped, "duplicate")} skipped, ${plural(value.invalid.length, "invalid feed")}.`,
          ),
          value.invalid.length
            ? ul(
                { class: "result-list" },
                value.invalid.map((entry) => li(strong(entry.title), `: ${entry.message}`, div({ class: "hint" }, entry.url))),
              )
            : undefined,
        );
      },
    );
  };

  const exportFile = () => {
    const text = exportOpml(
      store.feeds.map((feed) => ({
        url: feed.url,
        title: feedTitle(feed),
        siteUrl: feed.siteUrl,
        category: feed.category,
      })),
      store.categories,
    );
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([text], { type: "text/x-opml" }));
    link.download = "frontpage-subscriptions.opml";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    app.announce(`Exported ${plural(store.feeds.length, "feed")}`);
  };

  const FeedStatus = (feedId: string) =>
    div(() => {
      store.feedsRev.val;
      const fetching = (store.fetching.val, store.isFetching(feedId));
      const feed = store.getFeed(feedId);
      if (!feed) return div();
      const status = store.health(feed);
      return div(
        { class: ["status", status] },
        span(
          { class: "badge" },
          fetching ? Icon("refresh", { size: 14 }) : StatusIcon(status),
          fetching ? "Fetching…" : STATUS_LABEL[status],
        ),
        status == "error" && feed.error ? span(feed.error.message) : undefined,
        span(feed.lastFetched ? `Last fetched ${relativeTime(feed.lastFetched)}` : "Never fetched"),
        status == "error" && feed.error
          ? span(
              feed.error.permanent
                ? "Not retried automatically"
                : feed.nextRetry
                  ? `Next retry ${relativeTime(feed.nextRetry)}`
                  : "",
            )
          : undefined,
        span(plural(store.feedItems(feedId).length, "item")),
      );
    });

  const FeedRow = (feed: Feed) => {
    const mode = bau.state<"view" | "edit" | "confirm">("view");
    const refresh = async () => {
      await refresher.refresh(feed.id);
      const current = store.getFeed(feed.id);
      if (current) {
        const status = store.health(current);
        app.announce(status == "error" ? `${feedTitle(current)}: ${current.error?.message}` : `${feedTitle(current)} refreshed`);
      }
    };
    return li(
      { class: "feed-row", "data-feed": feed.id },
      Monogram(feed, "md"),
      div(
        a({ class: "name", href: href({ name: "feed", feedId: feed.id }) }, () => {
          store.feedsRev.val;
          const current = store.getFeed(feed.id);
          return current ? feedTitle(current) : "";
        }),
        div({ class: "url" }, () => (store.feedsRev.val, store.getFeed(feed.id)?.url ?? "")),
        FeedStatus(feed.id),
      ),
      div(
        { class: "actions" },
        button(
          { type: "button", class: "btn btn-ghost", onclick: refresh, disabled: () => (store.fetching.val, store.isFetching(feed.id)) },
          Icon("refresh", { size: 16 }),
          span({ class: "visually-hidden" }, `Refresh ${feedTitle(feed)}`),
          span({ "aria-hidden": "true" }, "Refresh"),
        ),
        button(
          { type: "button", class: "btn btn-ghost", "aria-expanded": () => String(mode.val == "edit"), onclick: () => (mode.val = mode.val == "edit" ? "view" : "edit") },
          Icon("edit", { size: 16 }),
          span({ class: "visually-hidden" }, `Edit ${feedTitle(feed)}`),
          span({ "aria-hidden": "true" }, "Edit"),
        ),
        button(
          { type: "button", class: "btn btn-ghost", onclick: () => (mode.val = "confirm") },
          Icon("trash", { size: 16 }),
          span({ class: "visually-hidden" }, `Remove ${feedTitle(feed)}`),
          span({ "aria-hidden": "true" }, "Remove"),
        ),
      ),
      () => {
        if (mode.val == "edit") {
          const current = store.getFeed(feed.id) ?? feed;
          const titleId = `edit-title-${feed.id}`;
          const categoryId = `edit-category-${feed.id}`;
          return form(
            {
              class: "edit-form",
              onsubmit: (event: SubmitEvent) => {
                event.preventDefault();
                const formEl = event.currentTarget as HTMLFormElement;
                const title = (formEl.elements.namedItem("title") as HTMLInputElement).value.trim();
                const category = (formEl.elements.namedItem("category") as HTMLSelectElement).value;
                store.updateFeed(feed.id, {
                  customTitle: title && title != current.title ? title : undefined,
                  category,
                });
                store.invalidateList();
                mode.val = "view";
                app.announce("Feed saved");
              },
              bauMounted: ({ element }: { element: HTMLElement }) => element.querySelector("input")?.focus(),
            },
            div({ class: "field" }, label({ for: titleId }, "Title"), input({ id: titleId, name: "title", class: "input", value: feedTitle(current) })),
            div({ class: "field" }, label({ for: categoryId }, "Category"), CategorySelect(categoryId, current.category)),
            button({ type: "submit", class: "btn btn-primary" }, "Save"),
            button({ type: "button", class: "btn", onclick: () => (mode.val = "view") }, "Cancel"),
          );
        }
        if (mode.val == "confirm") {
          return div(
            { class: "confirm", role: "group", "aria-label": `Remove ${feedTitle(feed)}` },
            p(`Remove “${feedTitle(feed)}” and its items?`),
            button(
              {
                type: "button",
                class: "btn btn-danger",
                bauMounted: ({ element }: { element: HTMLElement }) => element.focus(),
                onclick: () => {
                  const title = feedTitle(store.getFeed(feed.id) ?? feed);
                  store.removeFeed(feed.id);
                  app.announce(`Removed ${title}`);
                },
              },
              "Remove",
            ),
            button({ type: "button", class: "btn", onclick: () => (mode.val = "view") }, "Cancel"),
          );
        }
        return div();
      },
    );
  };

  const FeedList = () =>
    div(() => {
      structure.val;
      if (!store.feeds.length) {
        return p({ class: "hint" }, "No feeds yet: add one above, add a starter pack or import an OPML file.");
      }
      const groups = [...store.categories, ""]
        .map((category) => ({ category, feeds: store.feeds.filter((feed) => feed.category == category) }))
        .filter(({ feeds }) => feeds.length);
      return div(
        groups.map(({ category, feeds }) =>
          div(
            { class: "feeds-group" },
            h3(category || "Uncategorized"),
            ul({ role: "list" }, feeds.map(FeedRow)),
          ),
        ),
      );
    });

  const CategoryRow = (category: string, index: number, total: number) => {
    const mode = bau.state<"view" | "rename" | "confirm">("view");
    const feedCount = store.feeds.filter((feed) => feed.category == category).length;
    return li(() => {
      if (mode.val == "rename") {
        const id = `rename-${index}`;
        return form(
          {
            class: "inline-form",
            onsubmit: (event: SubmitEvent) => {
              event.preventDefault();
              const value = ((event.currentTarget as HTMLFormElement).elements.namedItem("name") as HTMLInputElement).value;
              if (store.renameCategory(category, value)) app.announce(`Renamed to ${value.trim()}`);
              else app.announce("This name is empty or already used");
            },
            bauMounted: ({ element }: { element: HTMLElement }) => element.querySelector("input")?.select(),
          },
          div({ class: "field" }, label({ for: id }, `New name for ${category}`), input({ id, name: "name", class: "input", value: category, required: true })),
          button({ type: "submit", class: "btn btn-primary" }, "Rename"),
          button({ type: "button", class: "btn", onclick: () => (mode.val = "view") }, "Cancel"),
        );
      }
      if (mode.val == "confirm") {
        return div(
          { class: "inline-form", role: "group", "aria-label": `Delete ${category}` },
          p(
            `Delete “${category}”?`,
            feedCount ? ` Its ${plural(feedCount, "feed")} will be uncategorized.` : "",
          ),
          button(
            {
              type: "button",
              class: "btn btn-danger",
              bauMounted: ({ element }: { element: HTMLElement }) => element.focus(),
              onclick: () => {
                store.deleteCategory(category);
                app.announce(`Deleted ${category}`);
              },
            },
            "Delete",
          ),
          button({ type: "button", class: "btn", onclick: () => (mode.val = "view") }, "Cancel"),
        );
      }
      return div(
        { class: "inline-form", style: "margin: 0; width: 100%" },
        span({ class: "name" }, category, " ", span({ class: "count" }, plural(feedCount, "feed"))),
        button(
          {
            type: "button",
            class: "btn btn-ghost btn-icon",
            "aria-label": `Move ${category} up`,
            disabled: index == 0,
            onclick: () => {
              store.moveCategory(category, -1);
              app.announce(`${category} moved up`);
              focusAfterRender(`[aria-label="Move ${CSS.escape(category)} up"]`);
            },
          },
          Icon("up", { size: 16 }),
        ),
        button(
          {
            type: "button",
            class: "btn btn-ghost btn-icon",
            "aria-label": `Move ${category} down`,
            disabled: index == total - 1,
            onclick: () => {
              store.moveCategory(category, 1);
              app.announce(`${category} moved down`);
              focusAfterRender(`[aria-label="Move ${CSS.escape(category)} down"]`);
            },
          },
          Icon("down", { size: 16 }),
        ),
        button({ type: "button", class: "btn btn-ghost", onclick: () => (mode.val = "rename") }, "Rename", span({ class: "visually-hidden" }, ` ${category}`)),
        button({ type: "button", class: "btn btn-ghost", onclick: () => (mode.val = "confirm") }, "Delete", span({ class: "visually-hidden" }, ` ${category}`)),
      );
    });
  };

  // The list is rebuilt after a move: put the focus back on the button
  const focusAfterRender = (selector: string) =>
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        const target = document.querySelector<HTMLButtonElement>(selector);
        if (target && !target.disabled) target.focus();
      }),
    );

  const Categories = () =>
    div(
      { class: "panel" },
      div(() => {
        structure.val;
        return store.categories.length
          ? ul(
              { class: "categories", role: "list" },
              store.categories.map((category, index) => CategoryRow(category, index, store.categories.length)),
            )
          : p({ class: "hint" }, "No categories yet.");
      }),
      form(
        {
          class: "inline-form",
          onsubmit: (event: SubmitEvent) => {
            event.preventDefault();
            const formEl = event.currentTarget as HTMLFormElement;
            const nameInput = formEl.elements.namedItem("name") as HTMLInputElement;
            if (store.addCategory(nameInput.value)) {
              app.announce(`Category ${nameInput.value.trim()} added`);
              formEl.reset();
            } else {
              app.announce("This name is empty or already used");
            }
          },
        },
        div({ class: "field" }, label({ for: "new-category" }, "New category"), input({ id: "new-category", name: "name", class: "input", placeholder: "Newsletters" })),
        button({ type: "submit", class: "btn" }, Icon("plus", { size: 16 }), "Add category"),
      ),
    );

  const Settings = () =>
    div(
      { class: "panel" },
      div(
        { class: "field" },
        label({ for: "auto-refresh" }, "Refresh the feeds automatically"),
        select(
          {
            id: "auto-refresh",
            class: "input",
            onchange: (event: any) => {
              store.setPrefs({ autoRefresh: Number(event.target.value) as 0 | 15 | 30 | 60 });
              app.announce("Saved");
            },
          },
          [
            [15, "Every 15 minutes"],
            [30, "Every 30 minutes"],
            [60, "Every hour"],
            [0, "Manually only"],
          ].map(([value, text]) => option({ value, selected: store.prefs.autoRefresh == value }, text)),
        ),
      ),
    );

  const HealthSummary = () =>
    p({ class: "health-summary" }, () => {
      store.feedsRev.val;
      store.itemsRev.val;
      const count = (status: string) => store.feeds.filter((feed) => store.health(feed) == status).length;
      return span(
        span({ class: "status active" }, span({ class: "badge" }, Icon("ok", { size: 14 }), `${count("active")} active`)),
        " ",
        span({ class: "status stale" }, span({ class: "badge" }, Icon("clock", { size: 14 }), `${count("stale")} stale`)),
        " ",
        span({ class: "status error" }, span({ class: "badge" }, Icon("alert", { size: 14 }), `${count("error")} with errors`)),
      );
    });

  return function Manage() {
    return section(
      { class: className, "aria-labelledby": "view-title" },
      header(
        div(h1({ id: "view-title", tabindex: "-1" }, "Feeds"), HealthSummary()),
        div(
          { class: "toolbar" },
          button(
            {
              type: "button",
              class: "btn",
              disabled: () => store.fetching.val.length > 0,
              onclick: async () => {
                app.announce("Refreshing all feeds…");
                const added = await refresher.refreshAll();
                const errors = store.feeds.filter((feed) => store.health(feed) == "error").length;
                app.announce(`Refresh complete: ${plural(added, "new item")}, ${plural(errors, "feed")} with errors`);
              },
            },
            Icon("refresh", { size: 16 }),
            () => (store.fetching.val.length ? `Fetching ${store.fetching.val.length}…` : "Refresh all"),
          ),
        ),
      ),
      section({ "aria-labelledby": "add-title" }, h2({ id: "add-title" }, "Add a feed"), AddFeed()),
      section(
        { "aria-labelledby": "discover-title" },
        h2({ id: "discover-title" }, "Starter packs"),
        p("Curated feeds by topic, to get going in one click."),
        Discover(),
      ),
      section(
        { "aria-labelledby": "subscriptions-title" },
        h2({ id: "subscriptions-title" }, "Your feeds"),
        FeedList(),
      ),
      section(
        { "aria-labelledby": "categories-title" },
        h2({ id: "categories-title" }, "Categories"),
        p("The order here is the order of the sidebar."),
        Categories(),
      ),
      section(
        { "aria-labelledby": "opml-title" },
        h2({ id: "opml-title" }, "Import and export"),
        p("OPML is the file format feed readers use to exchange subscriptions."),
        ImportOpml(),
      ),
      section({ "aria-labelledby": "settings-title" }, h2({ id: "settings-title" }, "Settings"), Settings()),
    );
  };
}
