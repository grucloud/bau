// Fetching feeds through the feed endpoint, with:
// - at most 4 feeds fetched at once: one slow feed doesn't block the others
// - errors classified: a 404 or a page that is not a feed is permanent,
//   a timeout or a 503 is temporary and retried with exponential backoff
// - conditional requests (ETag, Last-Modified): unchanged feeds are cheap
// - automatic refresh at the interval chosen by the user
// - requests aborted when their feed is removed, or when the refresher stops

import type { DataStore } from "../stores/dataStore";
import type { Feed, FeedError, ParsedFeed } from "../types";
import { discoverFeedUrl, FeedParseError, parseFeed } from "./parse";

type Envelope =
  | {
      ok: true;
      status: number;
      url: string;
      permanentRedirect: boolean;
      notModified: boolean;
      body: string;
      etag?: string;
      lastModified?: string;
    }
  | {
      ok: false;
      error: { kind: FeedError["kind"]; status?: number; message: string };
    };

const CONCURRENCY = 4;
const MIN_BACKOFF = 60_000;
const MAX_BACKOFF = 60 * 60_000;

export const apiUrl = (feedUrl: string, feed?: Feed) => {
  const params = new URLSearchParams({ url: feedUrl });
  if (feed?.etag) params.set("etag", feed.etag);
  if (feed?.lastModified) params.set("lastModified", feed.lastModified);
  return `${import.meta.env.BASE_URL}api/feed?${params}`;
};

// A message for people, and whether retrying can help
export const describeError = (
  kind: FeedError["kind"],
  status?: number,
  message?: string,
): Omit<FeedError, "time"> => {
  switch (kind) {
    case "timeout":
      return { kind, permanent: false, message: "The feed took too long to answer" };
    case "network":
      return { kind, permanent: false, message: message || "The feed's server could not be reached" };
    case "parse":
      return { kind, permanent: true, message: message || "This is not an RSS or Atom feed" };
    case "invalid":
      return { kind, permanent: true, message: message || "This is not a valid feed URL" };
    case "http":
      if (status == 404 || status == 410) {
        return { kind, status, permanent: true, message: `Feed not found (${status}): it may have moved or been removed` };
      }
      if (status == 401 || status == 403) {
        return { kind, status, permanent: true, message: `Access denied (${status})` };
      }
      if (status == 429) {
        return { kind, status, permanent: false, message: "Too many requests (429): the server asks to slow down" };
      }
      return {
        kind,
        status,
        permanent: false,
        message: status && status >= 500 ? `The feed's server had an error (${status})` : message || `Unexpected answer (${status})`,
      };
  }
};

export type FetchResult =
  | { ok: true; envelope: Extract<Envelope, { ok: true }>; feed?: ParsedFeed }
  | { ok: false; error: Omit<FeedError, "time"> };

// signal: aborts the request; then the promise rejects with an AbortError
export const fetchAndParse = async (
  url: string,
  feed?: Feed,
  { discover = false, signal }: { discover?: boolean; signal?: AbortSignal } = {},
): Promise<FetchResult> => {
  let envelope: Envelope;
  try {
    const response = await fetch(apiUrl(url, feed), { signal });
    if (!response.ok) throw new Error(`${response.status}`);
    envelope = await response.json();
  } catch (error) {
    if (signal?.aborted) throw error;
    // The endpoint itself is missing, e.g. on a static host
    return {
      ok: false,
      error: describeError("network", undefined, "The feed service is not available"),
    };
  }
  if (!envelope.ok) {
    const { kind, status, message } = envelope.error;
    return { ok: false, error: describeError(kind, status, message) };
  }
  if (envelope.notModified) return { ok: true, envelope };
  try {
    return { ok: true, envelope, feed: parseFeed(envelope.body, envelope.url) };
  } catch (error) {
    // A web page: follow the feed it links to
    const found = discover ? discoverFeedUrl(envelope.body, envelope.url) : undefined;
    if (found && found != envelope.url) return fetchAndParse(found, undefined, { signal });
    const message = error instanceof FeedParseError ? error.message : undefined;
    return { ok: false, error: describeError("parse", undefined, message) };
  }
};

