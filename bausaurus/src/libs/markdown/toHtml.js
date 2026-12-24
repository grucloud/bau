import {
  identity,
  all,
  and,
  assign,
  callProp,
  eq,
  filter,
  filterOut,
  first,
  get,
  isEmpty,
  last,
  map,
  not,
  objOf,
  or,
  pipe,
  prepend,
  set,
  some,
  switchCase,
  tap,
  unless,
} from "riocuru";

// The html of a Markdown tree

const escapeText = pipe(
  callProp("replaceAll", "&", "&amp;"),
  callProp("replaceAll", "<", "&lt;"),
  callProp("replaceAll", ">", "&gt;")
);

const escapeAttribute = pipe(
  String,
  callProp("replaceAll", "&", "&amp;"),
  callProp("replaceAll", '"', "&quot;")
);

const encodeUrl = callProp(
  "replace",
  /%(?![A-Za-z0-9]{2})|[^!#$%&-;=?-Z_a-z~]+/g,
  (chars) => encodeURIComponent(chars.toWellFormed())
);

// An attribute without value is not written
const toAttributes = pipe(
  (attributes) => Object.entries(attributes),
  filterOut(eq(last, undefined)),
  map(([name, value]) => ` ${name}="${escapeAttribute(value)}"`),
  callProp("join", "")
);

const toTag = ({ name, attributes = {}, content }) =>
  `<${name}${toAttributes(attributes)}>${content}</${name}>`;

// The content comes last
const wrap = (options) => (content) => toTag({ ...options, content });

const toLines = pipe((parts) => ["", ...parts, ""], callProp("join", "\n"));

// ---- the nodes. The context has the footnotes and how to write the html.

const writeChildren = ({ context, node }) =>
  node.children.map((node) => writeNode({ context, node }));

const writeContent = pipe(writeChildren, callProp("join", ""));

const writeTag = (name) => (params) =>
  toTag({ name, content: writeContent(params) });

const writeText = pipe(
  get("node.value"),
  callProp("replace", /[ \t]*\n[ \t]*/g, "\n"),
  escapeText
);

const writeCode = ({ node: { language, value } }) =>
  toTag({
    name: "pre",
    content: toTag({
      name: "code",
      attributes: {
        class: pipe(
          language,
          switchCase(isEmpty, undefined, () => `language-${language}`)
        ),
      },
      content: pipe(
        value,
        unless(isEmpty, (code) => `${escapeText(code)}\n`)
      ),
    }),
  });

const writeLink = ({ context, node }) =>
  toTag({
    name: "a",
    attributes: { href: encodeUrl(node.url), title: node.title },
    content: writeContent({ context, node }),
  });

const writeImage = ({ node: { url, alt, title } }) =>
  `<img${toAttributes({ src: encodeUrl(url), alt, title })}>`;

const writeHeading = ({ context, node }) =>
  toTag({
    name: `h${node.depth}`,
    attributes: { id: node.id },
    content: writeContent({ context, node }),
  });

const writeQuote = pipe(writeChildren, toLines, wrap({ name: "blockquote" }));

// ---- lists

const isTask = not(eq(get("isChecked"), undefined));

const writeCheckbox = pipe(
  switchCase(get("isChecked"), " checked", ""),
  (checked) => `<input type="checkbox"${checked} disabled>`
);

const isParagraph = eq(get("type"), "paragraph");

const wrapParagraph = pipe(objOf("content"), set("name", "p"), toTag);

// The first paragraph of a task has the checkbox
const writeParagraph = pipe(
  all({
    isLoose: get("isLoose"),
    content: switchCase(
      and(eq(get("index"), 0), pipe(get("item"), isTask)),
      ({ item, ...params }) => `${writeCheckbox(item)} ${writeContent(params)}`,
      writeContent
    ),
  }),
  switchCase(
    get("isLoose"),
    pipe(get("content"), wrapParagraph),
    get("content")
  )
);

const writeItemBlocks = ({ context, isLoose, item }) =>
  item.children.map((node, index) =>
    pipe(
      { context, isLoose, item, node, index },
      switchCase(pipe(get("node"), isParagraph), writeParagraph, writeNode)
    )
  );

// The paragraphs of a list which is not loose have no tag,
// and there is no new line around them
const newLineAround = (toNode) =>
  switchCase(
    or(
      pipe(get("item.children"), isEmpty),
      and(not(get("isLoose")), pipe(get("item.children"), toNode, isParagraph))
    ),
    "",
    "\n"
  );

const writeItem = pipe(
  all({
    start: newLineAround(first),
    content: pipe(writeItemBlocks, callProp("join", "\n")),
    end: newLineAround(last),
    class: pipe(get("item"), switchCase(isTask, "task-list-item", undefined)),
  }),
  ({ start, content, end, ...attributes }) => ({
    name: "li",
    attributes,
    content: `${start}${content}${end}`,
  }),
  toTag
);

const listAttributes = all({
  start: switchCase(eq(get("start"), 1), undefined, get("start")),
  class: switchCase(
    pipe(get("children"), some(isTask)),
    "contains-task-list",
    undefined
  ),
});

const listName = switchCase(eq(get("start"), undefined), "ul", "ol");

const writeList = ({ context, node }) =>
  toTag({
    name: listName(node),
    attributes: listAttributes(node),
    content: toLines(
      node.children.map((item) =>
        writeItem({ context, isLoose: node.isLoose, item })
      )
    ),
  });

// ---- tables

const writeCell = ({ context, name, align, node }) =>
  toTag({
    name,
    attributes: { align },
    content: writeContent({ context, node }),
  });

// A row has as many cells as there are columns
const toCells = ({ context, name, node, row }) =>
  node.align.map((align, index) => ({
    context,
    name,
    align,
    node: row.children.at(index) ?? { children: [] },
  }));

const writeRow = pipe(toCells, map(writeCell), toLines, wrap({ name: "tr" }));

const writeRows = ({ toRows, name }) =>
  pipe(
    ({ context, node }) =>
      toRows(node.children).map((row) => ({ context, name, node, row })),
    map(writeRow)
  );

const writeHead = pipe(
  writeRows({ toRows: callProp("slice", 0, 1), name: "th" }),
  toLines,
  wrap({ name: "thead" })
);

const writeBody = pipe(
  writeRows({ toRows: callProp("slice", 1), name: "td" }),
  unless(isEmpty, pipe(toLines, wrap({ name: "tbody" }), Array.of))
);

const writeTable = pipe(
  (params) => [writeHead(params), ...writeBody(params)],
  toLines,
  wrap({ name: "table" })
);

// ---- footnotes, in the order of their references

const toFootnoteId = pipe(callProp("toLowerCase"), encodeUrl);

// The first reference has no number
const toSuffix = switchCase(eq(1), "", prepend("-"));

const countReference = pipe(
  all({
    references: get("context.references"),
    label: get("node.label"),
    count: ({ context: { references }, node: { label } }) =>
      (references.get(label) ?? 0) + 1,
  }),
  tap(({ references, label, count }) => references.set(label, count))
);

const writeReference = pipe(
  countReference,
  all({
    id: pipe(get("label"), toFootnoteId),
    suffix: pipe(get("count"), toSuffix),
    number: ({ references, label }) =>
      [...references.keys()].indexOf(label) + 1,
  }),
  ({ id, suffix, number }) => ({
    name: "a",
    attributes: {
      href: `#user-content-fn-${id}`,
      id: `user-content-fnref-${id}${suffix}`,
      "data-footnote-ref": "",
      "aria-describedby": "footnote-label",
    },
    content: number,
  }),
  toTag,
  wrap({ name: "sup" })
);

const toArrow = switchCase(
  eq(1),
  "↩",
  pipe(wrap({ name: "sup" }), prepend("↩"))
);

const writeBackLink = ({ id, count }) =>
  toTag({
    name: "a",
    attributes: {
      href: `#user-content-fnref-${id}${toSuffix(count)}`,
      "data-footnote-backref": "",
      class: "data-footnote-backref",
      "aria-label": "Back to content",
    },
    content: toArrow(count),
  });

const writeBackLinks = pipe(
  ({ id, count }) =>
    Array.from({ length: count }, (...[, index]) =>
      writeBackLink({ id, count: index + 1 })
    ),
  callProp("join", " ")
);

const addToParagraph = ({ blocks, links }) =>
  pipe(
    blocks,
    last,
    callProp("replace", /<\/p>$/, () => ` ${links}</p>`),
    (block) => [...blocks.slice(0, -1), block]
  );

// The links back are at the end of the last paragraph
const addBackLinks = switchCase(
  eq(pipe(get("node.children"), last, get("type")), "paragraph"),
  addToParagraph,
  ({ blocks, links }) => [...blocks, links]
);

const writeFootnote = pipe(
  assign({ id: pipe(get("node.label"), toFootnoteId), blocks: writeChildren }),
  // A footnote may have references to itself
  assign({
    count: ({ context, node }) => context.references.get(node.label),
  }),
  assign({ links: writeBackLinks }),
  assign({ content: pipe(addBackLinks, toLines) }),
  ({ id, content }) => ({
    name: "li",
    attributes: { id: `user-content-fn-${id}` },
    content,
  }),
  toTag
);

// A footnote may have references to other ones, which are then added
const writeFootnotes = ({ context }) =>
  Array.from(context.references.keys(), (label) =>
    writeFootnote({ context, node: context.footnotes.get(label) })
  );

const FOOTER_TITLE = toTag({
  name: "h2",
  attributes: { class: "sr-only", id: "footnote-label" },
  content: "Footnotes",
});

const writeFooter = pipe(
  toLines,
  wrap({ name: "ol" }),
  (content) => `${FOOTER_TITLE}\n${content}\n`,
  wrap({
    name: "section",
    attributes: { "data-footnotes": "", class: "footnotes" },
  })
);

// ----

const isFootnote = eq(get("type"), "footnoteDefinition");

const writeBlocks = pipe(
  ({ context, node }) => ({
    context,
    node: { children: node.children.filter(not(isFootnote)) },
  }),
  writeChildren
);

const writeRoot = pipe(
  assign({ blocks: writeBlocks }),
  // After the blocks, which have the references
  assign({ footnotes: writeFootnotes }),
  switchCase(
    pipe(get("footnotes"), isEmpty),
    get("blocks"),
    ({ blocks, footnotes }) => [...blocks, writeFooter(footnotes)]
  ),
  callProp("join", "\n")
);

const writers = {
  root: writeRoot,
  text: writeText,
  break: () => "<br>\n",
  emphasis: writeTag("em"),
  strong: writeTag("strong"),
  delete: writeTag("del"),
  inlineCode: pipe(get("node.value"), escapeText, wrap({ name: "code" })),
  link: writeLink,
  image: writeImage,
  html: ({ context, node }) => context.writeHtml(node.value),
  footnoteReference: writeReference,
  heading: writeHeading,
  paragraph: writeTag("p"),
  thematicBreak: () => "<hr>",
  code: writeCode,
  blockquote: writeQuote,
  list: writeList,
  table: writeTable,
};

const writeNode = (params) => writers[params.node.type](params);

const toFootnotes = pipe(
  get("children"),
  filter(isFootnote),
  map((node) => [node.label, node]),
  (entries) => new Map(entries)
);

const createContext = ({ writeHtml, tree }) => ({
  writeHtml,
  footnotes: toFootnotes(tree),
  // The number of references to each footnote
  references: new Map(),
});

// toHtml()(tree) => the html.
// `writeHtml` transforms the html which is in the document.
export const toHtml =
  ({ writeHtml = identity } = {}) =>
  (tree) =>
    writeNode({ context: createContext({ writeHtml, tree }), node: tree });
