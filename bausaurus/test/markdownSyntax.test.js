import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { pipe } from "riocuru";

import { parseMarkdown, toHtml } from "../src/libs/markdown/markdown.js";

// The details of the syntax. The html is the one of remark-parse 10.0.2 with
// remark-gfm 3.0.1, which the library replaces.

const toPage = pipe(parseMarkdown(), toHtml());

// A name, a Markdown and its html
const itGives = ([title, markdown, html]) =>
  it(title, () => {
    assert.equal(toPage(markdown), html);
  });

const describeAll = ({ name, cases }) =>
  describe(name, () => cases.forEach((params) => itGives(params)));

describeAll({
  name: "markdown headings",
  cases: [
    ["needs a space after the #", "#a\n\n#", "<p>#a</p>\n<h1></h1>"],
    [
      "reads at most 6 #",
      "###### a\n####### b",
      "<h6>a</h6>\n<p>####### b</p>",
    ],
    ["keeps an escaped # at the end", "# a \\#", "<h1>a #</h1>"],
    ["underlines several lines", "a\nb\n===", "<h1>a\nb</h1>"],
    [
      "reads only a line under a quote",
      "> a\n---",
      "<blockquote>\n<p>a</p>\n</blockquote>\n<hr>",
    ],
    [
      "reads emphasis in a heading",
      "## *a* `b`",
      "<h2><em>a</em> <code>b</code></h2>",
    ],
  ],
});

describeAll({
  name: "markdown codes",
  cases: [
    [
      "ends with as many ` at least",
      "````\n```\na\n`````\nb",
      "<pre><code>```\na\n</code></pre>\n<p>b</p>",
    ],
    [
      "does not end with another fence",
      "```\n~~~\n```",
      "<pre><code>~~~\n</code></pre>",
    ],
    [
      "drops the indentation of the fence",
      "  ```\n  a\n    b\n ```",
      "<pre><code>a\n  b\n</code></pre>",
    ],
    [
      "is in a list",
      "- a\n\n  ```js\n  b\n  ```",
      '<ul>\n<li>\n<p>a</p>\n<pre><code class="language-js">b\n</code></pre>\n</li>\n</ul>',
    ],
    [
      "ends with the quote",
      "> ```\n> a\nb",
      "<blockquote>\n<pre><code>a\n</code></pre>\n</blockquote>\n<p>b</p>",
    ],
    [
      "keeps the empty lines inside an indented code",
      "    a\n\n\n    b\n\nc",
      "<pre><code>a\n\n\nb\n</code></pre>\n<p>c</p>",
    ],
    ["is not in a paragraph", "a\n    b", "<p>a\nb</p>"],
    [
      "reads a tab as columns",
      "- a\n\n\t\tb",
      "<ul>\n<li>\n<p>a</p>\n<pre><code>  b\n</code></pre>\n</li>\n</ul>",
    ],
    ["reads an empty code", "```\n```", "<pre><code></code></pre>"],
  ],
});

describeAll({
  name: "markdown quotes",
  cases: [
    [
      "nests quotes",
      "> a\n>> b\n>\n> c",
      "<blockquote>\n<p>a</p>\n<blockquote>\n<p>b</p>\n</blockquote>\n<p>c</p>\n</blockquote>",
    ],
    [
      "has other blocks",
      "> # a\n> - b\n> - c",
      "<blockquote>\n<h1>a</h1>\n<ul>\n<li>b</li>\n<li>c</li>\n</ul>\n</blockquote>",
    ],
    [
      "ends with an empty line",
      "> a\n\n> b",
      "<blockquote>\n<p>a</p>\n</blockquote>\n<blockquote>\n<p>b</p>\n</blockquote>",
    ],
    [
      "is not continued by a list",
      "> a\n- b",
      "<blockquote>\n<p>a</p>\n</blockquote>\n<ul>\n<li>b</li>\n</ul>",
    ],
  ],
});

