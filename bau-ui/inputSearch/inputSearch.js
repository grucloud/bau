import input from "../input/input.js";

// The magnifying glass in a color: an svg in a data url, the color encoded,
// a "#" would end the url
const icon = (color) =>
  `url('data:image/svg+xml,<svg fill="${encodeURIComponent(
    color
  )}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376c-34.4 25.2-76.8 40-122.7 40C93.1 416 0 322.9 0 208S93.1 0 208 0S416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"/></svg>')`;

export default function (context, options = {}) {
  const { css } = context;

  // A data url does not see the CSS variables: colors readable in the light
  // and the dark theme, at least 3:1, WCAG 1.4.11
  const className = css`
    &.inputSearch {
      padding-left: 1.8rem;
      background-image: ${icon("hsl(0, 0%, 50%)")};
      background-repeat: no-repeat;
      background-size: 1rem;
      background-position: 0.3rem;
      &.solid {
        background-image: ${icon("hsl(0, 0%, 85%)")};
      }
    }
  `;

  // The variant, color, size and class of the options: set by Input
  const { Input } = input(context, options);

  function InputSearch(props) {
    return Input({
      type: "search",
      ...props,
      class: ["inputSearch", className, props.class],
    });
  }

  return { InputSearch };
}
