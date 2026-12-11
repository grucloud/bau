import { describe, it, expect, vi } from "vitest";
import { userEvent } from "vitest/browser";

import tablePagination from "../tablePagination";
import { context, mount, expectAccessible, itMeetsWcag } from "./helpers";

describe("tablePagination", () => {
  const { TablePagination } = tablePagination(context);

  const Setup = (page) => {
    const onPageChange = vi.fn(({ page }) => () => {});
    const el = mount(
      TablePagination({
        count: 10,
        totalCount: 30,
        page,
        rowsPerPage: 10,
        onPageChange,
      })
    );
    const buttons = [...el.querySelectorAll("button")];
    return { el, buttons, onPageChange };
  };

  it("the rows shown, and named buttons to move", async () => {
    const { el, buttons } = Setup(2);
    expect(el.querySelector(".pages-numbers").textContent).toBe("11-20 of 30");
    expect(buttons.map((b) => b.getAttribute("aria-label"))).toEqual([
      "First",
      "Previous",
      "Next",
      "Last",
    ]);
    expect(buttons.map((b) => b.disabled)).toEqual([
      false,
      false,
      false,
      false,
    ]);
    await expectAccessible(el);
  });

  it("the first page: First and Previous disabled, out of the Tab order", async () => {
    const { buttons } = Setup(1);
    expect(buttons.map((b) => b.disabled)).toEqual([true, true, false, false]);
    await userEvent.tab();
    expect(document.activeElement).toBe(buttons[2]);
  });

  it("asks for the pages of its buttons", () => {
    const { onPageChange } = Setup(2);
    expect(onPageChange.mock.calls.map(([arg]) => arg.page)).toEqual([
      1, 1, 3, 3,
    ]);
  });

  it("no total: the rows of the page; loading: a spinner", async () => {
    const onPageChange = () => () => {};
    const el = mount(
      TablePagination({
        count: 10,
        page: 2,
        rowsPerPage: 10,
        onPageChange,
        isLoading: true,
      })
    );
    expect(el.querySelector(".pages-numbers").textContent).toBe("11-20");
    expect(el.classList.contains("disabled")).toBe(true);
    const empty = mount(TablePagination({ onPageChange }));
    expect(empty.querySelector(".pages-numbers").textContent).toBe("0-50");
    const none = mount(TablePagination({ totalCount: 30, onPageChange }));
    expect(none.querySelector(".pages-numbers").textContent).toBe("0-30 of 30");
  });

  itMeetsWcag((design) =>
    TablePagination({
      ...design,
      count: 10,
      totalCount: 30,
      page: 2,
      rowsPerPage: 10,
      onPageChange: () => () => {},
    })
  );
});
