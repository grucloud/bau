import { type Context } from "@grucloud/bau-ui/context";

type ToastOptions = {
  // How long the toast stays visible, in milliseconds
  duration?: number;
};

// A message shown at the top of the page for a few seconds, e.g. after a
// form is submitted. It is announced to screen readers when it appears.
//
//   const toast = createToast(context);
//   div(toast.Toast(strong("Saved")), button({ onclick: toast.show }, "Save"));
export default function createToast(
  context: Context,
  { duration = 5000 }: ToastOptions = {}
) {
  const { bau, css } = context;
  const { div } = bau.tags;

  const visibleState = bau.state(false);
  let timer: ReturnType<typeof setTimeout>;

  const className = css`
    position: fixed;
    top: 1.5rem;
    left: 50%;
    transform: translateX(-50%);
    width: min(450px, calc(100% - 2rem));
    padding: 1.5rem;
    border-radius: 0.75rem;
    background-color: var(--grey-900);
    color: var(--white);
    & strong {
      display: block;
      margin-bottom: 0.5rem;
      font-size: 1.125rem;
    }
    & p {
      color: var(--primary-200);
    }
  `;

  // Show the toast, it hides itself after `duration`.
  // Showing it again while visible restarts the countdown.
  const show = () => {
    visibleState.val = true;
    clearTimeout(timer);
    timer = setTimeout(hide, duration);
  };

  const hide = () => {
    clearTimeout(timer);
    visibleState.val = false;
  };

  function Toast(...children: any[]) {
    // The live region stays in the page so that the content added to it is
    // announced
    return div({ "aria-live": "polite" }, () =>
      visibleState.val ? div({ class: className, role: "status" }, children) : ""
    );
  }

  return { Toast, show, hide };
}
