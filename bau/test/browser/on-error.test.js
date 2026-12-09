import { describe, it, expect, vi } from "vitest";

import Bau from "../../bau";
import { mount, nextFrame } from "./helpers";

describe("onError", () => {
  const errors = [];
  const bau = Bau({ onError: ({ error }) => errors.push(error.message) });
  const { div } = bau.tags;

  it("is told of a derivation throwing", async () => {
    errors.length = 0;
    const fail = bau.state(false);
    bau.derive(() => {
      if (fail.val) throw Error("derive failed");
    });
    fail.val = true;
    await nextFrame();
    expect(errors).toEqual(["derive failed"]);
  });

  it("is told of a render throwing, on the first render and on an update", async () => {
    errors.length = 0;
    const fail = bau.state(true);
    const other = bau.state("a");
    const el = mount(
      div(
        div(() => {
          if (fail.val) throw Error("render failed");
          return div("ok");
        }),
        div(() => div(other.val))
      )
    );
    expect(errors).toEqual(["render failed"]);
    fail.val = false;
    await nextFrame();
    fail.val = true;
    other.val = "b";
    await nextFrame();
    expect(errors).toEqual(["render failed", "render failed"]);
    // The other bindings are updated
    expect(el.textContent).toBe("okb");
  });

  it("logs by default", async () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    const bau = Bau();
    const fail = bau.state(false);
    bau.derive(() => {
      if (fail.val) throw Error("logged");
    });
    fail.val = true;
    await nextFrame();
    expect(error).toHaveBeenCalledWith(Error("logged"));
    error.mockRestore();
  });
});
