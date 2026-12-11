import { describe, it, expect } from "vitest";
import { userEvent } from "vitest/browser";

import textareaAutosize from "../textareaAutosize";
import { context, mount, expectAccessible, itMeetsWcag } from "./helpers";

describe("textareaAutosize", () => {
  const { TextareaAutosize } = textareaAutosize(context);

  it("a textarea that grows with its text", async () => {
    const el = mount(
      TextareaAutosize({ "aria-label": "Message", name: "message" })
    );
    const textarea = el.querySelector("textarea");
    expect(textarea.name).toBe("message");
    const height = textarea.offsetHeight;
    await userEvent.tab();
    expect(document.activeElement).toBe(textarea);
    await userEvent.keyboard("a{Enter}b{Enter}c{Enter}d{Enter}e");
    expect(textarea.value).toBe("a\nb\nc\nd\ne");
    expect(textarea.offsetHeight).toBeGreaterThan(height);
    await expectAccessible(el);
  });

  it("no props: a textarea of the default size", () => {
    const el = mount(TextareaAutosize());
    expect(el.querySelector("textarea")).not.toBe(null);
  });

  it("sized to its first value; the oninput given is called too", async () => {
    const lines = "a\nb\nc\nd\ne";
    const empty = mount(TextareaAutosize({ "aria-label": "Empty" }));
    let typed;
    const el = mount(
      TextareaAutosize({
        "aria-label": "Message",
        value: lines,
        oninput: (event) => (typed = event.target.value),
      })
    );
    const textarea = el.querySelector("textarea");
    expect(textarea.offsetHeight).toBeGreaterThan(
      empty.querySelector("textarea").offsetHeight
    );
    textarea.focus();
    await userEvent.keyboard("f");
    expect(typed).toBe(`${lines}f`);
  });

  it("its value a state: the size follows it", async () => {
    const value = context.bau.state("");
    const el = mount(TextareaAutosize({ "aria-label": "Message", value }));
    const textarea = el.querySelector("textarea");
    const height = textarea.offsetHeight;
    value.val = "a\nb\nc\nd";
    await new Promise(requestAnimationFrame);
    expect(textarea.value).toBe("a\nb\nc\nd");
    expect(textarea.offsetHeight).toBeGreaterThan(height);
  });

  itMeetsWcag((design) =>
    TextareaAutosize({ ...design, "aria-label": "Message" })
  );
});
