import copyButton from "@grucloud/bau-ui/copyButton";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau, css } = context;
  const { article, p, footer, time } = bau.tags;

  const { CopyButton } = copyButton(context, { size: "sm" });

  const className = css`
    max-width: 28rem;
    padding: 0.75rem 1rem 0.25rem;
    border-radius: var(--global-radius);
    background-color: var(--color-emphasis-100);
    & p {
      margin: 0;
    }
    & footer {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: 0.25rem;
      font-size: 0.75rem;
      color: var(--color-content-secondary);
    }
    /* Shown when the message is hovered or holds the focus */
    & .copyButton {
      opacity: 0;
    }
    &:is(:hover, :focus-within) .copyButton {
      opacity: 1;
    }
  `;

  const message =
    "The list keeps the end in view while messages are appended, unless the user scrolled up.";

  const Example = () =>
    article(
      { class: className },
      p(message),
      footer(
        time("10:42"),
        CopyButton({ text: message, label: "Copy the message" })
      )
    );

  return { Example };
};
