---
name: bau
description: "Write UI code and build or refactor web apps with Bau.js (@grucloud/bau, bau-css, bau-ui, bau-router, bau-query): tags, bau.state, reactive functions and props, bau.derive, bau.bind, bau.loop for arrays, conditional rendering, events, lifecycle methods, component factories, and the structure of an app: context, stores, lazy routes, layouts, dialogs."
---

# Bau.js

Bau.js is a small library to build reactive user interfaces: about 3 kB minified and gzipped. No
JSX, no templates, no virtual DOM, no compiler. A component is a plain function that returns a
real DOM element; a state is a JavaScript proxy, read and written with `.val`.

The reference apps are in the grucloud/bau monorepo: `examples/feed-reader` and
`examples/kanban-task-management`, in TypeScript with a full e2e suite. Read them when in doubt;
follow their structure rather than inventing a new one.

## How to use this skill

1. Read this file: the API, the rules, the structure of an app, the pitfalls.
2. For the feature at hand, read its reference file, and follow its examples.
3. To migrate from React, the [react-to-bau skill](../react-to-bau/SKILL.md).

The reference files:

- [components.md](reference/components.md): the context, component factories, composing them.
- [reactivity.md](reference/reactivity.md): `bau.state`, states as children and properties,
  reactive functions, when the DOM is updated.
- [derive.md](reference/derive.md): `bau.derive`, derived states and side effects.
- [bind.md](reference/bind.md): `bau.bind`, a render with explicit dependencies.
- [arrays.md](reference/arrays.md): array states, their mutations, `bau.loop`.
- [conditional-rendering.md](reference/conditional-rendering.md): `&&`, ternary, a map of views,
  hiding without removing.
- [styling.md](reference/styling.md): bau-css, the class as an array, conditional CSS, custom
  CSS for bau-ui components.
- [events.md](reference/events.md): `onclick`, inputs, forms, checkbox, radio, select.
- [lifecycle.md](reference/lifecycle.md): `bauCreated`, `bauMounted`, `bauUnmounted`,
  `bauChildMutated`.
- [routing.md](reference/routing.md): bau-router, the routes as regexes, layouts and their
  outlet, `router.location`, `navigate`, search params, redirects, blocking, events, errors;
  a hash router.
- [app.md](reference/app.md): an app's `main.ts`, its routes with lazy pages, layouts, links,
  the `AppContext` type.
- [stores.md](reference/stores.md): stores of shared states, a store per REST resource with
  bau-query, loading from a route action.
- [dialogs.md](reference/dialogs.md): the bau-ui `modal`, a dialog's factory with its content
  state and `open(value)`.

## The API

```js
import Bau from "@grucloud/bau";

const bau = Bau(); // On the server: Bau({ window }), with a happy-dom or jsdom window
// An error thrown by a derivation or a render: console.error by default
// Bau({ onError: ({ error }) => report(error) })
const { div, p, button } = bau.tags;

const count = bau.state(0);
const double = bau.derive(() => count.val * 2);

const Counter = () =>
  div(
    { class: () => (count.val > 5 ? "big" : "") }, // a reactive property: a function
    p("Clicked ", count, " times"), // a state as a child: its text follows the value
    p("Double: ", double),
    () => (count.val > 10 ? p("That's a lot") : ""), // a reactive child: a function
    button({ onclick: () => count.val++ }, "+"),
  );

document.getElementById("app").replaceChildren(Counter());
```

| Function                                      | Description                                                |
| --------------------------------------------- | ---------------------------------------------------------- |
| `bau.tags`                                    | The HTML tags as functions: `div(props?, ...children)`     |
| `bau.tagsNS(namespace)`                       | The tags of another namespace, such as SVG or MathML       |
| `bau.state(value)`                            | A reactive state, read and written with `.val`             |
| `bau.derive(() => value)`                     | A state computed from other states; also runs side effects |
| `bau.bind({ deps, render })`                  | Renders from the states listed in `deps`, and those only   |
| `bau.loop(arrayState, container, renderItem)` | Renders an array, applying `push`, `splice`... to the DOM  |

A tag takes an optional object of properties first, then children: strings, numbers, elements,
states, functions, and arrays of them. The properties are DOM properties or attributes, event
handlers (`onclick`), and lifecycle methods (`bauMounted`, `bauUnmounted`, `bauCreated`, given
`{ element }`).

