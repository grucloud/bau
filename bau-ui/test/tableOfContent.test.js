import { describe, it, expect } from "vitest";
import { userEvent } from "vitest/browser";

import tableOfContent from "../tableOfContent";
import { context, mount, nextFrame, expectAccessible } from "./helpers";

describe("tableOfContent", () => {
  const { article, h1, h2, h3, p, div } = context.bau.tags;
  const { TableOfContent } = tableOfContent(context);

  const Setup = () => {
    const contentEl = article(
      h1("Title"),
      h2({ id: "intro" }, "Intro"),
      p("Text"),
      h3("Sub section"),
      h2("Usage")
    );
    const el = mount(div(contentEl, TableOfContent({ contentEl })));
    const nav = el.querySelector("nav");
    const links = [...nav.querySelectorAll("a")];
    return { el, contentEl, nav, links };
  };

  it("a nav of links to the headings, nested by level", async () => {
    const { el, nav, links } = Setup();
    expect(nav.getAttribute("aria-label")).toBe("Table of contents");
    expect(links.map((a) => a.textContent)).toEqual([
      "Intro",
      "Sub section",
      "Usage",
    ]);
    expect(nav.querySelector("li li").textContent).toBe("Sub section");
    await expectAccessible(el);
  });

  it("a heading keeps its id; one without an id gets its text", async () => {
    const { contentEl, links } = Setup();
    expect(contentEl.querySelector("h2").id).toBe("intro");
    expect(links[0].getAttribute("href")).toBe("#intro");
    expect(contentEl.querySelector("h3").id).toBe("Sub section");
    expect(links[1].hash).toBe("#Sub%20section");
  });

  it("Enter on a link goes to its heading", async () => {
    const { links, contentEl } = Setup();
    links[2].focus();
    // The test page stays: the url gets the anchor
    await userEvent.keyboard("{Enter}");
    expect(decodeURIComponent(window.location.hash)).toBe("#Usage");
    expect(contentEl.querySelector("h2:last-of-type").id).toBe("Usage");
  });

  it("the heading read is the current location", async () => {
    const { links } = Setup();
    await nextFrame();
    window.dispatchEvent(new Event("scroll"));
    await new Promise((resolve) => setTimeout(resolve, 150));
    expect(links.map((a) => a.getAttribute("aria-current"))).toEqual([
      "location",
      "false",
      "false",
    ]);
  });

  it("a heading with a button is left out", () => {
    const { button } = context.bau.tags;
    const contentEl = article(h2("Kept"), h2("Left ", button("Edit")));
    const el = mount(div(contentEl, TableOfContent({ contentEl })));
    expect([...el.querySelectorAll("nav a")].map((a) => a.textContent)).toEqual(
      ["Kept"]
    );
  });

  it("no heading: no link, a scroll changes nothing", async () => {
    const contentEl = article(p("Text"));
    const el = mount(div(contentEl, TableOfContent({ contentEl })));
    await nextFrame();
    window.dispatchEvent(new Event("scroll"));
    await new Promise((resolve) => setTimeout(resolve, 150));
    expect(el.querySelectorAll("nav a")).toHaveLength(0);
  });

  it("calls user bauMounted and bauUnmounted callbacks", async () => {
    let mounted = 0;
    let unmounted = 0;
    const contentEl = article(p("Text"));
    const el = mount(
      TableOfContent({
        contentEl,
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
});
