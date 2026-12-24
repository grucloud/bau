import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { forEach, pipe } from "riocuru";

import { slugify } from "../src/libs/slugify/slugify.js";

const slugs = {
  "Getting started!": "getting-started",
  "  a -- b  ": "a-b",
  "fooBar and APIs": "foo-bar-and-apis",
  "I don't": "i-dont",
  "Crème brûlée & Straße": "creme-brulee-and-strasse",
  Привет: "privet",
  "!": "",
};

describe("slugify", () => {
  pipe(
    slugs,
    forEach((slug, text) => {
      it(`gives "${slug}" for "${text}"`, () => {
        assert.equal(slugify(text), slug);
      });
    })
  );
});