## The packages

- `@grucloud/bau`: the API above.
- `@grucloud/bau-css`: `css` tagged template returning a class name, `keyframes`,
  `createGlobalStyles`. Nesting with `&` and nested selectors is supported.
- `@grucloud/bau-ui`: `createContext({ config })` (from `@grucloud/bau-ui/context`) returns
  `{ bau, css, keyframes, createGlobalStyles, tr, window, config }`. Components are factories
  returning an object, the component and its controls, if any: `const { Button } = button(context, options)`,
  then `Button(props, ...children)`; `const { Modal, open, close } = modal(context)`.
  `options.class` adds a class to every instance. `@grucloud/bau-ui/lazy` loads a page module on
  demand; `@grucloud/bau-ui/modal` is the dialog.
- `@grucloud/bau-router`: `BauRouter({ context, base, container, routes })` shows the page of the
  path in its layouts, and sets itself in the context: `context.router`, with `router.location`
  (a state) and `router.navigate(path)`. See [routing.md](reference/routing.md).
- `@grucloud/bau-query`: the requests, queries and mutations with their `data`, `error`,
  `isPending` and `completed` states. See [stores.md](reference/stores.md).

## The rules

- **A function is reactive, a value is not.** A function given as a child or a property runs
  again when a state it reads changes. Reading `.val` in the plain code of a component reads it
  once.
- **A state as a child, rather than a template string**: `p("Clicked ", count, " times")`, not
  ``p(() => `Clicked ${count.val} times`)``.
- **A reactive child returns an element**, or `""`: `div()` for nothing.
- **The DOM is updated in a microtask**, once the code that changed the states returns: not
  synchronously. Several changes in a row update the DOM once.
- **Everything read in a reactive function subscribes it**, nested properties of an object state
  included, wherever the object was passed (`boards.val[0].columns`). When a render must depend on
  given states only, use `bau.bind({ deps: [thatState], render: () => (value) => ... })`: with
  explicit deps, the reads inside are not tracked.
- **A function that only writes states must not read them**: called from a render, it would
  subscribe that render.
- **A derivation never writes a state it reads**, and nothing writes to a derived state. A
  derivation is never unsubscribed: create it once, in a factory or a store.
- **Prefer `.map()` for array transformations in application code.** Use it when
  each input item produces one output item.
- **Keep component CSS next to the component function** in the same JavaScript or
  TypeScript file. Reserve separate `.css` files for global styles.
- **A class is a string or a list**: `class: className`; to combine several, a list rather than
  joining them, `class: [className, open ? "open" : "", props.class]`, or `class: () => [...]`
  when reactive. Empty entries are skipped and nested lists are flattened.
- **Array states are mutated in place**: `todos.val.push(item)`, `todos.val.splice(i, 1)`,
  `messages.val.unshift(...older)`. `bau.loop` applies each change to the DOM; a reactive function
  mapping the array renders the whole list. Not `messages.val = [...older, ...messages.val]` or
  `[...messages.val, ...newer]`: the spread reads each item through the state's proxy, which wraps
  each in a proxy of its own, 17ms for 100,000 items against 0.01ms for `push`, and the new array
  holds these proxies, slower to read on each render.
