import { describe, it, expect, vi } from "vitest";
import { page } from "vitest/browser";

import copyButton from "../copyButton";
import { context, mount, nextFrame, itMeetsWcag } from "./helpers";

describe("copyButton", () => {
  const clipboard = (writeText) =>
    vi.spyOn(navigator.clipboard, "writeText").mockImplementation(writeText);

  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  it("copies the text, shows it for a while", async () => {
    const writeText = clipboard(async () => {});
    const { CopyButton } = copyButton(context);
    const el = mount(CopyButton({ text: "hello", timeout: 300 }));
    await nextFrame();
    const btn = page.getByRole("button", { name: "Copy" });
    await expect.element(btn).toBeVisible();
    expect(el.getAttribute("title")).toBe("Copy");
    expect(el.querySelector("rect")).not.toBeNull();

    el.click();
    await vi.waitFor(() => expect(el.dataset.status == "copied").toBe(true));
    await nextFrame();
    expect(writeText).toHaveBeenCalledWith("hello");
    expect(el.querySelector("[role=status]").textContent).toBe("Copied");
    expect(el.querySelector("rect")).toBeNull();
    // Clicked again: shown for the whole time again
    await sleep(200);
    el.click();
    await sleep(200);
    expect(el.dataset.status == "copied").toBe(true);
    await vi.waitFor(() => expect(el.dataset.status == "copied").toBe(false));
    await nextFrame();
    expect(el.querySelector("[role=status]").textContent).toBe("");
  });

  it("copies the text of a function, read at the click", async () => {
    const writeText = clipboard(async () => {});
    let text = "first";
    const { CopyButton } = copyButton(context, { class: "mine" });
    const el = mount(
      CopyButton({ text: () => text, label: "Copy the message", timeout: 10 })
    );
    text = "second";
    el.click();
    await nextFrame();
    expect(writeText).toHaveBeenCalledWith("second");
    expect(el.getAttribute("aria-label")).toBe("Copy the message");
    expect(el.classList.contains("mine")).toBe(true);
  });

  it("shows a failure: no access to the clipboard", async () => {
    clipboard(async () => {
      throw new DOMException("Denied", "NotAllowedError");
    });
    const el = mount(copyButton(context).CopyButton({ text: "hello" }));
    el.click();
    await vi.waitFor(() => expect(el.dataset.status == "failed").toBe(true));
    await nextFrame();
    expect(el.querySelector("[role=status]").textContent).toBe("Copy failed");
  });

  itMeetsWcag((design) =>
    copyButton(context).CopyButton({ ...design, text: "hello" })
  );
});
