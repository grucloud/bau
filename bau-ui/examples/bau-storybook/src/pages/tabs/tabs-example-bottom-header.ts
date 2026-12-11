import tabs from "@grucloud/bau-ui/tabs";
import { Context } from "@grucloud/bau-ui/context";
import createTabDefs from "./tabs-definitions";

export default (context: Context) => {
  const { css } = context;

  const { Tabs } = tabs(context, {
    tabDefs: createTabDefs(context),
    class: css`
      flex-direction: column-reverse;
    `,
  });

  const Example = () => {
    return Tabs({});
  };

  return { Example };
};
