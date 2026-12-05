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
- **States go in stores only when several components share them.** A state used by one component is created in its factory function. If several instances need one state, create the factory once and share it.
- **Stores hold states, the context holds the rest.** A function that acts for the whole app, like `navigate` (go to a path) or `refresher` (fetch the feeds), is not state: put it on the context, `context.navigate(path)`, not in `stores`. A store keeps the functions that change its own states, like `addBoard` in the board store.
- **No element variables, no DOM manipulation** (see below). Render from states; let the browser keep the state it already has.
- **One top-level component per file.** Its factory usually returns the component function, which returns an element. When the page must drive the component (scroll it, open it, show a toast), the factory returns an object with the view and its control: `const { VirtualList, scrollToIndex, isAtEnd } = virtualList(context)`, or only the control, like a toaster returning `{ showToast, hideToast }`. Small helpers used only by that component can stay in the same file.

## The packages

- `@grucloud/bau`: `bau.tags` (`div`, `a`, `button`…), `bau.state(initial)`, `bau.derive(() => …)`, `bau.bind({ deps, render })`, `bau.loop(stateArray, container, renderItem)`. Each is described, with examples, in the [bau skill](../bau/SKILL.md).
- `@grucloud/bau-css`: `css` tagged template returning a class name, `keyframes`, `createGlobalStyles`. Nesting with `&` and nested selectors is supported.
- `@grucloud/bau-ui`: `createContext({ config })` (from `@grucloud/bau-ui/context`) returns `{ bau, css, keyframes, createGlobalStyles, tr, window, config }`. Components are factories: `button(context, options)` returns `Button(props, ...children)`; `options.class` adds a class to every instance. `@grucloud/bau-ui/lazy` loads a page module on demand; `@grucloud/bau-ui/modal` is the dialog.
- `@grucloud/bau-router`: `BauRouter({ routes, notFoundRoute, onLocationChange })`. It watches link clicks and `history.pushState`.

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
  routes.ts           the route tree, lazy-loads the pages
  onLocationChange.ts swaps the layout and the page on navigation
  stores/             one file per shared store: dataStore.ts, routerStore.ts…
  ui/                 components; router pages are page*.ts, layouts layout*.ts, dialogs *Dialog.ts
```

Pages live with the other components in `ui/` (or `components/`), not in a separate folder. The component given to the router is prefixed with `Page`: file `ui/pageReader.ts`, function `PageReader`. Layouts: `ui/layoutApp.ts` exporting `layoutApp`. A component that returns a dialog is suffixed with `Dialog`: `ui/taskDialog.ts`, `TaskDialog`.

## Component factory

```ts
import type { AppContext } from "../context";
import icon from "./icon";

export default function pageFeedView(context: AppContext) {
  const { bau, css, config, stores } = context;
  const { data } = stores;
  const { section, h1 } = bau.tags;
  const Icon = icon(context);          // sub-components are created once, here

  const className = css`
    padding: 1rem;
    & h1 { font-size: 1.5rem; }
  `;

  return function PageFeedView({ feedId }: { feedId: string }) {
    const feed = data.getFeed(feedId);
    return section({ class: className }, h1(feed.title));
  };
}
```

A component is made in two phases:

1. **The factory** takes the context and runs once, usually in the factory of its parent, like `const Icon = icon(context)` above (pages are made by `Lazy`): create styles, sub-components and local states there. It returns the component function.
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
- Forward the props a component doesn't use itself: `function TextField({ label, multiline, ...props })` then `input({ ...props })`.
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
  button({ type: "button", onclick: (event) => add(event) }, "Add"),
);
```

