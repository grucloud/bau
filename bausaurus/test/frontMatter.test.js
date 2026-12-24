import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { frontMatter } from "../src/libs/front-matter/frontMatter.js";

describe("frontMatter", () => {
  it("reads the data in YAML", () => {
    assert.deepEqual(frontMatter("---\ntitle: A\ntags: [b, c]\n---\n# D\n"), {
      data: { title: "A", tags: ["b", "c"] },
      content: "# D\n",
    });
  });

  it("reads the data in JSON", () => {
    assert.deepEqual(frontMatter('---json\n{"title": "A"}\n---\nB'), {
      data: { title: "A" },
      content: "B",
    });
  });

  it("reads the lines of Windows", () => {
    assert.deepEqual(frontMatter("---\r\ntitle: A\r\n---\r\nB"), {
      data: { title: "A" },
      content: "B",
    });
  });

  it("has no data without front matter", () => {
    assert.deepEqual(frontMatter("# A\n\n---\n"), {
      data: {},
      content: "# A\n\n---\n",
    });
  });

  it("has no data with only comments", () => {
    assert.deepEqual(frontMatter("---\n# a comment\n---\nA"), {
      data: {},
      content: "A",
    });
  });

  it("does not run code", () => {
    assert.throws(
      () => frontMatter("---js\n({ title: process.exit(1) })\n---\n"),
      /the language js is not supported/
    );
  });
});
