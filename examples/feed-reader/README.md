# Frontpage, a feed reader

The [Frontend Mentor](https://www.frontendmentor.io) product challenge "RSS feed reader", built with [Bau.js](https://github.com/grucloud/bau): a reading dashboard for RSS and Atom feeds.

See the [live version](https://grucloud.github.io/bau/frontendmentor/feed-reader/)

The specification, brand kit and sample data are in [challenge](./challenge).

## Workflow

Install the dependencies from the root of the repository:

```sh
pnpm install
```

Start a development server:

```sh
npm run dev
```

Build a production version, and preview it:

```sh
npm run build
npm run preview
```

## Product decisions

### Frontend-only

This is the challenge's frontend-only path:

- No account, no database: everything is stored in `localStorage`.
- The landing page has a single call to action, "Open your front page".
- The app starts with the 19 curated feeds of the sample data.

### Routing

The urls are clean paths under the base of the app: `/all`, `/category/Design`, `/feed/<id>`, `/item/<id>`, `/search/<query>`, `/digest`, `/saved`, `/feeds`.

The routing uses [bau-router](../../bau-router):

- [src/routes.ts](./src/routes.ts) is the route tree, the single source of truth of the urls. A path is a regex: bau-router joins the paths of a route and its parents, and the named groups, like `(?<feedId>[^/]+)`, become the props of the page. Each route gives the title and the component; the last one, `{ path: ".*" }`, is the page not found. The landing page has no layout; the other pages are children of a route with the layout of the app, [layoutApp](./src/ui/layoutApp.ts), which the router renders once, with the page in its `outlet`.
- The components are loaded on demand with `@grucloud/bau-ui/lazy`, straight from [src/ui](./src/ui): the default export of a module takes the context and returns the component in an object, `{ PageFeedView }`, named in the route's `Lazy({ getModule, name })`; it gets the named groups as props, like `PageFeedView({ feedId })`. The components given to the router are prefixed with `Page`, in `src/ui/page*.ts`.
- [src/onShow.ts](./src/onShow.ts), a `show` listener of the router, sets the title, and moves the focus to the heading of the new view once it is loaded.
- The router sets itself in the context, then calls `routes()`: the factories, like the layout's, can take `context.router`. `router.location`, a state, gives the current path for the active link of the navigation.
- Links are template strings with the base, `${config.base}/feed/${encodeURIComponent(feed.id)}`; the keyboard shortcuts and the search box call `router.navigate(path)`. Typing a search replaces the entry of the history, with the state `keepFocus`: the focus stays in the box.
- The dev server answers `index.html` for these paths. For a static host, the build also writes `index.html` as `404.html`, the page GitHub Pages serves for an unknown path.

### Fetching the feeds

Most feeds can't be fetched from a browser because of CORS. A small endpoint, `api/feed?url=…` in [server/feedProxy.ts](./server/feedProxy.ts), fetches them on the server side. It is a vite plugin, served by `npm run dev` and `npm run preview`:

- **Timeout:** 10 seconds per feed.
- **Redirects:** followed. A permanent one (301, 308) updates the stored address.
- **Charset:** taken from the `Content-Type` header or the XML declaration, so UTF-8, ISO-8859-1 and Windows-1252 all work.
- **Unchanged feeds:** the app sends back the `ETag` and `Last-Modified` it received, and an unchanged feed answers without a body.
- **Caching and rate limiting:** answers are cached in memory for a minute, and requests to the same host are spaced out.
- **Errors are data:** the endpoint always answers 200 with a JSON envelope (`{ ok, … }` or `{ ok: false, error }`), so a broken feed never shows up as a network error.

> A static build (GitHub Pages) has no server: the app shows the feeds as unavailable. To deploy, move the handler, a plain Node.js function, to a serverless function. The endpoint is an open proxy: on a public deployment, restrict the hosts it may fetch.

### Parsing

[src/feeds/parse.ts](./src/feeds/parse.ts) reads RSS 2.0, Atom 1.0 and RSS 1.0 (RDF) with the browser's `DOMParser`:

- **Elements** are matched by local name, whatever their namespace prefix (`content:encoded`, `dc:creator`, `atom:link`).
- **Entities:** HTML entities unknown to XML (`&nbsp;`, `&mdash;`) and stray ampersands are repaired. Titles encoded twice (`&amp;#8217;`) are decoded.
- **Dates:** ISO 8601, RFC 822/2822 with named time zones, two-digit years, and dates without a time zone.
- **Missing fields:** items without a title, link, date or description get sensible fallbacks.
- **Malformed XML:** a feed still broken after the repairs is read with the lenient HTML parser, keeping the items before the error.
- **Site addresses:** a web page's `<link rel="alternate">` gives its feed, so a site address can be added too.

### Reading

- **Layouts:** three, list (the default), compact and cards. The choice applies to every view and is remembered.
- **Reader view:** offered when the feed has more than an excerpt. The HTML is rebuilt from an allow list ([sanitize.ts](./src/feeds/sanitize.ts)): no scripts, iframes, styles or event handlers, no share buttons or tracking pixels. Links open in a new tab and images load lazily. Excerpt-only items link to the article.
- **Snapshot:** the list doesn't change under the reader's eyes. A refresh shows a "3 new items — show" banner instead of inserting items, except for a feed's first items.
- **Read marks:** opening an item marks it as read. Marking a whole list as read can be undone from a toast.
- **Digest:** "what did I miss?", the unread items published since the previous visit (the last 24 hours on a first visit), grouped by category, three per category.
- **Onboarding:** the curated feeds come as starter packs, one per category, on the feeds page. An empty reader points there.

### Feed health

- **Status:** each feed is active, stale (no post in 30 days, which is not an error) or in error.
- **Errors:** described in plain words. A 404 or a page that is not a feed won't fix itself, so it is not retried. A timeout, network error, 429 or 5xx is retried automatically after 1, 2, 4… minutes, up to an hour. Any feed can be retried by hand.
- **Last fetch:** each feed shows its last successful fetch. A sidebar footer and the feeds page summarize the health of all feeds.

### Keyboard and accessibility

- **Shortcuts:**
  - `j` / `k` move between items, `o` opens one.
  - `s` saves, `m` toggles read.
  - `g` then `h`, `d`, `s` or `f` goes to all items, the digest, saved items or the feeds page.
  - `/` searches, `?` lists the shortcuts.
- **Landmarks and links:** a skip link, landmarks, and `aria-current` in the navigation.
- **Announcements:** a live region announces refreshes, bulk actions, saves and errors.
- **Focus:** it moves to the title of each new view, and stays in the search box while typing.
- **Status without color:** read and unread items differ by a dot, the weight and hidden text. Feed status uses an icon and text.
- **Forms:** fields have labels, and errors are tied to their field with `aria-describedby`.
- **Display:** light and dark themes follow the system (brand kit tokens), and `prefers-reduced-motion` is respected.

### Components

The context is the one object passed around: [src/main.ts](./src/main.ts) creates it with `createContext({ config })`, then adds:

- `context.refresher`: fetches the feeds into the data store;
- `context.router`, set by the router: `router.location`, a state, and `router.navigate(path)`;
- `context.announce(message)`: tells screen reader users what happened, from [src/announcer.ts](./src/announcer.ts), which keeps the message of its live region in its own state;
- `context.showToast(toast)` and `context.hideToast()`, from [src/toaster.ts](./src/toaster.ts), which keeps the toast shown in its own state.

The states are in the stores, one file each in [src/stores](./src/stores), in `context.stores`:

- `data`: the feeds, categories, items, marks and preferences, kept in `localStorage`;
- `list`: the last list shown, for the previous / next and back links of the reader.

A component is created by a factory that takes the context, and takes from it what it needs:

```js
export default function pageFeedView(context) {
  const { bau, stores } = context;
  const { data } = stores;
  const { Icon } = icon(context);
  const { ItemList } = itemList(context);

  function PageFeedView({ feedId }) {
    // ...
  }

  return { PageFeedView };
}
```

## Code

| File | Contents |
|---|---|
| [server/feedProxy.ts](./server/feedProxy.ts) | The feed endpoint, a vite plugin |
| [src/feeds/parse.ts](./src/feeds/parse.ts) | RSS, Atom and RDF parsing, dates, feed discovery |
| [src/feeds/sanitize.ts](./src/feeds/sanitize.ts) | HTML cleaning for the reader view |
| [src/feeds/opml.ts](./src/feeds/opml.ts) | OPML import and export |
| [src/feeds/refresh.ts](./src/feeds/refresh.ts) | Fetching with a concurrency limit, error classification, backoff, auto refresh; a request is aborted when its feed is removed or the refresher stops |
| [src/stores/dataStore.ts](./src/stores/dataStore.ts) | Feeds, categories, items, read and saved marks, preferences, persistence |
| [src/routes.ts](./src/routes.ts), [src/onShow.ts](./src/onShow.ts) | Routes, with bau-router |
| [src/context.ts](./src/context.ts), [src/stores](./src/stores) | The context and the stores |
| [src/ui](./src/ui) | The components: landing page, layout, the lists (all items, category, feed, saved, search, digest), reader, feeds page |

The items are kept in plain objects; bau states are revision counters (`feedsRev`, `itemsRev`, `marksRev`, `listRev`) read by the parts of the page that depend on them. A thousand items don't become a thousand reactive objects, and marking an item read only updates that item's classes.

## End-to-end tests

The e2e tests use [Playwright](https://playwright.dev) with its headless Chromium (`npx playwright install chromium` once). They need no network:

- `e2e/mockFeeds.ts` answers the feed endpoint with generated feeds, or with a given XML or error per test.
- [parse.spec.ts](./e2e/parse.spec.ts) tests the parser, the HTML cleaning and OPML in the browser, with tricky inputs: entities, malformed XML, a dozen date formats, the edge cases of `sample-feeds.opml`.
- [proxy.spec.ts](./e2e/proxy.spec.ts) tests the endpoint against a local test server: charsets, redirects, errors, ETag.
- [feed-reader.spec.ts](./e2e/feed-reader.spec.ts) tests the product:
  - reading and the reader view, read marks, layouts, saved items, search, the digest;
  - adding, editing and removing feeds, health and retries, categories, OPML import and export;
  - keyboard shortcuts and the mobile layout.

```sh
npm run test:e2e
```
