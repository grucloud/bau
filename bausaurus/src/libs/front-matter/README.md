# front-matter

Reads the data at the start of a Markdown file, written with [riocuru](https://www.npmjs.com/package/riocuru).

```js
import { frontMatter } from "./frontMatter.js";

frontMatter("---\ntitle: Hello\n---\n# World");
// { data: { title: "Hello" }, content: "# World" }

frontMatter("# World"); // { data: {}, content: "# World" }
```

The data are in YAML, read by [@grucloud/yaml](https://www.npmjs.com/package/@grucloud/yaml), or in JSON after `---json`.

It replaces `gray-matter`. Another language after the `---` is an error: in particular `---js`, which `gray-matter` runs as code.
