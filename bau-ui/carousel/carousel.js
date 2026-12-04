import { toPropsAndChildren } from "@grucloud/bau/bau.js";
import { controlIn, onkeydownButton } from "../utils/control.js";

export default function (context, options = {}) {
  const { bau, css } = context;
  const { div } = bau.tags;
  const className = css`
    display: inline-block;
    position: relative;
    overflow: hidden;
    & img {
      object-fit: contain;
    }
    & .control {
      z-index: 1;
      position: absolute;
      padding: 0.5rem;
      cursor: pointer;
    }
    & .control-previous {
      top: 50%;
      transform: translateY(-50%);
    }
    & .control-next {
      top: 50%;
      transform: translateY(-50%);
      right: 0;
    }
    & .track {
      display: flex;
      flex-direction: row;
      transition: all var(--transition-slow);
    }
  `;

  // A control the user gives, Previous or Next: its button is named, or the
  // control is the button
  const Control = ({ className, label, onclick, content }) => {
    const control = controlIn(content);
    if (control && !control.hasAttribute("aria-label")) {
      control.setAttribute("aria-label", label);
    }
    return div(
      {
        class: ["control", className],
        onclick,
        ...(!control && {
          role: "button",
          tabindex: "0",
          "aria-label": label,
          onkeydown: onkeydownButton(onclick),
        }),
      },
      content
    );
  };

  return function Carousel(...args) {
    let [
      {
        size = options.size ?? "md",
        variant = options.variant ?? "plain",
        color = options.color ?? "neutral",
        slides,
        Slide,
        Previous,
        Next,
        ...props
      },
    ] = toPropsAndChildren(args);

    // The slide shown, of this carousel
    const slideIndex = bau.state(0);

    const onclickPrevious = () => {
      if (slideIndex.val <= 0) {
        slideIndex.val = slides.length - 1;
      } else {
        slideIndex.val--;
      }
    };

    const onclickNext = () => {
      if (slideIndex.val >= slides.length - 1) {
        slideIndex.val = 0;
      } else {
        slideIndex.val++;
      }
    };

    const trackEl = div(
      {
        class: "track",
        style: () => `transform: translateX(${-100 * slideIndex.val}%);`,
      },
      slides.map((slide, index) => {
        const slideEl = Slide(slide, index);
        slideEl.setAttribute("role", "group");
        slideEl.setAttribute("aria-roledescription", "slide");
        slideEl.setAttribute("aria-label", `${index + 1} of ${slides.length}`);
        return slideEl;
      })
    );

    // The slides out of view: out of the Tab order and of the readers
    bau.derive(() =>
      [...trackEl.children].forEach(
        (slideEl, index) => (slideEl.inert = index != slideIndex.val)
      )
    );

    return div(
      {
        role: "region",
        "aria-roledescription": "carousel",
        "aria-label": "Carousel",
        ...props,
        class: ["carousel", size, className, options?.class, props?.class],
      },
      Control({
        className: "control-previous",
        label: "Previous slide",
        onclick: onclickPrevious,
        content: Previous(),
      }),
      Control({
        className: "control-next",
        label: "Next slide",
        onclick: onclickNext,
        content: Next(),
      }),
      trackEl
    );
  };
}
