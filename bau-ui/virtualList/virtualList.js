export default function (context, options = {}) {
  const { bau, css, window } = context;
  const { div } = bau.tags;

  const className = css`
    display: block;
    height: 20rem;
    overflow-y: auto;
    position: relative;
    box-sizing: border-box;
    border-radius: var(--global-radius);
    &.outline {
      border: 1px solid var(--color-border-subtle);
    }
    &.solid {
      background-color: var(--accent-lightest);
    }
    /* The list: a ul, or the tbody of a table */
    & .virtualList-items {
      position: relative;
      list-style: none;
      margin: 0;
      padding: 0;
      /* A row taller than its estimate, not measured yet, does not move the
         end of the scroll */
      overflow: clip;
    }
    & .virtualList-items > * {
      position: absolute;
      left: 0;
      right: 0;
      box-sizing: border-box;
      display: flex;
      align-items: center;
      overflow: hidden;
      /* A row is laid out and painted on its own */
      contain: layout paint style;
    }
  `;

  // The key of an item: its index by default
  const byIndex = (item, index) => index;
  // The highest list a browser shows, 33.5M px in Chrome: a list higher is
  // that high, scrolled in proportion
  const MAX_HEIGHT = 15_000_000;
  // An object read from a state is a proxy: the object itself, to compare
  const toRaw = (item) => item?._bauRaw ?? item;
  // The position of a row in a list, for the screen readers
  const listPosition = (index, count) => ({
    "aria-posinset": index + 1,
    "aria-setsize": count,
  });
  // The list alone in the scroll
  const alone = (list) => list;

  // The control of the list, returned with the component: one list per
  // factory, the last one created. Where it is scrolled: states the page
  // can show, a fade at the end for instance.
  const isAtStart = bau.state(true);
  const isAtEnd = bau.state(true);
  // Not scrollTop: the scroll position in px
  const scrollOffset = bau.state(0);
  // The list driven: { element, topOf, heightAt, render, stopFollowing }
  let list;
  // The smooth scroll under way: { top, resolve }
  let scrolled;
  const settle = () => {
    scrolled?.resolve();
    scrolled = undefined;
  };
  // The item scrolled to, { index, align, offset }: scrolled to again when
  // the rows measured move it, until the user scrolls or the items change
  let target;
  const release = () => {
    target = undefined;
    settle();
  };
  // Scrolls the list to top, smoothly or at once
  const scrollTop = ({ top, smooth, resolve }) => {
    const { element, render } = list;
    if (smooth && Math.abs(top - element.scrollTop) >= 1) {
      scrolled = { top, resolve };
      element.scrollTo({ top, behavior: "smooth" });
    } else {
      element.scrollTo({ top });
      render(false);
      resolve();
    }
  };

  // Where the list is scrolled to show the target
  const topOfTarget = () => {
    const { element, topOf, heightAt, scale, listTop } = list;
    const { index, align, offset } = target;
    const { clientHeight, scrollHeight } = element;
    return Math.max(
      0,
      Math.min(
        scrollHeight - clientHeight,
        (topOf(index) - align * (clientHeight - heightAt(index)) - offset) /
          scale() +
          listTop()
      )
    );
  };

  function VirtualList({
    size = options.size ?? "md",
    variant = options.variant ?? "outline",
    color = options.color ?? "neutral",
    // The items, a state of an array
    items,
    // The element of an item: Item(item, index)
    Item,
    // The key of an item, key(item, index): its row is kept, with its state
    // and focus, while it stays in range. Rendered again when the item is
    // replaced by another object. Its measured height is kept by key.
    key = options.key ?? byIndex,
    // The height of a row in px, the same for all: the fastest. Without it,
    // the rows are measured once shown.
    itemHeight = options.itemHeight,
    // The height of a row not measured yet
    estimatedItemHeight = options.estimatedItemHeight ?? 40,
    // Keeps the content in view still when the rows above it change height
    // (size, by default), or when items are added or removed above it
    // (data). With end, a list opens at its end, and stays there while it
    // is scrolled to it: items added, a row growing, like a chat; with end
    // "smooth", it follows them smoothly.
    anchor = options.anchor ?? {},
    // The rows rendered before and after those in view
    overscan = options.overscan ?? 5,
    // Called when the scroll comes near the end, to load the next page, or
    // near the start, to load older items: once, then again after it went
    // away, when the items were added or the user scrolled back
    onEndReached,
    onStartReached,
    // How near: a fraction of the height of the view
    reachedThreshold = options.reachedThreshold ?? 0.5,
    // The tags of the list and of its rows: a tbody and its tr
    listTag = "ul",
    itemTag = "li",
    // The attributes of a row at index, of count, given its item: its
    // position, aria-rowindex and its id in a table
    rowAttributes = listPosition,
    // The content of the scroll around the list: a table, with its header
    wrap = alone,
    ...props
  }) {
    const fixed = itemHeight != null;
    const List = bau.tags[listTag];
    const Row = bau.tags[itemTag];
    // From the top of the scroll to the top of the list: a header above it
    const listTop = () =>
      wrap === alone
        ? 0
        : listEl.getBoundingClientRect().top -
          element.getBoundingClientRect().top -
          element.clientTop +
          element.scrollTop;
    const {
      size: anchorSize = true,
      data: anchorData = false,
      end: anchorEnd = false,
    } = anchor;
    // The rows in the page, by key: { element, item, index, top, size }
    let rows = new Map();
    // The rows rendered, from start to end, excluded
    let start = 0;
    let end = 0;
    let observer;
    let rowObserver;

    // The layout: the number of items, their keys, and with measured rows,
    // the top of each, offsets[count] the height of the list
    let count = 0;
    let keys = [];
    let indexByKey = new Map();
    let offsets = new Float64Array(1);
    // The measured heights, by key
    const heights = new Map();
    // The key of a row element, to read its height
    const keyOfElement = new WeakMap();
    const heightOf = (k) => heights.get(k) ?? estimatedItemHeight;
    // Keyed by index, the default: no array of keys, no map, 40 bytes for
    // each item
    const indexKeys = key === byIndex;
    const keyAt = (index) => (indexKeys ? index : keys[index]);
    const indexOfKey = (k) =>
      indexKeys ? (k < count ? k : undefined) : indexByKey.get(k);
    // Past the last item: the end of the list
    const topOf = (index) =>
      fixed ? index * itemHeight : offsets[Math.min(index, count)];
    const heightAt = (index) => (fixed ? itemHeight : heightOf(keyAt(index)));
    const totalHeight = () => topOf(count);
    // Its height in the page, MAX_HEIGHT at most
    const shownHeight = () => Math.min(totalHeight(), MAX_HEIGHT);
    // The px of the list for a px scrolled: 1, but for a list higher than
    // MAX_HEIGHT
    const scale = () => {
      const total = totalHeight();
      if (total <= MAX_HEIGHT) return 1;
      const { clientHeight } = element;
      return (total - clientHeight) / (MAX_HEIGHT - clientHeight);
    };
    // The index of the row at y, by bisection on the tops
    const indexAt = (y) => {
      if (fixed) return Math.floor(y / itemHeight);
      let low = 0;
      let high = count;
      while (low < high) {
        const middle = (low + high) >> 1;
        if (offsets[middle + 1] <= y) low = middle + 1;
        else high = middle;
      }
      return low;
    };
    // The tops of the rows from the one at index: the rows above did not
    // change. The array is kept, grown when too small: a list of 100,000
    // rows would allocate 800KB on each change.
    const placeRows = (from = 0) => {
      if (fixed) return;
      if (offsets.length < count + 1) {
        const grown = new Float64Array(Math.ceil((count + 1) * 1.5));
        grown.set(offsets.subarray(0, from + 1));
        offsets = grown;
      }
      for (let index = from; index < count; index++)
        offsets[index + 1] = offsets[index] + heightOf(keyAt(index));
    };
    // From the items: their keys, needed to measure or to anchor by data
    const layout = () => {
      // The array itself: reading its items through the proxy of the state
      // would make a proxy of each
      const all = toRaw(items.val);
      count = all.length;
      if (fixed && !anchorData) return;
      // Kept from a layout to the next: no array, no map allocated
      if (!indexKeys) {
        keys.length = count;
        indexByKey.clear();
        for (let index = 0; index < count; index++) {
          const k = key(all[index], index);
          keys[index] = k;
          indexByKey.set(k, index);
        }
      }
      // The heights of the items gone: dropped once they are as many as the
      // items, a log removing its old lines would keep them all
      if (heights.size > count + 1000)
        for (const k of heights.keys())
          indexOfKey(k) === undefined && heights.delete(k);
      placeRows();
    };

    // The first row in view and how far its top is from the scroll: with
    // anchor.data, it stays there when the items change
    let anchorKey;
    let anchorDistance = 0;
    let anchorPending = false;
    // With anchor.end, following the end: scrolled to it at the last
    // render, or on the way to it, smoothly (chasing). Scrolled to the end
    // again once in the document, at once.
    const smoothEnd = anchorEnd === "smooth";
    let following = !!anchorEnd;
    let chasing = false;
    let endPending = !!anchorEnd;
    let opened = false;
    const toEnd = (smooth) => {
      const top = element.scrollHeight - element.clientHeight;
      if (!smooth) element.scrollTop = top;
      else if (Math.abs(top - element.scrollTop) >= 1) {
        chasing = true;
        element.scrollTo({ top, behavior: "smooth" });
      }
    };
    // The user scrolls, or the page: no longer following
    const stopFollowing = () => {
      chasing = false;
    };

    // shift: from the top in the list to the top in the page, 0 but for a
    // list scrolled in proportion
    const setRow = (row, index, shift) => {
      const top = topOf(index) + shift;
      if (row.top !== top) {
        row.top = top;
        row.element.style.top = `${top}px`;
      }
      if (row.index !== index || row.size !== count) {
        row.index = index;
        row.size = count;
        const attributes = rowAttributes(index, count, row.item);
        for (const name in attributes)
          row.element.setAttribute(name, attributes[name]);
      }
    };

    let endReached = false;
    let startReached = false;
    const reached = () => {
      const { scrollTop: top, clientHeight, scrollHeight } = element;
      // Not laid out yet
      if (!clientHeight) return;
      const near = reachedThreshold * clientHeight;
      const wasEnd = endReached;
      const wasStart = startReached;
      endReached = scrollHeight - top - clientHeight <= near;
      startReached = top <= near;
      if (endReached && !wasEnd) onEndReached?.();
      if (startReached && !wasStart) onStartReached?.();
    };

    const render = (force) => {
      renderRows(force);
      (onEndReached || onStartReached) && reached();
    };

    // Shows the rows in view. Again only when they are not all rendered,
    // or when the items or the heights changed (force).
    const renderRows = (force) => {
      if (anchorPending) {
        anchorPending = false;
        const index = indexOfKey(anchorKey);
        if (index !== undefined)
          element.scrollTop = (topOf(index) - anchorDistance) / scale();
      }
      if (scrolled) checkScrolled();
      if (endPending && element.isConnected) {
        endPending = false;
        toEnd(opened && smoothEnd);
        opened = true;
      }
      const { scrollTop, clientHeight, scrollHeight } = element;
      const atEnd = scrollTop + clientHeight >= scrollHeight - 1;
      if (atEnd) {
        following = true;
        chasing = false;
      } else if (!chasing) following = false;
      // Scrolled in proportion: the rows in view placed from the scroll
      const top = scrollTop * scale();
      const shift = scrollTop - top;
      scrollOffset.val = top;
      isAtStart.val = scrollTop <= 0;
      isAtEnd.val = atEnd;
      // The rows of the list in view, below what is above it
      const inList = Math.max(0, top - listTop());
      const first = indexAt(inList);
      const last = indexAt(inList + clientHeight) + 1;
      if (anchorData && first < count) {
        anchorKey = keyAt(first);
        anchorDistance = topOf(first) - top;
      }
      if (!force && !shift && first >= start && last <= end) return;
      start = Math.max(0, first - overscan);
      end = last + overscan;

      // The items themselves, like bau.loop: an item read through the proxy
      // of the state is replaced in the array by a proxy, kept as long as
      // the array, 80 bytes for each row ever shown. A changed item is
      // replaced, not mutated: its row is rendered again.
      const all = toRaw(items.val);
      const stop = Math.min(end, count);
      const kept = new Map();
      const inRange = [];
      for (let index = start; index < stop; index++) {
        const item = all[index];
        const k = key(item, index);
        let row = rows.get(k);
        if (!row || toRaw(row.item) !== toRaw(item)) {
          // New, or its item replaced: a new element
          if (row) {
            row.element.remove();
            fixed || rowObserver.unobserve(row.element);
          }
          const rowEl = Row(
            fixed ? { style: `height: ${itemHeight}px` } : {},
            Item(item, index)
          );
          if (!fixed) {
            keyOfElement.set(rowEl, k);
            rowObserver.observe(rowEl);
          }
          row = { element: rowEl, item };
        }
        setRow(row, index, shift);
        kept.set(k, row);
        inRange.push(row);
      }
      // The rows out of range are removed, but the focused one: removing it
      // would move the focus to the page
      const focused = window.document.activeElement;
      const before = [];
      const after = [];
      for (const [k, row] of rows) {
        if (kept.has(k)) continue;
        if (row.element.contains(focused)) {
          kept.set(k, row);
          (row.index < start ? before : after).push(row);
        } else {
          row.element.remove();
          fixed || rowObserver.unobserve(row.element);
        }
      }
      rows = kept;
      // In the order of the items, for the keyboard and the screen readers.
      // A row already in place is not moved: it keeps its focus.
      let next = listEl.firstChild;
      for (const { element: rowEl } of [...before, ...inRange, ...after]) {
        if (rowEl === next) next = next.nextSibling;
        else listEl.insertBefore(rowEl, next);
      }
    };

    // The heights of the rows shown: the rows below move, and with
    // anchor.size, the scroll follows the rows above the view
    const onRowsResized = (entries) => {
      // The first row changed: the tops above it stay
      let from = count;
      let shift = 0;
      const top = element.scrollTop * scale();
      const inList = top - listTop();
      for (const { target, borderBoxSize } of entries) {
        const k = keyOfElement.get(target);
        const height = borderBoxSize[0].blockSize;
        const before = heightOf(k);
        if (!target.isConnected || height == before) continue;
        heights.set(k, height);
        // Its item removed since: all the tops again
        const index = indexOfKey(k);
        if (index === undefined) {
          from = 0;
          continue;
        }
        if (index < from) from = index;
        if (anchorSize && topOf(index) < inList) shift += height - before;
      }
      if (from == count) return;
      placeRows(from);
      listEl.style.height = `${shownHeight()}px`;
      // Scrolled to an item: kept in view where it was asked to be
      if (target) scrolled || (element.scrollTop = topOfTarget());
      else if (anchorEnd && following) toEnd(smoothEnd);
      else if (shift) element.scrollTop = (top + shift) / scale();
      render(true);
    };

    const listEl = List({
      class: "virtualList-items",
      // Follows the items: their number sets the height, and the rows in
      // view are rendered again once the update is done, outside of it: the
      // items read by Item do not subscribe this binding
      style: () => {
        layout();
        target = undefined;
        anchorPending = anchorData && anchorKey !== undefined;
        endPending ||= anchorEnd && following;
        queueMicrotask(() => render(true));
        return `height: ${shownHeight()}px`;
      },
    });

    if (!fixed) rowObserver = new window.ResizeObserver(onRowsResized);

    const element = div(
      {
        // Scrolled by the keyboard: arrows, page up and down, home, end
        tabindex: 0,
        ...props,
        class: [
          "virtualList",
          className,
          color,
          variant,
          size,
          options.class,
          props.class,
        ],
        onscroll: () => render(false),
        bauMounted: (input) => {
          // The height of the list, known once in the document, and when it
          // changes
          observer = new window.ResizeObserver(() => render(false));
          observer.observe(element);
          props.bauMounted?.(input);
        },
        bauUnmounted: (input) => {
          observer.disconnect();
          rowObserver?.disconnect();
          props.bauUnmounted?.(input);
        },
      },
      wrap(listEl)
    );

    const checkScrolled = () => {
      if (!scrolled) return;
      const max = element.scrollHeight - element.clientHeight;
      if (Math.abs(element.scrollTop - Math.min(scrolled.top, max)) >= 1) return;
      settle();
      if (target) element.scrollTop = topOfTarget();
    };
    // A smooth scroll is done once there: the end of an earlier scroll, an
    // instant one, can come after it started. The rows measured on the way
    // may have moved the target: scrolled to it again.
    element.addEventListener("scrollend", checkScrolled);
    // The user scrolling stops a scroll to an item, and the following
    const stop = () => {
      stopFollowing();
      release();
    };
    for (const type of ["wheel", "touchstart", "pointerdown", "keydown"])
      element.addEventListener(type, stop, { passive: true });

    list = { element, topOf, heightAt, scale, render, stopFollowing, listTop };
    return element;
  }

  // Scrolls to the item at index: at the top of the list (align 0), its
  // middle (0.5) or its bottom (1), moved up by offset px. Resolved once
  // the list is there.
  const scrollToIndex = ({ index, smooth = false, align = 0, offset = 0 }) =>
    new Promise((resolve) => {
      list.stopFollowing();
      settle();
      target = { index, align, offset };
      scrollTop({ top: topOfTarget(), smooth, resolve });
    });

  // Scrolls to offset px from the top: a position kept, of a thread
  // shown again for instance. Resolved once there.
  const scrollToOffset = ({ offset, smooth = false }) =>
    new Promise((resolve) => {
      const { element, scale, stopFollowing } = list;
      stopFollowing();
      release();
      const max = element.scrollHeight - element.clientHeight;
      const top = Math.max(0, Math.min(max, offset / scale()));
      scrollTop({ top, smooth, resolve });
    });

  // Stops a smooth scroll where it is
  const cancelScroll = () => {
    const { element, stopFollowing } = list;
    element.scrollTo({ top: element.scrollTop });
    stopFollowing();
    release();
  };

  // Where the item at index is, measured or estimated: { top, height } in
  // px, for a minimap, or to find a text in it
  const itemLayout = (index) => ({
    top: list.topOf(index),
    height: list.heightAt(index),
  });

  return {
    VirtualList,
    scrollToIndex,
    scrollToOffset,
    cancelScroll,
    itemLayout,
    isAtStart,
    isAtEnd,
    scrollOffset,
  };
}
