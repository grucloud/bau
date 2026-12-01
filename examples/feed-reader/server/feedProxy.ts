// Server side feed fetching.
//
// Browsers can't fetch most RSS feeds directly because of CORS: the app asks
// this endpoint instead, GET <base>api/feed?url=<feed url>.
//
// The answer is always HTTP 200 with a JSON envelope, so that a broken feed
// is data for the app, not a network error:
//   { ok: true, status, url, permanentRedirect, body, etag, lastModified, notModified }
//   { ok: false, error: { kind: "timeout" | "network" | "http" | "invalid", status?, message } }
//
// - 10 second timeout per feed
// - redirects are followed; a permanent one (301, 308) is reported so that
//   the app can update the stored url
// - the body is decoded with the charset of the Content-Type header or of
//   the XML declaration: UTF-8, ISO-8859-1, Windows-1252...
// - conditional requests: the app sends the ETag / Last-Modified it got last
//   time, an unchanged feed answers { notModified: true } without a body
// - responses are cached in memory for a short time, and requests to the
//   same host are spaced out (basic rate limiting)
//
// It is a vite plugin for `vite` and `vite preview`; the handler is a plain
// Node.js function, so it can be moved to a serverless function.

import type { IncomingMessage, ServerResponse } from "node:http";

export type FeedEnvelope =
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
      error: {
        kind: "timeout" | "network" | "http" | "invalid";
        status?: number;
        message: string;
      };
    };

export type FeedProxyOptions = {
  timeoutMs?: number;
  // Time between two requests to the same host
  hostIntervalMs?: number;
  // How long a fetched feed is served from memory
  cacheMs?: number;
  maxBytes?: number;
};

type CacheEntry = { time: number; envelope: FeedEnvelope };

const MAX_REDIRECTS = 5;

