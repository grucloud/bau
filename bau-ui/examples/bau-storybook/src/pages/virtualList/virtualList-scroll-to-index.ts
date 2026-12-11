import virtualList from "@grucloud/bau-ui/virtualList";
import button from "@grucloud/bau-ui/button";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau, css } = context;
  const { section, div, span, p } = bau.tags;

  // The component and its control: scrollToIndex and the scroll states
  const { VirtualList, scrollToIndex, isAtEnd, scrollOffset } = virtualList(
    context,
    {
      // Rows kept by id while they stay in view
      key: (item: { id: number }) => item.id,
      itemHeight: 40,
    }
  );
  const { Button } = button(context, { variant: "outline" });

  const items = bau.state(
    Array.from({ length: 10000 }, (_, index) => ({
      id: index + 1,
      label: `Item ${index + 1}`,
    }))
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
        Button({ onclick: () => scrollToIndex({ index: 0 }) }, "Top"),
        Button(
          {
            onclick: () =>
              scrollToIndex({ index: 4999, smooth: true, align: 0.5 }),
          },
          "Item 5,000, smoothly"
        ),
        Button(
          { onclick: () => scrollToIndex({ index: 9999, align: 1 }) },
          "Bottom"
        )
      ),
      VirtualList({
        items,
        Item: ({ label }: { label: string }) =>
          span({ style: "padding: 0 1rem" }, label),
        "aria-label": "10,000 items",
      }),
      // The scroll, from the states of the list
      p(() =>
        isAtEnd.val
          ? "At the end"
          : `Scrolled ${Math.round(scrollOffset.val)}px`
      )
    );

  return { Example };
};
