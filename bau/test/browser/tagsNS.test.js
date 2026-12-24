import { describe, it, assert } from "vitest";

import Bau from "../../bau";
import { mount, nextFrame } from "./helpers";

describe("tagsNS", () => {
  const bau = Bau();

  it("svg", () => {
    const { svg, circle, path } = bau.tagsNS("http://www.w3.org/2000/svg");
    const el = svg(
      { width: "16px", viewBox: "0 0 50 50" },
      circle({ cx: "25", cy: "25", r: "20", "stroke-width": "2" }),
      path({ d: "M 15 30 Q 25 40, 35 30" })
    );
    assert.equal(
      el.outerHTML,
      '<svg width="16px" viewBox="0 0 50 50"><circle cx="25" cy="25" r="20" stroke-width="2"></circle><path d="M 15 30 Q 25 40, 35 30"></path></svg>'
    );
    assert.equal(el.namespaceURI, "http://www.w3.org/2000/svg");
    assert.equal(el.firstChild.namespaceURI, "http://www.w3.org/2000/svg");
  });

  it("mathml", () => {
    const { math, mfrac, mn } = bau.tagsNS(
      "http://www.w3.org/1998/Math/MathML"
    );
    const el = math(mfrac(mn(1), mn(2)));
    assert.equal(
      el.outerHTML,
      "<math><mfrac><mn>1</mn><mn>2</mn></mfrac></math>"
    );
    assert.equal(el.namespaceURI, "http://www.w3.org/1998/Math/MathML");
  });

  it("updates a reactive SVG class through the attribute", async () => {
    const { svg, circle } = bau.tagsNS("http://www.w3.org/2000/svg");
    const className = bau.state("idle");
    const el = mount(svg(circle({ class: className }))).firstElementChild;
    assert.equal(el.getAttribute("class"), "idle");

    className.val = "active";
    await nextFrame();
    assert.equal(el.getAttribute("class"), "active");
  });

  it("does not collide settable property cache between HTML and SVG tags", () => {
    const { a } = bau.tags;
    const { svg, a: svgA } = bau.tagsNS("http://www.w3.org/2000/svg");
    const htmlLink = a({ href: "/home" }, "Home");
    const svgLink = svg(svgA({ href: "#icon" }));
    assert.equal(htmlLink.getAttribute("href"), "/home");
    assert.equal(svgLink.firstChild.getAttribute("href"), "#icon");
  });

  it("is not taken for a promise", async () => {
    const svgTags = bau.tagsNS("http://www.w3.org/2000/svg");
    assert.isNotFunction(svgTags.then);
    assert.isNotFunction(bau.tags.then);
    assert.strictEqual(await svgTags, svgTags);
    assert.strictEqual(await bau.tags, bau.tags);
  });
});
