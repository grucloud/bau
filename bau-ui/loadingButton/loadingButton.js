import { toPropsAndChildren } from "@grucloud/bau/bau.js";
import button from "../button";
import spinner from "../spinner";

export default function (context, options = {}) {
  const { bau, css, keyframes } = context;
  const { span } = bau.tags;

  const fadeOut = keyframes`
0% {
      opacity: 1;
}
100% {
      opacity: 0;
}
`;

  const className = css`
    position: relative;
    &:hover[aria-busy="true"] {
      cursor: default;
    }
    & .spinner {
      position: absolute;
    }
    & span {
      &.loading {
        animation: ${fadeOut} 0.5s;
        opacity: 0;
      }
    }
    &.md {
      padding-left: 0.5rem;
      padding-right: 0.5rem;
    }
  `;

  function LoadingButton(...args) {
    let [
      {
        size = options.size ?? "md",
        variant = options.variant ?? "plain",
        color = options.color ?? "neutral",
        loading,
        ...props
      },
      children,
    ] = toPropsAndChildren(args);

    const { Button } = button(context);
    const { Spinner } = spinner(context);
    // A state, or a boolean
    const isLoading = () =>
      loading && typeof loading == "object" ? loading.val : loading;

    // One button, its attributes follow the state: re-created, it would lose
    // the focus of the keyboard
    return Button(
      {
        ...props,
        "aria-busy": () => String(!!isLoading()),
        class: [
          "loadingButton",
          size,
          variant,
          color,
          className,
          options?.class,
          props?.class,
        ],
      },
      Spinner({
        size,
        variant,
        color,
        visibility: loading,
        "aria-hidden": "true",
      }),
      span({ class: () => [isLoading() && "loading"] }, children)
    );
  }

  return { LoadingButton };
}
