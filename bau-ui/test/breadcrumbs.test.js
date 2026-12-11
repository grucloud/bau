import { describe, it, expect } from "vitest";
import { userEvent } from "vitest/browser";

import breadcrumbs from "../breadcrumbs";
import { context, mount, expectAccessible, itMeetsWcag } from "./helpers";

describe("breadcrumbs", () => {
  const { Breadcrumbs } = breadcrumbs(context);
  const items = [
    { href: "/", name: "Home" },
    { href: "/docs", name: "Docs" },
    { name: "Button" },
  ];

  it("a navigation named Breadcrumb, a list of links, the current page last", () => {
    const el = mount(Breadcrumbs({ items }));
    expect(el.tagName).toBe("NAV");
    expect(el.getAttribute("aria-label")).toBe("Breadcrumb");
    const links = el.querySelectorAll("li > a");
    expect([...links].map((a) => a.getAttribute("href"))).toEqual([
      "/",
      "/docs",
    ]);
    const current = el.querySelector("[aria-current=page]");
    expect(current.textContent).toBe("Button");
    expect(el.querySelectorAll("[aria-current]")).toHaveLength(1);
  });

  it("the separator is shown, not read", () => {
    const el = mount(Breadcrumbs({ items }));
    const content = getComputedStyle(el.querySelector("li"), "::after").content;
    expect(content).toContain("/");
  });

  it("the links are reached with Tab, is accessible", async () => {
    const el = mount(Breadcrumbs({ items }));
    await userEvent.tab();
    expect(document.activeElement.textContent).toBe("Home");
    await userEvent.tab();
    expect(document.activeElement.textContent).toBe("Docs");
    await expectAccessible(el);
  });

  it("with a base path in the config", () => {
    const { Breadcrumbs } = breadcrumbs({
      ...context,
      config: { base: "/app" },
    });
    const el = mount(Breadcrumbs({ items }));
    expect(el.querySelector("a").getAttribute("href")).toBe("/app/");
  });

  itMeetsWcag((design) =>
    Breadcrumbs({
      ...design,
      items: [{ href: "/", name: "Home" }, { name: "Page" }],
    })
  );
});
