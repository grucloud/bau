import { describe, it, expect } from "vitest";

import lazy from "../lazy";
import { context, mount, nextFrame, expectAccessible } from "./helpers";

describe("lazy", () => {
  const { div } = context.bau.tags;
  const Lazy = lazy(context);

  it("busy while loading, then shows the component of the module", async () => {
    let resolve;
    const module = new Promise((r) => (resolve = r));
    const el = mount(Lazy({ getModule: () => module, props: { name: "Ada" } }));
    expect(el.getAttribute("aria-busy")).toBe("true");
    expect(el.querySelector("[role=progressbar]")).toBeTruthy();
    resolve({ default: () => ({ name }) => div("Hello ", name) });
    await module;
    await nextFrame();
    expect(el.getAttribute("aria-busy")).toBe("false");
    expect(el.textContent).toBe("Hello Ada");
    await expectAccessible(el);
  });

  it("shows an alert when the module fails to load", async () => {
    const el = mount(Lazy({ getModule: () => Promise.reject(new Error("Offline")) }));
    await nextFrame();
    expect(el.getAttribute("aria-busy")).toBe("false");
    expect(el.querySelector("[role=alert]").textContent).toContain("Offline");
    await expectAccessible(el);
  });
});