describeAll({
  name: "markdown lists",
  cases: [
    [
      "reads the three markers",
      "* a\n\n<!-- -->\n\n+ b",
      "<ul>\n<li>a</li>\n</ul>\n<!-- -->\n<ul>\n<li>b</li>\n</ul>",
    ],
    [
      "reads ) after a number",
      "1) a\n2) b",
      "<ol>\n<li>a</li>\n<li>b</li>\n</ol>",
    ],
    [
      "starts another list with another delimiter",
      "1. a\n2) b",
      '<ol>\n<li>a</li>\n</ol>\n<ol start="2">\n<li>b</li>\n</ol>',
    ],
    ["starts from 0", "0. a", '<ol start="0">\n<li>a</li>\n</ol>'],
    ["reads at most 9 digits", "1234567890. a", "<p>1234567890. a</p>"],
    [
      "has several blocks in an item",
      "1. a\n\n   b\n\n   > c",
      "<ol>\n<li>\n<p>a</p>\n<p>b</p>\n<blockquote>\n<p>c</p>\n</blockquote>\n</li>\n</ol>",
    ],
    [
      "has an empty item",
      "- a\n-\n- c",
      "<ul>\n<li>a</li>\n<li></li>\n<li>c</li>\n</ul>",
    ],
    ["does not start with an empty item in a paragraph", "a\n*", "<p>a\n*</p>"],
    [
      "drops an empty line at the start",
      "-\n\n  a",
      "<ul>\n<li></li>\n</ul>\n<p>a</p>",
    ],
    [
      "continues a paragraph with a lazy line",
      "- a\nb",
      "<ul>\n<li>a\nb</li>\n</ul>",
    ],
    [
      "ends with a line of the first column",
      "- a\n\nb",
      "<ul>\n<li>a</li>\n</ul>\n<p>b</p>",
    ],
    [
      "is loose with an empty line between two blocks",
      "- a\n\n  b\n- c",
      "<ul>\n<li>\n<p>a</p>\n<p>b</p>\n</li>\n<li>\n<p>c</p>\n</li>\n</ul>",
    ],
    [
      "is not loose with an empty line in a nested list",
      "- a\n  - b\n\n    c\n- d",
      "<ul>\n<li>a\n<ul>\n<li>\n<p>b</p>\n<p>c</p>\n</li>\n</ul>\n</li>\n<li>d</li>\n</ul>",
    ],
    [
      "reads a line rather than an item",
      "- a\n* * *\n- b",
      "<ul>\n<li>a</li>\n</ul>\n<hr>\n<ul>\n<li>b</li>\n</ul>",
    ],
    [
      "has a code after 5 spaces",
      "-     a",
      "<ul>\n<li>\n<pre><code>a\n</code></pre>\n</li>\n</ul>",
    ],
    [
      "starts with a list",
      "- - a\n  - b",
      "<ul>\n<li>\n<ul>\n<li>a</li>\n<li>b</li>\n</ul>\n</li>\n</ul>",
    ],
  ],
});

describeAll({
  name: "markdown html",
  cases: [
    [
      "reads a comment over empty lines",
      "<!-- a\n\n*b* -->\n*c*",
      "<!-- a\n\n*b* -->\n<p><em>c</em></p>",
    ],
    [
      "reads a script over empty lines",
      "<script>\na\n\n*b*\n</script>\n*c*",
      "<script>\na\n\n*b*\n</script>\n<p><em>c</em></p>",
    ],
    ["interrupts a paragraph", "a\n<div>b</div>", "<p>a</p>\n<div>b</div>"],
    [
      "does not interrupt a paragraph with another tag",
      "a\n<b>\nc",
      "<p>a\n<b>\nc</p>",
    ],
    ["reads another tag alone in its line", "<b>\n*a*\n</b>", "<b>\n*a*\n</b>"],
    [
      "reads *a* after a tag in its line",
      "<b>*a*</b>",
      "<p><b><em>a</em></b></p>",
    ],
    [
      "reads a declaration",
      "<!DOCTYPE html>\n*a*",
      "<!DOCTYPE html>\n<p><em>a</em></p>",
    ],
    [
      "reads html in a text",
      "a <!-- *b* --> <c d='e' f> </c>",
      "<p>a <!-- *b* --> <c d='e' f> </c></p>",
    ],
    [
      "is not html",
      "a <b c=> < d> <1>",
      "<p>a &lt;b c=&gt; &lt; d&gt; &lt;1&gt;</p>",
    ],
  ],
});

describeAll({
  name: "markdown definitions",
  cases: [
    [
      "reads the url and the title over lines",
      "[a]:\n/b\n'c\nd'\n\n[a]",
      '<p><a href="/b" title="c\nd">a</a></p>',
    ],
    [
      "keeps the first one",
      "[a]: /b\n[a]: /c\n\n[a]",
      '<p><a href="/b">a</a></p>',
    ],
    [
      "ignores the case and the spaces",
      "[A  b]: /c\n\n[a\nB]",
      '<p><a href="/c">a\nB</a></p>',
    ],
    [
      "is not in a paragraph",
      "a\n[b]: /c\n\n[b]",
      "<p>a\n[b]: /c</p>\n<p>[b]</p>",
    ],
    ["is before a paragraph", "[a]: /b\nc [a]", '<p>c <a href="/b">a</a></p>'],
    [
      "is before the line of a heading",
      "[a]: /b\n===\n[a]",
      '<p>===\n<a href="/b">a</a></p>',
    ],
    [
      "is in a quote",
      "[a]\n\n> [a]: /b",
      '<p><a href="/b">a</a></p>\n<blockquote>\n</blockquote>',
    ],
    [
      "is not one with something after the title",
      "[a]: /b 'c' d\n\n[a]",
      "<p>[a]: /b 'c' d</p>\n<p>[a]</p>",
    ],
    ["reads an empty url", "[a]: <>\n\n[a]", '<p><a href="">a</a></p>'],
  ],
});

