# Lifecycle methods

Lifecycle methods are properties of an element, called when it is created, inserted into the
document, removed from it, or when its children change:

- `bauCreated({ element })`: called once the element and its children are created, before the
  element is inserted into the document. Use it to set the _innerHTML_ of the element, as some
  libraries such as [highlight.js](https://highlightjs.org/) and [D3](https://d3js.org/) require.
- `bauMounted({ element })`: called once the element is in the document, in an animation frame,
  before the paint: its position and size are known. It is called once.
- `bauUnmounted({ element })`: called when the element, or one of its ancestors, is removed from
  the document. Clean up there: remove event listeners, stop timers. It is called once, and only
  for an element that was mounted. Under the hood, a
  [MutationObserver](https://developer.mozilla.org/en-US/docs/Web/API/MutationObserver) watches
  the document.
- `bauChildMutated({ record, element })`: called when children are added to or removed from the
  element, its first children included. `record` is the
  [MutationRecord](https://developer.mozilla.org/en-US/docs/Web/API/MutationRecord).

```js
const { div, h1, p } = bau.tags;

const handleScroll = () => {};

const MyComponent = () =>
  div(
    {
      bauCreated: ({ element }) => {
        element.innerHTML =
          "<div>HTML from a third party library, as a string.</div>";
      },
      bauMounted: ({ element }) => {
        window.addEventListener("scroll", handleScroll);
      },
      bauUnmounted: ({ element }) => {
        window.removeEventListener("scroll", handleScroll);
      },
      bauChildMutated: ({ record, element }) => {
        [...record.removedNodes].forEach((childNode) => {
          // A child was removed
        });
        [...record.addedNodes].forEach((childNode) => {
          // A child was added
        });
      },
    },
    h1("Bau lifecycle methods"),
    p("bauMounted and bauUnmounted"),
  );
```

`bauMounted` is also the place to give the focus to an element rendered at the moment it must
get it: `bauMounted: ({ element }) => element.focus()`. The `autofocus` attribute does it too.

## Forwarding lifecycle props

When a component spreads `...props` onto an element that also defines its own `bauCreated`,
`bauMounted`, `bauUnmounted`, or `bauChildMutated`, forward the caller's callback so it is not
silently overwritten:

```js
const Panel = ({ ...props }, ...children) =>
  div(
    {
      ...props,
      bauMounted: (input) => {
        observer.observe(input.element);
        props.bauMounted?.(input);
      },
      bauUnmounted: (input) => {
        observer.disconnect();
        props.bauUnmounted?.(input);
      },
    },
    children,
  );
```

## Example: scrolling

This example listens to the _scroll_ event while the list is in the document, and shows
`window.scrollY`.

The listener is added in `bauMounted` and removed in `bauUnmounted`:

```js
import Bau from "@grucloud/bau";

const bau = Bau();
const { div, h1, ul, li } = bau.tags;

const scrollState = bau.state(0);

const handleScroll = () => (scrollState.val = window.scrollY);

const ScrollNumber = () =>
  div({ class: "scroll-number" }, "scroll: ", scrollState);

const App = () =>
  div(
    h1("Bau Lifecycle methods"),
    div(
      {
        bauMounted: () => {
          window.addEventListener("scroll", handleScroll);
        },
        bauUnmounted: () => {
          window.removeEventListener("scroll", handleScroll);
        },
      },
      ScrollNumber(),
      ul(new Array(1000).fill("").map((_, index) => li("index ", index))),
    ),
  );

document.getElementById("app").replaceChildren(App());
```

See the [complete scrolling example](../../../../examples/lifecycle).
