import { find, keys, pipe } from "riocuru";

// The html inside Markdown

const NAMES =
  "address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h1|h2|h3|h4|h5|h6|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul";

const ATTRIBUTE = `(?:\\s+[a-zA-Z_:][\\w.:-]*(?:\\s*=\\s*(?:[^\\s"'=<>\`]+|'[^']*'|"[^"]*"))?)`;
const OPEN_TAG = `<[a-zA-Z][a-zA-Z\\d-]*${ATTRIBUTE}*\\s*/?>`;
const CLOSE_TAG = `</[a-zA-Z][a-zA-Z\\d-]*\\s*>`;

// How a block of html starts
const STARTS = {
  raw: /^<(?:script|pre|style|textarea)(?=[ \t>]|$)/i,
  comment: /^<!--/,
  instruction: /^<\?/,
  declaration: /^<![a-zA-Z]/,
  cdata: /^<!\[CDATA\[/,
  block: new RegExp(`^</?(?:${NAMES})(?=[ \t]|/?>|$)`, "i"),
  tag: new RegExp(`^(?:${OPEN_TAG}|${CLOSE_TAG})[ \t]*$`),
};

// The end of the others is an empty line
export const HTML_ENDS = {
  raw: /<\/(?:script|pre|style|textarea)>/i,
  comment: /-->/,
  instruction: /\?>/,
  declaration: />/,
  cdata: /\]\]>/,
};

export const findHtmlKind = (text) =>
  pipe(
    STARTS,
    keys,
    find((kind) => STARTS[kind].test(text))
  );

// Html among a text
export const INLINE_HTML = new RegExp(
  `${OPEN_TAG}|${CLOSE_TAG}|<!--(?:-?>|[^]*?-->)|<\\?[^]*?\\?>|<![a-zA-Z][^>]*>|<!\\[CDATA\\[[^]*?\\]\\]>`,
  "y"
);
