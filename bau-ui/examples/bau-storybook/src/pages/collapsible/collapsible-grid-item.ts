import collapsible from "@grucloud/bau-ui/collapsible";
import button from "@grucloud/bau-ui/button";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau } = context;
  const { div } = bau.tags;
  const { Collapsible } = collapsible(context);
  const { Button } = button(context);

  const GridItem = ({ color, variant, ...props }: any) =>
    Collapsible({
      ...props,
      Header: () => Button({ color, variant }, "Header"),
      Content: () => div("Content"),
    });

  return { GridItem };
};
