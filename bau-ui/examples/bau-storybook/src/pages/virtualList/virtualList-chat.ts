import virtualList from "@grucloud/bau-ui/virtualList";
import button from "@grucloud/bau-ui/button";
import { Context } from "@grucloud/bau-ui/context";
import { State } from "@grucloud/bau";

type Message = {
  id: number;
  role: "user" | "assistant";
  // A state while the reply is streamed
  text: string | State<string>;
  code?: string;
  tools?: string[];
};

export default (context: Context) => {
  const { bau, css } = context;
  const { section, div, p, pre, code, details, summary, form, textarea } =
    bau.tags;

  // A thread: opens at the end, stays there while the reply is streamed,
  // and keeps the messages in view still when older ones are loaded
  const { VirtualList, scrollToIndex, isAtEnd } = virtualList(context, {
    key: (message: Message) => message.id,
    estimatedItemHeight: 120,
    // follows the reply smoothly
    anchor: { size: true, data: true, end: "smooth" },
  });
  const { Button } = button(context, { variant: "outline" });

  const className = css`
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    & .thread {
      height: 28rem;
    }
    & .message {
      width: 100%;
      padding: 0.5rem 1rem;
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }
    & .message p {
      margin: 0;
      line-height: 1.5;
    }
    & .user {
      align-items: flex-end;
    }
    & .user p {
      max-width: 80%;
      padding: 0.5rem 0.75rem;
      border-radius: var(--global-radius);
      background-color: var(--color-emphasis-100);
    }
    & pre {
      margin: 0;
      padding: 0.5rem 0.75rem;
      overflow-x: auto;
      border-radius: var(--global-radius);
      background-color: var(--color-emphasis-200);
      font-size: 0.85rem;
    }
    & details {
      font-size: 0.85rem;
      color: var(--color-content-secondary);
    }
    & summary {
      cursor: pointer;
    }
    & .toolbar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.5rem;
    }
    & .stats {
      font-size: 0.85rem;
      color: var(--color-content-secondary);
    }
    & form {
      display: flex;
      flex-direction: row;
      gap: 0.5rem;
      align-items: flex-end;
    }
    & textarea {
      flex-grow: 1;
      resize: vertical;
      font: inherit;
      padding: 0.5rem;
    }
  `;

  const words =
    "the list renders only the rows in view so the thread stays fast with thousands of messages each row is measured once shown and the scroll follows".split(
      " "
    );
  const sentence = (seed: number, length: number) =>
    Array.from(
      { length },
      (_, index) => words[(seed * 7 + index * 3) % words.length]
    ).join(" ");
  const files = ["src/thread.ts", "src/list.ts", "src/store.ts", "README.md"];

  const createMessage = (id: number): Message =>
    id % 2
      ? {
          id,
          role: "assistant",
          text: `${sentence(id, 12 + (id % 50))}.`,
          code:
            id % 5 == 1
              ? `const rows = ${
                  id % 30
                };\nfor (const row of list.slice(0, rows)) {\n  render(row);\n}`
              : undefined,
          tools:
            id % 3 == 1
              ? files.slice(0, 1 + (id % files.length)).map((f) => `Read ${f}`)
              : undefined,
        }
      : { id, role: "user", text: `${sentence(id, 4 + (id % 20))}?` };

  let oldest = 100_000;
  let newest = oldest + 10_000;
  const messages = bau.state(
    Array.from({ length: newest - oldest }, (_, index) =>
      createMessage(oldest + index)
    )
  );

  // The time spent in the frame of an update: bau, the layout of the list
  // and its render
  const lastUpdate = bau.state("");
  const measure = (label: string) =>
    requestAnimationFrame((start) => {
      lastUpdate.val = `${label} in ${(performance.now() - start).toFixed(
        1
      )}ms`;
    });

  const loadOlder = () => {
    const older = Array.from({ length: 100 }, (_, index) =>
      createMessage(oldest - 100 + index)
    );
    oldest -= 100;
    // In place: faster than a spread of the whole array
    messages.val.unshift(...older);
    measure("100 older messages loaded");
  };

  // The reply, streamed word by word: its row grows, the thread follows
  const send = (event: SubmitEvent) => {
    event.preventDefault();
    const form = event.currentTarget as HTMLFormElement;
    const prompt = form.elements.namedItem("prompt") as HTMLTextAreaElement;
    if (!prompt.value.trim()) return;
    const reply = bau.state("");
    messages.val.push(
      { id: newest++, role: "user", text: prompt.value },
      { id: newest++, role: "assistant", text: reply }
    );
    measure("Message sent");
    form.reset();
    let count = 0;
    const timer = setInterval(() => {
      reply.val += `${count ? " " : ""}${
        words[(newest + count) % words.length]
      }`;
      if (++count == 80) clearInterval(timer);
    }, 40);
  };

  const Item = ({ role, text, code: source, tools }: Message) =>
    div(
      { class: ["message", role] },
      tools &&
        details(
          summary(`${tools.length} tool call${tools.length > 1 ? "s" : ""}`),
          tools.map((tool) => div(tool))
        ),
      p(text),
      source && pre(code(source))
    );

  const Example = () =>
    section(
      { class: className },
      div(
        { class: "toolbar" },
        Button(
          {
            onclick: () =>
              scrollToIndex({
                index: messages.val.length - 1,
                align: 1,
                smooth: true,
              }),
            disabled: () => isAtEnd.val,
          },
          "Latest"
        ),
        div(
          { class: "stats" },
          () =>
            `${messages.val.length.toLocaleString()} messages${
              lastUpdate.val ? `, ${lastUpdate.val}` : ""
            }`
        )
      ),
      VirtualList({
        class: "thread",
        items: messages,
        Item,
        // Scrolled near the top: the older messages
        onStartReached: loadOlder,
        "aria-label": "Thread",
      }),
      form(
        { onsubmit: send },
        textarea({
          name: "prompt",
          rows: 2,
          placeholder: "Ask something",
          "aria-label": "Message",
        }),
        Button({ type: "submit" }, "Send")
      )
    );

  return { Example };
};
