import tableOfContent from "@grucloud/bau-ui/tableOfContent/tableOfContent.js";
import { pick, pipe } from "riocuru";

export default pipe(tableOfContent, ({ TableOfContent }) => ({
  Toc: pipe(pick("contentEl"), TableOfContent),
}));
