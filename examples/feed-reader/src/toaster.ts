import type { Context } from "@grucloud/bau-ui/context";

export type Toast = { message: string; actionLabel?: string; action?: () => void };

// A toast at the bottom of the page, shown for 6 seconds, with an optional
// action, like "Undo".
export default function toaster(context: Context) {
  const { bau, css, window } = context;
  const { div, span, button } = bau.tags;

  const current = bau.state<Toast | undefined>(undefined);
  let timer: ReturnType<typeof setTimeout> | undefined;

  const showToast = (toast: Toast) => {
    clearTimeout(timer);
    current.val = toast;
    timer = setTimeout(() => (current.val = undefined), 6000);
  };

  const hideToast = () => {
    clearTimeout(timer);
    current.val = undefined;
  };

  const className = css`
  .toast {
    position: fixed;
    left: 50%;
    bottom: var(--space-6);
    z-index: 50;
    translate: -50% 0;
    display: flex;
    align-items: center;
    gap: var(--space-4);
    padding: var(--space-3) var(--space-4);
    border-radius: var(--radius-lg);
    background-color: var(--color-text-primary);
    color: var(--color-bg-primary);
    box-shadow: var(--shadow-lg);
    font-size: var(--text-sm);
    animation: toast-in 0.2s ease-out;
    button {
      border: none;
      background: none;
      color: inherit;
      font-weight: var(--font-semibold);
      text-decoration: underline;
      cursor: pointer;
    }
  }
  @keyframes toast-in {
    from {
      opacity: 0;
      translate: -50% 0.5rem;
    }
  }
  `;

  window.document.body.append(
    div({ class: className }, () => {
      const toast = current.val;
      if (!toast) return div();
      return div(
        { class: "toast" },
        span(toast.message),
        toast.action
          ? button(
              {
                type: "button",
                onclick: () => {
                  toast.action?.();
                  hideToast();
                },
              },
              toast.actionLabel,
            )
          : undefined,
      );
    }),
  );

  return { showToast, hideToast };
}
