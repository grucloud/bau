import { describe, it, expect } from "vitest";

import avatar from "../avatar";
import { context, mount, expectAccessible } from "./helpers";

// A 1 x 1 image, and one that fails to load
const pixel =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=";
const broken = "data:image/png;base64,broken";

const loaded = (img) =>
  new Promise((resolve) => {
    img.complete
      ? resolve()
      : img.addEventListener("load", resolve, { once: true });
    img.addEventListener("error", resolve, { once: true });
  });

describe("avatar", () => {
  const { Avatar } = avatar(context);

  it("an image with its alt text", async () => {
    const el = mount(Avatar({ src: pixel, alt: "Ada" }));
    const img = el.querySelector("img");
    expect(img.alt).toBe("Ada");
    await loaded(img);
    await new Promise(requestAnimationFrame);
    await expectAccessible(el);
  });

  it("each avatar its own state: a broken image does not hide the others", async () => {
    const ok = mount(Avatar({ src: pixel, alt: "Ada" }));
    const ko = mount(Avatar({ src: broken, alt: "Bob" }));
    await Promise.all([
      loaded(ok.querySelector("img")),
      loaded(ko.querySelector("img")),
    ]);
    await new Promise(requestAnimationFrame);
    await new Promise(requestAnimationFrame);
    expect(ok.querySelector("img").classList.contains("hide")).toBe(false);
    expect(ok.textContent).toBe("");
    expect(ko.querySelector("img").classList.contains("hide")).toBe(true);
    // The alt text is shown instead of the broken image
    expect(ko.textContent).toBe("Bob");
  });

  it("with a class: the image is shown once loaded", async () => {
    const el = mount(Avatar({ src: pixel, alt: "Ada", class: "custom" }));
    const img = el.querySelector("img");
    await loaded(img);
    await new Promise(requestAnimationFrame);
    expect(img.classList.contains("visible")).toBe(true);
    expect(img.classList.contains("custom")).toBe(true);
    expect(getComputedStyle(img).visibility).toBe("visible");
  });

  it("without props: the defaults", () => {
    expect(mount(Avatar()).isConnected).toBe(true);
  });
});
