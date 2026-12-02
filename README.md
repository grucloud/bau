# Bau.js

A small JavaScript library to build reactive user interfaces for the web: about 3 kB minified and gzipped.

No JSX, no templates, no virtual DOM, no compiler. A component is a plain function that returns a real DOM element.

Bau is reactive: the views derive from the state. A state is a JavaScript proxy; when its value changes, the parts of the DOM that read it are updated, in the next animation frame.

```js
import Bau from "@grucloud/bau";

const bau = Bau();
const { button, span } = bau.tags;

const counter = bau.state(0);

const Counter = () =>
  span(
    "❤️ ",
    counter,
    " ",
    button({ onclick: () => ++counter.val }, "👍"),
    button({ onclick: () => --counter.val }, "👎")
  );

// The html page has an element with the id "app"
document.getElementById("app").replaceChildren(Counter());
```

Try the [hello world example](https://codesandbox.io/s/bau-helloworld-twdxl5?file=/src/index.js) on CodeSandbox.

## Install

```sh
npm install @grucloud/bau
```

## API

The API is a handful of functions on the object returned by `Bau()`:

| Function                                    | Description                                                                                                                 |
| ------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `bau.tags`                                  | The HTML tags as functions: `const { div, p } = bau.tags`, then `div({ class: "card" }, p("Hello"))`                         |
| `bau.tagsNS(namespace)`                     | The tags of another namespace, such as SVG or MathML                                                                         |
| `bau.state(value)`                          | A reactive state, read and written with `.val`. Holds a primitive, an object or an array                                     |
| `bau.derive(() => value)`                   | A state computed from other states, also used for side effects                                                               |
| `bau.loop(arrayState, container, renderItem)` | Renders an array state into a container, applying `push`, `splice`... to the DOM without redrawing the whole list           |
| `bau.bind({ deps, render })`                | Renders an element from explicit state dependencies                                                                          |

A function given as a child or as a property is reactive: `() => (show.val ? "ON" : "OFF")`. Bau tracks the states it reads and runs it again when one of them changes.

The properties `bauCreated`, `bauMounted`, `bauUnmounted` and `bauChildMutated` are [lifecycle methods](./doc/BauLifecycle.md).

TypeScript definitions are included.

## Guide

- [Component pattern](./doc/BauComponent.md)
- [Reactivity with bau.state](./doc/BauReactivity.md)
- [Event handling](./doc/BauEventHandling.md)
- [Conditional rendering](./doc/BauConditionalRendering.md)
- [Arrays: bau.loop](./doc/BauStateArray.md)
- [State derivation and side effects: bau.derive](./doc/BauDerive.md)
- [Explicit dependencies: bau.bind](./doc/BauBind.md)
- [Lifecycle methods](./doc/BauLifecycle.md)
- [A hash based router](./doc/BauRouting.md)

## Ecosystem

| Package                                                | Description                                                                                       |
| ------------------------------------------------------ | ------------------------------------------------------------------------------------------------- |
| [bau](./bau)                                           | The core library                                                                                   |
| [bau-css](./bau-css)                                   | CSS in JS in about 35 lines of code: `css`, `keyframes` and `createGlobalStyles`                   |
| [bau-ui](https://grucloud.github.io/bau/bau-ui)        | 50+ themable components: Button, Input, Tabs, Tree View, Modal, Lazy...                            |
| [bau-router](./bau-router)                             | A router: nested routes as regular expressions, link interception, under 1 kB minified and gzipped |
| [bausaurus](https://grucloud.github.io/bau/bausaurus/) | A static site generator for documentation written in Markdown                                      |
| [bau-astro](./bau-astro)                               | Bau in [Astro](https://astro.build/), for server side rendering                                    |
| [bau-kit](./examples/bau-kit)                          | A starter kit for a multi page app                                                                 |

## Bundle size

Bundle sizes compared with [bundlephobia](https://bundlephobia.com/):

![bundle size](./doc/ui-library-bundle-size.svg)

## Examples

The [examples](./examples) directory has about 50 apps, from a counter to complete ones:

- [Frontend Mentor challenges](./examples/README.md), each with a live demo.
- [feed-reader](./examples/feed-reader): an RSS reader with bau-router, lazy loaded pages and a feed proxy.
- [kanban-task-management](./examples/kanban-task-management): boards, columns and tasks with drag and drop, dialogs, forms and a dark theme.
- [gccd](./examples/gccd): a cloud management console, with a mock of its API to run it without a backend.
- [todoapp](./examples/todoapp), [todo-minimal](./examples/todo-minimal), [lifecycle](./examples/lifecycle), [bau-d3](./examples/bau-d3), [mathml](./examples/mathml)...

## Development

The repository is a pnpm workspace:

```sh
pnpm install
pnpm test                # the unit tests of the packages
pnpm test:e2e:install    # once: the Chromium of Playwright
pnpm test:e2e            # the end to end tests of the examples
pnpm test:all            # both
```

To work on one example, run its own scripts: `cd examples/feed-reader && npm run dev`, or `npm run test:e2e`.

## Releasing

From an up to date `main`, bump the minor version of all the packages, for instance from 0.202.0 to 0.203.0:

```sh
pnpm release:minor
```

It commits the new version, tags it, and pushes the commit and the tag.

The [Publish workflow](./.github/workflows/publish.yml) then builds, tests and publishes to npm the packages whose version is not on npm yet, with npm trusted publishing: no npm token or one-time password.

## Benchmark

Bau has been measured with [js-framework-benchmark](https://github.com/krausest/js-framework-benchmark), see the [preliminary results](https://github.com/krausest/js-framework-benchmark/pull/1271).

Chrome Lighthouse gives a performance score of 100 to an app built with all the Bau UI components.

![bau lighthouse](https://user-images.githubusercontent.com/4118089/248206941-b3a3bb7f-1502-498d-988f-635cf65bfdbc.png)

## History

Bau is inspired by [VanJS](https://vanjs.org/). The differences:

- A Bau state holds primitives, objects and arrays. Mutating an array, like `todos.val.push(todo)`, updates the DOM without rendering the whole list again.
- Lifecycle methods: `bauCreated`, `bauMounted`, `bauUnmounted` and `bauChildMutated`.
- No global: each call of `Bau()` creates an instance, which can also be given a `window`.

  ```js
  import Bau from "@grucloud/bau";
  const bau = Bau();
  const { div } = bau.tags;
  ```

- A reactive function can return an array of elements, like a React Fragment.
- One paradigm: the views derive from the state. The DOM is not changed by hand, which makes Bau hard to misuse.
- An attribute can be `undefined` or `null`, see [issue 39](https://github.com/vanjs-org/van/pull/39).

## Contributing

Please report bugs and suggestions on [GitHub](https://github.com/grucloud/bau/issues).

## License

[MIT](./LICENSE)
