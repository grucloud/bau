// A page or a feed that doesn't exist

import type { AppContext } from "../context";
import empty from "./empty";

export default function notFound(context: AppContext) {
  const { bau, config } = context;
  const { section, header, h1, a } = bau.tags;
  const { Empty } = empty(context);

  function PageNotFound({ message = "This page doesn't exist." }: { message?: string } = {}) {
    return section(
      { "aria-labelledby": "view-title" },
      header({ class: "plain-header" }, h1({ id: "view-title", tabindex: "-1" }, "Not found")),
      Empty("alert", "Nothing here", message, a({ class: "btn", href: `${config.base}/all` }, "Back to all items")),
    );
  }

  return { PageNotFound };
}