describeAll({
  name: "markdown tables",
  cases: [
    [
      "reads the alignments",
      "|a|b|c|\n|:-|:-:|-:|",
      '<table>\n<thead>\n<tr>\n<th align="left">a</th>\n<th align="center">b</th>\n<th align="right">c</th>\n</tr>\n</thead>\n</table>',
    ],
    [
      "needs no | around",
      "a | b\n:- | -\nc | d",
      '<table>\n<thead>\n<tr>\n<th align="left">a</th>\n<th>b</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td align="left">c</td>\n<td>d</td>\n</tr>\n</tbody>\n</table>',
    ],
    [
      "has the last line of a paragraph as titles",
      "a\nb | c\n:- | -",
      '<p>a</p>\n<table>\n<thead>\n<tr>\n<th align="left">b</th>\n<th>c</th>\n</tr>\n</thead>\n</table>',
    ],
    [
      "is not one with another number of columns",
      "|a|b|\n|-|",
      "<p>|a|b|\n|-|</p>",
    ],
    [
      "ends with an empty line",
      "|a|\n|-|\n|b|\n\nc",
      "<table>\n<thead>\n<tr>\n<th>a</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>b</td>\n</tr>\n</tbody>\n</table>\n<p>c</p>",
    ],
    [
      "ends with another block",
      "|a|\n|-|\n|b|\n> c",
      "<table>\n<thead>\n<tr>\n<th>a</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>b</td>\n</tr>\n</tbody>\n</table>\n<blockquote>\n<p>c</p>\n</blockquote>",
    ],
    [
      "reads the text of the cells",
      "|a|\n|-|\n|*b* \\| [c](/d)|",
      '<table>\n<thead>\n<tr>\n<th>a</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td><em>b</em> | <a href="/d">c</a></td>\n</tr>\n</tbody>\n</table>',
    ],
    [
      "is in a list",
      "- |a|\n  |-|\n  |b|",
      "<ul>\n<li>\n<table>\n<thead>\n<tr>\n<th>a</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>b</td>\n</tr>\n</tbody>\n</table>\n</li>\n</ul>",
    ],
  ],
});

describeAll({
  name: "markdown emphasis",
  cases: [
    ["nests", "**a *b* c**", "<p><strong>a <em>b</em> c</strong></p>"],
    ["shares a run", "***a** b*", "<p><em><strong>a</strong> b</em></p>"],
    ["is over lines", "*a\nb*", "<p><em>a\nb</em></p>"],
    ["needs no space inside", "** a ** * b *", "<p>** a ** * b *</p>"],
    [
      "reads a _ next to punctuation",
      "(_a_), _b_c",
      "<p>(<em>a</em>), _b_c</p>",
    ],
    ["reads a * in a word", "a*b*c", "<p>a<em>b</em>c</p>"],
    ["follows the rule of 3", "*a**b*", "<p><em>a**b</em></p>"],
    ["ends with the nearest", "*a _b* c_", "<p><em>a _b</em> c_</p>"],
    ["does not cross a link", "*a [b*](/c)", '<p>*a <a href="/c">b*</a></p>'],
    [
      "reads one or two ~",
      "~a~ ~~b~~ ~~~c~~~ ~d~~",
      "<p><del>a</del> <del>b</del> ~~~c~~~ ~d~~</p>",
    ],
    ["is not in a code", "*a `b*`", "<p>*a <code>b*</code></p>"],
  ],
});

describeAll({
  name: "markdown inline codes",
  cases: [
    ["is not closed", "`a ``b", "<p>`a ``b</p>"],
    ["joins lines", "`a\nb`", "<p><code>a b</code></p>"],
    [
      "keeps the only spaces",
      "` ` `  `",
      "<p><code> </code> <code>  </code></p>",
    ],
    ["has no escape", "`a\\`b", "<p><code>a\\</code>b</p>"],
    ["wins over a link", "[a`](/b)`", "<p>[a<code>](/b)</code></p>"],
  ],
});

