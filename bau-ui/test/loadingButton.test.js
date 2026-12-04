import { describe, it, expect, vi } from "vitest";
import { userEvent } from "vitest/browser";

import loadingButton from "../loadingButton";
import { context, mount, nextFrame, expectAccessible } from "./helpers";

describe("loadingButton", () => {
  const { bau } = context;
  const LoadingButton = loadingButton(context);

  it("busy while loading, the spinner hidden from the screen readers", async () => {
    const loading = bau.state(false);
    const onclick = vi.fn();
    const el = mount(context.bau.tags.div(LoadingButton({ loading, onclick }, "Save")));
    const button = () => el.querySelector("button");
    expect(button().getAttribute("aria-busy")).toBe("false");
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    expect(onclick).toHaveBeenCalledOnce();
    loading.val = true;
    await nextFrame();
    expect(button().getAttribute("aria-busy")).toBe("true");
    expect(button().querySelector("svg").getAttribute("aria-hidden")).toBe("true");
    expect(button().textContent).toBe("Save");
    await expectAccessible(el);
  });
});
