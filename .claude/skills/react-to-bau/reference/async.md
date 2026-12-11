# Loading, portals and React 18/19

lazy and Suspense, portals, the React 18 and 19 APIs. Part of the [React to Bau.js
skill](../SKILL.md).

## Code splitting, Suspense and errors

```jsx
// React
import { lazy, Suspense } from "react";

const { Lazy: PageSettings } = lazy(() => import("./PageSettings"));

export default function Settings(props) {
  return (
    <Suspense fallback={<p>Loading…</p>}>
      <PageSettings {...props} />
    </Suspense>
  );
}
```

```js
// Bau.js, ui/settings.js
import lazy from "@grucloud/bau-ui/lazy";

export default function settings(context) {
  const { Lazy } = lazy(context);

  function Settings(props) {
    // Calls pageSettings(context).PageSettings(props) once loaded
    return Lazy({
      getModule: () => import("./pageSettings"),
      name: "PageSettings",
      props,
    });
  }

  return { Settings };
}
```

`Lazy` shows a spinner while the module loads, then `module.default(context)(props)`, or an alert if
it fails; `loading` and `error` replace them. There is no error boundary: an error thrown while
rendering is not caught by a parent. Catch errors where they can happen: loading data, parsing
input.

## Portals, modals and popovers

`createPortal` is mostly used to render a modal or a menu above the page. The browser does it: a
`<dialog>` opened with `showModal()`, or an element with the `popover` attribute, are in the top
layer. bau-ui's `modal` returns `{ Modal, open, close }`, its `<dialog>` and the functions that
open and close it; its `popover` is a `<dialog>` too. A
`<dialog>` closes on Escape; a form inside it with `method: "dialog"` closes it on submit.

## React 18 and 19 APIs

- `startTransition`, `useTransition`: see [hook-useTransition.md](hook-useTransition.md).
- `useDeferredValue`: see [hook-useDeferredValue.md](hook-useDeferredValue.md).
- Actions, `useActionState`, `useFormStatus`: `onsubmit` reads the fields, sets a `pending` state,
  awaits the request, sets an `error` state; see [hook-useActionState.md](hook-useActionState.md)
  and [hook-useFormStatus.md](hook-useFormStatus.md).
- `useOptimistic`: show the change before the server answers, in a state, and take it back when the
  answer comes; see [hook-useOptimistic.md](hook-useOptimistic.md).
- `use(promise)`: `.then()` setting a state, as for data fetching; see [hook-use.md](hook-use.md).
- `StrictMode`: nothing to migrate.
- Server components and server-side rendering: [bau-astro](../../../../bau-astro), experimental,
  renders Bau.js components in Astro; there is no hydration, the browser renders them again. A
  static page can be rendered with Bau.js in Node, in a happy-dom or jsdom window:
  `Bau({ window })`.
