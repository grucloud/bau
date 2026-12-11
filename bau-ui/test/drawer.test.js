import { describe, it, expect } from "vitest";
import { userEvent } from "vitest/browser";

import drawer from "../drawer";
import button from "../button";
import { context, mount, nextFrame, expectAccessible } from "./helpers";

describe("drawer", () => {
  const { bau } = context;
  const { div, nav, a } = bau.tags;
  const { Drawer } = drawer(context);
  const { Button } = button(context);

  const App = () => {
    const openState = bau.state(false);
    const el = div(
      Button({ onclick: () => (openState.val = !openState.val) }, "Menu"),
      Drawer(
        { openState, "aria-label": "Menu" },
        nav(a({ href: "/home" }, "Home"), a({ href: "/about" }, "About"))
      ),
      Button("Next")
    );
    return { el, openState };
  };

  it("closed: its links are out of the Tab order", async () => {
    const { el } = App();
    mount(el);
    await userEvent.tab();
    expect(document.activeElement.textContent).toBe("Menu");
    // Over the links of the closed drawer
    await userEvent.tab();
    expect(document.activeElement.textContent).toBe("Next");
  });

  it("opened: the focus goes in; Escape closes it and gives the focus back", async () => {
    const { el, openState } = App();
    mount(el);
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    await nextFrame();
    expect(openState.val).toBe(true);
    expect(document.activeElement.textContent).toBe("Home");
    await expectAccessible(el);
    await userEvent.keyboard("{Escape}");
    await nextFrame();
    expect(openState.val).toBe(false);
    expect(document.activeElement.textContent).toBe("Menu");
  });

  it("a click on the overlay closes it", async () => {
    const { el, openState } = App();
    mount(el);
    openState.val = true;
    await nextFrame();
    el.querySelector(".overlay").click();
    expect(openState.val).toBe(false);
  });

  it("the other keys, or Escape closed, do nothing; closed from outside, the focus stays", async () => {
    const { el, openState } = App();
    mount(el);
    const [menu, next] = el.querySelectorAll(":scope > button");
    menu.focus();
    await userEvent.keyboard("{Escape}");
    expect(openState.val).toBe(false);
    await userEvent.keyboard("{Enter}");
    await nextFrame();
    await userEvent.keyboard("a");
    expect(openState.val).toBe(true);
    next.focus();
    openState.val = false;
    await nextFrame();
    expect(document.activeElement).toBe(next);
  });

  it("open: Tab goes round its links, the focus stays in", async () => {
    const { el } = App();
    mount(el);
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    await nextFrame();
    expect(document.activeElement.textContent).toBe("Home");
    await userEvent.tab();
    expect(document.activeElement.textContent).toBe("About");
    await userEvent.tab();
    expect(document.activeElement.textContent).toBe("Home");
    await userEvent.tab({ shift: true });
    expect(document.activeElement.textContent).toBe("About");
  });
});
