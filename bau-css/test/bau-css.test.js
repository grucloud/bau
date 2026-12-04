import { describe, it, expect, beforeEach } from "vitest";

import BauCss from "../bau-css";

const styles = (root = document) => root.querySelectorAll("style");

beforeEach(() => {
  document.head.replaceChildren();
  document.body.replaceChildren();
});

describe("css", () => {
  const { css } = BauCss();

  it("returns a class name and inserts its rule in the head", () => {
    const className = css`
      color: red;
    `;
    expect(className).toMatch(/^bau\d+$/);
    const style = document.getElementById(className);
    expect(style.tagName).toBe("STYLE");
    expect(style.parentNode).toBe(document.head);
    expect(style.textContent).toBe(`.${className} { \n      color: red;\n     }`);
  });

  it("the same rule gives the same class, inserted once", () => {
    const first = css`color: blue;`;
    const second = css`color: blue;`;
    expect(second).toBe(first);
    expect(styles()).toHaveLength(1);
  });

  it("another rule gives another class", () => {
    expect(css`color: red;`).not.toBe(css`color: green;`);
    expect(styles()).toHaveLength(2);
  });

  it("the class name depends on the rule only: the same in every instance", () => {
    const first = BauCss().css`padding: 1rem;`;
    const second = BauCss().css`padding: 1rem;`;
    expect(second).toBe(first);
    expect(styles()).toHaveLength(1);
  });

  it("interpolates strings and numbers, 0 included", () => {
    const color = "teal";
    const className = css`color: ${color}; margin: ${0}; width: ${50}%;`;
    expect(document.getElementById(className).textContent).toBe(
      `.${className} { color: teal; margin: 0; width: 50%; }`
    );
  });

  it("interpolates null and undefined as nothing", () => {
    const className = css`color: red;${undefined}${null}`;
    expect(className).toBe(css`color: red;`);
  });

  it("a value interpolated gives a class per value", () => {
    const size = (px) => css`font-size: ${px}px;`;
    expect(size(12)).toBe(size(12));
    expect(size(12)).not.toBe(size(14));
    expect(styles()).toHaveLength(2);
  });

  it("keeps nested rules as written: the browser reads them", () => {
    const className = css`
      color: red;
      & h1 {
        &:hover {
          color: blue;
        }
      }
    `;
    expect(document.getElementById(className).textContent).toContain(
      "& h1 {\n        &:hover {"
    );
  });

  it("the class styles an element", () => {
    const className = css`display: none;`;
    const div = document.createElement("div");
    div.className = className;
    document.body.append(div);
    expect(getComputedStyle(div).display).toBe("none");
  });
});

describe("keyframes", () => {
  const { css, keyframes } = BauCss();

  it("returns a name and inserts its @keyframes rule", () => {
    const name = keyframes`
      0% {transform: rotate(0deg);}
      100% {transform: rotate(360deg);}
    `;
    expect(name).toMatch(/^bau\d+$/);
    expect(document.getElementById(name).textContent).toBe(
      `@keyframes ${name} { \n      0% {transform: rotate(0deg);}\n      100% {transform: rotate(360deg);}\n     }`
    );
  });

  it("the same keyframes are inserted once", () => {
    const first = keyframes`from {opacity: 0;}`;
    expect(keyframes`from {opacity: 0;}`).toBe(first);
    expect(styles()).toHaveLength(1);
  });

  it("its name is used in a rule", () => {
    const fadeIn = keyframes`from {opacity: 0;}`;
    const className = css`animation: ${fadeIn} 1s;`;
    expect(document.getElementById(className).textContent).toBe(
      `.${className} { animation: ${fadeIn} 1s; }`
    );
  });
});

describe("createGlobalStyles", () => {
  const { createGlobalStyles } = BauCss();

  it("inserts the rules as written, and returns the id of their style", () => {
    const id = createGlobalStyles`
      body {
        background: teal;
      }
    `;
    expect(id).toMatch(/^bau\d+$/);
    expect(document.getElementById(id).textContent).toBe(
      "\n      body {\n        background: teal;\n      }\n    "
    );
  });

  it("the same rules are inserted once", () => {
    createGlobalStyles`:root { --gap: 1rem; }`;
    createGlobalStyles`:root { --gap: 1rem; }`;
    expect(styles()).toHaveLength(1);
  });

  it("applies to the document", () => {
    createGlobalStyles`p { display: none; }`;
    const p = document.createElement("p");
    document.body.append(p);
    expect(getComputedStyle(p).display).toBe("none");
  });
});

describe("options", () => {
  it("target: the styles are inserted in the element given", () => {
    const target = document.createElement("div");
    document.body.append(target);
    const { css } = BauCss({ target });
    const className = css`color: red;`;
    expect(document.getElementById(className).parentNode).toBe(target);
    css`color: red;`;
    expect(styles(target)).toHaveLength(1);
    expect(styles(document.head)).toHaveLength(0);
  });

  it("target: a shadow root gets its styles, once each", () => {
    const host = document.createElement("div");
    document.body.append(host);
    const shadow = host.attachShadow({ mode: "open" });
    const { css } = BauCss({ target: shadow });
    const className = css`color: red;`;
    css`color: red;`;
    expect(styles(shadow)).toHaveLength(1);
    expect(shadow.getElementById(className)).toBeTruthy();
    // Styles the elements of the shadow root, not of the document
    const inside = document.createElement("p");
    inside.className = className;
    shadow.append(inside);
    expect(getComputedStyle(inside).color).toBe("red");
    expect(styles(document.head)).toHaveLength(0);
  });

  it("target: no target found, the head", () => {
    const { css } = BauCss({ target: document.getElementById("missing") });
    const className = css`color: red;`;
    expect(document.getElementById(className).parentNode).toBe(document.head);
  });

  it("window: the styles go to the document of that window", () => {
    const other = document.implementation.createHTMLDocument("other");
    const { css } = BauCss({ window: { document: other } });
    const className = css`color: red;`;
    expect(other.getElementById(className).parentNode).toBe(other.head);
    expect(document.getElementById(className)).toBeNull();
  });
});
