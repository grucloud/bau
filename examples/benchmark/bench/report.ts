import { Window } from "happy-dom";
import Bau from "@grucloud/bau";
import type { Results } from "./stats.ts";
import { toModel } from "./report/model.ts";
import page from "./report/page.ts";
import icon from "./report/icon.ts";
import { STYLE } from "./report/style.ts";
import { CLIENT } from "./report/client.ts";

// Elements whose children are left as they are: text and inline elements,
// where a space would show, and the contents of script and style
const KEEP = new Set(["SCRIPT", "STYLE", "SPAN", "A", "B", "SMALL", "BUTTON", "svg", "P", "TITLE"]);

// Indented HTML: a line per child, for the elements with only elements as
// children. A space between blocks does not render: the page is the same.
const indent = (element, depth = 0) => {
  const children = [...element.childNodes];
  if (
    KEEP.has(element.tagName) ||
    !children.length ||
    children.some((child) => child.nodeType !== 1)
  )
    return;
  const document = element.ownerDocument;
  const pad = (d: number) => document.createTextNode("\n" + "  ".repeat(d));
  for (const child of children) {
    element.insertBefore(pad(depth + 1), child);
    indent(child, depth + 1);
  }
  element.append(pad(depth));
};

// The report of a run: a standalone HTML page. Built with Bau.js in a
// happy-dom window, written as HTML: the page has no Bau.js, only its small
// script computing the differences to the reference chosen there.
export const renderReport = (results: Results) => {
  const window = new Window();
  try {
    const { document } = window;
    const bau = Bau({ window });
    const { meta, link, title, style, script } = bau.tags;
    const context = { bau };
    const model = toModel(results);
    const { NamedVersion } = icon(context);
    const { Page } = page(context);

    document.documentElement.setAttribute("lang", "en");
    document.head.append(
      meta({ charset: "UTF-8" }),
      // The icon of the site, where the report is published with it
      link({ rel: "icon", type: "image/png", href: "favicon-32x32.png" }),
      meta({ name: "viewport", content: "width=device-width, initial-scale=1.0" }),
      title(model.heading),
      style(STYLE)
    );

    // The data of the page; the name of each framework with its icon, for
    // the banner. "<" escaped: the JSON is in a script element.
    const data = {
      frameworks: model.frameworks.map((framework) => ({
        ...framework,
        html: bau.tags.span(NamedVersion(framework)).innerHTML,
      })),
      reference: model.reference,
      rows: model.rows,
      values: model.values,
    };
    document.body.append(
      Page(model),
      script(
        { type: "application/json", id: "data" },
        JSON.stringify(data).replace(/</g, "\\u003c")
      ),
      script(CLIENT)
    );
    indent(document.documentElement);
    return `<!DOCTYPE html>\n${document.documentElement.outerHTML}\n`;
  } finally {
    window.happyDOM.abort();
  }
};
