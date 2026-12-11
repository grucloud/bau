import { describe, it, expect, vi } from "vitest";
import { page, userEvent } from "vitest/browser";

import zoomableImage from "../zoomableImage";
import { context, mount, nextFrame, itMeetsWcag } from "./helpers";

describe("zoomableImage", () => {
  // An image of width x height, drawn
  const imageOf = (width, height) => {
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, "#123");
    gradient.addColorStop(1, "#9cf");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
    return canvas.toDataURL();
  };
  const big = imageOf(800, 400);
  const { ZoomableImage } = zoomableImage(context);

  // A frame of 402 x 202 px with its border: 400 x 200 inside
  const Setup = async ({
    src = big,
    style = "width: 402px; height: 202px",
  } = {}) => {
    const el = mount(ZoomableImage({ src, alt: "Chart", style }));
    const image = el.querySelector("img");
    await vi.waitFor(() => expect(image.style.width).not.toBe(""));
    return { el, image };
  };
  const sizeOf = (image) => [
    parseFloat(image.style.width),
    parseFloat(image.style.height),
  ];
  const status = (el) => el.querySelector(".status").textContent;
  // Where the point at x, y of the frame is in the image, at zoom 1 px
  const imagePoint = (el, image, x, y) => {
    const box = image.getBoundingClientRect();
    const frame = el.getBoundingClientRect();
    const zoom = parseFloat(image.style.width) / 400;
    return [
      (frame.left + 1 + x - box.left) / zoom,
      (frame.top + 1 + y - box.top) / zoom,
    ];
  };

  it("fits the image in its frame, a small one at its size", async () => {
    const { el, image } = await Setup();
    expect(sizeOf(image)).toEqual([400, 200]);
    expect(status(el)).toBe("100% zoom");
    await expect
      .element(page.getByRole("region", { name: "Chart, zoomable image" }))
      .toBeVisible();
    expect(el.getAttribute("aria-describedby")).toBe(
      el.querySelector(".hint").id
    );

    const small = await Setup({ src: imageOf(100, 50) });
    expect(sizeOf(small.image)).toEqual([100, 50]);
    // In the middle
    const frame = small.el.getBoundingClientRect();
    const box = small.image.getBoundingClientRect();
    expect(box.left - frame.left).toBeCloseTo(1 + 150, 0);
  });

  it("zooms in at the point clicked, then fits", async () => {
    const { el, image } = await Setup();
    const frame = el.getBoundingClientRect();
    const before = imagePoint(el, image, 300, 50);
    el.dispatchEvent(
      new MouseEvent("click", {
        clientX: frame.left + 1 + 300,
        clientY: frame.top + 1 + 50,
        detail: 1,
        bubbles: true,
      })
    );
    expect(sizeOf(image)).toEqual([800, 400]);
    // The point clicked stays under the mouse
    const after = imagePoint(el, image, 300, 50);
    expect(after[0]).toBeCloseTo(before[0], 0);
    expect(after[1]).toBeCloseTo(before[1], 0);
    await nextFrame();
    expect(el.classList.contains("zoomed")).toBe(true);
    expect(status(el)).toBe("200% zoom");
    // A double click: the first click zoomed
    el.dispatchEvent(new MouseEvent("click", { detail: 2, bubbles: true }));
    expect(sizeOf(image)).toEqual([800, 400]);
    el.click();
    expect(sizeOf(image)).toEqual([400, 200]);
    expect(el.scrollLeft).toBe(0);
  });

  it("zooms with the keyboard", async () => {
    const { el, image } = await Setup();
    el.focus();
    const key = async (name) => {
      await userEvent.keyboard(name);
      return sizeOf(image)[0];
    };
    expect(await key("{Enter}")).toBe(800);
    expect(await key(" ")).toBe(400);
    expect(await key("+")).toBe(600);
    expect(await key("=")).toBe(900);
    expect(await key("-")).toBe(600);
    expect(await key("0")).toBe(400);
    // Fitted: no less
    expect(await key("-")).toBe(400);
    // 8 at most
    for (let i = 0; i < 8; i++) await key("+");
    expect(sizeOf(image)[0]).toBe(3200);
    // Other keys, or with a modifier: not for the image
    expect(await key("a")).toBe(3200);
    expect(await key("{Control>}0{/Control}")).toBe(3200);
    const repeat = new KeyboardEvent("keydown", {
      key: "0",
      repeat: true,
      cancelable: true,
    });
    el.dispatchEvent(repeat);
    expect(sizeOf(image)[0]).toBe(3200);
    expect(repeat.defaultPrevented).toBe(true);
  });

  it("zooms with ctrl and the wheel, a pinch; scrolls with the wheel", async () => {
    const { el, image } = await Setup();
    const wheel = (init) => {
      const event = new WheelEvent("wheel", {
        bubbles: true,
        cancelable: true,
        ...init,
      });
      el.dispatchEvent(event);
      return event;
    };
    expect(wheel({ deltaY: -100 }).defaultPrevented).toBe(false);
    expect(sizeOf(image)[0]).toBe(400);
    expect(wheel({ ctrlKey: true, deltaX: 10 }).defaultPrevented).toBe(false);
    const pinch = wheel({ ctrlKey: true, deltaY: -50 });
    expect(pinch.defaultPrevented).toBe(true);
    expect(sizeOf(image)[0]).toBeCloseTo(400 * Math.exp(0.5), 3);
  });

  it("drags the image zoomed, with the mouse", async () => {
    const { el, image } = await Setup();
    // A pointer of a synthetic event can not be captured
    const captured = [];
    el.setPointerCapture = (id) => captured.push(id);
    const pointer = (type, init) =>
      el.dispatchEvent(
        new PointerEvent(type, {
          pointerId: 1,
          pointerType: "mouse",
          button: 0,
          bubbles: true,
          ...init,
        })
      );
    // Fitted: nothing to drag
    pointer("pointerdown", { clientX: 100, clientY: 100 });
    expect(captured).toEqual([]);

    el.click();
    await nextFrame();
    const { scrollLeft, scrollTop } = el;
    pointer("pointerdown", { clientX: 100, clientY: 100 });
    expect(captured).toEqual([1]);
    await nextFrame();
    expect(el.classList.contains("dragging")).toBe(true);
    // Another pointer, a touch: not the drag
    pointer("pointermove", { pointerId: 2, clientX: 0, clientY: 0 });
    pointer("pointerdown", { pointerId: 3, pointerType: "touch" });
    pointer("pointerdown", { pointerId: 4, button: 2 });
    expect(el.scrollLeft).toBe(scrollLeft);
    pointer("pointermove", { clientX: 60, clientY: 80 });
    expect(el.scrollLeft).toBe(scrollLeft + 40);
    expect(el.scrollTop).toBe(scrollTop + 20);
    pointer("pointerup", { pointerId: 2 });
    pointer("pointerup", {});
    await nextFrame();
    expect(el.classList.contains("dragging")).toBe(false);
    // The click at the end of the drag: still zoomed
    el.click();
    expect(sizeOf(image)[0]).toBe(800);
    // Moved by a few px: a click
    pointer("pointerdown", { clientX: 100, clientY: 100 });
    pointer("pointermove", { clientX: 102, clientY: 101 });
    pointer("pointerup", {});
    el.click();
    expect(sizeOf(image)[0]).toBe(400);
    el.click();
    // A drag lost: ended
    pointer("pointerdown", { clientX: 100, clientY: 100 });
    pointer("lostpointercapture", {});
    pointer("pointermove", { clientX: 0, clientY: 0 });
    el.click();
    expect(sizeOf(image)[0]).toBe(400);
  });

  it("fits again when its frame is resized", async () => {
    const { el, image } = await Setup();
    el.click();
    el.style.width = "202px";
    await vi.waitFor(() => expect(sizeOf(image)).toEqual([200, 100]));
    await nextFrame();
    expect(el.classList.contains("zoomed")).toBe(false);
    el.remove();
  });

  it("does nothing before the image is loaded", async () => {
    const el = mount(
      zoomableImage(context, { class: "mine" }).ZoomableImage({
        src: big,
        alt: "Chart",
      })
    );
    expect(el.classList.contains("mine")).toBe(true);
    el.click();
    expect(el.querySelector("img").style.width).toBe("");
  });

  it("calls user bauMounted and bauUnmounted callbacks", async () => {
    let mounted = 0;
    let unmounted = 0;
    const el = mount(
      ZoomableImage({
        src: big,
        alt: "Chart",
        bauMounted: () => mounted++,
        bauUnmounted: () => unmounted++,
      })
    );
    await nextFrame();
    expect(mounted).toBe(1);
    el.remove();
    await nextFrame();
    expect(unmounted).toBe(1);
  });

  itMeetsWcag((design) => ZoomableImage({ ...design, src: big, alt: "Chart" }));
});
