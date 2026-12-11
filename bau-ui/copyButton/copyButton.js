import button from "../button";

// The icons, drawn with the color of the text
const ICONS = {
  idle: [
    ["rect", { x: 9, y: 9, width: 12, height: 12, rx: 2 }],
    ["path", { d: "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" }],
  ],
  copied: [["path", { d: "M20 6 9 17l-5-5" }]],
  failed: [["path", { d: "M18 6 6 18M6 6l12 12" }]],
};

export default function (context, options = {}) {
  const { bau, css, window } = context;
  const { span } = bau.tags;
  const svgTags = bau.tagsNS("http://www.w3.org/2000/svg");
  const { Button } = button(context);

  const className = css`
    /* An icon: square, whatever the size */
    &:is(.sm, .md, .lg) {
      padding: 0.25rem;
    }
    & svg {
      width: 1em;
      height: 1em;
      fill: none;
      stroke: currentColor;
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
    &[data-status="copied"] svg {
      color: var(--color-success);
    }
    &[data-status="failed"] svg {
      color: var(--color-danger);
    }
    /* Read by the screen readers only */
    & .status {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }
  `;

  const Icon = (status) =>
    svgTags.svg(
      { viewBox: "0 0 24 24", "aria-hidden": "true" },
      ICONS[status].map(([tag, attributes]) => svgTags[tag](attributes))
    );

  function CopyButton({
    size = options.size ?? "md",
    variant = options.variant ?? "plain",
    color = options.color ?? "neutral",
    // The text to copy, or a function returning it, read at the click
    text,
    // The name of the button
    label = "Copy",
    // How long the button shows the result, in milliseconds
    timeout = 2000,
    ...props
  }) {
    // idle, copied or failed
    const status = bau.state("idle");
    let timer;

    const copy = async () => {
      try {
        await window.navigator.clipboard.writeText(
          typeof text == "function" ? text() : text
        );
        status.val = "copied";
      } catch {
        status.val = "failed";
      }
      window.clearTimeout(timer);
      timer = window.setTimeout(() => (status.val = "idle"), timeout);
    };

    return Button(
      {
        type: "button",
        title: label,
        "aria-label": label,
        ...props,
        class: ["copyButton", className, options.class, props.class],
        "data-status": () => status.val,
        size,
        variant,
        color,
        onclick: copy,
      },
      () => Icon(status.val),
      // Announced when it changes
      span(
        { class: "status", role: "status" },
        () =>
          ({ idle: "", copied: "Copied", failed: "Copy failed" }[status.val])
      )
    );
  }

  return { CopyButton };
}
