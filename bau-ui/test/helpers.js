import { onTestFinished, expect } from "vitest";
import axe from "axe-core";

import { createContext } from "../context";

// One context for all the tests of a file: bau, bau-css and the global
// styles of bau-ui
export const context = createContext();

// Wait until bau has updated the DOM: a microtask, and the next frame for
// bauMounted
export const nextFrame = () =>
  new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve, 0)));

// Put an element in the document for the current test, removed after it
export const mount = (element) => {
  document.body.append(element);
  onTestFinished(() => element.remove());
  return element;
};

// Check an element with axe-core, the accessibility engine of Lighthouse and
// the browser devtools. Fails with the violations: their rule, impact and the
// elements involved.
export const expectAccessible = async (element, rules = {}) => {
  // The colors at the end of the fades: a dialog fading in has a low
  // contrast for a moment. The endless animations, like a spinner, never end.
  await Promise.all(
    element
      .getAnimations({ subtree: true })
      .filter((a) => a.effect.getTiming().iterations != Infinity)
      .map((a) => a.finished.catch(() => {}))
  );
  const { violations } = await axe.run(element, {
    rules: {
      // A fragment of a page, not a page: no landmark, title or main heading
      region: { enabled: false },
      ...rules,
    },
  });
  expect(
    violations.map(({ id, impact, nodes }) => ({
      id,
      impact,
      nodes: nodes.map(({ html }) => html),
    }))
  ).toEqual([]);
};

// A keyboard user sees where the focus is: the focused element has an
// outline or a box shadow that it does not have unfocused. The element must
// have the focus; it keeps it.
export const expectFocusVisible = (element, focused = document.activeElement) => {
  const look = () => {
    const { outlineStyle, outlineWidth, boxShadow } = getComputedStyle(element);
    return outlineStyle == "none" || !parseFloat(outlineWidth)
      ? boxShadow
      : `${outlineStyle} ${outlineWidth} ${boxShadow}`;
  };
  const withFocus = look();
  focused.blur();
  const withoutFocus = look();
  focused.focus();
  expect(withFocus, "a visible focus").not.toBe(withoutFocus);
};
