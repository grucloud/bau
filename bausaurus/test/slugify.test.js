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
  HTML5Parser: "html-5-parser",
  "a_b.c/d": "a-b-c-d",
  "Step 1️⃣": "step-1",
  "2.0.1 (beta)": "2-0-1-beta",
  ÄÖÜ: "ae-oe-ue",
  Ελλάδα: "ellada",
  "你好 a": "a",
  "it's the user's": "its-the-users",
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
