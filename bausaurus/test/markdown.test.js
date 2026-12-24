import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { callProp, forEach, get, map, pipe } from "riocuru";

import {
  findNodes,
  parseMarkdown,
  toHtml,
  toText,
} from "../src/libs/markdown/markdown.js";

const toPage = pipe(parseMarkdown(), toHtml());

// The html without the new lines, for a shorter test
const toLine = pipe(toPage, callProp("replaceAll", "\n", ""));

// The name of the test, with the Markdown and its html
const itGives = ([title, markdown, html]) =>
  it(title, () => {
    assert.equal(toLine(markdown), html);
  });

const describeAll = ({ name, cases }) =>
  describe(name, () => cases.forEach((params) => itGives(params)));

describeAll({
  name: "markdown blocks",
  cases: [
    ["is empty", "", ""],
    ["reads headings", "# A\n\n### B ###", "<h1>A</h1><h3>B</h3>"],
    ["reads underlined headings", "A\n=\nB\n-", "<h1>A</h1><h2>B</h2>"],
    ["joins the lines of a paragraph", "a\n  b\n\nc", "<p>ab</p><p>c</p>"],
    ["reads lines", "a\n\n---\n***", "<p>a</p><hr><hr>"],
    [
      "reads a code with its language",
      "```js title\nconst a = 1 < 2;\n```",
      '<pre><code class="language-js">const a = 1 &lt; 2;</code></pre>',
    ],
    [
      "reads a code which is not closed",
      "~~~\n# a",
      "<pre><code># a</code></pre>",
    ],
    ["reads an indented code", "    a\n\tb", "<pre><code>ab</code></pre>"],
    [
      "reads a quote, with a lazy line",
      "> a\nb\n\nc",
      "<blockquote><p>ab</p></blockquote><p>c</p>",
    ],
    [
      "reads nested lists",
      "- a\n  - b\n- c",
      "<ul><li>a<ul><li>b</li></ul></li><li>c</li></ul>",
    ],
    [
      "has paragraphs in a loose list",
      "3. a\n\n4. b",
      '<ol start="3"><li><p>a</p></li><li><p>b</p></li></ol>',
    ],
    [
      "starts another list with another marker",
      "- a\n+ b",
      "<ul><li>a</li></ul><ul><li>b</li></ul>",
    ],
    [
      "does not start a list from another number in a paragraph",
      "a\n2. b",
      "<p>a2. b</p>",
    ],
    [
      "reads html up to an empty line",
      "<div>\n*a*\n\n*b*\n</div>",
      "<div>*a*<p><em>b</em></p></div>",
    ],
    [
      "reads tasks",
      "- [x] a\n- [ ] b",
      '<ul class="contains-task-list"><li class="task-list-item"><input type="checkbox" checked disabled> a</li><li class="task-list-item"><input type="checkbox" disabled> b</li></ul>',
    ],
    [
      "reads a table, with as many cells as titles",
      "| a | b |\n|:-:|---|\n| `x\\|y` |\n| 1 | 2 | 3 |",
      '<table><thead><tr><th align="center">a</th><th>b</th></tr></thead><tbody><tr><td align="center"><code>x|y</code></td><td></td></tr><tr><td align="center">1</td><td>2</td></tr></tbody></table>',
    ],
    ["needs a title for a table", "|\nb", "<p>|b</p>"],
  ],
});

