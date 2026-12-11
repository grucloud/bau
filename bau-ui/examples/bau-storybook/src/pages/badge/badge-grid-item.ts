import badge from "@grucloud/bau-ui/badge";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context, options?: any) => {
  const { Badge } = badge(context, options);

  const GridItem = (props: any, { index }: any) =>
    Badge({ ...props, content: `${index * 100}` }, "\u260F");

  return { GridItem };
};
