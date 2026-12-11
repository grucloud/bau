import { describe, it, expect } from "vitest";

import animate from "../animate";
import { context, mount, nextFrame, expectAccessible } from "./helpers";

describe("animate", () => {
  const { bau } = context;
  const { div } = bau.tags;
  const { Animate } = animate(context);

  it("animates the child shown, then leaves it as is", async () => {
    const show = bau.state(false);
    const el = mount(
      Animate({ animationShow: () => "fade 0.01s" }, () =>
        show.val ? div("Shown") : div()
      )
    );
    show.val = true;
    await nextFrame();
    await nextFrame();
    expect(el.textContent).toBe("Shown");
    await expectAccessible(el);
  });

  it("without animations, text children: nothing animated", async () => {
    const { Animate } = animate(context);
    const textState = context.bau.state("One");
    const el = mount(Animate({}, () => textState.val));
    await nextFrame();
    textState.val = "Two";
    await nextFrame();
    expect(el.textContent).toBe("Two");
    textState.val = null;
    await nextFrame();
    expect(el.querySelector("[cloned]")).toBe(null);
  });
});
