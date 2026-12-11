import { describe, it, expect } from "vitest";
import { userEvent } from "vitest/browser";

import fileInput from "../fileInput";
import {
  context,
  mount,
  expectAccessible,
  expectFocusVisible,
  itMeetsWcag,
} from "./helpers";

describe("fileInput", () => {
  const { span } = context.bau.tags;
  const { FileInput } = fileInput(context);
  const Component = () => span("Choose a file");

  it("a file input in its label, reached with Tab, the label shows the focus", async () => {
    const el = mount(FileInput({ Component, name: "file" }));
    const input = el.querySelector("input");
    expect(input.type).toBe("file");
    await userEvent.tab();
    expect(document.activeElement).toBe(input);
    expectFocusVisible(el.querySelector("label"));
    await expectAccessible(el);
  });

  it("disabled", () => {
    const el = mount(FileInput({ Component, disabled: true }));
    expect(el.querySelector("input").disabled).toBe(true);
  });

  itMeetsWcag((design) => FileInput({ ...design, Component }));
});
