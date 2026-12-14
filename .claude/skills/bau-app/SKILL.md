---
name: bau-app
description: Build or refactor a Bau.js web app (@grucloud/bau, bau-css, bau-ui, bau-router): context, component factories, stores, lazy routes, dialogs.
---

# Building Bau apps

Bau.js is a small reactive UI library: no JSX, no virtual DOM, no build-time magic. Tags are functions, states are objects with `.val`, and anything that reads a state inside a function re-renders when the state changes.

The reference apps are in the grucloud/bau monorepo: `examples/feed-reader` and `examples/kanban-task-management`, in TypeScript with a full e2e suite. Read them when in doubt; follow their structure rather than inventing a new one.

## Principles

- **Minimal code, no extra layers.** No wrapper, registry or module that only passes things through. Import what you need, straight from where it lives.
- **No speculative options.** Add a parameter or an options argument only when a caller needs it.
- **The context is the one object passed around.** Every component factory takes it and destructures what it needs.
- **States go in stores only when several components share them.** A state used by one component is created in its factory function. If several instances need one state, create the factory once and share it. Requests are the exception: they live in the store of their REST resource, even when one page uses them.
- **Requests live in stores, one store per REST resource.** Each request is a [query or a mutation from `@grucloud/bau-query`](../../../doc/data-fetching.md) in its resource's store; no component calls `fetch` or `BauQuery`. Start the initial loads from a route action and the later ones from event handlers, with `run()`, never from a render. See [Stores](#stores).
- **Stores hold states, the context holds the rest.** A function or an object that acts for the whole app, like `refresher` (fetch the feeds) or the router (`context.router.navigate(path)`), is not state: put it on the context, not in `stores`. A store keeps the functions that change its own states, like `addBoard` in the board store.
- **No element variables, no DOM manipulation** (see below). Render from states; let the browser keep the state it already has.
- **One top-level component per file.** Its factory returns an object with the component function, keyed by its name: `return { PageFeedView }`, used as `const { PageFeedView } = pageFeedView(context)`, renamed with `const { Button: ButtonPrimary } = button(context, options)`. This is the only way to create a component, for bau-ui and the app alike: never return the bare component function. When the page must drive the component (scroll it, open it, show a toast), the object also holds its control: `const { VirtualList, scrollToIndex, isAtEnd } = virtualList(context)`, or only the control, like a toaster returning `{ showToast, hideToast }`. Small helpers used only by that component can stay in the same file.

## The packages

- `@grucloud/bau`: `bau.tags` (`div`, `a`, `button`…), `bau.state(initial)`, `bau.derive(() => …)`, `bau.bind({ deps, render })`, `bau.loop(stateArray, container, renderItem)`. Each is described, with examples, in the [bau skill](../bau/SKILL.md).
- `@grucloud/bau-css`: `css` tagged template returning a class name, `keyframes`, `createGlobalStyles`. Nesting with `&` and nested selectors is supported.
- `@grucloud/bau-ui`: `createContext({ config })` (from `@grucloud/bau-ui/context`) returns `{ bau, css, keyframes, createGlobalStyles, tr, window, config }`. Components are factories returning an object, the component and its controls, if any: `const { Button } = button(context, options)`, then `Button(props, ...children)`; `const { Modal, open, close } = modal(context)`. `options.class` adds a class to every instance. `@grucloud/bau-ui/lazy` loads a page module on demand; `@grucloud/bau-ui/modal` is the dialog.
- `@grucloud/bau-router`: `BauRouter({ context, base, container, routes })` shows the page of the path in its layouts, and sets itself in the context: `context.router`, with `router.location` (a state) and `router.navigate(path)`. Its API is described in the bau skill's [routing.md](../bau/reference/routing.md).

## Reactivity rules

```js
const { div, span, button } = bau.tags;
const count = bau.state(0);
const double = bau.derive(() => count.val * 2);

div(
  { class: () => (count.val > 5 ? "big" : "") }, // reactive prop: a function
  span(count),                                    // a state as a child updates its text
  () => (count.val ? span("clicked") : div()),    // reactive child: a function returning an element
  button({ onclick: () => count.val++ }, "+"),
);
```