export const createRefresher = (store: DataStore) => {
  const queue: string[] = [];
  let running = 0;
  const waiters = new Map<string, (() => void)[]>();
  // The requests in flight, by feed
  const controllers = new Map<string, AbortController>();

  const refreshNow = async (feedId: string) => {
    const feed = store.getFeed(feedId);
    if (!feed) return 0;
    const controller = new AbortController();
    controllers.set(feedId, controller);
    store.setFetching(feedId, true);
    let result: FetchResult;
    try {
      result = await fetchAndParse(feed.url, feed, { signal: controller.signal });
    } catch (error) {
      // Aborted: the feed was removed, or the refresher stopped
      if (controller.signal.aborted) return 0;
      throw error;
    } finally {
      controllers.delete(feedId);
      store.setFetching(feedId, false);
    }
    const current = store.getFeed(feedId);
    // Removed while fetching
    if (!current) return 0;
    const now = Date.now();
    if (!result.ok) {
      const failures = current.failures + 1;
      store.updateFeed(feedId, {
        lastAttempt: now,
        failures,
        error: { ...result.error, time: now },
        nextRetry: result.error.permanent
          ? undefined
          : now + Math.min(MIN_BACKOFF * 2 ** (failures - 1), MAX_BACKOFF),
      });
      return 0;
    }
    const { envelope, feed: parsed } = result;
    let added = 0;
    if (parsed) added = store.mergeItems(feedId, parsed.items);
    store.updateFeed(feedId, {
      lastAttempt: now,
      lastFetched: now,
      failures: 0,
      error: undefined,
      nextRetry: undefined,
      etag: envelope.etag,
      lastModified: envelope.lastModified,
      // Permanent redirect: remember the new address
      ...(envelope.permanentRedirect && { url: envelope.url }),
      ...(parsed && {
        title: parsed.title || current.title,
        description: parsed.description || current.description,
        siteUrl: parsed.siteUrl || current.siteUrl,
        format: parsed.format,
      }),
    });
    return added;
  };

  // Resolves the waiters of a feed: fetched, or no longer to fetch
  const release = (feedId: string) => {
    for (const resolve of waiters.get(feedId) ?? []) resolve();
    waiters.delete(feedId);
  };

  const pump = () => {
    while (running < CONCURRENCY && queue.length) {
      const feedId = queue.shift()!;
      running++;
      refreshNow(feedId)
        .catch(() => 0)
        .then((added) => {
          running--;
          release(feedId);
          lastAdded += added;
          pump();
        });
    }
  };

  let lastAdded = 0;

  // Aborts the request of a feed, and takes it out of the queue: when the
  // feed is removed
  const cancel = (feedId: string) => {
    controllers.get(feedId)?.abort();
    const index = queue.indexOf(feedId);
    if (index >= 0) {
      queue.splice(index, 1);
      release(feedId);
    }
  };

  // Resolves once the feed has been fetched
  const refresh = (feedId: string) =>
    new Promise<void>((resolve) => {
      waiters.set(feedId, [...(waiters.get(feedId) ?? []), resolve]);
      if (!queue.includes(feedId) && !store.isFetching(feedId)) {
        queue.push(feedId);
      }
      pump();
    });

  // Returns the number of new items
  const refreshAll = async (feedIds = store.feeds.map((feed) => feed.id)) => {
    lastAdded = 0;
    await Promise.all(feedIds.map(refresh));
    return lastAdded;
  };

  // Every 30 seconds: retry the feeds in error whose backoff is over, and
  // refresh the others at the interval chosen by the user
  const tick = () => {
    const now = Date.now();
    const interval = store.prefs.autoRefresh * 60_000;
    const due = store.feeds.filter((feed) => {
      if (feed.error && (!feed.lastFetched || feed.error.time >= feed.lastFetched)) {
        return !feed.error.permanent && (feed.nextRetry ?? 0) <= now;
      }
      return interval > 0 && now - (feed.lastAttempt ?? 0) >= interval;
    });
    if (due.length) refreshAll(due.map((feed) => feed.id));
  };

  let timer: ReturnType<typeof setInterval> | undefined;
  const start = () => {
    // Show the cached items at once, fetch what is missing or old
    const now = Date.now();
    const interval = Math.max(store.prefs.autoRefresh, 15) * 60_000;
    const due = store.feeds.filter(
      (feed) => !feed.lastFetched || now - (feed.lastAttempt ?? 0) >= interval,
    );
    if (due.length) refreshAll(due.map((feed) => feed.id));
    timer = setInterval(tick, 30_000);
  };
  // Stops the automatic refresh, and the requests in flight or queued
  const stop = () => {
    clearInterval(timer);
    for (const feedId of [...queue]) cancel(feedId);
    for (const controller of controllers.values()) controller.abort();
  };

  return { refresh, refreshAll, cancel, start, stop };
};

export type Refresher = ReturnType<typeof createRefresher>;
