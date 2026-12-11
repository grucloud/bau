import button from "../button/button.js";
import buttonGroup from "../buttonGroup/buttonGroup.js";

import spinner from "../spinner/spinner.js";

export default function (context, options = {}) {
  const { bau, css } = context;
  const { div } = bau.tags;
  const { ButtonGroup } = buttonGroup(context);
  const { Button } = button(context);
  const { Spinner } = spinner(context);

  const className = css`
    display: flex;
    align-items: center;
    justify-content: flex-end;
    border-top: var(--table-border-width) solid var(--table-border-color);
    gap: 0.5rem;
    padding: 0.4rem 0.2rem;
    & .pages-numbers {
      font-size: smaller;
    }
    &.disabled {
      pointer-events: none;
    }
  `;

  // The rows shown, and of how many when the total is known
  const PagesNumbers = ({ count, totalCount, page, rowsPerPage }) =>
    div(
      { class: "pages-numbers" },
      (page - 1) * rowsPerPage + (count > 0 ? 1 : 0),
      "-",
      totalCount > 0
        ? [Math.min(page * rowsPerPage, totalCount), " of ", totalCount]
        : page * rowsPerPage
    );

  const isFirstPage = (page) => page <= 1;
  const isLastPage = (page, count, rowsPerPage) =>
    page >= Math.ceil(count / rowsPerPage);

  function TablePagination({
    size = options.size ?? "md",
    variant = options.variant ?? "outline",
    color = options.color ?? "neutral",
    count = 0,
    totalCount = 0,
    page = 1,
    rowsPerPage = 50,
    onPageChange,
    isLoading = false,
    disableFirst = () => isFirstPage(page),
    disablePrevious = () => isFirstPage(page),
    disableNext = () => isLastPage(page, totalCount, rowsPerPage),
    disableLast = () => isLastPage(page, totalCount, rowsPerPage),
    ...props
  }) {
    const maxPages = Math.max(0, Math.ceil(totalCount / rowsPerPage));

    // Its label, icon, the page it goes to, disabled or not
    const actions = [
      ["First", "\u27EA", 1, disableFirst()],
      ["Previous", "\u27E8", page - 1, disablePrevious()],
      ["Next", "\u27E9", page + 1, disableNext()],
      ["Last", "\u27EB", maxPages, disableLast()],
    ];

    return div(
      {
        ...props,
        class: [
          "table-pagination",
          className,
          isLoading && "disabled",
          options?.class,
          props?.class,
        ],
      },
      Spinner({ class: "spinner", visibility: isLoading, size: "md" }),
      PagesNumbers({ count, totalCount, page, rowsPerPage }),
      ButtonGroup(
        { variant, color },
        actions.map(([label, icon, page, disabled]) =>
          Button(
            {
              "aria-label": label,
              title: label,
              onclick: onPageChange({ page }),
              disabled,
              variant,
              color,
            },
            icon
          )
        )
      )
    );
  }

  return { TablePagination };
}
