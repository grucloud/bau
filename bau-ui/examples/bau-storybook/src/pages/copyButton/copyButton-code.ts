import copyButton from "@grucloud/bau-ui/copyButton";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau, css } = context;
  const { div, pre, code } = bau.tags;

  const { CopyButton } = copyButton(context, { variant: "outline" });

  const className = css`
    position: relative;
    max-width: 28rem;
    & pre {
      margin: 0;
      padding: 1rem;
      border-radius: var(--global-radius);
      background-color: var(--color-emphasis-100);
      overflow: auto;
    }
    & .copyButton {
      position: absolute;
      top: 0.5rem;
      right: 0.5rem;
    }
  `;

  const source = `npm install @grucloud/bau-ui`;

  const Example = () =>
    div(
      { class: className },
      pre(code(source)),
      // The text read at the click: a function
      CopyButton({ text: () => source, label: "Copy the code" })
    );

  return { Example };
};
