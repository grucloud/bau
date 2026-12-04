// The elements the keyboard reaches
export const focusable =
  "button, a[href], input, select, textarea, [tabindex]:not([tabindex='-1'])";

// The control an element is or holds, like the button of a header: it gets
// the aria attributes that tell what it does
export const controlIn = (element, selector = focusable) =>
  element instanceof Element
    ? element.matches(selector)
      ? element
      : element.querySelector(selector)
    : null;

// Enter and Space press an element that is a button by its role
export const onkeydownButton = (onpress) => (event) => {
  if (event.key == "Enter" || event.key == " ") {
    event.preventDefault();
    onpress(event);
  }
};
