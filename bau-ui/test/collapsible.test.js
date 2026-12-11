import { describe, it, expect } from "vitest";
import { userEvent } from "vitest/browser";

import collapsible from "../collapsible";
import button from "../button";
import {
  context,
  mount,
  nextFrame,
  expectAccessible,
  itMeetsWcag,
} from "./helpers";

describe("collapsible", () => {
  const { div, span, a } = context.bau.tags;
  const { Collapsible } = collapsible(context);
  const { Button } = button(context);
  const Content = () => div(a({ href: "#inside" }, "A link inside"));

  it("a header with a button: the button tells and toggles the state", async () => {
    const el = mount(Collapsible({ Header: () => Button("Details"), Content }));
    const control = el.querySelector("button");
    const content = el.querySelector(".content");
    expect(control.getAttribute("aria-expanded")).toBe("false");
    expect(control.getAttribute("aria-controls")).toBe(content.id);
    await userEvent.tab();
    expect(document.activeElement).toBe(control);
    await userEvent.keyboard("{Enter}");
    await nextFrame();
    expect(control.getAttribute("aria-expanded")).toBe("true");
    await userEvent.keyboard(" ");
    await nextFrame();
    expect(control.getAttribute("aria-expanded")).toBe("false");
    await expectAccessible(el);
  });

  it("a header with a text: the header is the button", async () => {
    const el = mount(Collapsible({ Header: () => span("Details"), Content }));
    const header = el.querySelector(".header");
    expect(header.getAttribute("role")).toBe("button");
    expect(header.getAttribute("aria-expanded")).toBe("false");
    await userEvent.tab();
    expect(document.activeElement).toBe(header);
    await userEvent.keyboard("{Enter}");
    await nextFrame();
    expect(header.getAttribute("aria-expanded")).toBe("true");
    await expectAccessible(el);
  });

  it("closed: its content is out of the Tab order; open: in it", async () => {
    const el = mount(Collapsible({ Header: () => Button("Details"), Content }));
    await userEvent.tab();
    await userEvent.tab();
    expect(document.activeElement.textContent).not.toBe("A link inside");
    el.querySelector("button").click();
    await nextFrame();
    el.querySelector("button").focus();
    await userEvent.tab();
    expect(document.activeElement.textContent).toBe("A link inside");
  });

  it("expanded at first", async () => {
    const el = mount(
      Collapsible({ expanded: true, Header: () => Button("Details"), Content })
    );
    expect(el.querySelector("button").getAttribute("aria-expanded")).toBe(
      "true"
    );
    await expectAccessible(el);
  });

  it("a header without content, or a text header: no button to expand", async () => {
    const { Collapsible } = collapsible(context);
    const el = mount(Collapsible({ Header: () => "Title" }));
    const header = el.querySelector(".header");
    expect(header.getAttribute("role")).toBe(null);
    expect(header.className).toBe("header");
    const text = mount(
      Collapsible({ Header: () => "Text", Content: () => "Content" })
    );
    const button = text.querySelector("[role=button]");
    button.focus();
    await userEvent.keyboard("a");
    expect(button.getAttribute("aria-expanded")).toBe("false");
    await userEvent.keyboard("{Enter}");
    expect(button.getAttribute("aria-expanded")).toBe("true");
  });

  itMeetsWcag((design) =>
    Collapsible({ ...design, Header: () => "Header", Content })
  );
});
