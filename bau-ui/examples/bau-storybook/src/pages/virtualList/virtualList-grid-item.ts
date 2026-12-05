import virtualList from "@grucloud/bau-ui/virtualList";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context, options?: any) => {
  const { bau } = context;
  const { span } = bau.tags;

  const VirtualList = virtualList(context, options);
  const items = bau.state(
    Array.from({ length: 100 }, (_, index) => `Item ${index + 1}`)
  );

  return (props: any) =>
    VirtualList({
      "aria-label": "Items",
      style: "height: 5rem; width: 8rem",
      itemHeight: 32,
      ...props,
      items,
      Item: (item: string) => span({ style: "padding: 0 0.5rem" }, item),
    });
};
