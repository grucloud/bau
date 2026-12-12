import tableOfContent from "@grucloud/bau-ui/tableOfContent";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau } = context;
  const { section, article, h2, h3 } = bau.tags;
  const { TableOfContent } = tableOfContent(context);

  // The headings it lists, with ids of their own for each item
  const GridItem = (props: any, { index }: any) => {
    const id = (name: string) => `toc-${index}-${name}`;
    const contentEl = article(
      h2({ id: id("intro") }, "Intro"),
      h3({ id: id("setup") }, "Setup"),
      h2({ id: id("usage") }, "Usage")
    );
    return section(TableOfContent({ ...props, contentEl }));
  };

  return { GridItem };
};
