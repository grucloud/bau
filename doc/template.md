# Templates

Import the optional template module and pass it to `Bau({ templateFactory })`.
`bau.template(build)` builds a fixed element tree once and returns a
function that deep-clones it for each item. Use `text` for a string, number, or
state holding one of those values. Direct `null`, `undefined`, and `false` text values
render as empty text. Use `prop` for item-specific attributes,
reactive props, and event handlers. Both selectors receive the item and an
optional index. The static tree should contain only markup that survives
`cloneNode(true)`. Pass handlers and reactive values through slots and use
ordinary components for lifecycle callbacks or structure that varies by item.

```js
import Bau from "@grucloud/bau";
import templateFactory from "@grucloud/bau/template";

const { tags, template } = Bau({ templateFactory });
const { li } = tags;
const Item = template(({ text, prop }) =>
  li({ class: prop(({ active }) => active) }, text(({ label }) => label))
);
```
