import { describe, it, expect } from "vitest";
import { userEvent } from "vitest/browser";

import paginationNavigation from "../paginationNavigation";
import { context, mount, expectAccessible, itMeetsWcag } from "./helpers";

describe("paginationNavigation", () => {
  const { PaginationNavigation } = paginationNavigation(context);
  const data = {
    previous: { href: "/intro", name: "Introduction" },
    next: { href: "/install", name: "Installation" },
  };

  it("a navigation named, its links to the previous and next pages", async () => {
    const el = mount(PaginationNavigation({ data }));
    expect(el.tagName).toBe("NAV");
    expect(el.getAttribute("aria-label")).toBeTruthy();
    const links = [...el.querySelectorAll("a")];
    expect(links.map((a) => a.getAttribute("href"))).toEqual([
      "/intro",
      "/install",
    ]);
    await userEvent.tab();
    expect(document.activeElement).toBe(links[0]);
    await expectAccessible(el);
  });

  it("the first page: no previous link", () => {
    const el = mount(PaginationNavigation({ data: { next: data.next } }));
    expect(el.querySelectorAll("a")).toHaveLength(1);
  });

  it("no data: a nav without links", () => {
    const el = mount(PaginationNavigation());
    expect(el.querySelectorAll("a")).toHaveLength(0);
  });

  itMeetsWcag((design) =>
    PaginationNavigation({
      ...design,
      data: {
        previous: { href: "/a", label: "A" },
        next: { href: "/b", label: "B" },
      },
    })
  );
});
