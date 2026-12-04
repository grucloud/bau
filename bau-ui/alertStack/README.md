# AlertStack

A stack of alerts, or toasts, shown at the top right of the page. The app adds and removes
alerts with events on `document`: it does not need a reference to the stack.

## Usage

Create the stack once, put it in the layout of the app:

```js
import alertStack from "@grucloud/bau-ui/alertStack";
import alert from "@grucloud/bau-ui/alert";

const AlertStack = alertStack(context, { limit: 5, deleteAfterDuration: 10e3 });
const Alert = alert(context);

document.body.append(AlertStack());
```

Add an alert from anywhere:

```js
document.dispatchEvent(
  new CustomEvent("alert.add", {
    detail: {
      id: "saved",
      // onRemove: the Close button of the alert, for the keyboard
      Component: ({ onRemove }) =>
        Alert({ color: "success", onRemove }, "Saved"),
    },
  }),
);
```

Remove it before its time:

```js
document.dispatchEvent(
  new CustomEvent("alert.remove", { detail: { id: "saved" } }),
);
```

## Options

`alertStack(context, options)`:

| Option                | Default | Description                                        |
| --------------------- | ------- | -------------------------------------------------- |
| `limit`               | `10`    | The most alerts shown; past it, the oldest leaves. |
| `deleteAfterDuration` | `15000` | The time, in milliseconds, an alert stays shown.   |
| `class`               |         | A class added to every stack of the factory.       |

`AlertStack(props)` takes a `class`, added to this stack.

## Events

| Event          | `detail`            | Effect                                                    |
| -------------- | ------------------- | --------------------------------------------------------- |
| `alert.add`    | `{ id, Component }` | Shows the alert. `id` is optional.                        |
| `alert.remove` | `{ id }`            | Removes the alert of this id; nothing if it is not shown. |

- `Component({ onRemove })` returns the element of the alert, usually an `Alert`. `onRemove` removes
  it: pass it to `Alert` for its Close button.
- `id` names the alert, to remove it with `alert.remove`. An alert added with the `id` of one
  shown replaces it. Without an `id`, the stack gives one.

## Behavior

- **Order:** the alerts are shown in the order they are added, the newest at the bottom.
- **Limit:** past `limit` alerts, the oldest one leaves. The alerts already leaving are not
  counted.
- **Removal:** an alert leaves after `deleteAfterDuration`, on a click anywhere on it, on Escape
  while the focus is in it, with its Close button, or on `alert.remove`.
- **Time to read:** the time stops while the pointer is on the alert or the focus is in it, and
  starts again from the beginning once they leave.
- **Animations:** an alert grows in when it appears and shrinks out when it leaves. While it
  leaves, it is out of reach of the keyboard and of the screen readers (`inert`). It is removed
  once its animation ends; at once without an animation, like with reduced motion.
- **Several stacks:** each stack has its own alerts. Every stack on the page shows the alerts
  added with `alert.add`.
- **Unmounted:** a stack out of the page listens no more, and its timers are cancelled.

## Accessibility

- The stack is a polite live region (`aria-live="polite"`): an alert is read when it appears,
  without interrupting. An `Alert` has the role `alert`: it is read at once.
- The keyboard dismisses an alert with its Close button, or with Escape while the focus is in it.
- The time stops while the focus is in an alert, so a keyboard user can read it
  ([WCAG 2.2.1, Timing Adjustable](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable)).
