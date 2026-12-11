import fileTree from "@grucloud/bau-ui/fileTree";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau } = context;
  const { section } = bau.tags;

  const { FileTree } = fileTree(context);

  // No status: the files of a project
  const entries = [
    "index.html",
    "package.json",
    "src/main.ts",
    "src/routes.ts",
    "src/stores/dataStore.ts",
    "src/stores/routerStore.ts",
    "src/ui/layoutApp.ts",
    "src/ui/pageHome.ts",
    "src/ui/pageFeed.ts",
    "src/ui/components/icon.ts",
    "public/assets/images/logo.svg",
  ].map((path) => ({ path }));

  const Example = () =>
    section(
      FileTree({
        entries,
        title: "Project",
        style: "height: 20rem; width: 18rem",
      })
    );

  return { Example };
};
