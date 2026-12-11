# The React libraries

UI kits, data fetching, i18n, animation, class names, long lists, forms, the head, Next.js: what
replaces the libraries a React app depends on. Part of the [React to Bau.js skill](../SKILL.md).

## UI kits: MUI, Radix, shadcn/ui, Headless UI, React Aria, Chakra, Mantine

Use the components of `@grucloud/bau-ui` before writing one: they handle the keyboard, the focus
and ARIA, and meet WCAG 2.2 AA in light and dark themes. See them in the
[storybook](https://grucloud.github.io/bau/bau-ui/).

| React kit                                      | bau-ui                                                                                   |
| ---------------------------------------------- | ---------------------------------------------------------------------------------------- |
| Button, IconButton, LoadingButton              | `button`, `loadingButton`                                                                |
| ButtonGroup, ToggleGroup, Toggle               | `buttonGroup`, `toggleGroup`, `toggle`                                                   |
| Dialog, Modal, AlertDialog                     | `modal`                                                                                  |
| Sheet, Drawer                                  | `drawer`                                                                                 |
| Popover                                        | `popover`                                                                                |
| DropdownMenu, Menu                             | `dropdownMenu`, `drillDownMenu`                                                          |
| Tooltip                                        | `tooltip`                                                                                |
| Tabs                                           | `tabs`                                                                                   |
| Accordion, Collapsible                         | `accordion`, `collapsible`                                                               |
| Select                                         | `select`, `selectNative`                                                                 |
| Combobox, Autocomplete                         | `autocomplete`, `multiSelect`                                                            |
| TextField, Input, Textarea                     | `input`, `inputSearch`, `textareaAutosize`                                               |
| Checkbox, Switch, RadioGroup, Slider           | `checkbox`, `switch`, `radioButtonGroup`, `slider`                                       |
| Radio                                          | `radioButton`                                                                            |
| Form, FormControl                              | `form`                                                                                   |
| DatePicker, Calendar                           | `calendar`                                                                               |
| File upload                                    | `fileInput`                                                                              |
| Toast, Snackbar, Sonner                        | `alertStack`                                                                             |
| Alert, Callout                                 | `alert`                                                                                  |
| Avatar, Badge, Chip                            | `avatar`, `badge`, `chip`                                                                |
| Breadcrumb, Pagination, Stepper                | `breadcrumbs`, `paginationNavigation`, `tablePagination`, `stepper`                      |
| Table                                          | `tableContainer`                                                                         |
| Table from columns: TanStack Table, DataTable  | `dataTable`: a schema of fields; `renderCell`, `renderHeader` for custom cells           |
| List, ListItem                                 | `list`                                                                                   |
| DescriptionList, key value pairs               | `keyValueList`                                                                           |
| Table of contents, "On this page"              | `tableOfContent`                                                                         |
| Progress, Spinner, Skeleton                    | `linearProgress`, `spinner`, `skeleton`                                                  |
| Card, Paper, Separator                         | `paper`, `divider`                                                                       |
| Carousel, TreeView, Resizable panels           | `carousel`, `treeView`, `resizable`                                                      |
| Virtualized list: react-window, react-virtuoso | `virtualList`                                                                            |
| File tree, changed files of a diff             | `fileTree`                                                                               |
| Copy to clipboard button                       | `copyButton`                                                                             |
| Large text, log, file viewer                   | `textViewer`                                                                             |
| Zoomable image, image viewer                   | `zoomableImage`                                                                          |
| "5m ago": date-fns `formatDistanceToNow`       | `relativeTime`: see [Relative time](#relative-time-date-fns-dayjs-timeago)               |
| Theme toggle                                   | `themeSwitch`                                                                            |
| `lazy` and `Suspense`                          | `lazy`: see [async.md](async.md)                                                         |
| Framer Motion `AnimatePresence`                | `animate`: see [Animation](#animation-framer-motion-react-spring-react-transition-group) |

Each is a factory returning an object: `const { Button } = button(context, options)`, then
`Button(props, ...children)`; one with controls returns them too, `{ Modal, open, close }`. The options
apply to every instance; `color` (`neutral`, `primary`, `success`, `danger`, `warning`), `variant`
(`plain`, `outline`, `solid`) and `size` (`sm`, `md`, `lg`) can be given to either.

```jsx
// React, with MUI
import Button from "@mui/material/Button";

export default function Save({ onSave }) {
  return (
    <Button variant="contained" color="primary" onClick={onSave}>
      Save
    </Button>
  );
}
```

```js
// Bau.js, ui/save.js
import button from "@grucloud/bau-ui/button";

export default function save(context) {
  const { Button } = button(context, { variant: "solid", color: "primary" });

  function Save({ onSave }) {
    return Button({ onclick: onSave }, "Save");
  }

  return { Save };
}
```

The look is set by CSS variables, `--color-primary-h`, `--global-radius`…, in the global style of
bau-ui, not by a theme provider. A component missing from bau-ui is often an HTML element: a
`<details>`, a `<dialog>`, an element with `popover`.

### Not in bau-ui

These kit components have no bau-ui counterpart: use the platform, or compose bau-ui components.

| React kit                            | Bau.js way                                                               |
| ------------------------------------ | ------------------------------------------------------------------------ |
| ContextMenu                          | `oncontextmenu` opens a `popover` at the pointer                         |
| HoverCard                            | `tooltip`, or a `popover`                                                |
| NavigationMenu, Menubar              | a `nav` with `dropdownMenu`s                                             |
| Command, cmdk, command palette       | `modal` holding an `autocomplete`                                        |
| Sidebar                              | `drawer` on small screens, a `nav` on large ones                         |
| AppBar, Toolbar                      | `header`; a `div` with `role: "toolbar"`                                 |
| Box, Stack, Grid, Container, Flex    | CSS flex and grid in a `css` class                                       |
| Typography, Link, Label              | `h1`, `p`, `a`, `label`: the global styles of bau-ui apply               |
| AspectRatio, ScrollArea              | CSS `aspect-ratio`; `overflow` and `scrollbar-width`, `scrollbar-color`  |
| VisuallyHidden                       | a `css` class: clip, `width: 1px`, `height: 1px`, `overflow: hidden`     |
| NumberInput, TimePicker, ColorPicker | `input` with `type: "number"`, `"time"`, `"color"`                       |
| DateRangePicker                      | two `input`s with `type: "date"`, or two `calendar`s                     |
| InputOTP, PinInput                   | one `input` with `inputmode: "numeric"`, `autocomplete: "one-time-code"` |
| Rating                               | a `radioButtonGroup` styled as stars                                     |
| DataGrid: sort, filter, edit         | `dataTable` (`sort`, `order`, `widths`), `dataFilter`: filters           |
| Charts                               | a chart library working on the DOM, in `bauMounted`                      |
| Rich text editor                     | an editor working on the DOM, in `bauMounted`                            |

## Data fetching: React Query, SWR, RTK Query

In React, TanStack Query owns the lifecycle of the request declared by the hook.
During a Bau migration, move the read and write into a store. Start the read
from app initialization or a route action, and call the mutation from an
event handler. The component reads the store's states. See
[Data fetching in Bau apps](../../../../doc/data-fetching.md) for more examples.

```jsx
// React, with TanStack Query
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

async function fetchTodos({ signal }) {
  const response = await fetch("/api/todos", { signal });
  if (!response.ok) throw new Error(`Could not load todos (${response.status})`);
  return response.json();
}

async function addTodo(title) {
  const response = await fetch("/api/todos", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  });
  if (!response.ok) throw new Error(`Could not add todo (${response.status})`);
}

export default function Todos() {
  const client = useQueryClient();
  const { data, isPending, error } = useQuery({
    queryKey: ["todos"],
    queryFn: fetchTodos,
  });
  const add = useMutation({
    mutationFn: addTodo,
    onSuccess: () => client.invalidateQueries({ queryKey: ["todos"] }),
  });
  if (isPending) return <p>Loading…</p>;
  if (error) return <p role="alert">{error.message}</p>;
  return (
    <>
      <ul>
        {data.map((todo) => (
          <li key={todo.id}>{todo.title}</li>
        ))}
      </ul>
      <button onClick={() => add.mutate("New")}>Add</button>
    </>
  );
}
```

```js
// Bau.js, stores/todosStore.js
import BauQuery from "@grucloud/bau-query";

export default function todosStore(context) {
  const { window } = context;
  const { query, mutation } = BauQuery(context);
  const url = "/api/todos";
  const todoList = query({
    queryKey: ["todos"],
    queryFn: async ({ signal }) => {
      const response = await window.fetch(url, { signal });
      if (!response.ok) throw new Error(`Could not load todos (${response.status})`);
      return response.json();
    },
    initialData: [],
  });
  // A failure is in the query's error state, for the view to display
  const load = () => todoList.run();
  const add = mutation({
    mutationKey: ["todos", "create"],
    mutationFn: async (title) => {
      const response = await window.fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title }),
      });
      if (!response.ok) throw new Error(`Could not add todo (${response.status})`);
    },
    onSuccess: load,
  });

  return { todoList, load, add };
}
```

```js
// Bau.js, ui/todos.js
export default function todos({ bau, stores }) {
  const { div, ul, li, p, button } = bau.tags;
  const { todoList, add } = stores.todos;
  const { data, error, isPending } = todoList;
  const { error: addError, isPending: adding, run: addTodo } = add;
  // The view displays the write error
  const onAdd = () => addTodo("New");
  function Todos() {
    return div(
      () =>
        error.val
          ? p({ role: "alert" }, error.val)
          : isPending.val
            ? p("Loading…")
            : ul(data.val.map((todo) => li(todo.title))),
      () => (addError.val ? p({ role: "alert" }, addError.val.message) : ""),
      button(
        { type: "button", disabled: adding, onclick: onAdd },
        "Add"
      ),
    );
  }

  return { Todos };
}
```

In `main.js`, set `context.stores = { todos: todosStore(context) }`. Start with
`void context.stores.todos.load()` before mounting the view. Each new run of
the read aborts the previous pending request.
The Add button starts a Bau mutation. Its `onSuccess` callback reloads the list
and keeps the button disabled until the reload finishes.
For optimistic updates, see [hook-useOptimistic.md](hook-useOptimistic.md).

## i18n: react-i18next, react-intl, Lingui

The context has a `tr` function, `(text) => text` by default. Give your own to `createContext`; the
components call `tr` on their texts.

```jsx
// React, with react-i18next
import { useTranslation } from "react-i18next";

export default function Greeting() {
  const { t, i18n } = useTranslation();
  return (
    <>
      <h1>{t("hello")}</h1>
      <button onClick={() => i18n.changeLanguage("fr")}>Français</button>
    </>
  );
}
```

```js
// Bau.js, main.js
import { createContext } from "@grucloud/bau-ui/context";
import messages from "./messages.js"; // { en: { hello: "Hello" }, fr: { hello: "Bonjour" } }

const context = createContext({ config: {} });
const { bau } = context;
// A state of the context's bau, the one the components render with
context.lang = bau.state("en");
// Reads lang: a reactive function calling tr follows the language
context.tr = (key) => messages[context.lang.val][key] ?? key;
```

```js
// Bau.js, ui/greeting.js
export default function greeting(context) {
  const { bau, tr, lang } = context;
  const { div, h1, button } = bau.tags;

  function Greeting() {
    return div(
      h1(() => tr("hello")),
      button({ onclick: () => (lang.val = "fr") }, "Français"),
    );
  }

  return { Greeting };
}
```

A `tr` called outside a function, `h1(tr("hello"))`, is read once. When the language rarely
changes, setting it and reloading the page is simpler than wrapping every text. Plurals, dates and
numbers: `Intl.PluralRules`, `Intl.DateTimeFormat`, `Intl.NumberFormat`.

## Animation: Framer Motion, react-spring, react-transition-group

The browser animates; Bau.js changes a class or a style.

- **Enter**: a CSS animation, or `@starting-style` for a transition from the first frame.
  `keyframes` from bau-css names the animation.
- **A change of state**: a reactive class, `class: () => (open.val ? "open" : "")`, and a CSS
  `transition` on the properties it changes.
- **Exit**, what `AnimatePresence` does: `animate` from bau-ui keeps a copy of the removed child
  while it plays its `animationHide`.

```js
// Bau.js, ui/fadingPage.js
import animate from "@grucloud/bau-ui/animate";

export default function fadingPage(context) {
  const { keyframes } = context;
  const { Animate } = animate(context);
  const fadeIn = keyframes`from { opacity: 0; } to { opacity: 1; }`;
  const fadeOut = keyframes`from { opacity: 1; } to { opacity: 0; }`;

  function FadingPage({ page }) {
    return Animate(
      {
        animationShow: () => `${fadeIn} 0.3s`,
        animationHide: () => `${fadeOut} 0.3s`,
      },
      () => page.val,
    );
  }

  return { FadingPage };
}
```

Respect `prefers-reduced-motion` in the CSS: `@media (prefers-reduced-motion: reduce)` turns the
animations off.

## Class names: clsx, classnames

A class is a list: falsy entries are dropped, nested lists flattened.

```jsx
// React
<button className={clsx("btn", active && "active", size)} />
```

```js
// Bau.js
button({ class: ["btn", active && "active", size] });
// Reactive
button({ class: () => ["btn", active.val && "active"] });
```

## Long lists: react-window, react-virtuoso, TanStack Virtual, Legend List

First measure: `bau.loop` with a key updates only the rows that change, and renders thousands of
rows fast. For tens of thousands, use `virtualList` from bau-ui: only the rows in view, and a few
around, are in the page.

- [virtual-list.md](virtual-list.md): react-window to `virtualList`, keys, scrolling to an item,
  pages with `onEndReached`, the props of each library and their `virtualList` equivalent.
- [virtual-list-chat.md](virtual-list-chat.md): a chat thread, react-virtuoso to `virtualList`:
  rows of different heights, opening at the end and following a streamed reply, older messages
  loaded above without moving the view, performance.

## Relative time: date-fns, dayjs, timeago

React needs a component, or a hook with a timer for each date, to render "5m ago" again as time
passes. In bau, a reactive function does it: `relativeTime` from bau-ui returns a function that
reads one clock, a state updated every 30s. Create it once for the app.

```jsx
// React
function RelativeTime({ date }) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 30_000);
    return () => clearInterval(timer);
  }, []);
  return (
    <time dateTime={date}>
      {formatDistanceToNow(date, { addSuffix: true })}
    </time>
  );
}
```

```js
// Bau, once for the app: one timer for all the dates
import relativeTime from "@grucloud/bau-ui/relativeTime";
const ago = relativeTime(context);

// In a component: computed again on each tick
time({ datetime: message.createdAt }, () => ago(message.createdAt));
```

The text comes from `Intl.RelativeTimeFormat`: "now", "5m ago", "yesterday", "in 2d", in the
browser's language, or with `relativeTime(context, { locale, style: "long" })`.
`formatRelativeTime({ date, now })` is the function alone, without the clock: for a test, or a
text computed once.

## Forms: react-hook-form, Formik, zod

Not needed: read the fields from the form on submit, validate with the browser's constraints
(`required`, `pattern`, `min`) and `setCustomValidity`. A zod schema still works: parse
`Object.fromEntries(new FormData(form))`. See [rendering.md](rendering.md).

## Head: react-helmet, react-helmet-async

Helmet lets any component declare the `<title>` and `<meta>` of the page, the deepest winning,
and collects them for the server render. React 19 hoists `<title>` and `<meta>` by itself.

In bau, the head follows the page: the route action returns `title` and `meta`, functions, with
the component, and the router writes them in `<head>`, following the states they read. See
[Title and meta](../../bau/reference/routing.md#title-and-meta).

```jsx
// React
<Helmet>
  <title>{`${user.name} · My App`}</title>
  <meta name="description" content="The profile of a user" />
</Helmet>
```

```js
// Bau: the route
action: ({ match }) => ({
  title: () => "User · My App",
  meta: () => ({ description: "The profile of a user" }),
  component: () => PageUser(match.groups),
}),
```

## Next.js, Remix, React Router framework mode

Bau.js renders in the browser. A Next.js app becomes a single-page app: the pages under `app/` or
`pages/` become routes of `@grucloud/bau-router` ([routing.md](routing.md)); `next/link` a plain
`a`; `next/image` an `img` with `loading: "lazy"`, `width` and `height`; the data of
`getServerSideProps`, loaders and server components is fetched by the page, from an API kept on the
server. `metadata` becomes the title and description of the route, see
[Head](#head-react-helmet-react-helmet-async). Pages that must be rendered on the server for search
engines: see bau-astro in [async.md](async.md).