- **Render from states, do not touch the DOM**, and no element variables: see
  [No element variables, no DOM manipulation](#no-element-variables-no-dom-manipulation).
- **Prefer curried event handlers** when passing parameters: `const remove = (id) => (event) => ...`
  with `onclick: remove(id)`, instead of `onclick: (event) => remove({ id, event })` which
  allocates an extra wrapper object on each event.
- **Pass a `State` directly as a prop** when the state already holds the attribute or property
  value (`{ class: selected }`, `{ disabled: disabledState }`), instead of wrapping it in a
  function (`{ class: () => (selected.val ? "danger" : "") }`): it avoids a per-element closure
  and re-tracking overhead on creation and updates.
- **Clean up in `bauUnmounted`** what `bauMounted` started: listeners on `window`, timers.
- **Components are factories**: see [Component factory](#component-factory).

## The principles of an app

- **Minimal code, no extra layers.** No wrapper, registry or module that only passes things
  through. Import what you need, straight from where it lives.
- **No speculative options.** Add a parameter or an options argument only when a caller needs it.
- **The context is the one object passed around.** Every component factory takes it and
  destructures what it needs.
- **States go in stores only when several components share them.** A state used by one component
  is created in its factory function. If several instances need one state, create the factory
  once and share it. Requests are the exception: they live in the store of their REST resource,
  even when one page uses them.
- **Requests live in stores, one store per REST resource.** Each request is a
  [query or a mutation from `@grucloud/bau-query`](../../../doc/data-fetching.md) in its
  resource's store; no component calls `fetch` or `BauQuery`. Start the initial loads from a
  route action and the later ones from event handlers, with `run()`, never from a render. See
  [stores.md](reference/stores.md).
- **Stores hold states, the context holds the rest.** A function or an object that acts for the
  whole app, like `refresher` (fetch the feeds) or the router (`context.router.navigate(path)`),
  is not state: put it on the context, not in `stores`. A store keeps the functions that change
  its own states, like `addBoard` in the board store.
- **No element variables, no DOM manipulation** (see below). Render from states; let the browser
  keep the state it already has.
- **One top-level component per file.** Its factory returns an object with the component
  function, keyed by its name: `return { PageFeedView }`, used as
  `const { PageFeedView } = pageFeedView(context)`, renamed with
  `const { Button: ButtonPrimary } = button(context, options)`. This is the only way to create a
  component, for bau-ui and the app alike: never return the bare component function. When the page
  must drive the component (scroll it, open it, show a toast), the object also holds its control:
  `const { VirtualList, scrollToIndex, isAtEnd } = virtualList(context)`, or only the control,
  like a toaster returning `{ showToast, hideToast }`. Small helpers used only by that component
  can stay in the same file.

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

Code lives with its only user: a helper in the file that uses it, a component in the folder of
its page. Once several modules use it, it moves out, so no module imports from another's folder:

- **A plain function** (no tags, no state, no context), like date arithmetic or a label from a
  value, goes in `utils/`, a file per topic: `utils/months.ts` with `addDays`, `daysOf`;
  `utils/origins.ts` with `originLabel`, `originOfLink`. Never a component.
- **A component** used by the pages of several folders, like the apps of several entries
  (`pages/admin`, `pages/host`), goes in `components/`: `components/statusChip.ts`. A component
  used by one folder stays there, even when it was written for another: move it to its user's
  folder.

Pages live with the other components in `ui/` (or `components/`), not in a separate folder. The
component given to the router is prefixed with `Page`: file `ui/pageReader.ts`, function
`PageReader`. Layouts: `ui/layoutApp.ts` exporting `layoutApp`. A component that returns a dialog
is suffixed with `Dialog`: `ui/taskDialog.ts`, `TaskDialog`.

`main.ts`, the routes, the layouts, links and the `AppContext` type: [app.md](reference/app.md).

## Component factory

```ts
import type { AppContext } from "../context";
import icon from "./icon";

export default function pageFeedView(context: AppContext) {
  const { bau, css, config, stores } = context;
  const { data } = stores;
  const { section, h1 } = bau.tags;
  const { Icon } = icon(context); // sub-components are created once, here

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

1. **The factory** takes the context and runs once, usually in the factory of its parent, like
   `const { Icon } = icon(context)` above (pages are made by `Lazy`, given the module and the
   component's name): create styles, sub-components and local states there. It returns
   `{ Component }`, with its controls if any.
2. **The component function** takes props (route named groups for pages) and children, and returns
   a DOM element. It runs for each element created, and is not called again when a state changes:
   only the functions inside it that read a state (reactive children and props) run again. Reading
   `.val` directly in its body does not subscribe.

- Local state that only this component needs: `const open = bau.state(false)` in the factory
  function.
- When the factory returns functions to drive the component instead (`showToast`), the
  component's state, markup and CSS stay private to the file.
- A component the page drives: its factory returns an object with the view and its control, not
  methods attached to its element (no `Object.assign(element, { scrollToIndex })`).

```ts
const { VirtualList, scrollToIndex, isAtEnd } = virtualList(context);

section(
  VirtualList({ items, Item }),
  button({ onclick: () => scrollToIndex({ index: 0 }) }, "Top"),
  () => (isAtEnd.val ? div() : div({ class: "fade" })),
);
```

  - The control holds functions (`scrollToIndex`) and states the page renders from (`isAtEnd`,
    `scrollOffset`): no getter to poll.
  - One factory call per driven instance: the control drives the view its factory created.
  - The element stays a plain element: the view is used like any other component, the caller
    needs no ref.
- A component takes one argument, an object of props, not several positional arguments:
  `InputWithError({ id, control })`, not `InputWithError(id, control)`.
- Forward the props a component doesn't use itself: `function TextField({ label, multiline, ...props })`
  then `input({ ...props })`. When the element also defines its own lifecycle props (`bauCreated`,
  `bauMounted`, `bauUnmounted`, `bauChildMutated`) after `...props`, forward the caller's callback
  too: `bauMounted: (input) => { ...; props.bauMounted?.(input); }`.
- Like bau-ui, a factory may take options as its second argument for what is the same for all its
  instances: `dialog(context, { class: "flush" })`. Add it only where a caller needs it.

## No element variables, no DOM manipulation

A component returns its element. It does not keep it in a variable to use it later in its
handlers:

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

- A handler gets what it needs from its event: `event.currentTarget`, the `form` of a button,
  `event.currentTarget.children`.
- In `onsubmit`, read the fields by name from `form.elements`:
  `const { title, description } = form.elements as TaskFormElements`, with a type listing them.
  Several inputs sharing a name: `form.elements.namedItem(name)` gives a `RadioNodeList`
  (several), the element (one) or `null` (none). No `querySelector` / `querySelectorAll`. The
  inputs keep what the user typed.
- Do not add, remove or move elements by hand (`append`, `remove`, `after`, `insertBefore`,
  `replaceChildren`, `classList`, `setAttribute`). Render from a `bau.state`: a list of rows is a
  state array re-rendered on add / remove; a class comes from `class: () => [...]`; an error
  message is a state. Reading the DOM is fine.
- Prefer the browser's own state when it has one:
  - field errors: `setCustomValidity()` then `form.checkValidity()`; each field shows the message
    of its `invalid` event in a local state, cleared on `input`;
  - menus: a native `popover` opened by `popovertarget` (items close it with
    `popovertargetaction: "hide"`), which closes on Escape and outside clicks and gives the focus
    back; place it with CSS anchor positioning (`anchor-name` / `position-anchor` /
    `position-area`);
  - dialogs: a form with `method: "dialog"` closes its dialog when submitted; call
    `event.preventDefault()` only when it is invalid. See [dialogs.md](reference/dialogs.md).
- Focus: `autofocus` on the field that must have it when a dialog or popover opens, or
  `bauMounted: ({ element }) => element.focus()` on an element rendered at the moment it must get
  the focus.
- A parent may keep the element of a child it created to call its native API; a component never
  keeps its own. For an API of your own, return a control from the factory (see Component
  factory), as bau-ui's `modal` does with `{ Modal, open, close }`.

## Pitfalls

- A large component created in a function that reads a state changing often is created again on
  every change: read the state lower, in a smaller function.
- Reading `.val` in an event handler subscribes nothing: a handler is not reactive, it reads the
  current value when it runs.
- `bau.loop` gives each item its index when it is rendered: after an `unshift` or a `splice`, an
  index shown in an item that moved is out of date.
- An element removed from the document stops updating, and its bindings are dropped.

## Checklist for an app, before finishing

1. `tsc --noEmit -p .` passes.
2. Every state in `stores/` is used by at least two modules (grep for it); queries and mutations
   live in the store of their REST resource, and no file outside `stores/` calls `fetch` or
   `BauQuery`.
3. No re-export layers, no unused files or options left behind; README updated if it lists files
   or the context.
4. No component keeps its own element in a variable to use it in handlers, and no DOM
   manipulation: grep for `querySelector`, `append(`, `.remove()`, `insertBefore`, `classList`,
   `setAttribute`.
5. One top-level component per file; its factory returns an object keyed by the component's name,
   `{ PageFeedView }`, destructured by the caller, never the bare component function; when the
   page drives it, the object also holds its control (`{ VirtualList, scrollToIndex, isAtEnd }`,
   `{ showToast }`), never methods attached to the element; components take one props object;
   dialogs are suffixed `Dialog`, their factory returning `{ XDialog, open, close }` with the
   content in a state set by `open(value)`; no `showModal()`, `requestAnimationFrame` or
   `closest("dialog")` around them.
6. Run the app's tests (Playwright e2e in the examples: `npx playwright test`).