describeAll({
  name: "markdown texts",
  cases: [
    [
      "reads emphasis",
      "*a* __b__ ***c*** ~~d~~",
      "<p><em>a</em> <strong>b</strong> <em><strong>c</strong></em> <del>d</del></p>",
    ],
    ["keeps the _ in a word", "snake_case_name", "<p>snake_case_name</p>"],
    ["keeps the others", "2 * 3 ** a*", "<p>2 * 3 ** a*</p>"],
    ["reads a code", "`` a`<b> ``", "<p><code>a`&lt;b&gt;</code></p>"],
    ["reads escapes", "\\*a\\* \\b", "<p>*a* \\b</p>"],
    [
      "reads character references",
      "&copy; &#35; &#x41; &nope;",
      "<p>© # A &amp;nope;</p>",
    ],
    ["breaks lines", "a  \nb\\\nc", "<p>a<br>b<br>c</p>"],
    [
      "reads links",
      '[*a*](/b?c=1&d "e") <https://f.g>',
      '<p><a href="/b?c=1&amp;d" title="e"><em>a</em></a> <a href="https://f.g">https://f.g</a></p>',
    ],
    ["encodes urls", "[a](</b c/é>)", '<p><a href="/b%20c/%C3%A9">a</a></p>'],
    [
      "reads defined links",
      "[a][B] [b][] [b] [c]\n\n[b]: /d 'e'",
      '<p><a href="/d" title="e">a</a> <a href="/d" title="e">b</a> <a href="/d" title="e">b</a> [c]</p>',
    ],
    [
      "has no link in a link",
      "[a [b](/c)](/d)",
      '<p>[a <a href="/c">b</a>](/d)</p>',
    ],
    [
      "reads images",
      '![a *b*](/c.png "d")',
      '<p><img src="/c.png" alt="a b" title="d"></p>',
    ],
    [
      "reads links without markup",
      "www.a.com, (https://b.c/d) e@f.gh",
      '<p><a href="http://www.a.com">www.a.com</a>, (<a href="https://b.c/d">https://b.c/d</a>) <a href="mailto:e@f.gh">e@f.gh</a></p>',
    ],
    [
      "reads links without markup after a bracket",
      "[ www.a.com. (https://b.c/d(e)) f@g.hi",
      '<p>[ <a href="http://www.a.com">www.a.com</a>. (<a href="https://b.c/d(e)">https://b.c/d(e)</a>) <a href="mailto:f@g.hi">f@g.hi</a></p>',
    ],
    [
      "reads an email link",
      "<a@b.cd>",
      '<p><a href="mailto:a@b.cd">a@b.cd</a></p>',
    ],
    [
      "nests the parentheses of a url",
      "[a](b(c)d) [e](f(g)",
      '<p><a href="b(c)d">a</a> [e](f(g)</p>',
    ],
    ["reads html", "a <b>c</b> <3", "<p>a <b>c</b> &lt;3</p>"],
  ],
});

describe("markdown", () => {
  it("numbers the footnotes in the order of their references", () => {
    assert.deepEqual(
      pipe(
        "[^b] [^a] [^b]\n\n[^a]: A\n[^b]: B\n[^c]: C",
        toPage,
        callProp("match", /href="[^"]*"|>\d</g)
      ),
      [
        'href="#user-content-fn-b"',
        ">1<",
        'href="#user-content-fn-a"',
        ">2<",
        'href="#user-content-fn-b"',
        ">1<",
        'href="#user-content-fnref-b"',
        'href="#user-content-fnref-b-2"',
        ">2<",
        'href="#user-content-fnref-a"',
      ]
    );
  });

  it("reads thousands of definitions", () => {
    assert.equal(pipe("[a]: /b\n", callProp("repeat", 5000), toPage), "");
  });

  it("reads only CommonMark without gfm", () => {
    assert.equal(
      pipe("~a~ www.a.com", parseMarkdown({ gfm: false }), toHtml()),
      "<p>~a~ www.a.com</p>"
    );
  });

  it("keeps the ! before a footnote", () => {
    assert.match(toPage("![^a]\n\n[^a]: b"), /^<p>!<sup>/);
  });

  it("transforms the html of the document", () => {
    assert.equal(
      pipe(
        "<br/>",
        parseMarkdown(),
        toHtml({ writeHtml: callProp("replace", "/", "") })
      ),
      "<br>"
    );
  });

  it("gives the tree", () => {
    assert.deepEqual(parseMarkdown()("1. [x] a\n\n![b](/c)"), {
      type: "root",
      children: [
        {
          type: "list",
          start: 1,
          isLoose: false,
          children: [
            {
              type: "listItem",
              isChecked: true,
              children: [
                { type: "paragraph", children: [{ type: "text", value: "a" }] },
              ],
            },
          ],
        },
        {
          type: "paragraph",
          children: [{ type: "image", url: "/c", alt: "b" }],
        },
      ],
    });
  });

  it("writes the id of a heading", () => {
    assert.equal(
      toHtml()({
        type: "root",
        children: [
          {
            type: "heading",
            depth: 2,
            id: 'a"b',
            children: [{ type: "text", value: "c" }],
          },
        ],
      }),
      '<h2 id="a&quot;b">c</h2>'
    );
  });

  it("finds the headings and their text", () => {
    assert.deepEqual(
      pipe(
        "# A *b* `c`\n\n> ## D",
        parseMarkdown(),
        findNodes("heading"),
        map(pipe(get("children"), toText))
      ),
      ["A b c", "D"]
    );
  });
});
