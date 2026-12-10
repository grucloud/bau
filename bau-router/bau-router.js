// The pages of the routes: a route with an action is a page, found by the
// regex of its path joined to its parents'; a route with a redirect and no
// children too. Its chain, from the top, holds its layouts and redirects. The
// other routes hold them for their children; an empty path adds no segment.
const flatRoutes = ({ parents = [], routes }) =>
  routes.flatMap((route) => {
    const chain = [...parents, route];
    return [
      ...(route.action || (route.redirect && !route.children)
        ? [{ chain, regex: buildRegEx(chain) }]
        : []),
      ...(route.children ? flatRoutes({ parents: chain, routes: route.children }) : []),
    ];
  });

const buildRegEx = (chain) => {
  const pattern = chain
    .map(({ path }) => (path instanceof RegExp ? path.source : path))
    .filter(Boolean)
    .map((path) => String.raw`\/${path}`)
    .join("");
  return new RegExp(`^${pattern || String.raw`\/`}$`);
};

// Whether a click on a link is a navigation within the app, handled by the
// router. The browser keeps the others:
// - a click already handled (preventDefault), not with the main button, or
//   with a modifier key (open in a new tab or window, download)
// - a link with a target other than _self, or a download attribute
// - an absolute url, even to the same origin: http://, mailto:, blob:...
//   The app gives one for a page served by the server, like a social login
//   at /api/v1/auth/github
// - a link to another origin: //example.com
// - a link to an anchor of the current page
// The anchor gives the parts of its url, resolved by the browser; an invalid
// url has no origin.

// A url starting with a scheme: http:, mailto:, blob:... After the spaces and
// control characters, as the browser strips them first
const absoluteUrl = /^[\0-\x20]*[a-z][a-z\d+.-]*:/i;

export const isRouterLink = (event, anchor) => {
  const { defaultPrevented, button, metaKey, ctrlKey, shiftKey, altKey } = event;
  if (defaultPrevented || button || metaKey || ctrlKey || shiftKey || altKey) return false;
  const href = anchor.getAttribute("href");
  const { target, origin, pathname, search, hash } = anchor;
  const { location } = window;
  return (
    !!href &&
    !absoluteUrl.test(href) &&
    (!target || target == "_self") &&
    !anchor.hasAttribute("download") &&
    origin == location.origin &&
    !(hash && pathname == location.pathname && search == location.search)
  );
};