describeAll({
  name: "markdown links",
  cases: [
    [
      "reads the quotes of a title",
      '[a](/b \'c\') [d](/e (f)) [g](/h "i\\"j")',
      '<p><a href="/b" title="c">a</a> <a href="/e" title="f">d</a> <a href="/h" title="i&quot;j">g</a></p>',
    ],
    [
      "reads an empty url",
      "[a]() [b](<>)",
      '<p><a href="">a</a> <a href="">b</a></p>',
    ],
    [
      "reads spaces around",
      "[a](  /b\n'c'  )",
      '<p><a href="/b" title="c">a</a></p>',
    ],
    ["is not one with a space in the url", "[a](/b c)", "<p>[a](/b c)</p>"],
    ["is not one with a space before the (", "[a] (/b)", "<p>[a] (/b)</p>"],
    [
      "reads references in a url",
      '[a](/&ouml;?b&amp;c "&copy;")',
      '<p><a href="/%C3%B6?b&amp;c" title="©">a</a></p>',
    ],
    [
      "keeps an unknown reference in a url",
      "[a](/b?c&d;e)",
      '<p><a href="/b?c&amp;d;e">a</a></p>',
    ],
    [
      "reads brackets in the text",
      "[a [b] \\] c](/d)",
      '<p><a href="/d">a [b] ] c</a></p>',
    ],
    [
      "reads an image in a link",
      "[![a](/b)](/c)",
      '<p><a href="/c"><img src="/b" alt="a"></a></p>',
    ],
    [
      "reads a defined image",
      "![a][b]\n\n[b]: /c",
      '<p><img src="/c" alt="a"></p>',
    ],
    [
      "reads a link in the text of an image",
      "![a [b](/c)](/d)",
      '<p><img src="/d" alt="a b"></p>',
    ],
    ["keeps an unknown label", "[a][b] [a][]", "<p>[a][b] [a][]</p>"],
    [
      "keeps the escaped brackets",
      "\\[a](/b) !\\[c](/d)",
      "<p>[a](/b) ![c](/d)</p>",
    ],
    [
      "does not read a wrong url in < >",
      "<a b> <a@b> <http://a b>",
      '<p><a b> <a href="mailto:a@b">a@b</a> &lt;<a href="http://a">http://a</a> b&gt;</p>',
    ],
  ],
});

describeAll({
  name: "markdown links without markup",
  cases: [
    [
      "drops the punctuation at the end",
      "https://a.b/c?d=e. https://a.b/c, www.a.b!",
      '<p><a href="https://a.b/c?d=e">https://a.b/c?d=e</a>. <a href="https://a.b/c">https://a.b/c</a>, <a href="http://www.a.b">www.a.b</a>!</p>',
    ],
    [
      "keeps the ) of a pair",
      "(www.a.b/c_(d)) www.a.b/c)",
      '<p>(<a href="http://www.a.b/c_(d)">www.a.b/c_(d)</a>) <a href="http://www.a.b/c">www.a.b/c</a>)</p>',
    ],
    [
      "drops a reference at the end",
      "www.a.b?c=d&amp;",
      '<p><a href="http://www.a.b?c=d">www.a.b?c=d</a>&amp;</p>',
    ],
    [
      "needs a domain",
      "http:// https://a_b.c_d a@b",
      "<p>http:// https://a_b.c_d a@b</p>",
    ],
    ["is not in a word", "awww.a.b", "<p>awww.a.b</p>"],
    ["is not in a link", "[www.a.b](/c)", '<p><a href="/c">www.a.b</a></p>'],
    ["is not in a code", "`www.a.b`", "<p><code>www.a.b</code></p>"],
    [
      "ends with <",
      "www.a.b<c",
      '<p><a href="http://www.a.b">www.a.b</a>&lt;c</p>',
    ],
    [
      "reads the signs of an email",
      "a.b-c_d+e@f.gh a@b.c- a@b.c_",
      '<p><a href="mailto:a.b-c_d+e@f.gh">a.b-c_d+e@f.gh</a> a@b.c- a@b.c_</p>',
    ],
  ],
});

