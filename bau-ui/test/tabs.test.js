import { describe, it, expect, vi, beforeEach } from "vitest";
import { userEvent } from "vitest/browser";

import tabs from "../tabs";
import {
  context,
  mount,
  nextFrame,
  expectAccessible,
  expectFocusVisible,
  itMeetsWcag,
} from "./helpers";

describe("tabs", () => {
  const { div, p, button } = context.bau.tags;
  const enter2 = vi.fn();
  const exit1 = vi.fn();
  const tabDefs = [
    {
      name: "Tab1",
      Header: () => "One",
      Content: () => div(p("Content 1"), button("In 1")),
      exit: exit1,
    },
    {
      name: "Tab2",
      Header: () => "Two",
      Content: () => div(p("Content 2")),
      enter: enter2,
    },
    {
      name: "Tab Disabled",
      disabled: true,
      Header: () => "Disabled",
      Content: () => div(p("Content disabled")),
    },
    {
      name: "Tab4",
      Header: () => "Four",
      Content: () => div(p("Content 4")),
    },
  ];
  const { Tabs } = tabs(context, { tabDefs });

  // The tab shown is in the url
  beforeEach(() =>
    window.history.replaceState({}, "", window.location.pathname)
  );

  const Setup = () => {
    const el = mount(div(button("Before"), Tabs({}), button("Next")));
    const tablist = el.querySelector("[role=tablist]");
    const tabEls = [...el.querySelectorAll("[role=tab]")];
    const panel = el.querySelector("[role=tabpanel]");
    return { el, tablist, tabEls, panel };
  };

  it("a tablist of tabs, the selected one labels the tabpanel", async () => {
    const { el, tabEls, panel } = Setup();
    await nextFrame();
    expect(tabEls.map((tab) => tab.textContent)).toEqual([
      "One",
      "Two",
      "Disabled",
      "Four",
    ]);
    expect(tabEls.map((tab) => tab.getAttribute("aria-selected"))).toEqual([
      "true",
      "false",
      "false",
      "false",
    ]);
    expect(tabEls[2].getAttribute("aria-disabled")).toBe("true");
    expect(panel.getAttribute("aria-labelledby")).toBe(tabEls[0].id);
    expect(panel.textContent).toContain("Content 1");
    await expectAccessible(el);
  });

  it("a click selects a tab, in the url, without leaving the page", async () => {
    const { tabEls, panel } = Setup();
    await userEvent.click(tabEls[1]);
    await nextFrame();
    expect(new URLSearchParams(window.location.search).get("tabs")).toBe(
      "Tab2"
    );
    expect(tabEls[1].getAttribute("aria-selected")).toBe("true");
    expect(tabEls[0].getAttribute("aria-selected")).toBe("false");
    expect(panel.getAttribute("aria-labelledby")).toBe(tabEls[1].id);
    expect(panel.textContent).toContain("Content 2");
    expect(exit1).toHaveBeenCalled();
    expect(enter2).toHaveBeenCalled();
  });

  it("one Tab stop: the selected tab, then the panel content", async () => {
    const { el, tabEls } = Setup();
    await nextFrame();
    el.querySelector("button").focus();
    await userEvent.tab();
    expect(document.activeElement).toBe(tabEls[0]);
    expectFocusVisible(tabEls[0]);
    await userEvent.tab();
    expect(document.activeElement.textContent).toBe("In 1");
  });

  it("the arrow keys select the next tab, skip the disabled one, and wrap", async () => {
    const { tabEls, panel } = Setup();
    await nextFrame();
    tabEls[0].focus();
    await userEvent.keyboard("{ArrowRight}");
    await nextFrame();
    expect(document.activeElement).toBe(tabEls[1]);
    expect(tabEls[1].getAttribute("aria-selected")).toBe("true");
    expect(panel.textContent).toContain("Content 2");
    await userEvent.keyboard("{ArrowRight}");
    await nextFrame();
    expect(document.activeElement).toBe(tabEls[3]);
    await userEvent.keyboard("{ArrowRight}");
    await nextFrame();
    expect(document.activeElement).toBe(tabEls[0]);
    await userEvent.keyboard("{ArrowLeft}");
    await nextFrame();
    expect(document.activeElement).toBe(tabEls[3]);
    await userEvent.keyboard("{Home}");
    await nextFrame();
    expect(document.activeElement).toBe(tabEls[0]);
    await userEvent.keyboard("{End}");
    await nextFrame();
    expect(document.activeElement).toBe(tabEls[3]);
    expect(panel.textContent).toContain("Content 4");
    expect(tabEls[3].tabIndex).toBe(0);
    expect(tabEls[0].tabIndex).toBe(-1);
  });

  it("a disabled tab is not selected by a click", async () => {
    const { tabEls, panel } = Setup();
    tabEls[2].click();
    await nextFrame();
    expect(tabEls[2].getAttribute("aria-selected")).toBe("false");
    expect(panel.textContent).toContain("Content 1");
  });

  it("the url selects the tab", async () => {
    window.history.replaceState({}, "", "?tabs=Tab4");
    const { tabEls } = Setup();
    await nextFrame();
    expect(tabEls[3].getAttribute("aria-selected")).toBe("true");
  });

  it("a tab added and removed, its enter and exit called", async () => {
    const { el, tablist } = Setup();
    const root = el.querySelector(".tabs");
    const enter = vi.fn();
    const exit = vi.fn();
    root.dispatchEvent(
      new CustomEvent("tab.add", {
        detail: { tab: { name: "Tab5", Header: () => "Five", enter, exit } },
      })
    );
    await nextFrame();
    expect(enter).toHaveBeenCalled();
    expect(tablist.textContent).toContain("Five");
    // A tab without content shows nothing
    tablist.querySelectorAll("[role=tab]")[4].click();
    await nextFrame();
    expect(el.querySelector("[role=tabpanel]").textContent).toBe("");
    root.dispatchEvent(
      new CustomEvent("tab.remove", { detail: { tabName: "Tab5" } })
    );
    await nextFrame();
    expect(exit).toHaveBeenCalled();
    expect(tablist.textContent).not.toContain("Five");
    // The first tab stays
    root.dispatchEvent(
      new CustomEvent("tab.remove", { detail: { tabName: "Tab1" } })
    );
    await nextFrame();
    expect(tablist.textContent).toContain("One");
  });

  it("a click with a modifier key is left to the browser", async () => {
    const { tabEls } = Setup();
    let defaultPrevented;
    const listener = (event) => {
      defaultPrevented = event.defaultPrevented;
      event.preventDefault();
    };
    window.addEventListener("click", listener);
    tabEls[1].dispatchEvent(
      new MouseEvent("click", {
        bubbles: true,
        cancelable: true,
        ctrlKey: true,
      })
    );
    window.removeEventListener("click", listener);
    expect(defaultPrevented).toBe(false);
    await nextFrame();
    expect(tabEls[0].getAttribute("aria-selected")).toBe("true");
  });

  it("the url changes: back, another path, no url", async () => {
    const { tabEls } = Setup();
    await nextFrame();
    await userEvent.click(tabEls[1]);
    await nextFrame();
    window.history.back();
    await vi.waitFor(() =>
      expect(tabEls[0].getAttribute("aria-selected")).toBe("true")
    );
    const path = window.location.pathname + window.location.search;
    window.history.pushState({}, "", `${path}&other`);
    window.history.pushState({}, "");
    expect(tabEls[0].getAttribute("aria-selected")).toBe("true");
  });

  // Without the first tab: its button, the browser's own, is out of the
  // scope of the component
  itMeetsWcag(tabs(context, { tabDefs: tabDefs.slice(1) }).Tabs);

  it("without props: the defaults", () => {
    expect(mount(Tabs()).isConnected).toBe(true);
  });
});
