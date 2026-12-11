import fileTree, { FileTreeEntry } from "@grucloud/bau-ui/fileTree";
import button from "@grucloud/bau-ui/button";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau, css } = context;
  const { section, div, p, pre } = bau.tags;

  // The tree and its control: select drives it from the page
  const { FileTree, select, selectedPath } = fileTree(context);
  const { Button } = button(context, { variant: "outline" });

  // The files of a diff
  const entries: FileTreeEntry[] = [
    { path: "bau-ui/fileTree/fileTree.js", status: "added" },
    { path: "bau-ui/fileTree/index.d.ts", status: "added" },
    { path: "bau-ui/virtualList/virtualList.js", status: "modified" },
    { path: "bau-ui/test/fileTree.test.js", status: "added" },
    { path: "bau-ui/treeView/old.js", status: "deleted" },
    { path: "bau/bau.js", status: "modified" },
    { path: "docs/components/file-tree.md", status: "renamed" },
    { path: "README.md", status: "modified" },
  ];
  const statusOf = (path: string) =>
    entries.find((entry) => entry.path === path)?.status;

  // The next or previous file, in the order of the diff
  const move = (step: number) => {
    const index = entries.findIndex(({ path }) => path === selectedPath.val);
    const next = entries[(index + step + entries.length) % entries.length];
    select(next.path);
  };

  const className = css`
    display: grid;
    grid-template-columns: 16rem 1fr;
    gap: 1rem;
    height: 20rem;
    & .diff {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      min-width: 0;
    }
    & .toolbar {
      display: flex;
      gap: 0.5rem;
    }
    & pre {
      margin: 0;
      padding: 0.5rem;
      flex-grow: 1;
      overflow: auto;
      border-radius: var(--global-radius);
      background-color: var(--color-emphasis-100);
    }
  `;

  const Example = () =>
    section(
      { class: className },
      // The file selected, by the user or with select: shown on the right,
      // from selectedPath
      FileTree({ entries, title: "Changed files" }),
      div(
        { class: "diff" },
        div(
          { class: "toolbar" },
          Button({ onclick: () => move(-1) }, "Previous file"),
          Button({ onclick: () => move(1) }, "Next file")
        ),
        p(() =>
          selectedPath.val
            ? `${selectedPath.val}: ${statusOf(selectedPath.val)}`
            : "Select a file"
        ),
        pre(() => (selectedPath.val ? `@@ -1,3 +1,4 @@\n  …\n+ …\n  …` : ""))
      )
    );

  return { Example };
};
