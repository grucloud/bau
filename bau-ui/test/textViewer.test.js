import { describe, it, expect, vi } from "vitest";
import { page } from "vitest/browser";

import textViewer from "../textViewer";
import { context, mount, nextFrame, itMeetsWcag } from "./helpers";

describe("textViewer", () => {
  // A log of 10,000 lines
  const log = Array.from(
    { length: 10000 },
    (_, i) => `${i + 1} INFO request ${i}`
  ).join("\n");
  const linesOf = (el) =>
    [...el.querySelectorAll(".line")].map((line) => line.textContent);

  it("shows the lines in view, numbered, and their count", async () => {
    const { TextViewer } = textViewer(context);
    const el = mount(TextViewer({ text: `${log}\n`, title: "app.log" }));
    await nextFrame();
    await nextFrame();
    expect(el.querySelector("header").textContent).toContain("app.log");
    expect(el.querySelector(".count").textContent).toBe(
      `${(10000).toLocaleString()} lines`
    );
    const shown = linesOf(el);
    expect(shown[0]).toBe("11 INFO request 0");
    expect(shown.length).toBeLessThan(40);
    await expect
      .element(page.getByRole("region", { name: "app.log" }))
      .toBeVisible();
    // The numbers are not read
    expect(el.querySelector(".number").getAttribute("aria-hidden")).toBe(
      "true"
    );
  });

  it("scrolls long lines sideways, or wraps them", async () => {
    const text = `short\n${"long ".repeat(100)}\n\tend`;
    const { TextViewer } = textViewer(context);
    const el = mount(TextViewer({ text, style: "width: 20rem" }));
    await nextFrame();
    await nextFrame();
    const list = el.querySelector(".virtualList");
    expect(list.scrollWidth).toBeGreaterThan(list.clientWidth);
    const rows = el.querySelectorAll("li");
    expect(rows[1].getBoundingClientRect().height).toBe(20);
    expect(el.getAttribute("style")).toContain("--columns: 500");

    const wrapped = mount(
      textViewer(context).TextViewer({
        text,
        wrap: true,
        style: "width: 20rem",
      })
    );
    await nextFrame();
    await nextFrame();
    const wrappedList = wrapped.querySelector(".virtualList");
    expect(wrappedList.scrollWidth).toBe(wrappedList.clientWidth);
    expect(
      wrapped.querySelectorAll("li")[1].getBoundingClientRect().height
    ).toBeGreaterThan(40);
  });

  it("reveals a line, highlighted, in the middle of the view", async () => {
    const { TextViewer, revealLine } = textViewer(context);
    const el = mount(TextViewer({ text: log }));
    await nextFrame();
    await revealLine({ line: 5000 });
    await nextFrame();
    const line = el.querySelector(".revealed");
    expect(line.textContent).toBe("50005000 INFO request 4999");
    const list = el.querySelector(".virtualList").getBoundingClientRect();
    const { top, bottom } = line.getBoundingClientRect();
    expect(
      Math.abs((top + bottom) / 2 - (list.top + list.bottom) / 2)
    ).toBeLessThan(20);
    // Another text: nothing revealed
    TextViewer({ text: "a" });
    await nextFrame();
    expect(el.querySelector(".revealed")).toBeNull();
  });

  it("copies the whole text, not only the lines in view", async () => {
    const writeText = vi
      .spyOn(navigator.clipboard, "writeText")
      .mockImplementation(async () => {});
    const { TextViewer } = textViewer(context, { class: "mine" });
    const el = mount(TextViewer({ text: log, style: "height: 10rem" }));
    expect(el.classList.contains("mine")).toBe(true);
    expect(el.getAttribute("style")).toContain("height: 10rem");
    await page.getByRole("button", { name: "Copy all" }).click();
    expect(writeText).toHaveBeenCalledWith(log);
  });

  it("counts the lines: none, one, line endings", async () => {
    const count = (text) =>
      mount(textViewer(context).TextViewer({ text })).querySelector(".count")
        .textContent;
    expect(count("")).toBe("0 lines");
    expect(count("one\n")).toBe("1 line");
    expect(count("a\r\nb\rc\n\n")).toBe("4 lines");
    // A tab is 4 characters wide
    const tabs = mount(textViewer(context).TextViewer({ text: "ab\n\t\tc" }));
    expect(tabs.getAttribute("style")).toContain("--columns: 9");
  });

  itMeetsWcag((design) =>
    textViewer(context).TextViewer({ ...design, text: "a\nb", title: "notes" })
  );
});
