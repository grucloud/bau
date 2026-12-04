import { describe, it, expect } from "vitest";

import { createContext } from "../context";

describe("context", () => {
  it("bau, bau-css, the window, a translation that keeps the text, and more", () => {
    const context = createContext({ config: { base: "/app" } });
    expect(context.bau.tags).toBeDefined();
    expect(typeof context.css).toBe("function");
    expect(context.window).toBe(window);
    expect(context.tr("Hello")).toBe("Hello");
    expect(context.config.base).toBe("/app");
  });
});
