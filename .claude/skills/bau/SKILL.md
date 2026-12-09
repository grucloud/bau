---
name: bau
description: "Write UI code with Bau.js (@grucloud/bau): tags, bau.state, reactive functions and props, bau.derive, bau.bind, bau.loop for arrays, conditional rendering, events, lifecycle methods, component factories. Use with the bau-app skill for the structure of a whole app."
---

# Bau.js

Bau.js is a small library to build reactive user interfaces: about 3 kB minified and gzipped. No
JSX, no templates, no virtual DOM, no compiler. A component is a plain function that returns a
real DOM element; a state is a JavaScript proxy, read and written with `.val`.

## How to use this skill

1. Read this file: the API, the rules, the pitfalls.
2. For the feature at hand, read its reference file, and follow its examples.
3. For a whole app, its context, stores, routes and dialogs, follow the
   [bau-app skill](../bau-app/SKILL.md). To migrate from React, the
   [react-to-bau skill](../react-to-bau/SKILL.md).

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
handlers (`onclick`), and lifecycle methods (`bauMounted`).

## The rules

- **A function is reactive, a value is not.** A function given as a child or a property runs
  again when a state it reads changes. Reading `.val` in the plain code of a component reads it
  once.
- **A state as a child, rather than a template string**: `p("Clicked ", count, " times")`, not
  ``p(() => `Clicked ${count.val} times`)``.
- **The DOM is updated in a microtask**, once the code that changed the states returns: not
  synchronously. Several changes in a row update the DOM once.
- **Everything read in a reactive function subscribes it**, nested properties of an object state
  included, wherever the object was passed. When a render must depend on given states only, use
  `bau.bind`.
- **A function that only writes states must not read them**: called from a render, it would
  subscribe that render.
- **A derivation never writes a state it reads**, and nothing writes to a derived state. A
  derivation is never unsubscribed: create it once, in a factory or a store.
- **Prefer `.map()` for array transformations in application code.** Use it when
  each input item produces one output item.
- **Keep component CSS next to the component function** in the same JavaScript or
  TypeScript file. Reserve separate `.css` files for global styles.
- **Array states are mutated in place**: `todos.val.push(item)`, `todos.val.splice(i, 1)`,
  `messages.val.unshift(...older)`. `bau.loop` applies each change to the DOM; a reactive function
  mapping the array renders the whole list. Not `messages.val = [...older, ...messages.val]` or
  `[...messages.val, ...newer]`: the spread reads each item through the state's proxy, which wraps
  each in a proxy of its own, 17ms for 100,000 items against 0.01ms for `push`, and the new array
  holds these proxies, slower to read on each render.
- **Render from states, do not touch the DOM.** No `append`, `remove`, `classList`,
  `setAttribute` in a component: a class comes from `class: () => [...]`, a list from an array
  state, a message from a state. Reading the DOM is fine.
- **A handler gets what it needs from its event**: `event.currentTarget`, the fields of a form
  from `form.elements`. A component does not keep its own elements in variables.
- **Prefer curried event handlers** when passing parameters: `const remove = (id) => (event) => ...`
  with `onclick: remove(id)`, instead of `onclick: (event) => remove({ id, event })` which
  allocates an extra wrapper object on each event.
- **Pass a `State` directly as a prop** when the state already holds the attribute or property
  value (`{ class: selected }`, `{ disabled: disabledState }`), instead of wrapping it in a
  function (`{ class: () => (selected.val ? "danger" : "") }`): it avoids a per-element closure
  and re-tracking overhead on creation and updates.
- **Clean up in `bauUnmounted`** what `bauMounted` started: listeners on `window`, timers.
- **Components are factories**: `(context) => Component`. The factory creates the styles, the
  sub-components and the shared states once; the component takes one object of props.

## Pitfalls

- A large component created in a function that reads a state changing often is created again on
  every change: read the state lower, in a smaller function.
- Reading `.val` in an event handler subscribes nothing: a handler is not reactive, it reads the
  current value when it runs.
- `bau.loop` gives each item its index when it is rendered: after an `unshift` or a `splice`, an
  index shown in an item that moved is out of date.
- An element removed from the document stops updating, and its bindings are dropped.
