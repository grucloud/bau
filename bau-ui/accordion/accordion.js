import { toPropsAndChildren } from "@grucloud/bau/bau.js";
import collapsible from "../collapsible";
import { Colors } from "../constants.js";

const colorsToCss = () =>
  Colors.map(
    (color) =>
      `
& li.plain.${color} h3::after {
  color: var(--color-${color});
}
& li.outline.${color} h3::after {
  color: var(--color-${color});
}
& h3.solid.${color}:hover {
  filter: brightness(var(--brightness-hover-always));
}
`
  ).join("\n");

export default function (context, options = {}) {
  const { bau, css } = context;
  const { div, ul, li, h3, button } = bau.tags;

  const className = css`
    & ul {
      display: inline-flex;
      flex-direction: column;
      justify-content: flex-start;
      padding: 0;
      list-style: none;
      & li {
        display: flex;
        flex-direction: column;
        padding: 0 0.5rem;
        margin: 0.2rem;
        overflow: hidden;
        border-radius: var(--global-radius);
        transition: all var(--transition-slow) ease-out;
        background-color: inherit;
        &:hover.solid {
          filter: brightness(var(--brightness-hover-always)) !important;
        }
        &:hover {
          filter: brightness(var(--brightness-hover));
        }
        & h3 {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin: 0;
          & button {
            width: 100%;
            border: none;
            background-color: inherit;
            text-align: left;
            font-size: large;
            cursor: pointer;
            color: inherit;
          }
        }
        & h3.active {
          font-weight: var(--font-weight-semibold);
        }
      }
    }
    ${colorsToCss()}
  `;

  return function Accordion(...args) {
    let [
      {
        size = options.size ?? "md",
        variant = options.variant ?? "plain",
        color = options.color ?? "neutral",
        data = [],
        ...props
      },
    ] = toPropsAndChildren(args);

    const Collapsible = collapsible(context, { size, variant, color });

    // One section open at a time
    const openStates = data.map(() => bau.state(false));
    const onToggle =
      (index) =>
      ({ open }) =>
        open &&
        openStates.forEach((state, i) => i != index && (state.val = false));

    const AccordionItem = (item, index) => {
      const { Header, Content, name } = item;
      const openState = openStates[index];

      // The collapsible gives the button aria-expanded and aria-controls
      const AccordionHeader = () =>
        h3(
          { class: () => [openState.val && "active"] },
          button({ type: "button" }, Header(item))
        );

      const AccordionContent = () =>
        div(
          { id: `bau-${name}`, "data-state": () => openState.val },
          Content(item)
        );

      return li(
        { class: [color, variant, size] },
        Collapsible({
          Header: AccordionHeader,
          Content: AccordionContent,
          openState,
          onToggle: onToggle(index),
        })
      );
    };

    return div(
      {
        class: ["accordion", className, options?.class, props.class],
      },
      ul(data.map(AccordionItem))
    );
  };
}
