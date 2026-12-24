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

  it("needs no end", () => {
    assert.deepEqual(frontMatter("---\ntitle: A"), {
      data: { title: "A" },
      content: "",
    });
  });

  it("ends with the first ---", () => {
    assert.deepEqual(frontMatter("---\na: 1\n---\nB\n---\nC"), {
      data: { a: 1 },
      content: "B\n---\nC",
    });
  });

  it("starts at the first line, with 3 dashes", () => {
    assert.deepEqual(
      ["\n---\na: 1\n---\n", "----\na: 1\n---\n"].map((text) =>
        frontMatter(text)
      ),
      [
        { data: {}, content: "\n---\na: 1\n---\n" },
        { data: {}, content: "----\na: 1\n---\n" },
      ]
    );
  });

  it("reads an empty text and empty data", () => {
    assert.deepEqual(frontMatter(""), { data: {}, content: "" });
    assert.deepEqual(frontMatter("---\n---\nA"), { data: {}, content: "A" });
    assert.deepEqual(frontMatter("---\nnull\n---\nA"), {
      data: {},
      content: "A",
    });
  });

  it("ignores the mark of the encoding", () => {
    assert.deepEqual(frontMatter("\uFEFF--- yaml\na: 1\n---\nB"), {
      data: { a: 1 },
      content: "B",
    });
  });

  it("fails with data which are not valid", () => {
    assert.throws(() => frontMatter("---\na: [\n---\n"), /YAML/);
    assert.throws(() => frontMatter("---json\n{\n---\n"), SyntaxError);
  });

  it("does not run code", () => {
    assert.throws(
      () => frontMatter("---js\n({ title: process.exit(1) })\n---\n"),
      /the language js is not supported/
    );
  });
});