- Reading `.val` inside a reactive function or `derive` subscribes to it. Reading it in plain component code (outside those functions) does not.
- bau does not render synchronously: the changes are applied together in a microtask, once the code that made them returns, before the next paint.
- States holding objects are proxies: reading a nested property of an object taken from a state (`boards.val[0].columns`) subscribes to that state, wherever the object was passed. When a render must only depend on one state, use `bau.bind({ deps: [thatState], render: () => (value) => ... })`: with explicit deps, the reads inside are not tracked.
- Functions that only *assign* states must not read them, or a component calling them while rendering subscribes by accident.
- A reactive child must return an element (use `div()` for nothing).
- A class is usually a string: `class: className`. To combine several, use a list rather than joining them: `class: [className, open ? "open" : "", props.class]`, or `class: () => [...]` when reactive. Empty entries are skipped and nested lists are flattened.
- Lifecycle props: `bauMounted`, `bauUnmounted`, `bauCreated` receive `{ element }`.

## Project layout

```
index.html            <div id="app"></div>, script src/main.ts
src/
  main.ts             creates the context, the stores, the context helpers, starts BauRouter
  context.ts          AppContext type (TypeScript)
  routes.ts           the route tree in its layouts, lazy-loads the pages
  stores/             one file per shared store, one per REST resource: dataStore.ts, placeStore.ts…
  ui/                 components; router pages are page*.ts, layouts layout*.ts, dialogs *Dialog.ts
  utils/              plain functions shared by several modules: months.ts, origins.ts…
```

Code lives with its only user: a helper in the file that uses it, a component in the folder of its page. Once several modules use it, it moves out, so no module imports from another's folder:

- **A plain function** (no tags, no state, no context), like date arithmetic or a label from a value, goes in `utils/`, a file per topic: `utils/months.ts` with `addDays`, `daysOf`; `utils/origins.ts` with `originLabel`, `originOfLink`. Never a component.
- **A component** used by the pages of several folders, like the apps of several entries (`pages/admin`, `pages/host`), goes in `components/`: `components/statusChip.ts`. A component used by one folder stays there, even when it was written for another: move it to its user's folder.

Pages live with the other components in `ui/` (or `components/`), not in a separate folder. The component given to the router is prefixed with `Page`: file `ui/pageReader.ts`, function `PageReader`. Layouts: `ui/layoutApp.ts` exporting `layoutApp`. A component that returns a dialog is suffixed with `Dialog`: `ui/taskDialog.ts`, `TaskDialog`.

## Component factory

```ts
import type { AppContext } from "../context";
import icon from "./icon";

export default function pageFeedView(context: AppContext) {
  const { bau, css, config, stores } = context;
  const { data } = stores;
  const { section, h1 } = bau.tags;
  const { Icon } = icon(context);          // sub-components are created once, here

  const className = css`
    padding: 1rem;
    & h1 { font-size: 1.5rem; }
  `;

  function PageFeedView({ feedId }: { feedId: string }) {
    const feed = data.getFeed(feedId);
    return section({ class: className }, h1(feed.title));
  }

  return { PageFeedView };
}
```

A component is made in two phases:

