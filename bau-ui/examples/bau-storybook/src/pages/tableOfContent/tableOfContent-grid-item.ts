import tableOfContent from "@grucloud/bau-ui/tableOfContent";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau } = context;
  const { section } = bau.tags;
  const { TableOfContent } = tableOfContent(context);

  const TableOfContentGridItem = (props: any) =>
    section(TableOfContent({ ...props }));

  return { TableOfContentGridItem };
};
