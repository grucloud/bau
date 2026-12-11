import input from "../input/input.js";
import button from "../button/button.js";
import chip from "../chip/chip.js";

// The key of a field, or of one of its bounds, in the filter: the name of
// its input, and of its parameter in the query: payee, amount-min,
// dueDate-to, status
export const keyOf = (field, bound) =>
  bound ? `${field.name}-${bound}` : field.name;

// Whether a value passes the filter of its field: a text it contains, a
// range of numbers or dates, values of an enum. A key absent or empty lets
// all the values through.
const passes = (field, value, filter) => {
  const wanted = (bound) => filter[keyOf(field, bound)];
  switch (field.type) {
    case "string":
      return (
        !wanted() ||
        String(value ?? "")
          .toLowerCase()
          .includes(wanted().trim().toLowerCase())
      );
    case "number": {
      const min = wanted("min");
      const max = wanted("max");
      if (!min && !max) return true;
      if (value == null || value === "" || Number.isNaN(Number(value)))
        return false;
      const number = Number(value);
      return !(min && number < Number(min)) && !(max && number > Number(max));
    }
    case "date": {
      const from = wanted("from");
      const to = wanted("to");
      if (!from && !to) return true;
      return Boolean(value) && !(from && value < from) && !(to && value > to);
    }
    case "enum":
      return !wanted() || wanted().split(",").includes(value);
  }
};

// The rows passing the filter of every field. filter: the values of the
// filters by key, like the query: { payee: "acme", "amount-min": "100",
// "dueDate-to": "2026-12-31", status: "paid,unpaid" }
export const filterRows = ({ schema, rows, filter }) =>
  rows.filter((row) =>
    schema.every((field) => passes(field, row[field.name], filter))
  );

// The ids of the popovers of the filters
let popovers = 0;

