import deliverMessage from "./deliverMessage";

// A message is shown at once, marked as being sent, before the server
// answers: then it is shown as sent, or removed if sending failed.
// What React does with useOptimistic: here the messages being sent are a
// state of their own.
export default function thread(context) {
  const { bau } = context;
  const { div, h1, ul, li, small, p, form, input, button } = bau.tags;
  // The messages sent, and those being sent
  const messages = bau.state([]);
  const sending = bau.state([]);
  const error = bau.state("");
  let lastId = 0;

  const onsubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const text = form.elements.message.value;
    form.reset();
    // Shown before the server answers. Found again by its id: read from the
    // state, it is a proxy, not this object.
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
      h1("Messages"),
      () =>
        ul(
          messages.val.map(({ text }) => li(text)),
          sending.val.map(({ text }) => li(text, small(" (Sending...)")))
        ),
      () => (error.val ? p({ class: "error", role: "alert" }, error.val) : div()),
      form(
        { onsubmit },
        input({ name: "message", "aria-label": "Message", required: true, autocomplete: "off" }),
        button("Send")
      )
    );
  }

  return { Thread };
}
