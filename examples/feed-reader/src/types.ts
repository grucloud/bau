export type FeedFormat = "rss2" | "atom" | "rdf";

// An item as parsed from a feed
export type ParsedItem = {
  guid: string;
  title: string;
  link: string;
  author?: string;
  // Milliseconds since epoch
  published?: number;
  // Plain text excerpt
  summary: string;
  // HTML, when the feed has more than an excerpt
  content?: string;
  image?: string;
};

export type ParsedFeed = {
  format: FeedFormat;
  title: string;
  description: string;
  siteUrl: string;
  items: ParsedItem[];
  // Parsed from malformed XML: some items may be missing
  partial: boolean;
};

export type Item = ParsedItem & {
  id: string;
  feedId: string;
  // When it was first seen, to show what is new
  fetchedAt: number;
};

export type FeedErrorKind = "timeout" | "network" | "http" | "invalid" | "parse";

export type FeedError = {
  kind: FeedErrorKind;
  status?: number;
  message: string;
  // A 404 or a page that is not a feed won't fix itself: no automatic retry
  permanent: boolean;
  time: number;
};

export type Feed = {
  id: string;
  url: string;
  title: string;
  // Set by the user, replaces the title of the feed
  customTitle?: string;
  description: string;
  siteUrl: string;
  format?: FeedFormat;
  // "" for uncategorized
  category: string;
  addedAt: number;
  // Last successful fetch
  lastFetched?: number;
  lastAttempt?: number;
  error?: FeedError;
  failures: number;
  nextRetry?: number;
  etag?: string;
  lastModified?: string;
};

export type FeedHealth = "pending" | "active" | "stale" | "error";

export type Layout = "list" | "compact" | "cards";

export type SavedItem = { item: Item; savedAt: number };
