import { onTestFinished, expect, it } from "vitest";
import axe from "axe-core";

import { createContext } from "../context";
import { Colors, Variants, Sizes } from "../constants";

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

// The colors at the end of the fades: a dialog fading in has a low contrast
// for a moment. The endless animations, like a spinner, never end.
const settled = (element) =>
  Promise.all(
    element
      .getAnimations({ subtree: true })
      .filter((a) => a.effect.getTiming().iterations != Infinity)
      .map((a) => a.finished.catch(() => {}))
  );

// Check an element with axe-core, the accessibility engine of Lighthouse and
// the browser devtools. Fails with the violations: their rule, impact and the
// elements involved.
export const expectAccessible = async (element, rules = {}) => {
  await settled(element);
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

// Every color, variant and size of the components
const designs = Colors.flatMap((color) =>
  Variants.flatMap((variant) => Sizes.map((size) => ({ color, variant, size })))
);

const wcag = {
  runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"],
  // Off by default in axe: the size of the targets, WCAG 2.5.8
  rules: { "target-size": { enabled: true } },
};

// A test per theme, light and dark: the component in every design, created
// by render(design), checked with the rules of WCAG 2.2, levels A and AA.
// Fails with one line per rule and design.
export const itMeetsWcag = (render) =>
  it.each(["light", "dark"])("WCAG 2.2 AA, %s theme", async (theme) => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    onTestFinished(() => delete root.dataset.theme);
    const { div } = context.bau.tags;
    const el = mount(
      div(
        designs.map((design) =>
          div(
            { "data-design": Object.values(design).join(" ") },
            render(design)
          )
        )
      )
    );
    await nextFrame();
    await settled(el);
    const { violations } = await axe.run(el, wcag);
    const found = violations.flatMap(({ id, nodes }) =>
      nodes.map(
        ({ target, any, all }) =>
          `${id} [${
            document
              .querySelector(target[0])
              ?.closest("[data-design]")
              ?.getAttribute("data-design") ?? ""
          }] ${[...any, ...all].map((c) => c.message).join(" ")}`
      )
    );
    expect([...new Set(found)]).toEqual([]);
  });