// The filters of the columns of a data table, by type, given to the fields
// of the schema: { name: "payee", type: "string", filter: filters.string }.
// The table shows each next to the name of its column, with
// { field, filter }: a square button opening the inputs in a popover, with
// a Clear button, and a badge with the value once set. filter.values()
// gives the values by key, read in a render, the query of the url for
// instance; filter.set(changes) changes some of them.
export default function (context, options = {}) {
  const { bau, css } = context;
  const {
    div,
    label,
    span,
    form,
    button: buttonTag,
    input: inputTag,
  } = bau.tags;
  const { svg, path } = bau.tagsNS("http://www.w3.org/2000/svg");
  const { Input } = input(context, { size: "sm" });
  const { Button: IconButton } = button(context, {
    size: "sm",
    variant: "plain",
  });
  const { Button: ClearButton } = button(context, {
    size: "sm",
    variant: "outline",
    color: "neutral",
  });
  const { Button: ApplyButton } = button(context, {
    size: "sm",
    variant: "solid",
    color: "primary",
  });
  const { Chip: Badge } = chip(context, {
    size: "sm",
    variant: "soft",
    color: "primary",
  });

  // A date without a time: the day itself, wherever the user is
  const dateFormat = new Intl.DateTimeFormat(options.locale, {
    dateStyle: "medium",
    timeZone: "UTC",
  });
  const formatDate = (iso) => {
    const date = new Date(iso);
    return Number.isNaN(date.getTime()) ? iso : dateFormat.format(date);
  };
  // "100–600", "≥ 100", "≤ 600"
  const range = ([from, to], format) =>
    from && to
      ? `${format(from)} – ${format(to)}`
      : from
      ? `≥ ${format(from)}`
      : `≤ ${format(to)}`;

  const className = css`
    /* Its button next to the name of the column, its badge on a line below */
    display: contents;
    font-weight: normal;
    & > .button {
      padding: 0;
      width: 1.75rem;
      height: 1.75rem;
    }
    & > .button svg {
      width: 1rem;
      height: 1rem;
      fill: none;
      stroke: currentColor;
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
    /* A line of its own, aligned like the name */
    & > .badges {
      flex-basis: 100%;
      display: flex;
    }
    &.number > .badges {
      justify-content: flex-end;
    }
    & .badge {
      gap: 0.25rem;
    }
    /* The button of a badge removing the filter */
    & .remove {
      display: inline-flex;
      padding: 0;
      border: none;
      border-radius: 50%;
      background: none;
      color: inherit;
      cursor: pointer;
    }
    & .remove:hover {
      background-color: var(--color-emphasis-200);
    }
    & .remove svg {
      width: 0.875rem;
      height: 0.875rem;
      fill: none;
      stroke: currentColor;
      stroke-width: 2;
      stroke-linecap: round;
    }
    /* A filter set: its icon in the primary color */
    & > .button[data-active="true"] svg {
      stroke: var(--color-primary);
    }
    /* Its icon, like the arrow of a sort: faint on the hover of its header
       or its focus, shown once set or open; always on a touch screen */
    & > .button svg {
      opacity: 0;
      transition: opacity 0.2s;
    }
    & > .button:is(:hover, :focus-visible) svg,
    :where(th:hover) & > .button svg {
      opacity: 0.4;
    }
    & > .button[data-active="true"] svg,
    &:has(> :popover-open) > .button svg {
      opacity: 1;
    }
    @media (hover: none) {
      & > .button svg {
        opacity: 1;
      }
    }
    & > [popover] {
      /* Above its button: the rows stay in view; below, without room */
      position-area: top span-right;
      position-try-fallbacks: flip-inline, flip-block, flip-block flip-inline;
      margin: 0 0 0.25rem;
      padding: 0.75rem;
      border: 1px solid var(--color-emphasis-300);
      border-radius: var(--global-radius);
      background-color: var(--background-color);
      color: var(--font-color-base);
      text-align: left;
    }
    /* Closed: hidden, whatever the page's style of a form */
    & > [popover]:not(:popover-open) {
      display: none;
    }
    & form {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }
    & .inputs {
      display: grid;
      grid-template-columns: auto 1fr;
      align-items: center;
      gap: 0.5rem;
    }
    & label {
      display: contents;
      font-size: 0.875rem;
    }
    /* The values of an enum, close together */
    &.enum .inputs {
      row-gap: 0.25rem;
    }
    & input[type="checkbox"] {
      width: 1rem;
      height: 1rem;
      margin: 0;
      accent-color: var(--color-primary);
    }
    & input[type="number"] {
      width: 7rem;
    }
    & .actions {
      display: flex;
      justify-content: flex-end;
      gap: 0.5rem;
    }
  `;

  const RemoveIcon = () =>
    svg(
      { viewBox: "0 0 24 24", "aria-hidden": "true" },
      path({ d: "M6 6l12 12M18 6L6 18" })
    );

  const FilterIcon = () =>
    svg(
      { viewBox: "0 0 24 24", "aria-hidden": "true" },
      path({ d: "M3 4h18l-7 8.5V19l-4 2v-8.5z" })
    );

  // The control of a column: its button, its badge, its popover. keys: the
  // keys of the field in the filter; summary: the text of its badge, from
  // their values
  // pending: a change being delayed, applied by Enter, dropped by Clear
  const Filter = ({ field, filter, keys, summary, pending }, ...inputs) => {
    const id = `data-filter-${++popovers}`;
    const values = () => keys.map((key) => filter.values()[key] ?? "");
    const text = () => (values().some(Boolean) ? summary(values()) : "");
    // The keys removed
    const clear = () => {
      pending?.cancel();
      filter.set(Object.fromEntries(keys.map((key) => [key, undefined])));
    };
    return span(
      { class: ["data-filter", field.type, className, options.class] },
      IconButton(
        {
          type: "button",
          popovertarget: id,
          "aria-label": `Filter ${field.label}`,
          "data-active": () => (text() ? "true" : "false"),
          style: `anchor-name: --${id}`,
        },
        FilterIcon()
      ),
      // The value, and a button removing it
      () =>
        text()
          ? div(
              { class: "badges" },
              Badge(
                { class: "badge" },
                span(text()),
                buttonTag(
                  {
                    type: "button",
                    class: "remove",
                    "aria-label": `Remove the ${field.label} filter`,
                    onclick: clear,
                  },
                  RemoveIcon()
                )
              )
            )
          : span(),
      div(
        {
          id,
          popover: "auto",
          role: "dialog",
          "aria-label": `${field.label} filter`,
          style: `position-anchor: --${id}`,
        },
        // A form: Enter closes it, like Apply
        form(
          {
            onsubmit: (event) => {
              event.preventDefault();
              // A text being typed: applied now, not after its delay
              pending?.flush();
              event.currentTarget.parentElement.hidePopover();
            },
          },
          div({ class: "inputs" }, inputs),
          div(
            { class: "actions" },
            // The keys removed, then closed
            ClearButton(
              {
                type: "button",
                popovertarget: id,
                popovertargetaction: "hide",
                onclick: clear,
              },
              "Clear"
            ),
            // Applied as typed: closes
            ApplyButton({ type: "submit" }, "Apply")
          )
        )
      )
    );
  };

  // The value of a key, following the filter. Avoid writing back the same
  // value to the DOM so partial input in date/number fields is not wiped.
  const valueOf =
    (filter, key) =>
    ({ element } = {}) => {
      const next = filter.values()[key] ?? "";
      return element?.value === next ? undefined : next;
    };
  // Changes the filter when the value changed: a date being typed, or a
  // number not valid yet, gives "" again and again. Empty: the key removed.
  const change = (filter, key, value) =>
    (filter.values()[key] ?? "") != value &&
    filter.set({ [key]: value || undefined });

  // A labeled input of a key, the first one focused when the popover opens.
  // Each value typed changes the filter, or is given to onvalue.
  const Field = ({
    filter,
    key,
    text,
    autofocus,
    onvalue = (value) => change(filter, key, value),
    ...props
  }) =>
    label(
      span(text),
      Input({
        ...props,
        name: key,
        autofocus,
        value: valueOf(filter, key),
        oninput: (event) => onvalue(event.target.value),
      })
    );

  // A value applied once the typing pauses for delay ms: set(value) at each
  // key, flush() applies the last one now, cancel() drops it
  const debounce = ({ apply, delay }) => {
    let timer;
    let last;
    const cancel = () => {
      clearTimeout(timer);
      timer = undefined;
    };
    const flush = () => {
      if (timer) {
        cancel();
        apply(last);
      }
    };
    return {
      set: (value) => {
        cancel();
        last = value;
        timer = setTimeout(flush, delay);
      },
      flush,
      cancel,
    };
  };

  // A min and a max, or a from and a to
  const Range = ({ field, filter, type, bounds, format }) =>
    Filter(
      {
        field,
        filter,
        keys: bounds.map(([bound]) => keyOf(field, bound)),
        summary: (values) => range(values, format),
      },
      bounds.map(([bound, text], index) =>
        Field({
          filter,
          type,
          text,
          key: keyOf(field, bound),
          autofocus: index == 0,
        })
      )
    );

  return {
    // Filtered once the typing pauses, not on each key
    string: ({ field, filter }) => {
      const key = keyOf(field);
      const typing = debounce({
        apply: (value) => change(filter, key, value),
        delay: 300,
      });
      return Filter(
        {
          field,
          filter,
          keys: [key],
          summary: ([text]) => text,
          pending: typing,
        },
        Field({
          filter,
          type: "search",
          text: field.label,
          key,
          autofocus: true,
          onvalue: typing.set,
        })
      );
    },

    number: ({ field, filter }) =>
      Range({
        field,
        filter,
        type: "number",
        bounds: [
          ["min", "Min"],
          ["max", "Max"],
        ],
        format: (value) => value,
      }),

    date: ({ field, filter }) =>
      Range({
        field,
        filter,
        type: "date",
        bounds: [
          ["from", "From"],
          ["to", "To"],
        ],
        format: formatDate,
      }),

    // A checkbox per value: several chosen, "paid,unpaid" in the filter
    enum: ({ field, filter }) => {
      const key = keyOf(field);
      const chosen = () => valueOf(filter, key)().split(",").filter(Boolean);
      const labelOf = (value) =>
        field.values.find((option) => option.value == value)?.label ?? value;
      // The values chosen, in the order of the schema
      const toggle = (value, checked) =>
        filter.set({
          [key]:
            field.values
              .map((option) => option.value)
              .filter((option) =>
                option == value ? checked : chosen().includes(option)
              )
              .join(",") || undefined,
        });
      return Filter(
        {
          field,
          filter,
          keys: [key],
          summary: ([values]) => values.split(",").map(labelOf).join(", "),
        },
        field.values.map(({ value, label: text }, index) =>
          label(
            inputTag({
              type: "checkbox",
              name: key,
              value,
              autofocus: index == 0,
              checked: () => chosen().includes(value),
              onchange: (event) => toggle(value, event.target.checked),
            }),
            span(text)
          )
        )
      );
    },
  };
}