// The router of a bau app. The location is a state, read by the views: the
// path without the base, the query, the hash and the state of the history.
// A change of path shows its page in container, in the layouts of its route.
// routes() is called once the router is in the context: the factories of the
// routes can take context.router.
export default function Router({ context, base = "", container, routes }) {
  const { bau, window } = context;
  const { document, history } = window;
  let pages;

  // The page of a path: the chain of its routes, and the match of its regex;
  // undefined when none matches
  const lookup = (pathname) => {
    for (const { chain, regex } of pages ?? []) {
      const match = pathname.match(regex);
      if (match) return { chain, match };
    }
  };
  // The last route can match any path: { path: ".*" }, the page not found
  const find = (pathname) => {
    const found = lookup(pathname);
    if (!found) throw Error(`No route for ${pathname}`);
    return found;
  };

  // The query, an object: the search function of each route of the chain,
  // from the top, validates it and gives its defaults. Its keys are merged
  // over the query: the others are kept.
  const parseSearch = ({ chain, search }) =>
    chain.reduce(
      (query, route) => (route.search ? { ...query, ...route.search(query) } : query),
      Object.fromEntries(new URLSearchParams(search))
    );

  // The result of the page: { title, component }
  const resultOf = ({ chain, match }, search) => chain.at(-1).action({ match, search });

  // The layouts shown, from the top: { route, outlet }, the outlet a state of
  // the element in the layout. A layout is kept while its route is in the
  // chain of the page: only the levels below the first change are created.
  let levels = [];
  // The listeners of the events: leave, before the page shown is replaced,
  // and show, once the new one is in its layouts. They get the location of
  // the page left, from, and of the new one, to. error: a navigation failed.
  const listeners = { leave: new Set(), show: new Set(), error: new Set() };
  const on = (event, listener) => {
    listeners[event].add(listener);
    return () => listeners[event].delete(listener);
  };
  // A redirect, an action, a component or a layout threw, or no route
  // matched: the page stays, the url is the one that failed. Thrown when
  // nothing listens.
  const fail = (error) => {
    if (!listeners.error.size) throw error;
    for (const listener of listeners.error) listener({ error, to: location.val });
  };

  // The page of found, and its layouts not shown yet, from the page up: each
  // new layout holds the level below
  const build = (found) => {
    const result = resultOf(found, location.val.search);
    const layouts = found.chain.filter((route) => route.layout);
    let depth = 0;
    while (levels[depth] && levels[depth].route === layouts[depth]) depth++;
    let child = result.component();
    const created = [];
    for (let index = layouts.length - 1; index >= depth; index--) {
      const outlet = bau.state(child);
      child = layouts[index].layout({ outlet });
      created.unshift({ route: layouts[index], outlet });
    }
    return { result, depth, child, created };
  };

  // The title of the page shown, a function: the document's title follows
  // the states it reads, a name loaded after the page shows
  const pageTitle = bau.state();
  bau.derive(() => {
    const title = pageTitle.val?.();
    if (title) document.title = title;
  });

  // The <meta name> tags of the page shown, a function giving { name:
  // content }: the tags follow the states it reads. A name the page does not
  // give, or gives undefined, gets back its tag of the html, or none.
  const pageMeta = bau.state();
  // The content of each name in the html, null for none: kept from the first
  // page setting it
  const metaOfHtml = new Map();
  const metaTag = (name) => {
    for (const tag of document.head.querySelectorAll("meta[name]"))
      if (tag.name == name) return tag;
  };
  const writeMeta = (meta = {}) => {
    for (const name in meta) {
      const content = meta[name];
      if (content == null) continue;
      let tag = metaTag(name);
      if (!metaOfHtml.has(name)) metaOfHtml.set(name, tag ? tag.content : null);
      if (!tag) {
        tag = document.createElement("meta");
        tag.name = name;
        document.head.append(tag);
      }
      tag.content = content;
    }
    for (const [name, content] of metaOfHtml) {
      if (meta[name] != null) continue;
      const tag = metaTag(name);
      if (content == null) tag?.remove();
      else if (tag) tag.content = content;
    }
  };
  bau.derive(() => writeMeta(pageMeta.val?.()));

  // The location of the page shown
  let from;
  // A listener navigating shows the newer page: this one stops
  const show = (found) => {
    const current = renders;
    const to = location.val;
    if (from)
      for (const listener of listeners.leave) {
        listener({ from, to });
        if (current != renders) return;
      }
    // The blockers of the page left: the new page sets its own. Failing, the
    // page left stays, with its blockers.
    const left = [...blockers];
    blockers.clear();
    let page;
    try {
      page = build(found);
    } catch (error) {
      for (const blocker of left) blockers.add(blocker);
      return fail(error);
    }
    const { result, depth, child, created } = page;
    if (depth) levels[depth - 1].outlet.val = child;
    else container.replaceChildren(child);
    levels = [...levels.slice(0, depth), ...created];
    pageTitle.val = result.title;
    const title = result.title?.();
    if (title) document.title = title;
    pageMeta.val = result.meta;
    writeMeta(result.meta?.());
    const input = { from, to, route: result };
    from = to;
    for (const listener of listeners.show) {
      listener(input);
      if (current != renders) return;
    }
  };

  // Each route of the chain, from the top, can redirect: a path, or a
  // function of the match and the query giving a path, nothing, or a promise
  // of either. The first path replaces the entry of the history; the page
  // shows once none did. Waiting, the page stays: a newer navigation drops
  // the answer.
  let renders = 0;
  const check = ({ found, index, render }) => {
    for (; index < found.chain.length; index++) {
      const { redirect } = found.chain[index];
      let to;
      try {
        to =
          typeof redirect == "function"
            ? redirect({ match: found.match, search: location.val.search })
            : redirect;
      } catch (error) {
        return fail(error);
      }
      if (to?.then) {
        const next = index + 1;
        return to.then(
          (path) =>
            render == renders &&
            (path ? redirectTo(path) : check({ found, index: next, render })),
          (error) => render == renders && fail(error)
        );
      }
      if (to) return redirectTo(to);
    }
    show(found);
  };
  const render = () => {
    const current = ++renders;
    const found = lookup(pathname);
    if (!found) return fail(Error(`No route for ${pathname}`));
    check({ found, index: 0, render: current });
  };

  // Whether a path is in the app: the base, a whole segment of it, "/app" in
  // "/app/about", not in "/apple"
  const inBase = (path) => path == base || path.startsWith(`${base}/`);
  // A path of the page as the app sees it: without the base
  const pathOf = (path) => (inBase(path) ? path.slice(base.length) : path) || "/";
  const urlOf = (to) => (to[0] == "/" ? base + to : to);

  // The location of the page, as the app sees it. The entries of the
  // history are numbered: back or forward, the number tells how far.
  const read = () => {
    const { search, hash } = window.location;
    const pathname = pathOf(window.location.pathname);
    const { _bauIndex, ...state } = history.state ?? {};
    return {
      pathname,
      // Before the routes, or without one, the query as it is
      search: parseSearch({ chain: lookup(pathname)?.chain ?? [], search }),
      hash,
      state,
    };
  };
  const location = bau.state(read());
  // The path of the last navigation; updated first, in case a show listener
  // navigates again (a redirect)
  let pathname = location.val.pathname;
  let index = history.state?._bauIndex ?? 0;
  // The entries are numbered from the first one
  history.replaceState({ ...history.state, _bauIndex: index }, "");

  const update = () => {
    location.val = read();
    if (pathname == location.val.pathname) return;
    pathname = location.val.pathname;
    render();
  };

  // Goes to url, the base included. Another path scrolls to the top, not
  // another query or hash of the same page.
  const move = ({ url, replace = false, state = {}, resetScroll = true }) => {
    const before = window.location.pathname;
    // The same url again: no new entry, like the browser
    replace ||= new URL(url, window.location.href).href == window.location.href;
    replace || index++;
    history[replace ? "replaceState" : "pushState"]({ ...state, _bauIndex: index }, "", url);
    if (resetScroll && window.location.pathname != before) window.scrollTo({ top: 0, left: 0 });
    update();
  };

  // The blockers of the page: when() tells there is something to lose,
  // confirm() asks the user, a boolean or a promise of one. Leaving the page
  // asks the first blocking; true, or false, or a promise. They last as long
  // as the page shown when they were set.
  const blockers = new Set();
  const leave = () => {
    for (const { when, confirm } of blockers) if (when()) return confirm();
    return true;
  };
  const block = ({
    when,
    confirm = () => window.confirm("Leave this page? Your changes will be lost."),
  }) => {
    const blocker = { when, confirm };
    blockers.add(blocker);
    return () => blockers.delete(blocker);
  };
  window.addEventListener("beforeunload", (event) => {
    for (const { when } of blockers) if (when()) return event.preventDefault();
  });

  // Moves, once the blockers let the page go: another query stays on it
  const go = (input) => {
    const answer =
      new URL(input.url, window.location.href).pathname == window.location.pathname || leave();
    if (answer?.then) answer.then((yes) => yes && move(input));
    else if (answer) move(input);
  };
  const redirectTo = (to) => move({ url: urlOf(to), replace: true });

  // Goes to a path of the app, without the base: "/board/3"; a query or a
  // hash alone stays on the page: "?tab=2". search: the query, an object or a
  // function of the current one; "" stays on the path. A key undefined or
  // null is left out.
  const navigate = (to, { search, ...options } = {}) => {
    let url = urlOf(to);
    if (search) {
      const values = typeof search == "function" ? search(location.val.search) : search;
      const params = new URLSearchParams();
      for (const [key, value] of Object.entries(values)) value == null || params.set(key, value);
      const query = String(params);
      url = `${url || window.location.pathname}${query && "?"}${query}`;
    }
    go({ ...options, url });
  };

  // Back or forward: blocked, the entry is put back, then left again if the
  // user agrees. next: what to do with the popstate of these moves.
  let next;
  window.addEventListener("popstate", () => {
    let to = history.state?._bauIndex;
    // An entry made by the browser, a link to an anchor: the next one
    if (to == undefined) {
      to = index + 1;
      history.replaceState({ ...history.state, _bauIndex: to }, "");
    }
    const delta = index - to;
    index = to;
    if (next == "skip") return (next = undefined);
    const answer = next == "pass" || pathOf(window.location.pathname) == pathname || leave();
    next = undefined;
    if (answer === true) return update();
    next = "skip";
    history.go(delta);
    answer?.then?.((yes) => {
      if (!yes) return;
      next = "pass";
      history.go(-delta);
    });
  });

  document.addEventListener("click", (event) => {
    const anchor = event.target.closest?.("a");
    // A link out of the base: another app of the origin
    if (!anchor || !isRouterLink(event, anchor) || !inBase(anchor.pathname)) return;
    event.preventDefault();
    // Beware: anchor.href and anchor.getAttribute("href") are different !
    go({ url: anchor.getAttribute("href") });
  });

  // A link hovered or focused: the preload of the routes of its page, once
  const preloaded = new WeakSet();
  const preload = (event) => {
    const anchor = event.target.closest?.("a");
    if (anchor?.origin != window.location.origin || !inBase(anchor.pathname)) return;
    for (const route of lookup(pathOf(anchor.pathname))?.chain ?? []) {
      if (!route.preload || preloaded.has(route)) continue;
      preloaded.add(route);
      route.preload();
    }
  };
  document.addEventListener("pointerover", preload);
  document.addEventListener("focusin", preload);

  const router = {
    // The result of the action of a path: { title, component }
    resolve: ({ pathname, search = "" }) => {
      const found = find(pathname);
      return resultOf(found, parseSearch({ chain: found.chain, search }));
    },
    navigate,
    location,
    block,
    // The page again: its redirects, its component; its layouts kept
    refresh: () => render(),
    on,
  };
  // In the context before the routes and the first page: their factories and
  // views take context.router
  context.router = router;
  pages = flatRoutes({ routes: routes() });
  // The query validated by the routes
  location.val = read();
  render();
  return router;
}
