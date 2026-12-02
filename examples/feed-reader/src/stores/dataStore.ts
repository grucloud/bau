// The data of the app, kept in localStorage (the frontend-only path of the
// challenge: no account, no database).
//
// Data lives in plain objects; bau states are revision counters telling the
// views what changed:
// - feedsRev: feeds, categories, fetch status
// - itemsRev: items added by a refresh
// - marksRev: read / saved marks
// - listRev: the visible list must be recomputed now (user action)
// Feed items are many: plain objects avoid making each of them reactive.

import type { Context } from "@grucloud/bau-ui/context";
import sample from "../data/sample-feeds.json";
import type { Feed, FeedHealth, Item, Layout, ParsedItem, SavedItem } from "../types";

const STORAGE_KEY = "frontpage:v1";
const MAX_ITEMS_PER_FEED = 200;
const MAX_CONTENT_LENGTH = 100_000;
export const STALE_AFTER = 30 * 24 * 3600 * 1000;

export type AutoRefresh = 0 | 15 | 30 | 60;

export type Prefs = {
  layout: Layout;
  unreadOnly: boolean;
  autoRefresh: AutoRefresh;
  // The previous visit, for the digest
  lastVisit?: number;
  savedSort: "saved" | "published";
  recentSearches: string[];
};

type Stored = {
  feeds: Feed[];
  categories: string[];
  items: Record<string, Item[]>;
  read: string[];
  saved: SavedItem[];
  prefs: Prefs;
  visit?: number;
};