- A handler gets what it needs from its event: `event.currentTarget`, the `form` of a button, `event.currentTarget.children`.
- In `onsubmit`, read the fields by name from `form.elements`: `const { title, description } = form.elements as TaskFormElements`, with a type listing them. Several inputs sharing a name: `form.elements.namedItem(name)` gives a `RadioNodeList` (several), the element (one) or `null` (none). No `querySelector` / `querySelectorAll`. The inputs keep what the user typed.
- Do not add, remove or move elements by hand (`append`, `remove`, `after`, `insertBefore`, `replaceChildren`, `classList`, `setAttribute`). Render from a `bau.state`: a list of rows is a state array re-rendered on add / remove; a class comes from `class: () => [...]`; an error message is a state.
- Prefer the browser's own state when it has one:
  - field errors: `setCustomValidity()` then `form.checkValidity()`; each field shows the message of its `invalid` event in a local state, cleared on `input`;
  - menus: a native `popover` opened by `popovertarget` (items close it with `popovertargetaction: "hide"`), which closes on Escape and outside clicks and gives the focus back; place it with CSS anchor positioning (`anchor-name` / `position-anchor` / `position-area`);
  - dialogs: a form with `method: "dialog"` closes its dialog when submitted; call `event.preventDefault()` only when it is invalid.
- Focus: `autofocus` on the field that must have it when a dialog or popover opens, or `bauMounted: ({ element }) => element.focus()` on an element rendered at the moment it must get the focus.
- A parent may keep the element of a child it created to call its native API, like `dialogEl.showModal()`; a component never keeps its own. For an API of your own, return a control from the factory (see Component factory).

## Dialogs

Use the `Modal` of bau-ui, or a `dialog(context, options)` factory that wraps it with the app's style (`modal(context, { class: [className, options.class] })`) and is used like it: `Dialog({ id, "aria-label" }, ...children)` returns the `<dialog>`. Inside, a `header` holds the title (and its actions, like a menu) and a `footer` the buttons.

- The dialog is declared in the tree of the component that opens it, outside any part that re-renders (not in a header or a list rebuilt when the data changes). It is opened with `showModal()` and closed with `close()`: no `bau.state` for open / closed.
- A `bau.state` drives its content (the task to show, the board to edit), passed as `content`:

```ts
export default function taskDialog(context: AppContext) {
  const { bau } = context;
  const { div, form, header, footer, h2, button } = bau.tags;
  const Dialog = dialog(context);
  const Content = (input: TaskDialogInput) =>
    form(
      { method: "dialog", style: "display: contents" },
      header(h2(input.task.title)),
      // ...
      footer(button({ type: "submit" }, "Close")),
    );

  return function TaskDialog({ content }: { content: State<TaskDialogInput | undefined> }) {
    return Dialog(
      { id: "task-dialog", "aria-label": () => content.val?.task.title ?? "" },
      // Re-rendered when content changes only
      bau.bind({ deps: [content], render: () => (value: TaskDialogInput) => (value ? Content(value) : div()) }),
    );
  };
}

// In the parent
const taskContent = bau.state<TaskDialogInput | undefined>(undefined);
const taskDialogEl = TaskDialog({ content: taskContent });

// bau renders the content once this function returns: showModal() comes
// after it, so that the field with autofocus gets the focus
export const openDialog = <T>(dialog: HTMLDialogElement, content: State<T | undefined>, value: T) => {
  content.val = value;
  requestAnimationFrame(() => dialog.showModal());
};
```

- Render the content with `bau.bind({ deps: [content], render })`, not `() => content.val ? ...`: data from a store passed in `content` would subscribe the dialog to the store, which would re-render it, and lose the focus, on each change.
- A dialog that opens another one (edit from a task view) closes itself, from the event (`event.currentTarget.closest("dialog").close()`), then the parent opens the next one through callbacks (`onEdit`, `onDelete`).

## Stores

A store holds states shared by several components, one file per store in `src/stores`, created in `main.ts` and keyed without the `Store` suffix:

```ts
// src/stores/routerStore.ts
import type { Context } from "@grucloud/bau-ui/context";

export default function routerStore(context: Context) {
  const { bau, window, config } = context;
  return {
    pathname: bau.state(window.location.pathname.replace(config.base, "") || "/"),
  };
}
export type RouterStore = ReturnType<typeof routerStore>;
```

