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
  const {
    VirtualList,
    scrollToIndex,
    scrollToOffset,
    cancelScroll,
    itemLayout,
    isAtStart,
    isAtEnd,
    scrollOffset,
  } = virtualList(context, { itemHeight: 40 });
  const Item = (item, index) => span(`${item} at ${index}`);
  const rowsOf = (n) => Array.from({ length: n }, (_, i) => `row ${i}`);
  const row = (el, position) =>
    el.querySelector(`li[aria-posinset="${position}"]`);
  const texts = (el) =>
    [...el.querySelectorAll("li")].map((li) => li.textContent);

  it("other tags, attributes, and content around the list: a table", async () => {
    const { table, thead, tr, th, td } = bau.tags;
    const { VirtualList } = virtualList(context, { itemHeight: 40 });
    const items = bau.state(rowsOf(1000));
    const el = mount(
      VirtualList({
        items,
        Item: (item) => td(item),
        listTag: "tbody",
        itemTag: "tr",
        rowAttributes: (index) => ({ "aria-rowindex": index + 2 }),
        // A header of 100px above the rows
        wrap: (body) =>
          table(
            { style: "border-spacing: 0" },
            thead(tr({ style: "height: 100px" }, th("Name"))),
            body
          ),
      })
    );
    await nextFrame();
    const rows = [...el.querySelectorAll("tbody > tr")];
    expect(rows[0].getAttribute("aria-rowindex")).toBe("2");
    expect(rows[0].hasAttribute("aria-posinset")).toBe(false);
    expect(rows[0].textContent).toBe("row 0");
    // 320px of rows from the top of the list, 5 after
    expect(rows.length).toBe(13);
    // Scrolled past the header: the rows from there
    el.scrollTop = 100 + 40 * 50;
    el.dispatchEvent(new Event("scroll"));
    expect(el.querySelector("tbody > tr").textContent).toBe("row 45");
  });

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
    const { VirtualList: Small } = virtualList(context, {
      itemHeight: 20,
      overscan: 0,
    });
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

  it("calls user bauMounted and bauUnmounted callbacks", async () => {
    let mounted = 0;
    let unmounted = 0;
    const items = bau.state(rowsOf(10));
    const el = mount(
      VirtualList({
        items,
        Item,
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

  it("keeps the rows still in range, with their state", async () => {
    const { input } = bau.tags;
    const items = bau.state(rowsOf(1000));
    const el = mount(
      VirtualList({ items, Item: (item) => input({ "aria-label": item }) })
    );
    await nextFrame();
    const third = row(el, 3);
    third.querySelector("input").value = "typed";

    // Out of the rendered range, but row 2 still in it
    el.scrollTop = 0;
    await scrollToIndex({ index: 6 });
    expect(row(el, 3)).toBe(third);
    expect(el.querySelector("li")).not.toBe(row(el, 1));
    expect(third.querySelector("input").value).toBe("typed");
  });

  it("keeps the focused row, out of range", async () => {
    const { button } = bau.tags;
    const items = bau.state(rowsOf(1000));
    const el = mount(VirtualList({ items, Item: (item) => button(item) }));
    await nextFrame();
    const focused = el.querySelector("button");
    focused.focus();

    await scrollToIndex({ index: 500 });
    expect(document.activeElement).toBe(focused);
    // First, in the order of the items
    expect(el.querySelector("li button")).toBe(focused);
    expect(texts(el)[1]).toBe("row 495");

    // Back: it is in range again, in its place
    await scrollToIndex({ index: 0 });
    expect(document.activeElement).toBe(focused);

    // Focused below the rows in view: last
    await scrollToIndex({ index: 600 });
    const below = row(el, 605).querySelector("button");
    below.focus();
    await scrollToIndex({ index: 0 });
    expect(document.activeElement).toBe(below);
    expect([...el.querySelectorAll("li button")].at(-1)).toBe(below);

    // Blurred, it goes with the next render out of range
    below.blur();
    await scrollToIndex({ index: 700 });
    expect(el.contains(below)).toBe(false);
  });

  it("follows the keys: moved rows kept, replaced items rendered again", async () => {
    const a = { id: "a", label: "A" };
    const b = { id: "b", label: "B" };
    const c = { id: "c", label: "C" };
    const items = bau.state([a, b, c]);
    const { VirtualList: List } = virtualList(context, {
      key: (item) => item.id,
      itemHeight: 40,
    });
    const el = mount(List({ items, Item: (item) => span(item.label) }));
    await nextFrame();
    const [rowA, rowB] = el.querySelectorAll("li");

    // Reversed: the same elements, in the new order
    items.val = [c, b, a];
    await nextFrame();
    const reversed = [...el.querySelectorAll("li")];
    expect(reversed.map((row) => row.textContent)).toEqual(["C", "B", "A"]);
    expect(reversed[1]).toBe(rowB);
    expect(reversed[2]).toBe(rowA);
    expect(rowA.style.top).toBe("80px");
    expect(rowA.getAttribute("aria-posinset")).toBe("3");

    // b replaced by another object with its key: a new row
    items.val = [c, { id: "b", label: "B2" }, a];
    await nextFrame();
    expect(texts(el)).toEqual(["C", "B2", "A"]);
    expect(el.querySelectorAll("li")[1]).not.toBe(rowB);

    // One removed: the size of the others follows
    items.val = [c, a];
    await nextFrame();
    expect(texts(el)).toEqual(["C", "A"]);
    expect(rowA.getAttribute("aria-setsize")).toBe("2");
  });

  it("scrolls to an item, at its top, middle or bottom", async () => {
    const items = bau.state(rowsOf(1000));
    const el = mount(VirtualList({ items, Item }));
    await nextFrame();
    expect(isAtStart.val).toBe(true);
    expect(isAtEnd.val).toBe(false);

    await scrollToIndex({ index: 100 });
    expect(el.scrollTop).toBe(4000);
    expect(isAtStart.val).toBe(false);
    expect(texts(el)).toContain("row 100 at 100");

    // At the bottom of the list, moved up by an offset
    await scrollToIndex({ index: 100, align: 1, offset: 20 });
    expect(el.scrollTop).toBe(4000 - (el.clientHeight - 40) - 20);

    // Past the end: at the end
    await scrollToIndex({ index: 5000 });
    expect(isAtEnd.val).toBe(true);
    expect(el.scrollTop).toBe(el.scrollHeight - el.clientHeight);

    // Smoothly, resolved once there
    await scrollToIndex({ index: 10, smooth: true });
    expect(el.scrollTop).toBe(400);
    // Already there: at once
    await scrollToIndex({ index: 10, smooth: true });
    expect(el.scrollTop).toBe(400);
  });

  it("stops a smooth scroll", async () => {
    const items = bau.state(rowsOf(1000));
    const el = mount(VirtualList({ items, Item }));
    await nextFrame();
    const scrolled = scrollToIndex({ index: 900, smooth: true });
    await nextFrame();
    cancelScroll();
    await scrolled;
    expect(el.scrollTop).toBeLessThan(900 * 40);
  });

  it("ends a smooth scroll even when the items changed on the way", async () => {
    const items = bau.state(rowsOf(1000));
    const el = mount(VirtualList({ items, Item }));
    await nextFrame();
    const scrolled = scrollToIndex({ index: 100, smooth: true });
    items.val = [...items.val];
    await scrolled;
    expect(el.scrollTop).toBe(4000);
  });

  it("resolves a smooth scroll when the list shrinks below the target", async () => {
    const items = bau.state(rowsOf(1000));
    const el = mount(VirtualList({ items, Item }));
    await nextFrame();
    const scrolled = scrollToIndex({ index: 900, smooth: true });
    items.val = rowsOf(10);
    await Promise.race([
      scrolled,
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error("scrollToIndex did not resolve")), 1500)
      ),
    ]);
    expect(el.scrollTop).toBe(el.scrollHeight - el.clientHeight);
  });

  it("scrolls to an offset", async () => {
    const items = bau.state(rowsOf(1000));
    const el = mount(VirtualList({ items, Item }));
    await nextFrame();
    await scrollToOffset({ offset: 1234 });
    expect(el.scrollTop).toBe(1234);
    expect(texts(el)).toContain("row 30 at 30");
    await scrollToOffset({ offset: 4000, smooth: true });
    expect(el.scrollTop).toBe(4000);
    // Out of the list: at its ends
    await scrollToOffset({ offset: -10 });
    expect(el.scrollTop).toBe(0);
    await scrollToOffset({ offset: 1e9 });
    expect(el.scrollTop).toBe(el.scrollHeight - el.clientHeight);
  });

  it("gives where an item is", async () => {
    const items = bau.state(rowsOf(100));
    mount(VirtualList({ items, Item }));
    await nextFrame();
    expect(itemLayout(10)).toEqual({ top: 400, height: 40 });
  });

  it("shows the scroll in its states", async () => {
    const items = bau.state(rowsOf(1000));
    const el = mount(VirtualList({ items, Item }));
    await nextFrame();
    el.scrollTop = 200;
    el.dispatchEvent(new Event("scroll"));
    expect(scrollOffset.val).toBe(200);
  });

  describe("rows of different heights", () => {
    const { div } = bau.tags;
    // Item i is 20px, 40px or 60px high
    const heightOf = (i) => 20 + 20 * (i % 3);
    const messagesOf = (n, from = 0) =>
      Array.from({ length: n }, (_, i) => ({
        id: `m${from + i}`,
        height: heightOf(from + i),
      }));
    const Message = ({ id, height }) =>
      div({ style: `height: ${height}px` }, id);
    const tops = (el) =>
      [...el.querySelectorAll("li")].map((li) => parseFloat(li.style.top));
    const settle = async () => {
      await nextFrame();
      await nextFrame();
    };

    it("measures the rows shown, estimates the others", async () => {
      const { VirtualList } = virtualList(context, {
        key: (item) => item.id,
        estimatedItemHeight: 50,
      });
      const items = bau.state(messagesOf(1000));
      const el = mount(VirtualList({ items, Item: Message }));
      await settle();
      // The rows shown are measured: their tops follow their heights
      expect(tops(el).slice(0, 4)).toEqual([0, 20, 60, 120]);
      const shown = el.querySelectorAll("li").length;
      const measured = Array.from({ length: shown }, (_, i) =>
        heightOf(i)
      ).reduce((sum, height) => sum + height, 0);
      expect(el.scrollHeight).toBe(measured + (1000 - shown) * 50);
      // 318px of rows of 40px on average, and 5 after
      expect(texts(el)[0]).toBe("m0");
      expect(row(el, 1).style.height).toBe("");
    });

    it("scrolls to a row, its top at the top", async () => {
      const { VirtualList, scrollToIndex } = virtualList(context, {
        key: (item) => item.id,
      });
      const items = bau.state(messagesOf(1000));
      const el = mount(VirtualList({ items, Item: Message }));
      await settle();
      await scrollToIndex({ index: 500 });
      await settle();
      const target = row(el, 501);
      expect(target.textContent).toBe("m500");
      expect(target.offsetTop - el.scrollTop).toBe(0);
      // Past the end: at the end
      await scrollToIndex({ index: 2000 });
      expect(el.scrollTop).toBe(el.scrollHeight - el.clientHeight);
    });

    it("keeps the row scrolled to in view while the rows are measured", async () => {
      const { VirtualList, scrollToIndex } = virtualList(context, {
        key: (item) => item.id,
        // Smaller than the rows: they grow once measured
        estimatedItemHeight: 20,
      });
      const items = bau.state(messagesOf(1000));
      const el = mount(VirtualList({ items, Item: Message }));
      await settle();
      // The last one, at the bottom: still at the end once measured
      await scrollToIndex({ index: 999, align: 1 });
      await settle();
      expect(el.scrollTop).toBe(el.scrollHeight - el.clientHeight);
      expect(row(el, 1000).textContent).toBe("m999");

      // Smoothly: the rows measured on the way move it, scrolled to again
      await scrollToIndex({ index: 500, smooth: true });
      await settle();
      expect(row(el, 501).offsetTop - el.scrollTop).toBe(0);
    });

    it("resolves a smooth scroll when measured rows are shorter than estimated", async () => {
      const { VirtualList, scrollToIndex } = virtualList(context, {
        key: (item) => item.id,
        estimatedItemHeight: 100,
      });
      const items = bau.state(
        Array.from({ length: 100 }, (_, i) => ({ id: `s${i}`, height: 20 }))
      );
      const el = mount(VirtualList({ items, Item: Message }));
      await settle();
      await Promise.race([
        scrollToIndex({ index: 99, align: 1, smooth: true }),
        new Promise((_, reject) =>
          setTimeout(
            () => reject(new Error("scrollToIndex did not resolve")),
            1500
          )
        ),
      ]);
      expect(el.scrollTop).toBe(el.scrollHeight - el.clientHeight);
    });

    it("unobserves replaced row elements", async () => {
      const { VirtualList } = virtualList(context, {
        key: (item) => item.id,
      });
      const unobserved = [];
      const origUnobserve = ResizeObserver.prototype.unobserve;
      ResizeObserver.prototype.unobserve = function (target) {
        unobserved.push(target);
        return origUnobserve.call(this, target);
      };
      try {
        const items = bau.state(messagesOf(5));
        const el = mount(VirtualList({ items, Item: Message }));
        await settle();
        const firstRow = row(el, 1);
        items.val = [{ ...items.val[0], height: 50 }, ...items.val.slice(1)];
        await settle();
        expect(unobserved).toContain(firstRow);
      } finally {
        ResizeObserver.prototype.unobserve = origUnobserve;
      }
    });

    it("keeps the rows in view still when a row above changes height", async () => {
      const { VirtualList, scrollToIndex } = virtualList(context, {
        key: (item) => item.id,
      });
      const items = bau.state(messagesOf(100));
      const el = mount(VirtualList({ items, Item: Message }));
      await settle();
      await scrollToIndex({ index: 20 });
      // The user scrolls: the row scrolled to is no longer kept in view
      el.dispatchEvent(new WheelEvent("wheel"));
      await settle();
      const target = row(el, 21);
      const before = target.getBoundingClientRect().top;

      // A row above, rendered but out of view, grows by 100px
      row(el, 17).firstChild.style.height = "160px";
      await settle();
      expect(target.getBoundingClientRect().top).toBe(before);
      expect(tops(el)).toEqual([...tops(el)].sort((a, b) => a - b));

      // A row in view grows: the rows below move, not the scroll
      const scroll = el.scrollTop;
      target.firstChild.style.height = "100px";
      await settle();
      expect(el.scrollTop).toBe(scroll);
      expect(row(el, 22).offsetTop).toBe(target.offsetTop + 100);
    });

    it("anchor.size accounts for a wrap header above the list", async () => {
      const { div } = bau.tags;
      const { VirtualList } = virtualList(context, {
        key: (item) => item.id,
      });
      const items = bau.state(
        Array.from({ length: 40 }, (_, i) => ({ id: `w${i}`, height: 40 }))
      );
      const el = mount(
        VirtualList({
          items,
          Item: Message,
          wrap: (list) => [div({ style: "height: 100px" }, "Header"), list],
        })
      );
      await settle();
      el.scrollTop = 50;
      await settle();
      // Row 0 starts at y=50 inside the viewport (visible below the 100px header)
      row(el, 1).firstChild.style.height = "80px";
      await settle();
      expect(el.scrollTop).toBe(50);
    });

    it("without anchor.size, the scroll stays", async () => {
      const { VirtualList, scrollToIndex } = virtualList(context, {
        key: (item) => item.id,
        anchor: { size: false },
      });
      const items = bau.state(messagesOf(100));
      const el = mount(VirtualList({ items, Item: Message }));
      await settle();
      await scrollToIndex({ index: 20 });
      el.dispatchEvent(new WheelEvent("wheel"));
      await settle();
      const scroll = el.scrollTop;
      row(el, 17).firstChild.style.height = "160px";
      await settle();
      expect(el.scrollTop).toBe(scroll);
    });

    it("with anchor.data, keeps the first row in view when items are added above", async () => {
      const { VirtualList, scrollToIndex } = virtualList(context, {
        key: (item) => item.id,
        anchor: { size: true, data: true },
      });
      const items = bau.state(messagesOf(100, 100));
      const el = mount(VirtualList({ items, Item: Message }));
      await settle();
      await scrollToIndex({ index: 10 });
      await settle();
      const first = row(el, 11);
      expect(first.textContent).toBe("m110");
      const before = first.getBoundingClientRect().top;

      // 100 older messages loaded above
      items.val = [...messagesOf(100), ...items.val];
      await settle();
      const moved = el.querySelector(`li[aria-posinset="111"]`);
      expect(moved.textContent).toBe("m110");
      expect(moved.getBoundingClientRect().top).toBe(before);

      // Added in place, with unshift
      items.val.unshift(...messagesOf(50, 300));
      await settle();
      const shifted = row(el, 161);
      expect(shifted.textContent).toBe("m110");
      expect(shifted.getBoundingClientRect().top).toBe(before);

      // The row in view removed: the scroll stays
      const scroll = el.scrollTop;
      items.val = items.val.filter(({ id }) => id != "m110");
      await settle();
      expect(el.scrollTop).toBe(scroll);
    });

    it("with anchor.data, keeps the view still when rows are added just above it", async () => {
      const { VirtualList } = virtualList(context, {
        key: (item) => item.id,
        anchor: { data: true },
      });
      const items = bau.state(messagesOf(20, 100));
      const el = mount(VirtualList({ items, Item: Message }));
      await settle();
      const first = row(el, 1);
      const before = first.getBoundingClientRect().top;
      // Rendered and measured at once: taller or smaller than the estimate
      items.val.unshift(...messagesOf(2));
      await settle();
      await settle();
      expect(row(el, 3)).toBe(first);
      expect(first.getBoundingClientRect().top).toBe(before);
    });

    it("with fixed rows and anchor.data", async () => {
      const { VirtualList, scrollToIndex } = virtualList(context, {
        key: (item) => item,
        itemHeight: 40,
        anchor: { data: true },
      });
      const items = bau.state(rowsOf(100));
      const el = mount(VirtualList({ items, Item }));
      await nextFrame();
      await scrollToIndex({ index: 10 });
      items.val = ["new", ...items.val];
      await nextFrame();
      expect(el.scrollTop).toBe(440);
    });

    it("with anchor.end, opens at the end and stays there, like a chat", async () => {
      const { VirtualList, isAtEnd } = virtualList(context, {
        key: (item) => item.id,
        anchor: { end: true },
      });
      const items = bau.state(messagesOf(100));
      const el = mount(VirtualList({ items, Item: Message }));
      await settle();
      const end = () => el.scrollHeight - el.clientHeight;
      expect(el.scrollTop).toBe(end());
      expect(isAtEnd.val).toBe(true);

      // A message added
      items.val.push(...messagesOf(1, 100));
      await settle();
      expect(el.scrollTop).toBe(end());
      expect(texts(el).at(-1)).toBe("m100");

      // The last one grows, like a reply streamed
      row(el, 101).firstChild.style.height = "200px";
      await settle();
      expect(el.scrollTop).toBe(end());

      // Scrolled up by the user: a message added does not move the scroll
      el.scrollTop = 100;
      el.dispatchEvent(new Event("scroll"));
      items.val.push(...messagesOf(1, 101));
      await settle();
      expect(el.scrollTop).toBe(100);
    });

    it("with anchor.end smooth, follows the end smoothly", async () => {
      const { VirtualList, itemLayout } = virtualList(context, {
        key: (item) => item.id,
        anchor: { end: "smooth" },
      });
      const items = bau.state(messagesOf(100));
      const el = mount(VirtualList({ items, Item: Message }));
      await settle();
      const end = () => el.scrollHeight - el.clientHeight;
      // Opened at the end at once
      expect(el.scrollTop).toBe(end());
      // Measured: m99 is 20px high
      expect(itemLayout(99)).toEqual({
        top: parseFloat(row(el, 100).style.top),
        height: 20,
      });

      // Messages added: on the way to the end, then there
      items.val.push(...messagesOf(10, 100));
      await settle();
      expect(el.scrollTop).toBeLessThan(end());
      await expect.poll(() => end() - el.scrollTop).toBeLessThan(1);

      // The last one grows, like a reply streamed
      row(el, 110).firstChild.style.height = "300px";
      await expect.poll(() => end() - el.scrollTop).toBeLessThan(1);

      // The user scrolls while it is on the way: no longer following
      items.val.push(...messagesOf(10, 110));
      await settle();
      el.dispatchEvent(new WheelEvent("wheel"));
      el.scrollTo({ top: el.scrollTop - 100 });
      el.dispatchEvent(new Event("scroll"));
      items.val.push(...messagesOf(10, 120));
      await settle();
      await settle();
      // Where the user left it, far from the end
      expect(end() - el.scrollTop).toBeGreaterThan(300);
    });

    it("with fixed rows and anchor.end", async () => {
      const { VirtualList } = virtualList(context, {
        itemHeight: 40,
        anchor: { end: true },
      });
      const items = bau.state(rowsOf(100));
      const el = mount(VirtualList({ items, Item }));
      await nextFrame();
      items.val.push("row 100");
      await nextFrame();
      expect(el.scrollTop).toBe(101 * 40 - el.clientHeight);
    });

    it("drops the heights of the items gone, like the old lines of a log", async () => {
      const { VirtualList } = virtualList(context, { key: (item) => item.id });
      const items = bau.state(messagesOf(100));
      // Tall: about 100 rows measured for each page
      const el = mount(
        VirtualList({ items, Item: Message, style: "height: 4000px" })
      );
      await settle();
      // 1,800 lines shown, 1,200 of them not 40px: their heights kept; 100 kept
      for (let page = 1; page <= 18; page++) {
        items.val = messagesOf(100, page * 100);
        await settle();
      }
      expect(texts(el)[0]).toBe("m1800");
      expect(tops(el).slice(0, 4)).toEqual([0, 20, 60, 120]);
    });

    it("measures a focused row whose item was removed", async () => {
      const { button } = bau.tags;
      const { VirtualList } = virtualList(context, { key: (item) => item.id });
      const items = bau.state(messagesOf(10));
      const el = mount(
        VirtualList({
          items,
          Item: (item) =>
            button({ style: `height: ${item.height}px` }, item.id),
        })
      );
      await settle();
      const focused = row(el, 3);
      focused.querySelector("button").focus();
      items.val = items.val.filter(({ id }) => id != "m2");
      await settle();
      // Still in the page, with the focus
      expect(focused.isConnected).toBe(true);
      focused.querySelector("button").style.height = "90px";
      await settle();
      // The rows of the items laid out as before
      expect(tops(el).filter((top) => top >= 0).length).toBeGreaterThan(0);
      expect(row(el, 3).textContent).toBe("m3");
    });

    it("stops measuring once removed", async () => {
      const { VirtualList } = virtualList(context);
      const items = bau.state(messagesOf(10));
      const el = mount(VirtualList({ items, Item: Message }));
      await settle();
      el.remove();
      await settle();
      expect(el.querySelectorAll("li").length).toBe(10);
    });
  });

  describe("onEndReached, onStartReached", () => {
    it("loads the next page near the end, once per page", async () => {
      const { VirtualList } = virtualList(context, { itemHeight: 40 });
      const items = bau.state(rowsOf(50));
      let pages = 0;
      const onEndReached = () => {
        pages++;
        items.val.push(...rowsOf(50).map((row) => `${row} of ${pages}`));
      };
      const el = mount(VirtualList({ items, Item, onEndReached }));
      await nextFrame();
      expect(pages).toBe(0);
      const scroll = (top) => {
        el.scrollTop = top;
        el.dispatchEvent(new Event("scroll"));
      };

      // Within half a view of the end: the next page
      scroll(50 * 40 - el.clientHeight * 1.4);
      expect(pages).toBe(1);
      // Still near the end, before the page is added: not again
      scroll(50 * 40 - el.clientHeight * 1.2);
      expect(pages).toBe(1);
      await nextFrame();
      expect(items.val.length).toBe(100);

      // Near the new end: the page after
      scroll(100 * 40);
      expect(pages).toBe(2);
    });

    it("loads older items near the start, the view kept still", async () => {
      const { VirtualList } = virtualList(context, {
        key: (item) => item,
        itemHeight: 40,
        anchor: { data: true, end: true },
        reachedThreshold: 1,
      });
      let from = 1000;
      const items = bau.state(rowsOf(100).map((_, i) => `m${from + i}`));
      let loads = 0;
      const onStartReached = () => {
        loads++;
        from -= 100;
        items.val.unshift(...rowsOf(100).map((_, i) => `m${from + i}`));
      };
      const el = mount(VirtualList({ items, Item, onStartReached }));
      await nextFrame();
      await nextFrame();
      // Opened at the end: far from the start
      expect(loads).toBe(0);

      el.scrollTop = el.clientHeight / 2;
      el.dispatchEvent(new Event("scroll"));
      expect(loads).toBe(1);
      const firstShown = row(el, 1 + Math.floor(el.scrollTop / 40));
      const shownTop = firstShown.getBoundingClientRect().top;
      await nextFrame();
      // The rows in view did not move
      expect(firstShown.getBoundingClientRect().top).toBe(shownTop);
      expect(el.scrollTop).toBeGreaterThan(100 * 40);
    });

    it("waits for the list to be laid out", async () => {
      const { VirtualList } = virtualList(context, { itemHeight: 40 });
      let calls = 0;
      VirtualList({
        items: bau.state(rowsOf(3)),
        Item,
        onEndReached: () => calls++,
      });
      await nextFrame();
      expect(calls).toBe(0);
    });
  });

  describe("higher than a browser shows: scrolled in proportion", () => {
    const { div } = bau.tags;
    const tops = (el) =>
      [...el.querySelectorAll("li")].map(
        (li) => li.getBoundingClientRect().top - el.getBoundingClientRect().top
      );
    const settle = async () => {
      await nextFrame();
      await nextFrame();
    };

    it("reaches every row of 1,000,000 rows of 40px, 40M px", async () => {
      const items = bau.state(rowsOf(1_000_000));
      const el = mount(VirtualList({ items, Item }));
      await nextFrame();
      // The highest list: 15M px
      expect(el.scrollHeight).toBe(15_000_000);

      await scrollToIndex({ index: 999_999, align: 1 });
      await nextFrame();
      expect(texts(el).at(-1)).toBe("row 999999 at 999999");
      // Inside its border
      const view = {
        top: el.getBoundingClientRect().top + el.clientTop,
        bottom: el.getBoundingClientRect().top + el.clientTop + el.clientHeight,
      };
      expect(
        Math.abs(
          row(el, 1_000_000).getBoundingClientRect().bottom - view.bottom
        )
      ).toBeLessThan(1);
      expect(isAtEnd.val).toBe(true);

      // In the middle: at the top of the view, the rows below 40px apart
      await scrollToIndex({ index: 500_000 });
      await nextFrame();
      // To a px of the scroll, 2.7px of the list
      const top = row(el, 500_001).getBoundingClientRect().top;
      expect(Math.abs(top - view.top)).toBeLessThan(3);
      expect(row(el, 500_002).getBoundingClientRect().top - top).toBeCloseTo(
        40,
        1
      );
      // The position in the list, not the scroll: rounded to a px of the
      // scroll, 2.7px of the list
      expect(Math.abs(scrollOffset.val - 20_000_000)).toBeLessThan(3);
      expect(itemLayout(500_000).top).toBe(20_000_000);

      await scrollToOffset({ offset: 10_000_000 });
      await nextFrame();
      expect(row(el, 250_001)).not.toBeNull();

      // Scrolled by the user: the rows follow, placed from the scroll
      el.scrollTop = 7_500_000;
      el.dispatchEvent(new Event("scroll"));
      await nextFrame();
      const middle = Math.floor(
        (7_500_000 * (40_000_000 - 320)) / (15_000_000 - 320) / 40
      );
      expect(row(el, middle + 1)).not.toBeNull();
      const placed = tops(el);
      expect(placed[1] - placed[0]).toBeCloseTo(40, 1);
    });

    it("measures its rows, higher than a browser shows", async () => {
      const { VirtualList, scrollToIndex } = virtualList(context, {
        estimatedItemHeight: 40,
      });
      const items = bau.state(Array.from({ length: 500_000 }, (_, i) => i));
      const el = mount(
        VirtualList({ items, Item: (i) => div({ style: "height: 20px" }, i) })
      );
      await settle();
      expect(el.scrollHeight).toBe(15_000_000);
      await scrollToIndex({ index: 400_000 });
      await settle();
      // Measured: 20px, the rows below it moved up
      const top = row(el, 400_001).getBoundingClientRect().top;
      expect(Math.abs(top - el.getBoundingClientRect().top)).toBeLessThan(1);
      expect(row(el, 400_002).getBoundingClientRect().top - top).toBeCloseTo(
        20,
        1
      );
      // The rows above measured, the view stays on its rows
      el.scrollTop -= 100;
      el.dispatchEvent(new Event("scroll"));
      await settle();
      expect(row(el, 400_001)).not.toBeNull();
    });

    it("drops the heights of the items gone, keyed by index", async () => {
      const { VirtualList } = virtualList(context, { estimatedItemHeight: 40 });
      const items = bau.state(Array.from({ length: 2000 }, (_, i) => i));
      const el = mount(
        VirtualList({
          items,
          Item: (i) => div({ style: "height: 20px" }, i),
          style: "height: 32000px",
        })
      );
      await settle();
      expect(el.querySelectorAll("li").length).toBeGreaterThan(1100);
      items.val = items.val.slice(0, 100);
      await settle();
      // The 100 rows left, as measured
      expect(el.querySelector("ul").style.height).toBe("2000px");
    });
  });

  describe("performance", () => {
    const { div } = bau.tags;
    const messagesOf = (n, from) =>
      Array.from({ length: n }, (_, i) => ({
        id: from + i,
        text: `m${from + i}`,
      }));
    // The time spent in the frame after a change: bau's update, the layout
    // of the list and its render
    const frameWork = () =>
      new Promise((resolve) =>
        requestAnimationFrame((start) => resolve(performance.now() - start))
      );

    it("shows 100,000 rows of different heights, adds 100 above and below", async () => {
      // The items given to key through the proxy of the state: each read
      // that way makes a proxy, 8ms for 100,000 items
      let proxied = 0;
      const { VirtualList } = virtualList(context, {
        key: (message) => {
          if (message._bauRaw) proxied++;
          return message.id;
        },
        anchor: { data: true, end: true },
      });
      const items = bau.state(messagesOf(100000, 1e6));
      const el = mount(VirtualList({ items, Item: ({ text }) => div(text) }));
      await nextFrame();
      await nextFrame();
      // Only the rows in view and a few around are in the page
      expect(el.querySelectorAll("li").length).toBeLessThan(30);

      // In place: unshift and push run on the array, one update each
      const times = [];
      proxied = 0;
      for (let run = 0; run < 10; run++) {
        items.val.unshift(...messagesOf(100, 1e6 - 100 * (run + 1)));
        times.push(await frameWork());
        await nextFrame();
        items.val.push(...messagesOf(100, 2e6 + 100 * run));
        times.push(await frameWork());
        await nextFrame();
      }
      expect(items.val.length).toBe(102000);
      // The rows rendered, about 140 per update, not the 100,000 items of
      // each layout
      expect(proxied).toBeLessThan(20 * 1000);
      expect(el.querySelectorAll("li").length).toBeLessThan(30);
      // About 1.5ms on a laptop: a budget large enough for a slow runner
      const median = times.sort((a, b) => a - b)[times.length >> 1];
      expect(median).toBeLessThan(16);
    });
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
