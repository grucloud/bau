import badge from "@grucloud/bau-ui/badge";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau } = context;
  const { section } = bau.tags;

  const { Badge } = badge(context);

  const Example = () => {
    return section(Badge({ content: "10" }, "\u260F"));
  };

  return { Example };
};
