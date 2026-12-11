# Long lists: virtualList

Part of the [React to Bau.js skill](../SKILL.md); the other libraries: [libraries.md](libraries.md),
a chat thread: [virtual-list-chat.md](virtual-list-chat.md).

## When to use it

First measure: `bau.loop` with a key updates only the rows that change, and renders thousands of
rows fast. For tens of thousands, use `virtualList` from bau-ui, in place of react-window,
react-virtuoso, TanStack Virtual or Legend List: only the rows in view, and a few around, are in the
page. The rows have the same height (`itemHeight`, the fastest), or are measured once shown.

## React and Bau.js

```jsx
// React, with react-window
import { FixedSizeList } from "react-window";

export default function Rows({ items }) {
  return (
    <FixedSizeList height={320} itemCount={items.length} itemSize={40}>
      {({ index, style }) => <div style={style}>{items[index].label}</div>}
    </FixedSizeList>
  );
}
```

```js
// Bau.js, ui/rows.js
import virtualList from "@grucloud/bau-ui/virtualList";

export default function rows(context) {
  const { bau } = context;
  const { span } = bau.tags;
  const { VirtualList } = virtualList(context, { itemHeight: 40 });

  function Rows({ items }) {
    return VirtualList({
      // A state of an array: the list follows it
      items,
      Item: (item, index) => span(item.label),
      "aria-label": "Rows",
      style: "height: 320px",
    });
  }

  return { Rows };
}
```

- `items` is a state of an array, mutated in place: `items.val.push(...more)`, not a spread of the
  whole array (see [virtual-list-chat.md](virtual-list-chat.md#performance)).
- `Item(item, index)` returns the element of a row; the list wraps it in an `li`. It gets the item
  itself, not a proxy, like `bau.loop`: to change an item, replace it,
  `items.val[i] = { ...item, done: true }`, and its row is rendered again. A value that changes
  often, a reply streamed, is a state in the item.
- The list is focusable and scrolls with the keyboard; its rows carry `aria-setsize` and
  `aria-posinset`. Give it an `aria-label`.
- Its height comes from its CSS, 20rem by default: set it with `style` or a class.

## Keys

`key: (item, index) => item.id` (react-window's `itemKey`, react-virtuoso's `computeItemKey`,
Legend List's `keyExtractor`): a row is kept, with its state and focus, while it stays in range,
and rendered again when its item is replaced by another object. The index by default. A focused row
stays in the page even out of range. Measured heights are kept by key: give a key whenever the
rows have different heights or items are added above.

## The control: scroll to an item, where it is scrolled

The factory returns the component and its control, which drives the last list it created: one
factory call per list. No ref, no method on the element.

```js
// Bau.js, ui/logView.js
import virtualList from "@grucloud/bau-ui/virtualList";
import button from "@grucloud/bau-ui/button";

export default function logView(context) {
  const { bau } = context;
  const { section, div, span } = bau.tags;
  const { VirtualList, scrollToIndex, isAtEnd, scrollOffset } = virtualList(
    context,
    {
      key: (line) => line.id,
      itemHeight: 24,
    },
  );
  const { Button } = button(context);

  function LogView({ lines }) {
    return section(
      Button({ onclick: () => scrollToIndex({ index: 0 }) }, "Top"),
      VirtualList({
        items: lines,
        Item: ({ text }) => span(text),
        "aria-label": "Logs",
      }),
      // States, rendered from: no onScroll handler
      div(() =>
        isAtEnd.val ? "At the end" : `${Math.round(scrollOffset.val)}px`,
      ),
      Button(
        {
          onclick: () =>
            scrollToIndex({
              index: lines.val.length - 1,
              align: 1,
              smooth: true,
            }),
          disabled: () => isAtEnd.val,
        },
        "Latest",
      ),
    );
  }

  return { LogView };
}
```

- `scrollToIndex({ index, smooth, align, offset })`: `align` 0 puts the item at the top, 0.5 in
  the middle, 1 at the bottom; `offset` moves it up by these px. It returns a promise resolved once
  there. With rows measured, the item is kept where it was asked while the rows around it are
  measured, until the user scrolls or the items change.
- `scrollToOffset({ offset, smooth })` scrolls to a position in px: the `scrollOffset` kept when
  the user left a page, given back when it is shown again.
- `cancelScroll()` stops a smooth scroll where it is.
- `itemLayout(index)` gives where an item is, `{ top, height }` in px, measured or estimated: a
  minimap, or the position of a text found in a row.
- `isAtStart`, `isAtEnd` and `scrollOffset` are states: a fade at the end reads `isAtEnd.val`.

## Pages: onEndReached

```jsx
// React, with react-virtuoso
<Virtuoso
  style={{ height: 320 }}
  data={branches}
  endReached={loadMore}
  itemContent={(i, b) => <Row branch={b} />}
/>
```

```js
// Bau.js
const branches = bau.state([]);
let loading = false;
let cursor;
const loadMore = async () => {
  if (loading || cursor === null) return;
  loading = true;
  const page = await fetchBranches({ cursor });
  cursor = page.next ?? null;
  // In place: one update
  branches.val.push(...page.items);
  loading = false;
};

VirtualList({
  items: branches,
  Item: (branch) => span(branch),
  // Near the end: the next page; with no items, at once
  onEndReached: loadMore,
  "aria-label": "Branches",
});
```

- `onEndReached` is called when the scroll comes within `reachedThreshold` of the end, a fraction
  of the height of the view, 0.5 by default; `onStartReached` near the start.
- Each is called once, then again after it went away: the items were added, or the user scrolled
  back. A page that comes back empty does not call it again in a loop.
- It is called once the list is laid out: a short or empty list calls it at once, to load the first
  page.

## The props

| react-window, react-virtuoso, TanStack Virtual, Legend List | virtualList                                       |
| ----------------------------------------------------------- | ------------------------------------------------- |
| `itemCount`, `data`, `count`                                | `items`: a state of an array                      |
| children, `itemContent`, `renderItem`                       | `Item(item, index)`                               |
| `itemKey`, `computeItemKey`, `getItemKey`, `keyExtractor`   | `key(item, index)`                                |
| `itemSize`, `fixedItemHeight`                               | `itemHeight`                                      |
| `estimateSize`, `defaultItemHeight`, `estimatedItemSize`    | `estimatedItemHeight`, 40 by default              |
| `overscanCount`, `overscan`, `drawDistance`                 | `overscan`, in rows, 5 by default                 |
| `endReached`, `onEndReached`                                | `onEndReached`, `reachedThreshold`                |
| `startReached`, `onStartReached`                            | `onStartReached`                                  |
| `scrollToItem`, `scrollToIndex`                             | `scrollToIndex({ index, smooth, align })`         |
| `scrollToOffset`, `scrollTo`                                | `scrollToOffset({ offset, smooth })`              |
| `getState()` positions and sizes                            | `itemLayout(index)`                               |
| `atBottomStateChange`, `atTopStateChange`, `onScroll`       | the states `isAtEnd`, `isAtStart`, `scrollOffset` |
| `followOutput`, `maintainScrollAtEnd`, `initialScrollAtEnd` | `anchor: { end: true }`                           |
| `firstItemIndex`, `maintainVisibleContentPosition`          | `anchor: { data: true, size: true }`              |
| `recycleItems`, `getItemType`                               | none: a row is made once and kept by key          |
| horizontal lists, grids (`FixedSizeGrid`, `numColumns`)     | none: lay the cells out in a row of the list      |

The options of the factory, the second argument, are the defaults of each list it creates:
`virtualList(context, { itemHeight: 40, key })`; the props of a list override them.
