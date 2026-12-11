import virtualList from "../virtualList";
import copyButton from "../copyButton";

// The height of a line in px, without wrap: all the same, the fastest
const LINE_HEIGHT = 20;
const TAB_SIZE = 4;

// The lines of a text, without the empty one after a final newline, and the
// width of the longest in characters
const toLines = (text) => {
  const lines = text === "" ? [] : text.split(/\r\n|\n|\r/);
  lines.at(-1) === "" && lines.pop();
  let columns = 0;
  for (const line of lines) {
    let width = line.length;
    if (width <= columns) continue;
    for (let i = line.indexOf("\t"); i >= 0; i = line.indexOf("\t", i + 1))
      width += TAB_SIZE - 1;
    columns = width;
  }
  return { lines, columns };
};

export default function (context, options = {}) {
  const { bau, css } = context;
  const { div, header, span } = bau.tags;
  const { VirtualList, scrollToIndex } = virtualList(context);
  const { CopyButton } = copyButton(context, { size: "sm" });

  const className = css`
    display: flex;
    flex-direction: column;
    min-height: 0;
    height: 20rem;
    border-radius: var(--global-radius);
    &.outline {
      border: 1px solid var(--color-border-subtle);
    }
    /* A dark background: the light text, not the gray */
    &.solid :is(.count, .number) {
      color: inherit;
    }
    & > header {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.25rem 0.5rem;
      border-bottom: 1px solid var(--color-border-subtle);
      font-size: 0.85rem;
      & .count {
        margin-left: auto;
        color: var(--color-content-secondary);
        font-variant-numeric: tabular-nums;
      }
    }
    & > .virtualList {
      height: auto;
      flex-grow: 1;
      min-height: 0;
      overflow-x: auto;
      border-radius: 0;
      font-family: var(--font-family-monospace, monospace);
      font-size: 0.8rem;
      tab-size: ${TAB_SIZE};
      &:focus-visible {
        outline: 2px solid var(--color-primary);
        outline-offset: -2px;
      }
    }
    /* As wide as the longest line: scrolled sideways */
    & > .virtualList > ul {
      overflow: visible clip;
      width: max(100%, calc((var(--digits) + var(--columns)) * 1ch + 2.5rem));
    }
    & > .virtualList > ul > li {
      align-items: flex-start;
      line-height: ${LINE_HEIGHT}px;
      &:hover {
        background-color: var(--color-emphasis-100);
      }
      &:has(.revealed) {
        background-color: var(--color-emphasis-200);
      }
    }
    & .line {
      display: flex;
      width: 100%;
      white-space: pre;
    }
    /* Not read, not copied with the text */
    & .number {
      flex-shrink: 0;
      box-sizing: content-box;
      width: calc(var(--digits) * 1ch);
      padding: 0 1rem 0 0.5rem;
      text-align: right;
      color: var(--color-content-secondary);
      user-select: none;
    }
    &.wrap .line {
      white-space: pre-wrap;
      overflow-wrap: anywhere;
    }
    &.wrap > .virtualList > ul {
      width: 100%;
    }
  `;

  // The control, returned with the component: one viewer per factory, the
  // last one created. The line revealed, from 1, highlighted.
  const revealed = bau.state(null);

  // Scrolls to a line, from 1, in the middle of the view, and highlights it
  const revealLine = ({ line, smooth = false }) => {
    revealed.val = line;
    return scrollToIndex({ index: line - 1, align: 0.5, smooth });
  };

  function TextViewer({
    size = options.size ?? "md",
    variant = options.variant ?? "outline",
    color = options.color ?? "neutral",
    // The text shown
    text,
    // The title of the header, a file name for instance
    title,
    // Long lines wrapped, rather than scrolled sideways
    wrap = false,
    ...props
  }) {
    const { lines, columns } = toLines(text);
    const items = bau.state(lines);
    revealed.val = null;
    const count = lines.length;

    const Line = (line, index) =>
      div(
        {
          class: () => ["line", revealed.val === index + 1 && "revealed"],
        },
        span({ class: "number", "aria-hidden": "true" }, index + 1),
        span(line)
      );

    return div(
      {
        ...props,
        class: [
          "textViewer",
          className,
          color,
          variant,
          size,
          wrap && "wrap",
          options.class,
          props.class,
        ],
        style: [
          `--digits: ${String(count).length}; --columns: ${columns}`,
          props.style,
        ]
          .filter(Boolean)
          .join("; "),
      },
      header(
        title && span(title),
        span(
          { class: "count" },
          `${count.toLocaleString()} ${count == 1 ? "line" : "lines"}`
        ),
        // The whole text: only the lines in view are in the page
        CopyButton({ text, label: "Copy all" })
      ),
      VirtualList({
        items,
        Item: Line,
        role: "region",
        "aria-label": title ?? "Text",
        ...(wrap
          ? { estimatedItemHeight: LINE_HEIGHT }
          : { itemHeight: LINE_HEIGHT }),
      })
    );
  }

  return { TextViewer, revealLine };
}
