# A chat thread: virtualList with rows of different heights

Part of the [React to Bau.js skill](../SKILL.md); the basics of the list:
[virtual-list.md](virtual-list.md).

## The problem

A chat, or the thread of a coding agent: thousands of messages of different heights, code blocks
and tool calls that expand. The thread opens at the latest message, follows a reply while it is
streamed, and loads older messages when scrolled near the top, without moving what is in view.
React apps use react-virtuoso or Legend List for it.

## React and Bau.js

```jsx
// React, with react-virtuoso
import { Virtuoso } from "react-virtuoso";

export default function Thread({ messages, firstItemIndex, loadOlder }) {
  return (
    <Virtuoso
      style={{ height: 480 }}
      data={messages}
      computeItemKey={(_, message) => message.id}
      firstItemIndex={firstItemIndex}
      initialTopMostItemIndex={messages.length - 1}
      followOutput="smooth"
      startReached={loadOlder}
      itemContent={(_, message) => <Message message={message} />}
    />
  );
}
```

```js
// Bau.js, ui/thread.js
import virtualList from "@grucloud/bau-ui/virtualList";

export default function thread(context) {
  const { bau, css } = context;
  const { div, p, pre, code } = bau.tags;

  // No itemHeight: the rows are measured once shown
  const { VirtualList } = virtualList(context, {
    key: (message) => message.id,
    estimatedItemHeight: 120,
    // size: the rows above the view change height, the view stays still
    // data: older messages added above, the view stays still
    // end: opens at the end, and follows it smoothly while scrolled to it
    anchor: { size: true, data: true, end: "smooth" },
  });

  const className = css`
    height: 30rem;
    & .message {
      width: 100%;
      padding: 0.5rem 1rem;
    }
  `;

  // text: a string, or a state while the reply is streamed
  const Message = ({ role, text, source }) =>
    div({ class: ["message", role] }, p(text), source && pre(code(source)));

  function Thread({ messages, loadOlder }) {
    return VirtualList({
      class: className,
      items: messages,
      Item: Message,
      // Near the top: the older messages
      onStartReached: loadOlder,
      "aria-label": "Thread",
    });
  }

  return { Thread };
}
```

```js
// The messages, in a store
const messages = bau.state(await fetchMessages({ last: 100 }));

const loadOlder = async () => {
  const older = await fetchMessages({ before: messages.val[0]?.id, last: 100 });
  // In place, above: the rows in view stay where they are
  messages.val.unshift(...older);
};

// A reply streamed: its row grows, the thread follows it while at the end
const send = async (prompt) => {
  const reply = bau.state("");
  messages.val.push(
    { id: crypto.randomUUID(), role: "user", text: prompt },
    { id: crypto.randomUUID(), role: "assistant", text: reply },
  );
  for await (const chunk of streamReply(prompt)) reply.val += chunk;
};
```

- `firstItemIndex` is not needed: with `anchor.data`, the list finds the row in view by its key once
  the items changed, and puts it back where it was. A key is required.
- `initialTopMostItemIndex` and `followOutput` are `anchor.end`: the list opens at its end, and
  stays there while the user is at the end, when items are added or the last row grows. Scrolling
  up stops it; coming back to the end starts it again. `end: "smooth"` (`followOutput="smooth"`)
  follows them with a smooth scroll.
- The reply streamed is a state in the item: the row shows it, and grows; the array does not change
  on each chunk. A state in an item is not wrapped in a proxy.
- `estimatedItemHeight` is the height of a row not measured yet: close to the average height,
  fewer corrections once measured.
- Expanding a tool call (`details`) or loading an image changes the height of its row: the rows
  below move; the rows above the view keep it still (`anchor.size`, on by default).
- A button to the latest message: `scrollToIndex({ index: messages.val.length - 1, align: 1, smooth: true })`,
  disabled while `isAtEnd.val`.

## Performance

Mutate the array in place: `messages.val.unshift(...older)`, `messages.val.push(...newer)`. Not
`messages.val = [...older, ...messages.val]` or `[...messages.val, ...newer]`: the spread reads each
item through the state's proxy, which wraps each in a proxy of its own, and the new array holds
these proxies.

| 100 messages added to 100,000 | the change | the next frame |
| ----------------------------- | ---------- | -------------- |
| spread                        | 17ms       | 11ms           |
| `push`, `unshift`             | 0.01ms     | 1.5ms          |

- Only the rows in view, and `overscan` rows around, are in the page: under 30 for a thread of
  100,000 messages.
- `itemHeight`, when all rows have the same height, skips the measures: the fastest.
- A storybook example, "Chat thread", shows a thread of 10,000 messages and the time of each
  update: `bau-ui/examples/bau-storybook/src/pages/virtualList/virtualList-chat.ts`.
