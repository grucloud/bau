// An empty state: an icon, a title, and paragraphs or elements

import type { AppContext } from "../context";
import icon, { type IconName } from "./icons";

export default function empty(context: AppContext) {
  const { div, h2, p } = context.bau.tags;
  const { Icon } = icon(context);

  function Empty(name: IconName, title: string, ...body: (HTMLElement | string)[]) {
    return div(
      { class: "empty" },
      Icon(name, { size: 32 }),
      h2(title),
      ...body.map((part) => (typeof part == "string" ? p(part) : part)),
    );
  }

  return { Empty };
}
