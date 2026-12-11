import button from "@grucloud/bau-ui/button";
import collapsible from "@grucloud/bau-ui/collapsible";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau } = context;
  const { section, div } = bau.tags;

  const { Collapsible } = collapsible(context);
  const { Button } = button(context, { variant: "outline" });

  const Header = () => Button("Header");
  const Content = () => div("Content");

  const Example = () => {
    return section(
      //
      Collapsible({ Header, Content })
    );
  };

  return { Example };
};