Before adding a store, grep who uses it: if only one component reads and writes it, make it local instead. A domain store (the app data with its persistence and the functions that change it) is fine in `stores/` too.

## main.ts

```ts
const context = createContext({ config }) as AppContext;
context.stores = {
  data: dataStore(context),
  router: routerStore(context),
};
context.navigate = (path: string) => window.history.pushState({}, "", `${config.base}${path}`);

BauRouter({
  routes: createRoutes({ context }),
  notFoundRoute: createNotFoundRoute({ context }),
  onLocationChange: onLocationChange({ context, LayoutDefault: layoutApp(context) }),
});
```

Assign helpers explicitly rather than with `Object.assign`, so the reader sees what the context holds.

## Routes

Paths are regexes joined with their parents; named groups become the page props. Pages are loaded with `Lazy`, straight from `ui/`:

```ts
export const createRoutes = ({ context }: { context: AppContext }) => {
  const Lazy = lazy(context);
  return [
    {
      path: "",
      action: () => ({
        title: "Home",
        component: () => Lazy({ getModule: () => import("./ui/pageLanding") }),
        Layout: LayoutLanding, // optional, defaults to LayoutDefault
      }),
    },
    {
      path: "feed",
      children: [
        {
          path: "(?<feedId>[^/]+)",
          action: ({ match }) => ({
            title: "Feed",
            component: () =>
              Lazy({ getModule: () => import("./ui/pageFeedView"), props: match.groups }),
          }),
        },
      ],
    },
  ];
};
```

`Lazy` calls `module.default(context)(props)`. Decode URI components in the groups when they can contain encoded characters.

## onLocationChange

```ts
export const onLocationChange = ({ context, LayoutDefault }) => {
  const { bau, window, config, stores } = context;
  const componentState = bau.state(undefined);
  let CurrentLayout;
  return ({ router }) => {
    const pathname = window.location.pathname.replace(config.base, "") || "/";
    const { title, component, Layout = LayoutDefault } = router.resolve({ pathname });
    if (CurrentLayout != Layout) {
      CurrentLayout = Layout;
      document.getElementById("app")?.replaceChildren(Layout({ componentState }));
    }
    componentState.val = component({});
    stores.router.pathname.val = pathname;
    document.title = title;
  };
};
```

The layout renders the page with `() => componentState.val ?? div()`. Mounting the layout in `#app` is the one place where the DOM is set by hand.

## Links and base path

- Links are plain `a({ href: `${config.base}/feed/${encodeURIComponent(id)}` })`; bau-router intercepts them.
- Programmatic navigation: `window.history.pushState({}, "", url)`.
- With a Vite `base`, set `config.base = import.meta.env.BASE_URL.replace(/\/$/, "")`. For static hosts, copy `index.html` to `404.html` at build.
- Active link: `"aria-current": () => (stores.router.pathname.val == path ? "page" : "false")`.

## TypeScript

The bau-ui `Context` types `config` and `stores` as `any`. Define:

```ts
export type AppContext = Omit<Context, "config" | "stores"> & {
  config: Config;
  stores: Stores;
  navigate: (path: string) => void;
};
```

and cast once: `createContext({ config }) as AppContext`.

## Checklist before finishing

1. `tsc --noEmit -p .` passes.
2. Every state in `stores/` is used by at least two modules (grep for it).
3. No re-export layers, no unused files or options left behind; README updated if it lists files or the context.
4. No component keeps its own element in a variable to use it in handlers, and no DOM manipulation: grep for `querySelector`, `append(`, `.remove()`, `insertBefore`, `classList`, `setAttribute`.
5. One top-level component per file; its factory returns the component function, or, when the page drives it, an object with the view and its control (`{ VirtualList, scrollToIndex, isAtEnd }`, `{ showToast }`), never methods attached to the element; components take one props object; dialogs are suffixed `Dialog` and opened with `showModal()`, their content driven by a state.
6. Run the app's tests (Playwright e2e in the examples: `npx playwright test`).
