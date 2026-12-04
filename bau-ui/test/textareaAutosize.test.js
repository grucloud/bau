import { describe, it, expect } from "vitest";
import { userEvent } from "vitest/browser";

import textareaAutosize from "../textareaAutosize";
import { context, mount, expectAccessible } from "./helpers";

describe("textareaAutosize", () => {
  const TextareaAutosize = textareaAutosize(context);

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
});
