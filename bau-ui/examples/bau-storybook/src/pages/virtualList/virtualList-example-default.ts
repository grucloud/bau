import virtualList from "@grucloud/bau-ui/virtualList";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau, css } = context;
  const { section, span } = bau.tags;

  // The rows have the same height: the fastest
  const { VirtualList } = virtualList(context, { itemHeight: 40 });

  // 10,000 rows: only those in view are in the page
  const items = bau.state(
    Array.from({ length: 10000 }, (_, index) => ({
      id: index + 1,
      label: `Item ${index + 1}`,
    }))
  );

  const Item = ({ id, label }: { id: number; label: string }) =>
    span(
      {
        class: css`
          display: flex;
          justify-content: space-between;
          width: 100%;
          padding: 0 1rem;
        `,
      },
      span(label),
      span(`#${id}`)
    );

  const Example = () =>
    section(VirtualList({ items, Item, "aria-label": "10,000 items" }));

  return { Example };
};
