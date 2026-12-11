import createThemeSwitch from "@grucloud/bau-ui/themeSwitch";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau } = context;
  const { section } = bau.tags;

  const { ThemeSwitch } = createThemeSwitch(context, {
    storageKey: "bau:theme",
  });

  const Example = () => {
    return section(ThemeSwitch({}));
  };

  return { Example };
};