1. **The factory** takes the context and runs once, usually in the factory of its parent, like `const { Icon } = icon(context)` above (pages are made by `Lazy`, given the module and the component's name): create styles, sub-components and local states there. It returns `{ Component }`, with its controls if any.
2. **The component function** takes props (route named groups for pages) and children, and returns a DOM element. It runs for each element created, and is not called again when a state changes: only the functions inside it that read a state (reactive children and props) run again. Reading `.val` directly in its body does not subscribe.

- Local state that only this component needs: `const open = bau.state(false)` in the factory function.
- When the factory returns functions to drive the component instead (`showToast`), the component's state, markup and CSS stay private to the file.
- A component the page drives: its factory returns an object with the view and its control, not methods attached to its element (no `Object.assign(element, { scrollToIndex })`).

```ts
const { VirtualList, scrollToIndex, isAtEnd } = virtualList(context);

section(
  VirtualList({ items, Item }),
  button({ onclick: () => scrollToIndex({ index: 0 }) }, "Top"),
  () => (isAtEnd.val ? div() : div({ class: "fade" })),
);
```

  - The control holds functions (`scrollToIndex`) and states the page renders from (`isAtEnd`, `scrollOffset`): no getter to poll.
  - One factory call per driven instance: the control drives the view its factory created.
  - The element stays a plain element: the view is used like any other component, the caller needs no ref.
- A component takes one argument, an object of props, not several positional arguments: `InputWithError({ id, control })`, not `InputWithError(id, control)`.
- Forward the props a component doesn't use itself: `function TextField({ label, multiline, ...props })` then `input({ ...props })`. When the element also defines its own lifecycle props (`bauCreated`, `bauMounted`, `bauUnmounted`, `bauChildMutated`) after `...props`, forward the caller's callback too: `bauMounted: (input) => { ...; props.bauMounted?.(input); }`.
- Like bau-ui, a factory may take options as its second argument for what is the same for all its instances: `dialog(context, { class: "flush" })`. Add it only where a caller needs it.

## No element variables, no DOM manipulation

A component returns its element. It does not keep it in a variable to use it later in its handlers:

```ts
// Avoid
const element: HTMLElement = div(
  { class: "field" },
  p({ class: "field-label", id: listId }, text),
  () => ul({ class: className, role: "list", "aria-labelledby": listId }, rows.val.map(Row)),
  addButton,
);
// ...then element.querySelectorAll(...) or addButton.form in a handler
return element;

// Prefer
return div(
  { class: "field" },
  p({ class: "field-label", id: listId }, text),
  () => ul({ class: className, role: "list", "aria-labelledby": listId }, rows.val.map(Row)),
  button({ type: "button", onclick: add }, "Add"),
);
```

- A handler gets what it needs from its event: `event.currentTarget`, the `form` of a button, `event.currentTarget.children`.
- Prefer curried event handlers when passing parameters (`const select = (item) => (event) => ...` with `onclick: select(item)`), instead of `onclick: (event) => select({ item, event })`.
- In `onsubmit`, read the fields by name from `form.elements`: `const { title, description } = form.elements as TaskFormElements`, with a type listing them. Several inputs sharing a name: `form.elements.namedItem(name)` gives a `RadioNodeList` (several), the element (one) or `null` (none). No `querySelector` / `querySelectorAll`. The inputs keep what the user typed.
- Do not add, remove or move elements by hand (`append`, `remove`, `after`, `insertBefore`, `replaceChildren`, `classList`, `setAttribute`). Render from a `bau.state`: a list of rows is a state array re-rendered on add / remove; a class comes from `class: () => [...]`; an error message is a state.
- Prefer the browser's own state when it has one:
  - field errors: `setCustomValidity()` then `form.checkValidity()`; each field shows the message of its `invalid` event in a local state, cleared on `input`;
  - menus: a native `popover` opened by `popovertarget` (items close it with `popovertargetaction: "hide"`), which closes on Escape and outside clicks and gives the focus back; place it with CSS anchor positioning (`anchor-name` / `position-anchor` / `position-area`);
  - dialogs: a form with `method: "dialog"` closes its dialog when submitted; call `event.preventDefault()` only when it is invalid.
- Focus: `autofocus` on the field that must have it when a dialog or popover opens, or `bauMounted: ({ element }) => element.focus()` on an element rendered at the moment it must get the focus.
- A parent may keep the element of a child it created to call its native API; a component never keeps its own. For an API of your own, return a control from the factory (see Component factory), as bau-ui's `modal` does with `{ Modal, open, close }`.

## Dialogs

Use the `modal` of bau-ui: `modal(context, options)` returns `{ Modal, open, close }`, one dialog per call. `Modal({ id, "aria-label" }, ...children)` renders the `<dialog>`; `open()` shows it once bau has rendered the states changed before (a content set just before is in, and its `autofocus` field gets the focus); `close()` closes it. An app may wrap it with its style in a `dialog(context, options)` factory returning `{ Dialog, open, close }` (`modal(context, { class: [className, options.class] })`). Inside, a `header` holds the title (and its actions, like a menu) and a `footer` the buttons.

- The dialog is declared in the tree of the component that opens it, outside any part that re-renders (not in a header or a list rebuilt when the data changes). No `bau.state` for open / closed, no `showModal()`, `requestAnimationFrame` or `closest("dialog")`: `open()` and `close()`.
- The factory of a dialog keeps a `bau.state` of its content (the task to show, the board to edit) and returns the component with its control, `open(value)` setting the content then opening it:

```ts
export default function taskDialog(context: AppContext) {
  const { bau } = context;
  const { div, form, header, footer, h2, button } = bau.tags;
  const { Dialog, open, close } = dialog(context);
  // The task the dialog shows, set as it opens
  const content = bau.state<TaskDialogInput | undefined>(undefined);
  const Content = (input: TaskDialogInput, { onEdit }: { onEdit: (input: TaskDialogInput) => void }) =>
    form(
      { method: "dialog", style: "display: contents" },
      header(h2(input.task.title), button({ type: "button", onclick: () => { close(); onEdit(input); } }, "Edit")),
      // ...
      footer(button({ type: "submit" }, "Close")),
    );

  function TaskDialog({ onEdit }: { onEdit: (input: TaskDialogInput) => void }) {
    return Dialog(
      { id: "task-dialog", "aria-label": () => content.val?.task.title ?? "" },
      // Re-rendered when content changes only
      bau.bind({ deps: [content], render: () => (value: TaskDialogInput) => (value ? Content(value, { onEdit }) : div()) }),
    );
  }

  const openWith = (input: TaskDialogInput) => {
    content.val = input;
    open();
  };
  return { TaskDialog, open: openWith, close };
}

// In the parent
const taskView = taskDialog(context);
const taskDialogEl = taskView.TaskDialog({ onEdit: taskForm.open });
// ...
button({ onclick: () => taskView.open({ board, task }) }, task.title);
```

- Render the content with `bau.bind({ deps: [content], render })`, not `() => content.val ? ...`: data from a store passed in `content` would subscribe the dialog to the store, which would re-render it, and lose the focus, on each change.
- A dialog that opens another one (edit from a task view) closes itself with its `close()`, then the parent opens the next one through callbacks (`onEdit`, `onDelete`).
- A component rendered both in a dialog and elsewhere (boards nav in a menu dialog and in the sidebar) takes an `onClose` callback: the dialog's `close`, none elsewhere.

## Stores

A store holds states shared by several components, one file per store in `src/stores`, created in `main.ts` and keyed without the `Store` suffix:

```ts
// src/stores/listStore.ts
import type { Context } from "@grucloud/bau-ui/context";

// The last list shown, for the previous / next and back links of the reader
export default function listStore(context: Context) {
  const { bau, config } = context;
  return {
    last: bau.state({ href: `${config.base}/all`, title: "All items", ids: [] as string[] }),
  };
}
export type ListStore = ReturnType<typeof listStore>;
```

The current path is not a store: it is `context.router.location`.

Before adding a store of states, grep who uses it: if only one component reads and writes it, make it local instead. A domain store (the app data with its persistence and the functions that change it) is fine in `stores/` too.

### A store per REST resource

Every request lives in the store of its REST resource: `/api/places` in `placeStore`, `/api/properties` in `propertyStore`, `/api/availability` in `availabilityStore`, not several resources in a `catalogStore`. The store is in `stores/` even when one page uses it.

- **One query or mutation per operation, named after it**: `getAllPlaces`, `getPlace`, `getAvailability`, `createPlace`. The store returns them as they are, `{ getAllPlaces }`: no `loadPlaces` wrapper, no cache or "load once" helper around `run()`.
- **The query function does the whole request**: the url, the `signal`, the status check, the parsing, and the error messages. A failure throws the message the page shows: the query keeps it in `error`.
- **Values known when it runs are its arguments**: `getAvailability.run({ place, from, to, persons })`, received after the query context, `queryFn: ({ signal }, { place, from, to })`. A new run aborts the pending one.
- **Callers take the query from the context and run it**: `const { getAllPlaces } = context.stores.place`. `run()` never rejects: a failure is in the query's `error` state for the page to show, so the call site is just `getAllPlaces.run()`, without `catch`. Code that awaits reads the outcome, `{ data }`, `{ error }` or `{ aborted: true }`: `const { data: user, error } = await getUser.run({ id }); if (error) return;`.
- **The page reads its states in a reactive function**: `isPending`, `error`, `data`, `completed`, each through `.val`; "Try again" calls `run()` again.
- **Each entry creates the stores its pages use**: `context.stores = { place: placeStore(context) }`, before `BauRouter`. A page showing two resources reads both stores.

```js
// src/stores/placeStore.js
import BauQuery from "@grucloud/bau-query";

export default function placeStore(context) {
  const { window } = context;
  const { query } = BauQuery(context);
  const getAllPlaces = query({
    queryKey: ["places"],
    queryFn: async ({ signal }) => {
      const response = await window.fetch("/api/places", { signal });
      if (!response.ok) throw new Error(`Could not load places (${response.status})`);
      return response.json();
    },
    initialData: [],
  });
  return { getAllPlaces };
}
```

```js
// src/ui/landingPlaces.js
export default function landingPlaces({ bau, stores }) {
  const { button, li, p, ul } = bau.tags;
  const { data, error, completed, run } = stores.place.getAllPlaces;
  const retry = () => run();

  function LandingPlaces() {
    return () => {
      if (error.val) return p({ role: "status" }, "We couldn’t load the places. ", button({ type: "button", onclick: retry }, "Try again"));
      if (!completed.val) return p({ role: "status" }, "Loading places…");
      return ul(data.val.map(({ name }) => li(name)));
    };
  }

  return { LandingPlaces };
}
```

The page of an item loads it in its action, without waiting: the page shows at once, with its loading state. Its title, the item's name, is a function: the router sets it again once the data is there.

```js
{
  path: "places/(?<slug>[^/]+)/?",
  action: ({ match }) => {
    getPlace.run({ slug: match.groups.slug });
    return {
      title: () => getPlace.data.val?.name ?? (getPlace.error.val ? "Place" : "Loading…"),
      component: PagePlace,
    };
  },
},
```

The page checks `completed` first: it is `false` from the start of `run()`, so the page shows "Loading…", not the item shown before. Then the error, with a "Try again" button calling `router.refresh()`, which runs the action again; then no data, "Place not found", when the query resolves a 404 to no data.

## main.ts

```ts
const context = createContext({ config }) as AppContext;
context.stores = {
  data: dataStore(context),
  list: listStore(context),
};
context.refresher = createRefresher(context.stores.data);

// The router sets itself in the context, context.router, then calls routes():
// the layout and the pages created there can take it
BauRouter({
  context,
  base: config.base,
  container: document.getElementById("app")!,
  routes: () => {
    return createRoutes({ context, LayoutApp: layoutApp(context) });
  },
});
```

Assign helpers explicitly rather than with `Object.assign`, so the reader sees what the context holds. The router sets `document.title` to the title of the route, a function, which carries any suffix itself. A `show` listener, `router.on("show", ...)`, is for what comes on top, the focus, analytics. Added in `routes()`, it hears the first page too.

A factory created before `BauRouter`, like a store, has no `context.router` yet: it reads `context.router` when its function runs. The factories created in `routes()`, the layout and the pages, destructure it: `const { router } = context`.

## Routes

Paths are regexes joined with their parents; named groups are the page props. The pages are children of a route with the layout of the app; the page not found is the last one, `.*`. Pages are loaded with `Lazy`, straight from `ui/`:

```ts
export const createRoutes = ({ context, LayoutApp }: { context: AppContext; LayoutApp: Layout }) => {
  const { Lazy } = lazy(context);
  return [
    {
      // The landing page, without the layout of the app
      path: "",
      action: () => ({
        title: () => "Home",
        component: () =>
          Lazy({ getModule: () => import("./ui/pageLanding"), name: "PageLanding" }),
      }),
    },
    {
      // The other pages, in the layout of the app
      path: "",
      layout: LayoutApp,
      children: [
        {
          path: "feed",
          children: [
            {
              path: "(?<feedId>[^/]+)",
              action: ({ match }: { match: RegExpMatchArray }) => ({
                title: () => "Feed",
                component: () =>
                  Lazy({
                    getModule: () => import("./ui/pageFeedView"),
                    name: "PageFeedView",
                    props: { feedId: decodeURIComponent(match.groups!.feedId) },
                  }),
              }),
            },
          ],
        },
        {
          // Any other path
          path: ".*",
          action: () => ({
            title: () => "Not found",
            component: () =>
              Lazy({ getModule: () => import("./ui/pageNotFound"), name: "PageNotFound" }),
          }),
        },
      ],
    },
  ];
};
```

`Lazy` calls `module.default(context)(props)`. Decode URI components in the groups when they can contain encoded characters.

## Layouts

The router creates a layout when its route comes in the path, and keeps it while it stays: only the page in its `outlet` changes.

```ts
export default function layoutApp(context: AppContext) {
  const { bau, css } = context;
  const { div, main } = bau.tags;
  const { Sidebar } = sidebar(context);

  // The page in its outlet, set by the router
  function LayoutApp({ outlet }: { outlet: State<HTMLElement> }) {
    return div({ class: className }, Sidebar(), main({ id: "main" }, () => outlet.val));
  }

  return { LayoutApp };
}
```

## Links and navigation

- Links are plain `` a({ href: `${config.base}/feed/${encodeURIComponent(id)}` }) ``; bau-router handles the clicks.
- In code: `router.navigate("/feed/3")`, without the base. Not `history.pushState`, which the router does not see.
- Active link: `"aria-current": () => (router.location.val.pathname == path ? "page" : "false")`.
- With a Vite `base`, set `config.base = import.meta.env.BASE_URL.replace(/\/$/, "")` and give it to `BauRouter`. For static hosts, copy `index.html` to `404.html` at build.
- Search params, redirects and guards, unsaved changes: the bau skill's [routing.md](../bau/reference/routing.md).

## TypeScript

The bau-ui `Context` types `config`, `stores` and `router` as `any`: omit them, or `any` wins over the app's types. Define:

```ts
export type AppContext = Omit<Context, "config" | "stores" | "router"> & {
  config: Config;
  stores: Stores;
  // Set by the router: location, navigate
  router: Router; // import type { Router } from "@grucloud/bau-router"
};
```

and cast once: `createContext({ config }) as AppContext`.

## Checklist before finishing

1. `tsc --noEmit -p .` passes.
2. Every state in `stores/` is used by at least two modules (grep for it); queries and mutations live in the store of their REST resource, and no file outside `stores/` calls `fetch` or `BauQuery`.
3. No re-export layers, no unused files or options left behind; README updated if it lists files or the context.
4. No component keeps its own element in a variable to use it in handlers, and no DOM manipulation: grep for `querySelector`, `append(`, `.remove()`, `insertBefore`, `classList`, `setAttribute`.
5. One top-level component per file; its factory returns an object keyed by the component's name, `{ PageFeedView }`, destructured by the caller, never the bare component function; when the page drives it, the object also holds its control (`{ VirtualList, scrollToIndex, isAtEnd }`, `{ showToast }`), never methods attached to the element; components take one props object; dialogs are suffixed `Dialog`, their factory returning `{ XDialog, open, close }` with the content in a state set by `open(value)`; no `showModal()`, `requestAnimationFrame` or `closest("dialog")` around them.
6. Run the app's tests (Playwright e2e in the examples: `npx playwright test`).
