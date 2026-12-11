import { Context } from "@grucloud/bau-ui/context";

import pageExample from "../pageExample.ts";

import fileTreeDiff from "./fileTree-diff.ts";
// @ts-ignore
import codeExampleDiff from "./fileTree-diff.ts?raw";
import fileTreeFiles from "./fileTree-files.ts";
// @ts-ignore
import codeExampleFiles from "./fileTree-files.ts?raw";

export const fileTreeSpec = {
  title: "File Tree",
  package: "fileTree",
  description:
    "The file tree shows files by folder, the changed files of a diff with their status for instance. It is a tree for the keyboard and the screen readers.",
  sourceCodeUrl:
    "https://github.com/grucloud/bau/blob/main/bau-ui/fileTree/fileTree.js",
  importStatement: `import fileTree from "@grucloud/bau-ui/fileTree";`,
  examples: [
    {
      title: "Diff file tree",
      description:
        "The files of a diff, with their status. The factory returns the tree and its control: select picks a file from the page, opening its folders.",
      code: codeExampleDiff,
      createComponent: fileTreeDiff,
    },
    {
      title: "Project files",
      description:
        "Files without status. A folder holding a single folder is shown with it.",
      code: codeExampleFiles,
      createComponent: fileTreeFiles,
    },
  ],
};

export default (context: Context) => {
  const { PageExample } = pageExample(context);
  const FileTreeExamples = () => PageExample(fileTreeSpec);

  return { FileTreeExamples };
};
