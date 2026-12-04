// @vitest-environment node
import { describe, it, expect } from "vitest";
import { Window } from "happy-dom";

import BauCss from "../bau-css";

// In Node, with no global window: the styles go to the document of the
// window given
describe("on the server", () => {
  it("inserts the styles in the head of the window given", async () => {
    expect(globalThis.window).toBeUndefined();
    const window = new Window();
    const { css, keyframes, createGlobalStyles } = BauCss({ window });
    const className = css`
      color: tomato;
    `;
    const fadeIn = keyframes`from {opacity: 0;}`;
    createGlobalStyles`body { margin: 0; }`;
    const { document } = window;
    const h1 = document.createElement("h1");
    h1.className = className;
    document.body.append(h1);
    expect(document.head.querySelectorAll("style")).toHaveLength(3);
    const style = document.getElementById(className);
    expect(style.parentNode).toBe(document.head);
    expect(style.textContent).toContain("color: tomato;");
    expect(document.documentElement.outerHTML).toContain(
      `<h1 class="${className}">`,
    );
    expect(document.getElementById(fadeIn).textContent).toBe(
      `@keyframes ${fadeIn} { from {opacity: 0;} }`,
    );
    await window.happyDOM.close();
  });

  it("the class names depend on the rules only: the same in every window", async () => {
    const first = new Window();
    const second = new Window();
    const rule = (window) => BauCss({ window }).css`color: tomato;`;
    expect(rule(second)).toBe(rule(first));
    await first.happyDOM.close();
    await second.happyDOM.close();
  });
});
