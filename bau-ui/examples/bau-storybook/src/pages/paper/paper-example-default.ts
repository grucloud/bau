import paper from "@grucloud/bau-ui/paper";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau } = context;
  const { section, div } = bau.tags;

  const { Paper } = paper(context, { size: "md" });

  const Example = () => {
    return section(Paper(div("My content")));
  };

  return { Example };
};
