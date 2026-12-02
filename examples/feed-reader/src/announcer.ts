import type { Context } from "@grucloud/bau-ui/context";

// Tells screen reader users what happened, through a live region added to
// the page. The message is cleared first, so that the same message is
// announced again.
export default function announcer(context: Context) {
  const { bau, window } = context;
  const { div } = bau.tags;

  const message = bau.state("");

  window.document.body.append(
    div({ class: "visually-hidden", role: "status", "aria-live": "polite" }, message),
  );

  return function announce(text: string) {
    message.val = "";
    setTimeout(() => (message.val = text), 50);
  };
}