describeAll({
  name: "markdown footnotes",
  cases: [
    ["is not one without definition", "[^a]", "<p>[^a]</p>"],
    ["is not in the html without reference", "a\n\n[^b]: c", "<p>a</p>"],
    [
      "has several blocks",
      "[^a]\n\n[^a]: b\n\n    c",
      '<p><sup><a href="#user-content-fn-a" id="user-content-fnref-a" data-footnote-ref="" aria-describedby="footnote-label">1</a></sup></p>\n<section data-footnotes="" class="footnotes"><h2 class="sr-only" id="footnote-label">Footnotes</h2>\n<ol>\n<li id="user-content-fn-a">\n<p>b</p>\n<p>c <a href="#user-content-fnref-a" data-footnote-backref="" class="data-footnote-backref" aria-label="Back to content">↩</a></p>\n</li>\n</ol>\n</section>',
    ],
    [
      "ends with another block than a paragraph",
      "[^a]\n\n[^a]: > b",
      '<p><sup><a href="#user-content-fn-a" id="user-content-fnref-a" data-footnote-ref="" aria-describedby="footnote-label">1</a></sup></p>\n<section data-footnotes="" class="footnotes"><h2 class="sr-only" id="footnote-label">Footnotes</h2>\n<ol>\n<li id="user-content-fn-a">\n<blockquote>\n<p>b</p>\n</blockquote>\n<a href="#user-content-fnref-a" data-footnote-backref="" class="data-footnote-backref" aria-label="Back to content">↩</a>\n</li>\n</ol>\n</section>',
    ],
    [
      "has a reference to another one",
      "[^a]\n\n[^a]: b[^c]\n[^c]: d",
      '<p><sup><a href="#user-content-fn-a" id="user-content-fnref-a" data-footnote-ref="" aria-describedby="footnote-label">1</a></sup></p>\n<section data-footnotes="" class="footnotes"><h2 class="sr-only" id="footnote-label">Footnotes</h2>\n<ol>\n<li id="user-content-fn-a">\n<p>b<sup><a href="#user-content-fn-c" id="user-content-fnref-c" data-footnote-ref="" aria-describedby="footnote-label">2</a></sup> <a href="#user-content-fnref-a" data-footnote-backref="" class="data-footnote-backref" aria-label="Back to content">↩</a></p>\n</li>\n<li id="user-content-fn-c">\n<p>d <a href="#user-content-fnref-c" data-footnote-backref="" class="data-footnote-backref" aria-label="Back to content">↩</a></p>\n</li>\n</ol>\n</section>',
    ],
    [
      "is defined in a quote",
      "[^a]\n\n> [^a]: b",
      '<p><sup><a href="#user-content-fn-a" id="user-content-fnref-a" data-footnote-ref="" aria-describedby="footnote-label">1</a></sup></p>\n<blockquote>\n</blockquote>\n<section data-footnotes="" class="footnotes"><h2 class="sr-only" id="footnote-label">Footnotes</h2>\n<ol>\n<li id="user-content-fn-a">\n<p>b <a href="#user-content-fnref-a" data-footnote-backref="" class="data-footnote-backref" aria-label="Back to content">↩</a></p>\n</li>\n</ol>\n</section>',
    ],
    [
      "ignores the case",
      "[^A]\n\n[^a]: b",
      '<p><sup><a href="#user-content-fn-a" id="user-content-fnref-a" data-footnote-ref="" aria-describedby="footnote-label">1</a></sup></p>\n<section data-footnotes="" class="footnotes"><h2 class="sr-only" id="footnote-label">Footnotes</h2>\n<ol>\n<li id="user-content-fn-a">\n<p>b <a href="#user-content-fnref-a" data-footnote-backref="" class="data-footnote-backref" aria-label="Back to content">↩</a></p>\n</li>\n</ol>\n</section>',
    ],
  ],
});

describeAll({
  name: "markdown characters",
  cases: [
    ["escapes the html", 'a < b & c > "d"', '<p>a &lt; b &amp; c &gt; "d"</p>'],
    [
      "reads references which are not characters",
      "&#0; &#xD800; &#x110000; &#1234567890;",
      "<p>� � � &amp;#1234567890;</p>",
    ],
    [
      "keeps the unknown references",
      "&a; &copy &#; &#x;",
      "<p>&amp;a; &amp;copy &amp;#; &amp;#x;</p>",
    ],
    ["reads an escaped reference", "\\&copy;", "<p>&amp;copy;</p>"],
    ["keeps a \\ before a letter", "\\a \\\\ \\", "<p>\\a \\ \\</p>"],
    ["breaks no line at the end", "a  \n\nb\\", "<p>a</p>\n<p>b\\</p>"],
    [
      "reads the lines of Windows",
      "a\r\nb\r\n\r\nc\rd",
      "<p>a\nb</p>\n<p>c\nd</p>",
    ],
    ["replaces the character 0", "a\0b", "<p>a�b</p>"],
    ["drops the mark of the encoding", "\uFEFF# a", "<h1>a</h1>"],
    ["reads an emoji", "# 🦄 é", "<h1>🦄 é</h1>"],
  ],
});
