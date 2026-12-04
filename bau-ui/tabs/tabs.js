import { toPropsAndChildren } from "@grucloud/bau/bau.js";

import { Colors } from "../constants.js";
import { onUrlChange } from "../utils/urlChange.js";

const colorsToCss = () =>
  Colors.map(
    (color) =>
      `
&.tabs.solid.${color} {
}
`
  ).join("\n");

let tabsCount = 0;

export default function (context, options) {
  const { bau, css, window } = context;
  const { tabDefs } = options;
  const { div, ul, li, a } = bau.tags;

  const className = css`
    display: flex;
    flex-direction: column;
    & > ul {
      display: flex;
      align-items: flex-end;
      justify-content: flex-start;
      align-items: flex-start;
      padding: 0;
      margin: 0;
      border-bottom: 1px solid var(--color-emphasis-100);
      list-style: none;
      & li:not(:last-child) {
        border-right: 1px solid var(--color-emphasis-100);
      }
      & li {
        display: flex;
        flex-direction: column;

        & > a {
          padding: 0.6rem 1rem 0.6rem 1rem;
          color: inherit;
          text-decoration: none;
          /* Inside the li, which hides its overflow */
          &:focus-visible {
            outline: 2px solid var(--color-primary);
            outline-offset: -2px;
          }
        }
        text-align: center;
        color: inherit;
        cursor: pointer;
        font-weight: var(--font-weight-semibold);
        transition: var(--transition-fast) ease-in-out;
        overflow: hidden;
        &:hover {
          color: var(--color-primary-light);
          background-color: var(--color-emphasis-200);
        }
        &::after {
          transition: var(--transition-fast) ease-in-out;
          transform: translateY(100%);
          background: var(--color-primary-light);
          opacity: 1;
          content: "";
          height: 2px;
          width: 100%;
          display: block;
        }
      }
      & .active {
        font-weight: bolder;
        &::after {
          transform: translateY(0%);
        }
      }
      & .disabled {
        cursor: not-allowed;
        font-style: italic;
        pointer-events: none;
        transform: none;
        &:hover {
          border: none;
        }
      }
    }
    ${colorsToCss()}
  `;

  return function Tabs(...args) {
    let [
      {
        size = options.size ?? "md",
        variant = options.variant ?? "plain",
        color = options.color ?? "neutral",
        tabsKey = "tabs",
        ...props
      },
    ] = toPropsAndChildren(args);

    const tabsState = bau.state(tabDefs);
    const tabByName = (name) => tabsState.val.find((tab) => tab.name == name);
    const tabCurrentState = bau.state(tabDefs[0]);

    const tabsId = `tabs-${++tabsCount}`;
    const panelId = `${tabsId}-panel`;
    // An id has no space: the name is encoded
    const tabId = (name) => `${tabsId}-tab-${encodeURIComponent(name)}`;

    const hashchange = () => {
      const search = new URLSearchParams(window.location.search);
      const tabName = search.get(tabsKey) ?? tabDefs[0].name;
      const nextTab = tabByName(tabName);

      if (nextTab && tabName != tabCurrentState.val.name) {
        tabCurrentState.val.exit?.call();
        tabCurrentState.val = nextTab;
        nextTab.enter?.call();
      }
    };

    hashchange();
    let removeUrlListener;

    const buildHref = (nextTab) => {
      const search = new URLSearchParams(window.location.search);
      search.delete(tabsKey);
      search.append(tabsKey, nextTab);
      return `?${search.toString()}`;
    };

    // The tab is in the url, for the back button and the links
    const selectTab = ({ name, disabled }) => {
      if (!disabled && name != tabCurrentState.val.name) {
        window.history.pushState({}, "", buildHref(name));
      }
    };

    const TabHeader = (tab) => {
      const { Header, disabled, name } = tab;
      const selected = () => tabCurrentState.val.name == name;
      return li(
        {
          role: "presentation",
          class: () => [selected() && "active", disabled && "disabled"],
        },
        a(
          {
            role: "tab",
            id: tabId(name),
            href: buildHref(name),
            "aria-controls": panelId,
            "aria-selected": () => String(selected()),
            "aria-disabled": disabled ? "true" : undefined,
            // One Tab stop: the selected tab; the arrow keys move between them
            tabindex: () => (selected() ? "0" : "-1"),
            onclick: (event) => {
              const { button, metaKey, ctrlKey, shiftKey, altKey } = event;
              // Opened in another tab or window by the browser
              if (button || metaKey || ctrlKey || shiftKey || altKey) return;
              event.preventDefault();
              selectTab(tab);
            },
          },
          Header(tab)
        )
      );
    };

    // The arrow keys, Home and End select a tab, the disabled ones are skipped
    const onkeydown = (event) => {
      const enabled = tabsState.val.filter(({ disabled }) => !disabled);
      const index = enabled.findIndex(
        ({ name }) => name == tabCurrentState.val.name
      );
      const last = enabled.length - 1;
      const nextIndex = {
        ArrowRight: index >= last ? 0 : index + 1,
        ArrowDown: index >= last ? 0 : index + 1,
        ArrowLeft: index <= 0 ? last : index - 1,
        ArrowUp: index <= 0 ? last : index - 1,
        Home: 0,
        End: last,
      }[event.key];
      if (nextIndex == undefined || !enabled[nextIndex]) return;
      event.preventDefault();
      const nextTab = enabled[nextIndex];
      selectTab(nextTab);
      document.getElementById(tabId(nextTab.name))?.focus();
    };

    const rootEl = div(
      {
        class: [
          "tabs",
          variant,
          size,
          color,
          className,
          options?.class,
          props.class,
        ],
        bauMounted: () => {
          removeUrlListener = onUrlChange(window, hashchange);
        },
        bauUnmounted: () => removeUrlListener?.(),
      },
      // Header
      bau.loop(tabsState, ul({ role: "tablist", onkeydown }), TabHeader),
      div(
        {
          role: "tabpanel",
          id: panelId,
          "aria-labelledby": () => tabId(tabCurrentState.val.name),
        },
        bau.bind({
          deps: [tabCurrentState],
          render:
            () =>
            ({ Content }) =>
              Content ? Content(props) : "",
        })
      )
    );

    rootEl.addEventListener(
      "tab.add",
      (event) => {
        const { tab } = event.detail;
        tab.enter?.call();
        tabsState.val.push(tab);
      },
      false
    );
    rootEl.addEventListener(
      "tab.remove",
      (event) => {
        const index = tabsState.val.findIndex(
          (tab) => tab.name == event.detail.tabName
        );
        if (index > 0) {
          tabsState.val[index].exit?.call();
          tabsState.val.splice(index, 1);
        }
      },
      false
    );
    return rootEl;
  };
}