// FNV-1a: short stable ids from urls and guids
export const hash = (value: string) => {
  let h = 0x811c9dc5;
  for (let i = 0; i < value.length; i++) {
    h ^= value.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(36);
};

export const normalizeUrl = (url: string) => {
  try {
    const parsed = new URL(url.trim());
    parsed.hash = "";
    return parsed.href;
  } catch {
    return url.trim();
  }
};

export const feedIdOf = (url: string) => `f${hash(normalizeUrl(url).toLowerCase())}`;

export const itemTime = (item: Item) => item.published ?? item.fetchedAt;

// Newest first
export const byTime = (a: Item, b: Item) => itemTime(b) - itemTime(a);

export const feedTitle = (feed: Feed) => feed.customTitle || feed.title || new URL(feed.url).host;

export const sampleFeeds = () =>
  sample.categories.flatMap((category) =>
    category.feeds.map((feed) => ({
      url: feed.feedUrl,
      title: feed.title,
      siteUrl: feed.siteUrl,
      description: feed.description,
      category: category.name,
    })),
  );

export const sampleCategories = () => sample.categories.map(({ name }) => name);

export default function dataStore(context: Context) {
  const { bau } = context;

  const feedsRev = bau.state(0);
  const itemsRev = bau.state(0);
  const marksRev = bau.state(0);
  const listRev = bau.state(0);
  // Ids of the feeds being fetched
  const fetching = bau.state<string[]>([]);

  let feeds: Feed[] = [];
  let categories: string[] = [];
  const items = new Map<string, Item[]>();
  const read = new Set<string>();
  const saved = new Map<string, SavedItem>();
  const prefs: Prefs = {
    layout: "list",
    unreadOnly: false,
    autoRefresh: 30,
    savedSort: "saved",
    recentSearches: [],
  };

  // Persistence

  let saveTimer: ReturnType<typeof setTimeout> | undefined;
  const save = () => {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(saveNow, 300);
  };

  const serialize = (withContent: boolean): string => {
    const known = new Set<string>();
    const storedItems: Record<string, Item[]> = {};
    for (const [feedId, list] of items) {
      storedItems[feedId] = list.map((item) => {
        known.add(item.id);
        return withContent ? item : { ...item, content: undefined };
      });
    }
    const stored: Stored = {
      feeds,
      categories,
      items: storedItems,
      // Forget the read marks of items that are gone
      read: [...read].filter((id) => known.has(id)),
      saved: [...saved.values()],
      prefs,
      visit: currentVisit,
    };
    return JSON.stringify(stored);
  };

  const saveNow = () => {
    try {
      localStorage.setItem(STORAGE_KEY, serialize(true));
    } catch {
      // Over the quota: drop the article contents, a refresh fetches them again
      try {
        localStorage.setItem(STORAGE_KEY, serialize(false));
      } catch {
        // Storage unavailable: the app keeps working for this visit
      }
    }
  };

  let currentVisit = Date.now();

  const load = () => {
    let stored: Stored | undefined;
    try {
      const text = localStorage.getItem(STORAGE_KEY);
      stored = text ? JSON.parse(text) : undefined;
    } catch {
      stored = undefined;
    }
    if (!stored) {
      // First visit: start with the curated feeds
      categories = sampleCategories();
      feeds = sampleFeeds().map((feed) => newFeed(feed));
      return;
    }
    feeds = stored.feeds ?? [];
    categories = stored.categories ?? [];
    for (const [feedId, list] of Object.entries(stored.items ?? {})) items.set(feedId, list);
    for (const id of stored.read ?? []) read.add(id);
    for (const entry of stored.saved ?? []) saved.set(entry.item.id, entry);
    Object.assign(prefs, stored.prefs);
    prefs.lastVisit = stored.visit;
  };

  // Feeds

  const newFeed = ({
    url,
    title = "",
    siteUrl = "",
    description = "",
    category = "",
  }: {
    url: string;
    title?: string;
    siteUrl?: string;
    description?: string;
    category?: string;
  }): Feed => ({
    id: feedIdOf(url),
    url: normalizeUrl(url),
    title,
    siteUrl,
    description,
    category,
    addedAt: Date.now(),
    failures: 0,
  });

  const getFeed = (id: string) => feeds.find((feed) => feed.id == id);
  const hasFeed = (url: string) => !!getFeed(feedIdOf(url));

  const addFeed = (feed: Feed) => {
    if (getFeed(feed.id)) return false;
    if (feed.category && !categories.includes(feed.category)) {
      categories = [...categories, feed.category];
    }
    feeds = [...feeds, feed];
    feedsChanged();
    return true;
  };

  const updateFeed = (id: string, changes: Partial<Feed>) => {
    feeds = feeds.map((feed) => (feed.id == id ? { ...feed, ...changes } : feed));
    feedsChanged();
  };

  const removeFeed = (id: string) => {
    feeds = feeds.filter((feed) => feed.id != id);
    for (const item of items.get(id) ?? []) read.delete(item.id);
    items.delete(id);
    feedsChanged();
    itemsChanged();
    invalidateList();
  };

  const health = (feed: Feed): FeedHealth => {
    if (feed.error && (!feed.lastFetched || feed.error.time >= feed.lastFetched)) {
      return "error";
    }
    if (!feed.lastFetched) return "pending";
    const latest = Math.max(0, ...(items.get(feed.id) ?? []).map(itemTime));
    return Date.now() - latest > STALE_AFTER ? "stale" : "active";
  };

  // Categories

  const addCategory = (name: string) => {
    const trimmed = name.trim();
    if (!trimmed || categories.includes(trimmed)) return false;
    categories = [...categories, trimmed];
    feedsChanged();
    return true;
  };

  const renameCategory = (from: string, to: string) => {
    const name = to.trim();
    if (!name || (name != from && categories.includes(name))) return false;
    categories = categories.map((category) => (category == from ? name : category));
    feeds = feeds.map((feed) => (feed.category == from ? { ...feed, category: name } : feed));
    feedsChanged();
    invalidateList();
    return true;
  };

  // The feeds of a deleted category become uncategorized
  const deleteCategory = (name: string) => {
    categories = categories.filter((category) => category != name);
    feeds = feeds.map((feed) => (feed.category == name ? { ...feed, category: "" } : feed));
    feedsChanged();
    invalidateList();
  };

  const moveCategory = (name: string, delta: number) => {
    const index = categories.indexOf(name);
    const to = index + delta;
    if (index < 0 || to < 0 || to >= categories.length) return;
    const next = [...categories];
    next.splice(index, 1);
    next.splice(to, 0, name);
    categories = next;
    feedsChanged();
  };

  // Items

  const mergeItems = (feedId: string, parsed: ParsedItem[]) => {
    const now = Date.now();
    const previous = new Map((items.get(feedId) ?? []).map((item) => [item.id, item]));
    const merged = new Map<string, Item>();
    for (const entry of parsed) {
      const id = `${feedId}:${hash(entry.guid)}`;
      if (merged.has(id)) continue;
      const known = previous.get(id);
      merged.set(id, {
        ...entry,
        content:
          entry.content && entry.content.length > MAX_CONTENT_LENGTH
            ? undefined
            : entry.content,
        id,
        feedId,
        fetchedAt: known?.fetchedAt ?? now,
        // A date can be missing: keep the first one seen
        published: entry.published ?? known?.published,
      });
    }
    // Items no longer in the feed are kept, up to a limit
    for (const [id, item] of previous) if (!merged.has(id)) merged.set(id, item);
    const list = [...merged.values()]
      .sort((a, b) => itemTime(b) - itemTime(a))
      .slice(0, MAX_ITEMS_PER_FEED);
    const added = list.filter((item) => !previous.has(item.id)).length;
    items.set(feedId, list);
    itemsChanged();
    return added;
  };

  const feedItems = (feedId: string) => items.get(feedId) ?? [];

  const allItems = () => feeds.flatMap((feed) => feedItems(feed.id));

  // The items of some feeds, newest first
  const itemsOfFeeds = (feedIds: string[]) =>
    feedIds.flatMap((feedId) => feedItems(feedId)).sort(byTime);

  const findItem = (id: string): Item | undefined =>
    feedItems(id.split(":")[0]).find((item) => item.id == id) ?? saved.get(id)?.item;

  // Read marks

  const isRead = (id: string) => read.has(id);

  const setRead = (ids: string[], value: boolean) => {
    for (const id of ids) {
      if (value) read.add(id);
      else read.delete(id);
    }
    marksChanged();
  };

  // Saved items keep a copy: they stay when the item leaves its feed
  const isSaved = (id: string) => saved.has(id);

  const toggleSaved = (item: Item) => {
    if (saved.has(item.id)) saved.delete(item.id);
    else saved.set(item.id, { item, savedAt: Date.now() });
    marksChanged();
    return saved.has(item.id);
  };

  const savedItems = () => [...saved.values()];

  // Preferences

  const setPrefs = (changes: Partial<Prefs>) => {
    Object.assign(prefs, changes);
    feedsChanged();
    invalidateList();
  };

  const addRecentSearch = (query: string) => {
    const value = query.trim();
    if (!value) return;
    prefs.recentSearches = [value, ...prefs.recentSearches.filter((q) => q != value)].slice(0, 5);
    save();
  };

  // Change notifications

  // Only assign the states, never read them here: a view calling these
  // while rendering must not subscribe to them.
  const revisions = { feeds: 0, items: 0, marks: 0, list: 0 };
  const feedsChanged = () => {
    feedsRev.val = ++revisions.feeds;
    save();
  };
  const itemsChanged = () => {
    itemsRev.val = ++revisions.items;
    save();
  };
  const marksChanged = () => {
    marksRev.val = ++revisions.marks;
    save();
  };
  const invalidateList = () => {
    listRev.val = ++revisions.list;
  };

  let fetchingIds: string[] = [];
  const setFetching = (id: string, value: boolean) => {
    fetchingIds = fetchingIds.filter((other) => other != id);
    if (value) fetchingIds.push(id);
    fetching.val = [...fetchingIds];
  };
  const isFetching = (id: string) => fetchingIds.includes(id);

  // Unread counts per feed and per category, recomputed on change
  // Changes when feeds or categories are added, removed, moved or renamed,
  // not on every fetch status change: for the lists of the feeds page
  const structure = bau.derive(() => {
    feedsRev.val;
    return [categories.join("\n"), feeds.map((feed) => `${feed.id}:${feed.category}`).join(",")].join("|");
  });

  const counts = bau.derive(() => {
    feedsRev.val;
    itemsRev.val;
    marksRev.val;
    const byFeed = new Map<string, { total: number; unread: number }>();
    const byCategory = new Map<string, { total: number; unread: number }>();
    let unread = 0;
    let total = 0;
    for (const feed of feeds) {
      const list = feedItems(feed.id);
      const feedUnread = list.filter((item) => !read.has(item.id)).length;
      byFeed.set(feed.id, { total: list.length, unread: feedUnread });
      const category = byCategory.get(feed.category) ?? { total: 0, unread: 0 };
      category.total += list.length;
      category.unread += feedUnread;
      byCategory.set(feed.category, category);
      unread += feedUnread;
      total += list.length;
    }
    return { byFeed, byCategory, unread, total, saved: saved.size };
  });

  load();
  // The counts were computed before loading
  feedsRev.val = ++revisions.feeds;

  return {
    feedsRev,
    itemsRev,
    marksRev,
    listRev,
    fetching,
    counts,
    structure,
    prefs,
    get feeds() {
      return feeds;
    },
    get categories() {
      return categories;
    },
    newFeed,
    getFeed,
    hasFeed,
    addFeed,
    updateFeed,
    removeFeed,
    health,
    addCategory,
    renameCategory,
    deleteCategory,
    moveCategory,
    mergeItems,
    feedItems,
    allItems,
    itemsOfFeeds,
    findItem,
    isRead,
    setRead,
    isSaved,
    toggleSaved,
    savedItems,
    setPrefs,
    addRecentSearch,
    invalidateList,
    setFetching,
    isFetching,
    saveNow,
  };
}

export type DataStore = ReturnType<typeof dataStore>;
