# useOptimistic

Part of the [React to Bau.js skill](../SKILL.md); the other hooks: [hooks.md](hooks.md).

## The problem

An optimistic update shows the result of an action before the server confirms it, so the page
answers at once instead of waiting for the network. It is used when the action almost always
succeeds and its result is known in advance:

- sending a message in a chat or a comment thread: shown at once, marked as being sent;
- a like, a star, a vote: the counter changes on click;
- checking a todo, renaming an item, moving a card between columns;
- adding an item to a cart or a list.

If the server refuses the action, the change is taken back and an error is shown. It is not for
actions whose result the client cannot guess, like a payment or a search, nor where showing a wrong
state for a moment would mislead.

## React and Bau.js

React 19's `useOptimistic` keeps an optimistic copy of a state while an action runs, and drops it
when the action ends. In the example below, a message is shown at once, marked as being sent, then
replaced by the message sent, or removed if sending failed. The Bau.js version runs in
[examples/optimistic-messages](../../../../examples/optimistic-messages), with a mock server.

```jsx
// React
import { startTransition, useOptimistic, useState } from "react";
import deliverMessage from "./deliverMessage";

export default function Thread() {
  const [messages, setMessages] = useState([]);
  const [error, setError] = useState("");
  const [optimisticMessages, addOptimisticMessage] = useOptimistic(
    messages,
    (state, text) => [...state, { text, sending: true }],
  );

  async function sendMessage(formData) {
    const text = formData.get("message");
    addOptimisticMessage(text);
    setError("");
    try {
      const sent = await deliverMessage(text);
      startTransition(() => setMessages((messages) => [...messages, sent]));
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <div>
      <ul>
        {optimisticMessages.map((message, index) => (
          <li key={index}>
            {message.text}
            {message.sending && <small> (Sending...)</small>}
          </li>
        ))}
      </ul>
      {error && <p className="error">{error}</p>}
      <form action={sendMessage}>
        <input name="message" />
        <button>Send</button>
      </form>
    </div>
  );
}
```

```js
// Bau.js, ui/thread.js
import deliverMessage from "./deliverMessage";

// The messages being sent are a state of their own
export default function thread(context) {
  const { bau } = context;
  const { div, ul, li, small, p, form, input, button } = bau.tags;
  const messages = bau.state([]);
  const sending = bau.state([]);
  const error = bau.state("");
  let lastId = 0;

  const onsubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const text = form.elements.message.value;
    form.reset();
    // Shown before the server answers
    const id = ++lastId;
    sending.val.push({ id, text });
    error.val = "";
    try {
      messages.val.push(await deliverMessage(text));
    } catch (e) {
      error.val = e.message;
    } finally {
      // Sent or not, it is no longer being sent
      sending.val = sending.val.filter((message) => message.id !== id);
    }
  };

  function Thread() {
    return div(
      () =>
        ul(
          messages.val.map(({ text }) => li(text)),
          sending.val.map(({ text }) => li(text, small(" (Sending...)"))),
        ),
      () => (error.val ? p({ class: "error" }, error.val) : div()),
      form({ onsubmit }, input({ name: "message" }), button("Send")),
    );
  }

  return { Thread };
}
```

React derives the optimistic list from the real one until the action ends. Bau.js keeps the two
lists apart, `messages` and `sending`, and shows both. The message being sent is found by an id, not
by the object: read from a state, it is a proxy, not the object pushed.
