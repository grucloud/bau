import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { callProp, get, map, objOf, pipe } from "riocuru";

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

  it("is empty without heading", () => {
    assert.deepEqual(md2Toc({ contentMd: "text" }), { children: [] });
  });
});
