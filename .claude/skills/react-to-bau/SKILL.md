---
name: react-to-bau
description: "Migrate a React app to Bau.js: the plan, each React API and hook with its Bau.js way and complete examples, the pitfalls, running React and Bau.js together. Use with the bau-app skill for the app structure."
---

# Migrating a React app to Bau.js

## How to use this skill

1. Read this file: what changes, the plan, the table of APIs, the pitfalls.
2. For each React API found in the component to migrate, read its reference file below, and
   follow its Bau.js example.
3. Structure the app as the [bau-app skill](../bau-app/SKILL.md) says: context, factories,
   stores, routes.
4. Check each component with the checklist at the end.

The reference files:

- [components.md](reference/components.md): JSX, elements and components, Fragment, children,
  props that change.
- [rendering.md](reference/rendering.md): conditional rendering, lists and keys, events and forms.
- [hooks.md](reference/hooks.md): every hook in a file of its own, `hook-useState.md`,
  `hook-useEffect.md`…: state, effects, refs, context, external stores, transitions, forms.
- [custom-hooks.md](reference/custom-hooks.md): the hooks an app writes, as functions returning
  states; `useFetch`, `useLocalStorage`, `useDebounce`, `useMediaQuery`, `useOnClickOutside` in a
  file each.
- [async.md](reference/async.md): lazy and Suspense, portals, the React 18 and 19 APIs.
- [styling.md](reference/styling.md): CSS-in-JS, CSS modules, style objects, Tailwind.
- [routing.md](reference/routing.md): React Router, routing without a library, the other ways,
  coming back to a page.
- [libraries.md](reference/libraries.md): UI kits (MUI, Radix, shadcn) and bau-ui, React Query,
  i18n, animation, clsx, long lists, form libraries, Next.js.
- [virtual-list.md](reference/virtual-list.md): long lists, react-window, react-virtuoso, TanStack
  Virtual, Legend List to `virtualList`; [virtual-list-chat.md](reference/virtual-list-chat.md): a
  chat thread.
- [testing.md](reference/testing.md): React Testing Library to Vitest in browser mode.
- [running-both.md](reference/running-both.md): React and Bau.js in the same page, during the
  migration.

## What changes

- **A component is made in two phases.** A factory takes the context and returns an object with
  the component function, keyed by its name, and its controls if any: `const { Card } =
  card(context)`. The component function takes props and children and returns a DOM element. The factory
  runs once, usually in the factory of the parent: it creates the styles, the sub-components and the
  states. The component function runs for each element created, and is not called again when a state
  changes. React calls a component again on every change and compares the result; in Bau.js, only
  the functions that read a state, a reactive child or prop, run again. There is no re-render of a
  component, so there is no `memo`, `useMemo` or `useCallback` to prevent one.
- **The context is a parameter, not an API.** The context, `{ bau, css, config, stores, ... }`, is
  created once and given to each factory, which passes it to the factories of its sub-components.
  This replaces React's `createContext`, the Provider and `useContext`: a component reads what it
  needs from the context in its factory.
- **State is an object with `.val`.** `bau.state(0)` is read and written through `.val`. Reading
  `.val` inside a function given to the DOM, or to `bau.derive`, subscribes that function. Reading
  it in the factory or in the component function does not: that code does not run again.
- **Props are not reactive by themselves.** A parent passes a value, which is read once, or a state
  or a function, which the child reads where it renders.
- **Updates are batched**: the changes made by a handler are applied together, in a microtask once
  it returns, before the next paint. The DOM is not updated synchronously.
- **No build step is needed**: no JSX, no compiler. Tags are functions: `div({ class: "card" },
  h1("Title"))`.

## The examples

Each example below is complete, React then Bau.js, each a factory taking the context; `main.js`
creates the context once and mounts the top component:

```js
// Bau.js, main.js
import { createContext } from "@grucloud/bau-ui/context";
import app from "./ui/app";

const context = createContext({ config: {} });
const { App } = app(context);

document.getElementById("app").replaceChildren(App());
```

An example using a store adds it to the context in `main.js`, before the factories: `context.stores
= { user: userStore(context) }`.

## The plan

1. **Set up.** Add `@grucloud/bau`, `@grucloud/bau-css`, `@grucloud/bau-ui` and
   `@grucloud/bau-router`. Create the context once in `main.ts`: `createContext({ config })` from
   `@grucloud/bau-ui/context` gives `{ bau, css, window, config, ... }`. Keep Vite; remove the React
   plugin when the last React component is gone.
2. **Move the shared state first.** Redux, Zustand, MobX or the React contexts holding app data
   become stores: one file per store in `src/stores`, holding `bau.state`s and the functions that
   change them, put on `context.stores`. React and Bau.js can both use them during the migration
   (see [Running both](reference/running-both.md)).
3. **Move the routing.** React Router becomes `BauRouter` with a route tree and lazy pages. Pages
   not migrated yet are React islands mounted by a Bau.js page.
4. **Move the pages one by one, leaves first** within a page: shared components (buttons, inputs,
   dialogs) first, or bau-ui's. Each step ships.
5. **Move the tests.** End to end tests (Playwright, Cypress) keep working if they use roles, labels
   and text. Component tests written with React Testing Library are rewritten with Vitest in browser
   mode: see [testing.md](reference/testing.md).
6. **Remove React** once no island is left.

The [kanban](../../../examples/kanban-task-management) and
[feed-reader](../../../examples/feed-reader) examples
show the target structure: context, stores, routes, pages and dialogs.

## The React APIs, the Bau.js way

