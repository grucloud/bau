import { describe, it, expect } from "vitest";
import { userEvent } from "vitest/browser";

import carousel from "../carousel";
import button from "../button";
import { context, mount, nextFrame, expectAccessible } from "./helpers";

describe("carousel", () => {
  const { div, a, span } = context.bau.tags;
  const { Carousel } = carousel(context);
  const { Button } = button(context);
  const slides = ["One", "Two", "Three"];
  const Slide = (name) => div(a({ href: `/${name}` }, name));
  const shown = (el) =>
    [...el.querySelectorAll("[aria-roledescription=slide]")].findIndex(
      (s) => !s.inert
    );

  it("a carousel of slides, the slides out of view out of reach", async () => {
    const el = mount(
      Carousel({
        slides,
        Slide,
        Previous: () => Button("◀"),
        Next: () => Button("▶"),
      })
    );
    expect(el.getAttribute("role")).toBe("region");
    expect(el.getAttribute("aria-roledescription")).toBe("carousel");
    const slideEls = el.querySelectorAll("[aria-roledescription=slide]");
    expect([...slideEls].map((s) => s.getAttribute("aria-label"))).toEqual([
      "1 of 3",
      "2 of 3",
      "3 of 3",
    ]);
    expect(shown(el)).toBe(0);
    await expectAccessible(el);
  });

  it("its buttons, named, move with the keyboard; Tab skips the hidden slides", async () => {
    const el = mount(
      Carousel({
        slides,
        Slide,
        Previous: () => Button("◀"),
        Next: () => Button("▶"),
      })
    );
    const [previous, next] = el.querySelectorAll("button");
    expect(previous.getAttribute("aria-label")).toBe("Previous slide");
    expect(next.getAttribute("aria-label")).toBe("Next slide");
    await userEvent.tab();
    await userEvent.tab();
    expect(document.activeElement).toBe(next);
    await userEvent.keyboard("{Enter}");
    await nextFrame();
    expect(shown(el)).toBe(1);
    await userEvent.tab();
    expect(document.activeElement.textContent).toBe("Two");
    previous.focus();
    await userEvent.keyboard("{Enter}{Enter}");
    await nextFrame();
    expect(shown(el)).toBe(2);
  });

  it("controls without a button are the buttons; each carousel its own slide", async () => {
    const first = mount(
      Carousel({
        slides,
        Slide,
        Previous: () => span("<"),
        Next: () => span(">"),
      })
    );
    const second = mount(
      Carousel({
        slides,
        Slide,
        Previous: () => span("<"),
        Next: () => span(">"),
      })
    );
    const next = first.querySelector(".control-next");
    expect(next.getAttribute("role")).toBe("button");
    expect(next.getAttribute("aria-label")).toBe("Next slide");
    next.focus();
    await userEvent.keyboard(" ");
    await nextFrame();
    expect(shown(first)).toBe(1);
    expect(shown(second)).toBe(0);
    await expectAccessible(first);
  });

  it("Next on the last slide goes back to the first", async () => {
    const el = mount(
      Carousel({
        slides,
        Slide,
        Previous: () => Button("◀"),
        Next: () => Button("▶"),
      })
    );
    const next = el.querySelector(".control-next button");
    slides.forEach(() => next.click());
    await nextFrame();
    const shown = [
      ...el.querySelectorAll("[aria-roledescription=slide]"),
    ].filter((slide) => !slide.inert);
    expect(shown.map((slide) => slide.getAttribute("aria-label"))).toEqual([
      `1 of ${slides.length}`,
    ]);
  });
});
