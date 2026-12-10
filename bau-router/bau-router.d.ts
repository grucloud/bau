declare module "@grucloud/bau-router" {
  type State<T> = import("@grucloud/bau").State<T>;

  // The query, parsed, then validated by the routes: { page: 2, tab: "info" }
  export type Search = Record<string, any>;

  // The page of a route
  export type RouteResult = {
    // The title of the document, a function: the title follows the states it
    // reads, () => `${getUser.data.val?.name ?? "User"} · My App`
    title?: () => string;
    // The <meta name> tags of the page, a function: the tags follow the states
    // it reads, () => ({ description: "The profile of a user", robots: "noindex" }).
    // A name not given, or undefined, gets back its tag of the html, or none.
    meta?: () => Record<string, string | undefined>;
    // The element of the page
    component: () => HTMLElement;
  };

  // A layout around the pages of its route: the level below in its outlet,
  // () => outlet.val. Kept while its route is in the chain of the page.
  export type Layout = (input: { outlet: State<HTMLElement> }) => HTMLElement;

  export type Route = {
    // A regex, joined to the paths of the parents with "/"; "" adds nothing
    path: string | RegExp;
    // A page: its title and component, from the match of the regex and the
    // query
    action?: (input: { match: RegExpMatchArray; search: Search }) => RouteResult;
    // Validates the query, gives its defaults: (raw) => ({ page: Number(raw.page ?? 1) }).
    // Given the query of the parents, merged over it.
    search?: (query: Search) => Search;
    // Around the pages of this route and its children
    layout?: Layout;
    // Before the page of this route or its children shows: a path to go to
    // instead, or a function giving one, nothing to stay, or a promise of
    // either. Replaces the entry of the history. A route with a redirect and
    // no children is a page: { path: "", redirect: "/settings/general" }
    redirect?:
      | string
      | ((input: {
          match: RegExpMatchArray;
          search: Search;
        }) => string | false | null | undefined | Promise<string | false | null | undefined>);
    // Called once, when a link to a page of this route is hovered or
    // focused: () => import("./ui/pageSettings")
    preload?: () => void;
    children?: Route[];
  };

  // The location of the page, without the base
  export type Location = {
    pathname: string;
    search: Search;
    hash: string;
    state: any;
  };

  export type NavigateOptions = {
    // Replaces the entry of the history; false by default
    replace?: boolean;
    // The state of the history entry
    state?: any;
    // Another path scrolls to the top; true by default
    resetScroll?: boolean;
    // The query: an object, or a function of the current one; a key undefined
    // or null left out. With "" as the path, stays on the page.
    search?: Search | ((current: Search) => Search);
  };

  export type Router = {
    // The page of a path
    resolve: (input: { pathname: string; search?: string }) => RouteResult;
    // Goes to a path of the app, without the base: "/board/3", "?tab=2"
    navigate: (to: string, options?: NavigateOptions) => void;
    // Updated on each change: path, query, hash, back and forward
    location: State<Location>;
    // Asks before leaving the page, by a link, navigate, back or forward,
    // and before the page is unloaded: when() tells there is something to
    // lose; confirm() asks, a boolean or a promise of one, window.confirm by
    // default. Lasts as long as the page shown when it was set; returns the
    // function removing it before.
    block: (input: {
      when: () => boolean;
      confirm?: () => boolean | Promise<boolean>;
    }) => () => void;
    // The page again: its redirects and its component, its layouts kept
    refresh: () => void;
    // Listens to an event, returns the function removing the listener.
    // leave: before the page shown is replaced; show: once the new page is in
    // its layouts, refresh() included. from: the location of the page left,
    // undefined for the first page; to: the location of the new one.
    // error: a redirect, an action, a component or a layout threw, or no
    // route matched; the page stays, to is the location that failed. With no
    // error listener, the error is thrown.
    on: {
      (event: "leave", listener: (input: { from: Location; to: Location }) => void): () => void;
      (
        event: "show",
        listener: (input: { from?: Location; to: Location; route: RouteResult }) => void
      ): () => void;
      (event: "error", listener: (input: { error: any; to: Location }) => void): () => void;
    };
  };

  // Sets itself in the context, context.router, before calling routes()
  export default function (input: {
    // bau and window
    context: { bau: any; window: Window; router?: Router };
    // The path the app is served at: "/bau/bau-ui"; "" by default
    base?: string;
    // Where the page is shown, in its layouts
    container: Element;
    // Called once, with the router in the context: the factories of the
    // routes can take context.router, and a show listener added here hears
    // the first page. The last route can match any path, { path: ".*" }: the
    // page not found; else a path matching none is an error, router.on("error").
    routes: () => Route[];
  }): Router;

  // Whether a click on a link is a navigation handled by the router
  export function isRouterLink(event: MouseEvent, anchor: HTMLAnchorElement): boolean;
}