| React                               | Bau.js                                           |
| ----------------------------------- | ------------------------------------------------ |
| JSX `<div className="a">`           | `div({ class: "a" })`                            |
| Fragment `<>...</>`                 | an array: `[h1(), p()]`                          |
| `children`                          | rest arguments: `Card(props, ...children)`       |
| `Children.map`, `Children.count`    | `children` is an array                           |
| named slots, render props           | component functions as props: `{ Header }`       |
| `cloneElement`                      | the data as props, the component makes elements  |
| `{cond && <X />}`                   | `() => (cond.val ? X() : div())`                 |
| `list.map(... key=...)`             | `bau.loop(state, ul(), renderItem, { key })`     |
| `onClick`, `onChange`               | `onclick`, `oninput`: native, in lower case      |
| `useState`                          | `bau.state(initial)`                             |
| `useReducer`                        | a store: states and the functions changing them  |
| `useMemo`                           | `bau.derive(() => ...)`                          |
| `useCallback`, `React.memo`         | not needed: no component renders again           |
| `useEffect` on a change             | `bau.derive(() => ...)` in the factory           |
| `useEffect` on mount, unmount       | `bauMounted`, `bauUnmounted`                     |
| `useLayoutEffect`                   | `bauMounted`: before the paint, layout known     |
| `useRef` to an element              | `bauMounted({ element })`, `event.currentTarget` |
| `useRef` for a value                | a `let` in the component function                |
| `forwardRef`, `useImperativeHandle` | the factory returns `{ View, ...control }`       |
| `createContext`, `useContext`       | the context, given to each factory               |
| `useId`                             | a counter in the module                          |
| `useSyncExternalStore`              | a state set by the source's events               |
| custom hooks, `useFetch`…           | functions returning states                       |
| `key` changed to reset a component  | `() => Form({ id: id.val })`: a new instance     |
| `lazy`, `Suspense`                  | `Lazy` from `@grucloud/bau-ui/lazy`              |
| error boundary                      | `Lazy`'s `error`, or `try` / `catch`             |
| `createPortal`                      | `<dialog>` and `showModal()`: the top layer      |
| `startTransition`, `useTransition`  | nothing to mark; a `pending` state               |
| `useDeferredValue`                  | postpone the heavy state                         |
| `useActionState`, `useOptimistic`   | `onsubmit`, states for pending and error         |
| `dangerouslySetInnerHTML`           | `innerHTML: html`                                |
| `style={{ color }}`                 | a string: `style: "color: red"`                  |
| CSS modules, styled-components      | `css` from bau-css: a class name                 |
| React Router                        | `@grucloud/bau-router`                           |
| MUI, Radix, shadcn/ui               | `@grucloud/bau-ui` components                    |
| React Query, SWR                    | a store of requests                              |
| react-i18next                       | `tr` on the context                              |
| Framer Motion                       | CSS transitions, `keyframes`, bau-ui `animate`   |
| `clsx`, `classnames`                | a class list: `["btn", active && "active"]`      |
| React Testing Library, Jest         | Vitest in browser mode, `page.getByRole`         |

## TypeScript

The types come with the packages: `State<T>` from `@grucloud/bau`, `Context` from
`@grucloud/bau-ui/context`. The context of the app adds its config and stores:

```ts
// context.ts
import type { Context } from "@grucloud/bau-ui/context";
import type { UserStore } from "./stores/userStore";

export type AppContext = Omit<Context, "config" | "stores"> & {
  config: { base: string };
  stores: { user: UserStore };
};

// stores/userStore.ts: the type of a store is the return type of its function
export type UserStore = ReturnType<typeof userStore>;
```

```ts
// ui/userCard.ts
import type { State } from "@grucloud/bau";
import type { AppContext } from "../context";

// React.FC<Props> becomes the type of the props object
type UserCardProps = { name: State<string>; onSelect: (event: MouseEvent) => void };

export default function userCard(context: AppContext) {
  const { bau } = context;
  const { button } = bau.tags;

  function UserCard({ name, onSelect }: UserCardProps) {
    return button({ onclick: onSelect }, name);
  }

  return { UserCard };
}
```

- `useState<T>` becomes `bau.state<T>(initial)`; a state passed as a prop is typed `State<T>`.
- `React.ChangeEvent<HTMLInputElement>` becomes the DOM event: `(event: Event) => (event.target as
  HTMLInputElement).value`; a submit, `SubmitEvent` and `event.currentTarget as HTMLFormElement`.
- `ReactNode` for children: the rest arguments of the component, elements or strings.
- Cast the context once in `main.ts`: `createContext({ config }) as AppContext`.

## Pitfalls

- **Reading `.val` in the body of a component** reads it once. Read it in a function: `span(() =>
  count.val)`, or pass the state: `span(count)`.
- **`onClick`, `onChange`**: lower case, `onclick`, `oninput`.
- **`style` objects** are ignored: use a string.
- **The DOM is not updated synchronously**: the changes are applied in a microtask, once the code
  that made them returns. A test, or code reading the DOM, awaits before reading it, the next
  animation frame for instance.
- **A `bau.derive` in a render function** is created for each instance and never unsubscribed:
  create it in the factory or at module level.
- **Objects read from a state are proxies**: `state.val.includes(object)` and `item === object` are
  false for the object that was pushed. Compare by id.
- **A function that only writes states must not read them**: called while rendering, it would
  subscribe the render.
- **No DOM manipulation**: no `querySelector`, `append`, `classList` in components. Render from
  states.

## Checklist for each component

1. JSX turned into tags; `className` into `class`; events in lower case; `style` objects into
   strings.
2. Each `useState` a `bau.state`, local or in a store; each `.val` read in the DOM inside a
   function.
3. Each `useEffect` classified: derive, reactive prop, lifecycle, or fetch.
4. Lists with `bau.loop` and a key when they change often.
5. No refs to its own element, no DOM manipulation.
6. Its end to end tests pass.
