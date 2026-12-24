import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { callProp, get, map, objOf, pipe } from "riocuru";

import createJSDOM from "../src/server/jsdom.js";
import { md2Html } from "../src/server/md2Html.js";
import { md2Toc } from "../src/server/md2Toc.js";

// The value of each heading, with the ones below it
const toOutline = pipe(
  get("children"),
  map((node) => [node.value, ...toOutline(node)])
);

const outlineOf = pipe(
  callProp("join", "\n\n"),
  objOf("contentMd"),
  md2Toc,
  toOutline
);

const HEADING_WITH_HTML = '## <a name="b"></a>Use <b>bau</b>';

describe("md2Toc", () => {
  it("nests the headings, without the title", () => {
    assert.deepEqual(outlineOf(["# T", "## A", "### B", "### C", "## D"]), [
      ["A", ["B"], ["C"]],
      ["D"],
    ]);
  });

  it("goes back to a level which was skipped", () => {
    assert.deepEqual(outlineOf(["## A", "#### B", "### C", "## D"]), [
      ["A", ["B"], ["C"]],
      ["D"],
    ]);
  });

  it("starts with a heading of a low level", () => {
    assert.deepEqual(outlineOf(["#### A", "### B", "## C"]), [
      ["A"],
      ["B"],
      ["C"],
    ]);
  });

  it("gives the id and the level of a heading", () => {
    assert.deepEqual(md2Toc({ contentMd: "## Use `bau` now" }), {
      children: [
        {
          value: "Use  <code>bau</code>  now",
          id: "use-bau-now",
          level: 2,
          children: [],
        },
      ],
    });
  });

  it("gives the id of a heading with html", () => {
    assert.equal(
      pipe({ contentMd: HEADING_WITH_HTML }, md2Toc, get("children[0].id")),
      "use-bau"
    );
  });

  it("gives the same id as the page", () => {
    assert.match(
      pipe(
        { contentMd: HEADING_WITH_HTML, frontmatter: {} },
        md2Html({ dom: createJSDOM() })
      ),
      /<h2 id="use-bau">/
    );
  });

  it("is empty without heading", () => {
    assert.deepEqual(md2Toc({ contentMd: "text" }), { children: [] });
  });
});
