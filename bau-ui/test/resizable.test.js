import { describe, it, expect } from "vitest";
import { userEvent } from "vitest/browser";

import resizable from "../resizable";
import { context, mount, nextFrame, expectAccessible } from "./helpers";

describe("resizable", () => {
  const Setup = (direction) => {
    const { PanelGroup, Panel, Handle } = resizable(context, { direction });
    const style =
      direction == "horizontal"
        ? "display: flex; width: 420px; height: 100px"
        : "display: flex; flex-direction: column; height: 420px";
    return mount(
      PanelGroup(
        { style },
        Panel(
          {
            style: direction == "horizontal" ? "width: 200px" : "height: 200px",
          },
          "One"
        ),
        Handle(),
        Panel(
          {
            style: direction == "horizontal" ? "width: 200px" : "height: 200px",
          },
          "Two"
        )
      )
    );
  };

  it("a handle reached with Tab, its value the share of the first panel", async () => {
    const el = Setup("horizontal");
    await nextFrame();
    const handle = el.querySelector("[role=separator]");
    expect(handle.getAttribute("aria-orientation")).toBe("vertical");
    expect(handle.getAttribute("aria-valuenow")).toBe("50");
    await userEvent.tab();
    expect(document.activeElement).toBe(handle);
    await expectAccessible(el);
  });

  it("horizontal: the left and right arrows move it", async () => {
    const el = Setup("horizontal");
    await nextFrame();
    const [one, , two] = el.children;
    await userEvent.tab();
    await userEvent.keyboard("{ArrowRight}{ArrowRight}");
    expect(one.getBoundingClientRect().width).toBe(220);
    expect(two.getBoundingClientRect().width).toBe(180);
    expect(
      el.querySelector("[role=separator]").getAttribute("aria-valuenow")
    ).toBe("55");
    await userEvent.keyboard("{ArrowLeft}");
    expect(one.getBoundingClientRect().width).toBe(210);
  });

  it("vertical: the up and down arrows move it", async () => {
    const el = Setup("vertical");
    await nextFrame();
    const [one] = el.children;
    const handle = el.querySelector("[role=separator]");
    expect(handle.getAttribute("aria-orientation")).toBe("horizontal");
    await userEvent.tab();
    await userEvent.keyboard("{ArrowUp}");
    expect(one.getBoundingClientRect().height).toBe(190);
  });

  // A drag with the mouse: down on the handle, moves and up on the document
  const drag = (handle, { x = 0, y = 0 }) => {
    const { left, top } = handle.getBoundingClientRect();
    const at = (dx, dy) => ({
      bubbles: true,
      clientX: left + dx,
      clientY: top + dy,
    });
    handle.dispatchEvent(new MouseEvent("mousedown", at(0, 0)));
    document.dispatchEvent(new MouseEvent("mousemove", at(x, y)));
    document.dispatchEvent(new MouseEvent("mouseup", at(x, y)));
  };

  it("horizontal: a drag resizes both panels", async () => {
    const el = Setup("horizontal");
    await nextFrame();
    const [one, handle, two] = el.children;
    drag(handle, { x: 40 });
    expect(one.getBoundingClientRect().width).toBe(240);
    expect(two.getBoundingClientRect().width).toBe(160);
    expect(handle.getAttribute("aria-valuenow")).toBe("60");
    expect(el.style.cursor).toBe("");
    // Released: a move does nothing
    document.dispatchEvent(new MouseEvent("mousemove", { clientX: 0 }));
    expect(one.getBoundingClientRect().width).toBe(240);
  });

  it("vertical: a drag resizes both panels", async () => {
    const el = Setup("vertical");
    await nextFrame();
    const [one, handle, two] = el.children;
    drag(handle, { y: -50 });
    expect(one.getBoundingClientRect().height).toBe(150);
    expect(two.getBoundingClientRect().height).toBe(250);
  });

  it("a handle at an end: one panel resized, no value", async () => {
    const { PanelGroup, Panel, Handle } = resizable(context);
    const el = mount(
      PanelGroup(
        { style: "display: flex; width: 420px" },
        Handle(),
        Panel({ style: "width: 200px" }, "One")
      )
    );
    await nextFrame();
    const [handle, one] = el.children;
    expect(handle.hasAttribute("aria-valuenow")).toBe(false);
    drag(handle, { x: 20 });
    expect(one.getBoundingClientRect().width).toBe(180);
  });

  it("vertical, at an end: the panel before is resized", async () => {
    const { PanelGroup, Panel, Handle } = resizable(context, {
      direction: "vertical",
    });
    const el = mount(
      PanelGroup(
        { style: "display: flex; flex-direction: column; height: 420px" },
        Panel({ style: "height: 200px" }, "One"),
        Handle()
      )
    );
    await nextFrame();
    const [one, handle] = el.children;
    drag(handle, { y: 30 });
    expect(one.getBoundingClientRect().height).toBe(230);
  });

  it("a handle at the other end: the panel after, or before, is resized", async () => {
    const horizontal = resizable(context);
    const h = mount(
      horizontal.PanelGroup(
        { style: "display: flex; width: 420px" },
        horizontal.Panel({ style: "width: 200px" }, "One"),
        horizontal.Handle()
      )
    );
    const vertical = resizable(context, { direction: "vertical" });
    const v = mount(
      vertical.PanelGroup(
        { style: "display: flex; flex-direction: column; height: 420px" },
        vertical.Handle(),
        vertical.Panel({ style: "height: 200px" }, "One")
      )
    );
    await nextFrame();
    drag(h.children[1], { x: 20 });
    expect(h.children[0].getBoundingClientRect().width).toBe(220);
    drag(v.children[0], { y: 30 });
    expect(v.children[1].getBoundingClientRect().height).toBe(170);
  });

  it("the other keys do nothing", async () => {
    const el = Setup("horizontal");
    await nextFrame();
    const [one, handle] = el.children;
    handle.focus();
    await userEvent.keyboard("{ArrowUp}a");
    expect(one.getBoundingClientRect().width).toBe(200);
  });

  it("calls user bauMounted callback on Handle", async () => {
    let mounted = 0;
    const { PanelGroup, Panel, Handle } = resizable(context);
    mount(
      PanelGroup(
        {},
        Panel({ style: "width: 200px" }, "One"),
        Handle({ bauMounted: () => mounted++ }),
        Panel({ style: "width: 200px" }, "Two")
      )
    );
    await nextFrame();
    expect(mounted).toBe(1);
  });
});
