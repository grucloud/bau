import { describe, it, expect } from "vitest";

import virtualList from "../virtualList";
import {
  context,
  mount,
  nextFrame,
  expectAccessible,
  itMeetsWcag,
} from "./helpers";

describe("virtualList", () => {
  const { bau } = context;
  const { span } = bau.tags;
  const VirtualList = virtualList(context);
  const Item = (item, index) => span(`${item} at ${index}`);
  const rowsOf = (n) => Array.from({ length: n }, (_, i) => `row ${i}`);
  const texts = (el) =>
    [...el.querySelectorAll("li")].map((li) => li.textContent);

  it("renders only the rows in view, and a few around", async () => {
    const items = bau.state(rowsOf(10000));
    const el = mount(
      VirtualList({ items, Item, "aria-label": "Rows", class: "rows" })
    );
    await nextFrame();
    expect(el.classList.contains("rows")).toBe(true);
    // 320px of 40px rows: 8 in view, 5 after
    expect(texts(el)).toEqual(rowsOf(13).map((row, i) => `${row} at ${i}`));
    // The whole list scrolls
    expect(el.scrollHeight).toBe(400000);
    const li = el.querySelector("li");
    expect(li.getAttribute("aria-setsize")).toBe("10000");
    expect(li.getAttribute("aria-posinset")).toBe("1");
    await expectAccessible(el);
  });

  it("follows the scroll, rendering again only out of its range", async () => {
    const items = bau.state(rowsOf(1000));
    const el = mount(VirtualList({ items, Item }));
    await nextFrame();
    const firstRow = el.querySelector("li");

    // Still in the rows rendered: nothing changes
    el.scrollTop = 80;
    el.dispatchEvent(new Event("scroll"));
    await nextFrame();
    expect(el.querySelector("li")).toBe(firstRow);

    // Far away: the rows around it
    el.scrollTop = 4000;
    el.dispatchEvent(new Event("scroll"));
    await nextFrame();
    expect(texts(el)[0]).toBe("row 95 at 95");
    expect(el.querySelector("li").getAttribute("aria-posinset")).toBe("96");

    // Back up, before the rows rendered
    el.scrollTop = 0;
    el.dispatchEvent(new Event("scroll"));
    await nextFrame();
    expect(texts(el)[0]).toBe("row 0 at 0");
  });

  it("follows the items, and the height of the list", async () => {
    const items = bau.state(rowsOf(3));
    const el = mount(VirtualList({ items, Item, style: "height: 80px" }));
    await nextFrame();
    // Fewer items than the rows in view
    expect(texts(el)).toEqual(["row 0 at 0", "row 1 at 1", "row 2 at 2"]);

    items.val = rowsOf(100);
    await nextFrame();
    expect(texts(el).length).toBe(7);

    // Taller: more rows
    el.style.height = "400px";
    await nextFrame();
    await nextFrame();
    expect(texts(el).length).toBe(15);
  });

  it("takes its row height and overscan from the options or the props", async () => {
    const items = bau.state(rowsOf(100));
    const Small = virtualList(context, { itemHeight: 20, overscan: 0 });
    const el = mount(Small({ items, Item, style: "height: 100px" }));
    await nextFrame();
    expect(texts(el).length).toBe(5);
    expect(el.querySelector("li").style.height).toBe("20px");

    const big = mount(
      VirtualList({
        items,
        Item,
        itemHeight: 50,
        overscan: 1,
        style: "height: 100px",
      })
    );
    await nextFrame();
    expect(texts(big).length).toBe(3);
  });

  it("stops observing its size once removed", async () => {
    const items = bau.state(rowsOf(10));
    const el = mount(VirtualList({ items, Item }));
    await nextFrame();
    el.remove();
    await nextFrame();
    // Resizing a removed list renders nothing more
    el.style.height = "800px";
    await nextFrame();
    expect(texts(el).length).toBe(10);
  });

  itMeetsWcag((design) =>
    VirtualList({
      ...design,
      "aria-label": "Rows",
      style: "height: 5rem",
      items: bau.state(rowsOf(20)),
      Item,
    })
  );
});
