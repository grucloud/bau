import button from "@grucloud/bau-ui/button/button.js";
import { assign, get, pipe, tryCatch } from "riocuru";

const copyTextToClipboard = tryCatch(
  (text) => navigator.clipboard.writeText(text),
  (error) => {
    console.error("Failed to copy: ", error);
  }
);

export default pipe(
  assign({
    Button: pipe(button, get("Button")),
    className: ({ css }) => css`
      position: absolute;
      top: 0.5rem;
      right: 0.5rem;
      visibility: hidden;
    `,
  }),
  ({ tr, Button, className }) => ({
    ButtonCopyText: () =>
      Button(
        {
          class: className,
          size: "sm",
          onclick: pipe(
            get("target.parentElement.dataset.code"),
            copyTextToClipboard
          ),
        },
        tr("COPY")
      ),
  })
);
