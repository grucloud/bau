# markdown

Reads Markdown and writes its html, with [riocuru](https://www.npmjs.com/package/riocuru).

```js
import { findNodes, parseMarkdown, toHtml, toText } from "./markdown.js";

const tree = parseMarkdown()("# Hello *world*");

toHtml()(tree); // "<h1>Hello <em>world</em></h1>"

pipe(tree, findNodes("heading"), map(pipe(get("children"), toText))); // ["Hello world"]
```

- `parseMarkdown({ gfm })(text)` gives the tree. It reads [CommonMark](https://spec.commonmark.org/0.30/) and, unless `gfm` is `false`, the tables, `~deleted~` texts, task lists, footnotes and links without markup of [GitHub](https://github.github.com/gfm/).
- `toHtml({ writeHtml })(tree)` gives the html. The html written in the document stays as it is: `writeHtml(html)` can transform each piece of it.
- `findNodes(type)(tree)` gives all the nodes of a type.
- `toText(nodes)` gives the text of nodes, without their markup.

The html in a document is not made safe. Only use it with documents that you trust.

## The tree

A node is `{ type, children }`, with these fields:

| Type                                                                                                                 | Fields                                            |
| -------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| `heading`                                                                                                            | `depth`, and `id`: set it to have it in the html  |
| `list`                                                                                                               | `start` for an ordered one, `isLoose`             |
| `listItem`                                                                                                           | `isChecked` for a task                            |
| `code`                                                                                                               | `value`, `language`                               |
| `table`                                                                                                              | `align`: `left`, `center`, `right` or `undefined` |
| `text`, `inlineCode`, `html`                                                                                         | `value`                                           |
| `link`                                                                                                               | `url`, `title`                                    |
| `image`                                                                                                              | `url`, `title`, `alt`                             |
| `footnoteDefinition`, `footnoteReference`                                                                            | `label`                                           |
| `root`, `paragraph`, `blockquote`, `tableRow`, `tableCell`, `emphasis`, `strong`, `delete`, `break`, `thematicBreak` |                                                   |

## How it works

1. `block.js` reads the document line after line. `containers.js` has the blocks around other ones (quotes, lists, footnotes) and `leaves.js` the ones with a text.
2. `markdown.js` makes the tree from the blocks, and `inline.js` reads their texts: a list of readers, tried in order at each position. `cursor.js` has what makes a reader.
3. `toHtml.js` has a writer for each type of node.

`entities.js` has the names of the characters, such as `&copy;`, from the HTML standard.