const charsetOf = (contentType: string | null, bytes: Uint8Array) => {
  const fromHeader = contentType?.match(/charset\s*=\s*"?([\w-]+)/i)?.[1];
  if (fromHeader) return fromHeader;
  const head = new TextDecoder("latin1").decode(bytes.slice(0, 200));
  return head.match(/<\?xml[^>]*encoding\s*=\s*["']([\w-]+)["']/i)?.[1] ?? "utf-8";
};

export const decodeBody = (contentType: string | null, bytes: Uint8Array) => {
  let decoder: TextDecoder;
  try {
    decoder = new TextDecoder(charsetOf(contentType, bytes));
  } catch {
    // Unknown charset name
    decoder = new TextDecoder("utf-8");
  }
  return decoder.decode(bytes);
};

export const createFeedFetcher = ({
  timeoutMs = 10_000,
  hostIntervalMs = 500,
  cacheMs = 60_000,
  maxBytes = 5_000_000,
}: FeedProxyOptions = {}) => {
  const cache = new Map<string, CacheEntry>();
  const nextSlot = new Map<string, number>();

  // Space out the requests to one host
  const waitForHost = async (host: string) => {
    const now = Date.now();
    const slot = Math.max(now, nextSlot.get(host) ?? 0);
    nextSlot.set(host, slot + hostIntervalMs);
    if (slot > now) await new Promise((resolve) => setTimeout(resolve, slot - now));
  };

  const failure = (
    kind: "timeout" | "network" | "http" | "invalid",
    message: string,
    status?: number,
  ): FeedEnvelope => ({ ok: false, error: { kind, message, status } });

  const fetchFeed = async (
    feedUrl: string,
    { etag, lastModified }: { etag?: string; lastModified?: string } = {},
  ): Promise<FeedEnvelope> => {
    let url: URL;
    try {
      url = new URL(feedUrl);
    } catch {
      return failure("invalid", "This is not a valid URL");
    }
    if (url.protocol != "http:" && url.protocol != "https:") {
      return failure("invalid", "Only http and https URLs are supported");
    }

    const cached = cache.get(url.href);
    if (cached && Date.now() - cached.time < cacheMs) {
      const { envelope } = cached;
      if (envelope.ok && etag && envelope.etag == etag) {
        return { ...envelope, notModified: true, body: "" };
      }
      return envelope;
    }

    const signal = AbortSignal.timeout(timeoutMs);
    let current = url.href;
    let permanentRedirect = false;
    try {
      // Follow the redirects by hand, to know whether they are permanent
      for (let redirects = 0; ; redirects++) {
        await waitForHost(new URL(current).host);
        const response = await fetch(current, {
          redirect: "manual",
          signal,
          headers: {
            "User-Agent": "Frontpage feed reader (bau.js example)",
            Accept:
              "application/rss+xml, application/atom+xml, application/rdf+xml, application/xml, text/xml;q=0.9, */*;q=0.8",
            ...(current == url.href && etag && { "If-None-Match": etag }),
            ...(current == url.href &&
              lastModified && { "If-Modified-Since": lastModified }),
          },
        });
        const location = response.headers.get("location");
        if (response.status >= 300 && response.status < 400 && location) {
          if (redirects >= MAX_REDIRECTS) {
            return failure("http", "Too many redirects", response.status);
          }
          if (response.status == 301 || response.status == 308) {
            // Permanent only if every redirect so far is permanent
            permanentRedirect = redirects == 0 || permanentRedirect;
          } else {
            permanentRedirect = false;
          }
          current = new URL(location, current).href;
          continue;
        }
        if (response.status == 304) {
          return {
            ok: true,
            status: 304,
            url: current,
            permanentRedirect,
            notModified: true,
            body: "",
            etag,
            lastModified,
          };
        }
        if (!response.ok) {
          return failure(
            "http",
            `The server answered ${response.status} ${response.statusText}`.trim(),
            response.status,
          );
        }
        const length = Number(response.headers.get("content-length") ?? 0);
        if (length > maxBytes) {
          return failure("invalid", "The feed is too large");
        }
        const bytes = new Uint8Array(await response.arrayBuffer());
        if (bytes.length > maxBytes) {
          return failure("invalid", "The feed is too large");
        }
        const envelope: FeedEnvelope = {
          ok: true,
          status: response.status,
          url: current,
          permanentRedirect,
          notModified: false,
          body: decodeBody(response.headers.get("content-type"), bytes),
          etag: response.headers.get("etag") ?? undefined,
          lastModified: response.headers.get("last-modified") ?? undefined,
        };
        cache.set(url.href, { time: Date.now(), envelope });
        return envelope;
      }
    } catch (error: any) {
      if (error?.name == "TimeoutError" || error?.name == "AbortError") {
        return failure("timeout", `No answer after ${timeoutMs / 1000} seconds`);
      }
      return failure("network", "The server could not be reached");
    }
  };

  return { fetchFeed, cache };
};

// Connect style middleware: (req, res, next)
export const createFeedMiddleware = (path: string, options?: FeedProxyOptions) => {
  const { fetchFeed } = createFeedFetcher(options);
  return async (req: IncomingMessage, res: ServerResponse, next: () => void) => {
    const requestUrl = new URL(req.url ?? "/", "http://localhost");
    if (requestUrl.pathname != path) return next();
    const feedUrl = requestUrl.searchParams.get("url") ?? "";
    const envelope = await fetchFeed(feedUrl, {
      etag: requestUrl.searchParams.get("etag") ?? undefined,
      lastModified: requestUrl.searchParams.get("lastModified") ?? undefined,
    });
    res.statusCode = 200;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.setHeader("Cache-Control", "no-store");
    res.end(JSON.stringify(envelope));
  };
};

// Vite plugin: the endpoint lives under the base url of the app
export const feedProxy = (options?: FeedProxyOptions) => {
  let path = "/api/feed";
  return {
    name: "feed-proxy",
    configResolved(config: { base: string }) {
      path = `${config.base.replace(/\/$/, "")}/api/feed`;
    },
    configureServer(server: any) {
      server.middlewares.use(createFeedMiddleware(path, options));
    },
    configurePreviewServer(server: any) {
      server.middlewares.use(createFeedMiddleware(path, options));
    },
  };
};
