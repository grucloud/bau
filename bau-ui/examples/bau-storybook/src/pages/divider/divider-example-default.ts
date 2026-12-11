import divider from "@grucloud/bau-ui/divider";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau } = context;
  const { section } = bau.tags;

  const { Divider } = divider(context);

  const Example = () => {
    return section(Divider("OR"));
  };

  return { Example };
};
