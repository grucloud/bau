import virtualList from "@grucloud/bau-ui/virtualList";
import button from "@grucloud/bau-ui/button";
import { Context } from "@grucloud/bau-ui/context";

type Message = { id: number; text: string };

export default (context: Context) => {
  const { bau, css } = context;
  const { section, div, p } = bau.tags;

  // No itemHeight: the rows are measured once shown
  const { VirtualList, scrollToIndex } = virtualList(context, {
    key: (message: Message) => message.id,
    estimatedItemHeight: 60,
    // The messages in view stay still when older ones are added above
    anchor: { size: true, data: true },
  });
  const { Button } = button(context, { variant: "outline" });

  const words = "lorem ipsum dolor sit amet consectetur adipiscing elit".split(
    " "
  );
  const createMessage = (id: number): Message => ({
    id,
    text: `#${id} ${Array.from(
      { length: 3 + ((id * 7) % 40) },
      (_, index) => words[(id + index) % words.length]
    ).join(" ")}`,
  });

  let oldest = 9001;
  const messages = bau.state(
    Array.from({ length: 1000 }, (_, index) => createMessage(oldest + index))
  );

  const loadOlder = () => {
    const older = Array.from({ length: 100 }, (_, index) =>
      createMessage(oldest - 100 + index)
    );
    oldest -= 100;
    messages.val.unshift(...older);
  };

  const Item = ({ text }: Message) =>
    p(
      {
        class: css`
          margin: 0;
          padding: 0.5rem 1rem;
        `,
      },
      text
    );

  const Example = () =>
    section(
      div(
        {
          class: css`
            display: flex;
            gap: 0.5rem;
            flex-wrap: wrap;
            margin-bottom: 0.5rem;
          `,
        },
        Button({ onclick: loadOlder }, "Load older messages"),
        Button(
          {
            onclick: () =>
              scrollToIndex({ index: messages.val.length - 1, align: 1 }),
          },
          "Latest"
        )
      ),
      VirtualList({
        items: messages,
        Item,
        "aria-label": "Messages",
      })
    );

  return { Example };
};
