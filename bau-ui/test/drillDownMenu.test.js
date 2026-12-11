import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { userEvent } from "vitest/browser";

import drillDownMenu from "../drillDownMenu";
import { context, mount, nextFrame, expectAccessible } from "./helpers";

describe("drillDownMenu", () => {
  const { div, button } = context.bau.tags;

  // The links are left to the router of the app: the test page stays
  const preventDefault = (event) => event.preventDefault();
  beforeAll(() => window.addEventListener("click", preventDefault, true));
  afterAll(() => window.removeEventListener("click", preventDefault, true));

  const tree = {
    data: { name: "Root", href: "#root" },
    children: [
      {
        data: { name: "Menu 1", href: "#menu1" },
        children: [
          { data: { name: "Sub 11", href: "#sub11" } },
          { data: { name: "Sub 12", href: "#sub12" } },
        ],
      },
      { data: { name: "Menu 2", href: "#menu2" } },
    ],
  };

  const Setup = () => {
    // The context of the tests has no config
    const { DrillDownMenu } = drillDownMenu(context, {
      base: window.location.pathname,
      hashBased: true,
    });
    const el = mount(div(DrillDownMenu({ tree }), button("Next")));
    const menu = () => el.querySelector(".drillDownMenu:not([cloned])");
    const items = () =>
      [...menu().querySelectorAll("li a")].map((a) => a.textContent);
    const link = (name) =>
      [...menu().querySelectorAll("a")].find((a) => a.textContent == name);
    return { el, menu, items, link };
  };

  it("a nav of links", async () => {
    const { el, items } = Setup();
    await nextFrame();
    expect(el.querySelector("nav").getAttribute("aria-label")).toBe("Menu");
    expect(items()).toEqual(["Menu 1", "Menu 2"]);
    await expectAccessible(el);
  });

  it("Enter drills down: the focus goes to the first item; back to the item left", async () => {
    const { el, items, link } = Setup();
    await nextFrame();
    link("Menu 1").focus();
    await userEvent.keyboard("{Enter}");
    await nextFrame();
    await nextFrame();
    expect(items()).toEqual(["Sub 11", "Sub 12"]);
    expect(document.activeElement.textContent).toBe("Sub 11");
    await userEvent.keyboard("{Shift>}{Tab}{/Shift}");
    await userEvent.keyboard("{Shift>}{Tab}{/Shift}");
    expect(document.activeElement.getAttribute("aria-label")).toBe("Back");
    await userEvent.keyboard("{Enter}");
    await nextFrame();
    await nextFrame();
    expect(items()).toEqual(["Menu 1", "Menu 2"]);
    expect(document.activeElement.textContent).toBe("Menu 1");
    await expectAccessible(el);
  });

  it("the page shown is the current item", async () => {
    const { link } = Setup();
    await nextFrame();
    link("Menu 2").focus();
    await userEvent.keyboard("{Enter}");
    await nextFrame();
    expect(link("Menu 2").getAttribute("aria-current")).toBe("page");
    expect(link("Menu 1").getAttribute("aria-current")).toBe("false");
    expect(document.activeElement).toBe(link("Menu 2"));
  });

  it("the menu leaving is out of reach while it slides", async () => {
    const { el, link } = Setup();
    await nextFrame();
    link("Menu 1").click();
    await nextFrame();
    await nextFrame();
    const cloned = el.querySelector("[cloned]");
    expect(cloned.inert).toBe(true);
  });

  it("paths, not anchors; a link of the page shows the menu of its page", async () => {
    const { ul, li, a } = context.bau.tags;
    // The root without a link: back goes to its first child
    const tree = {
      data: { name: "Root" },
      children: [
        {
          data: { name: "Menu 1", href: "/menu1" },
          // The list drawn by the app
          renderList: ({ renderListDefault, ...props }) =>
            div({ class: "custom" }, renderListDefault(props)),
          children: [{ data: { name: "Sub 11", href: "/sub11" } }],
        },
        { data: { name: "Menu 2", href: "/menu2" } },
      ],
    };
    const { DrillDownMenu } = drillDownMenu(context);
    const pageLink = a({ href: "/sub11" }, "Go to Sub 11");
    const el = mount(div(DrillDownMenu({ tree }), pageLink));
    await nextFrame();
    const nav = el.querySelector("nav");
    // Not a link, or a link the router leaves: nothing
    nav.click();
    [{}, { href: "https://example.com" }, { href: "#top" }, { href: "?q=1" }]
      .map((props) => mount(a(props, "Other")))
      .forEach((link) => link.click());
    await nextFrame();
    expect(el.querySelector("li").textContent).toBe("Menu 1");
    pageLink.click();
    await nextFrame();
    await nextFrame();
    const menu = () => el.querySelector(".drillDownMenu:not([cloned])");
    expect(menu().querySelector(".custom").textContent).toBe("Sub 11");
    expect(menu().querySelector("[data-buttonback]").getAttribute("href")).toBe(
      "/menu1"
    );
    // The focus was outside: it stays
    expect(nav.contains(document.activeElement)).toBe(false);
  });

  it("a menu without links in a list: the focus goes to the header", async () => {
    const tree = {
      data: { name: "Root", href: "#root" },
      children: [
        {
          data: { name: "Menu 1", href: "#menu1" },
          renderList: () => div("Nothing"),
          children: [{ data: { name: "Sub 11", href: "#sub11" } }],
        },
      ],
    };
    const { DrillDownMenu } = drillDownMenu(context, {
      base: window.location.pathname,
      hashBased: true,
    });
    const el = mount(DrillDownMenu({ tree }));
    await nextFrame();
    el.querySelector("li a").focus();
    await userEvent.keyboard("{Enter}");
    await nextFrame();
    await nextFrame();
    expect(document.activeElement.getAttribute("aria-label")).toBe("Back");
  });

  it("calls user bauMounted and bauUnmounted callbacks", async () => {
    let mounted = 0;
    let unmounted = 0;
    const { DrillDownMenu } = drillDownMenu(context);
    const el = mount(
      DrillDownMenu({
        tree: { data: { name: "Root" }, children: [] },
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
