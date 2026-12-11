import { describe, it, expect, vi } from "vitest";
import { userEvent } from "vitest/browser";

import loadingButton from "../loadingButton";
import {
  context,
  mount,
  nextFrame,
  expectAccessible,
  itMeetsWcag,
} from "./helpers";

describe("loadingButton", () => {
  const { bau } = context;
  const { LoadingButton } = loadingButton(context);

  it("busy while loading, the spinner hidden from the screen readers", async () => {
    const loading = bau.state(false);
    const onclick = vi.fn();
    const el = mount(
      context.bau.tags.div(LoadingButton({ loading, onclick }, "Save"))
    );
    const button = () => el.querySelector("button");
    expect(button().getAttribute("aria-busy")).toBe("false");
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    expect(onclick).toHaveBeenCalledOnce();
    loading.val = true;
    await nextFrame();
    expect(button().getAttribute("aria-busy")).toBe("true");
    expect(button().querySelector("svg").getAttribute("aria-hidden")).toBe(
      "true"
    );
    expect(button().textContent).toBe("Save");
    await expectAccessible(el);
  });

  it("the button stays while it loads: the focus is kept", async () => {
    const loading = bau.state(false);
    const el = mount(
      LoadingButton(
        { loading, onclick: () => (loading.val = !loading.val) },
        "Save"
      )
    );
    const button = el;
    expect(button.querySelector("span").className).toBe("");
    button.focus();
    await userEvent.keyboard("{Enter}");
    await nextFrame();
    expect(button.isConnected).toBe(true);
    expect(document.activeElement).toBe(button);
    expect(button.getAttribute("aria-busy")).toBe("true");
    expect(button.querySelector("span").className).toBe("loading");
    expect(button.querySelector("svg").classList.contains("visibility")).toBe(
      true
    );
    await userEvent.keyboard("{Enter}");
    await nextFrame();
    expect(button.getAttribute("aria-busy")).toBe("false");
    expect(button.querySelector("svg").classList.contains("visibility")).toBe(
      false
    );
  });

  it("loading as a boolean", () => {
    const el = mount(LoadingButton({ loading: true }, "Save"));
    expect(el.getAttribute("aria-busy")).toBe("true");
  });

  itMeetsWcag((design) => LoadingButton({ ...design, loading: false }, "Save"));
});
