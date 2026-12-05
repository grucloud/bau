import { describe, it, expect } from "vitest";
import { page, userEvent } from "vitest/browser";

import fileTree from "../fileTree";
import {
  context,
  mount,
  nextFrame,
  expectAccessible,
  expectFocusVisible,
  itMeetsWcag,
} from "./helpers";

describe("fileTree", () => {
  const entries = [
    { path: "src/main.ts", status: "modified" },
    { path: "src/ui/button.ts", status: "added" },
    { path: "src/ui/icons/check.svg", status: "untracked" },
    { path: "src/old.ts", status: "deleted" },
    { path: "packages/core/lib/index.ts", status: "renamed" },
    { path: "README.md", status: "modified" },
  ];

  const Setup = (props = {}) => {
    const control = fileTree(context);
    const selected = [];
    const el = mount(
      control.FileTree({
        entries,
        onSelect: (path) => selected.push(path),
        "aria-label": "Changed files",
        style: "height: 20rem",
        ...props,
      })
    );
    return { el, selected, ...control };
  };
  const rowsOf = (el) =>
    [...el.querySelectorAll("li")].map(
      (li) =>
        `${"  ".repeat(li.getAttribute("aria-level") - 1)}${li.textContent}`
    );
  const rowOf = (el, path) =>
    [...el.querySelectorAll("li")].find((li) => li.dataset.path === path);

  it("shows the files, folders first, a folder of one folder with it", async () => {
    const { el } = Setup();
    await nextFrame();
    expect(rowsOf(el)).toEqual([
      "›packages/core/lib",
      "  index.tsR",
      "›src",
      "  ›ui",
      "    ›icons",
      "      check.svgU",
      "    button.tsA",
      "  main.tsM",
      "  old.tsD",
      "README.mdM",
    ]);
    expect(el.querySelector("header").textContent).toContain("Files6");
    const tree = page.getByRole("tree", { name: "Changed files" });
    await expect.element(tree).toBeVisible();
    expect(rowOf(el, "src/").getAttribute("aria-expanded")).toBe("true");
    expect(rowOf(el, "src/old.ts").className).toContain("deleted");
    expect(rowOf(el, "src/old.ts").querySelector(".status").title).toBe(
      "Deleted"
    );
    await expectAccessible(el);
  });

  it("selects a file clicked, opens and closes a folder clicked", async () => {
    const { el, selected, selectedPath } = Setup();
    await nextFrame();
    rowOf(el, "src/main.ts").click();
    await nextFrame();
    expect(selected).toEqual(["src/main.ts"]);
    expect(selectedPath.val).toBe("src/main.ts");
    expect(rowOf(el, "src/main.ts").getAttribute("aria-selected")).toBe("true");
    expect(rowOf(el, "README.md").getAttribute("aria-selected")).toBe("false");

    rowOf(el, "src/ui/").click();
    await nextFrame();
    expect(rowOf(el, "src/ui/").getAttribute("aria-expanded")).toBe("false");
    expect(rowOf(el, "src/ui/button.ts")).toBeUndefined();
    rowOf(el, "src/ui/").click();
    await nextFrame();
    expect(rowOf(el, "src/ui/button.ts")).toBeDefined();
  });

  it("expands and collapses all the folders", async () => {
    const { el } = Setup();
    await nextFrame();
    const all = page.getByRole("button", { name: "Collapse all folders" });
    await all.click();
    await nextFrame();
    expect(rowsOf(el)).toEqual(["›packages/core/lib", "›src", "README.mdM"]);
    await page.getByRole("button", { name: "Expand all folders" }).click();
    await nextFrame();
    expect(el.querySelectorAll("li").length).toBe(10);
  });

  it("is driven with the keyboard, as a tree", async () => {
    const { el, selected } = Setup();
    await nextFrame();
    // The button of the header, then one row in the tab order: the first
    await userEvent.tab();
    await userEvent.tab();
    expect(document.activeElement).toBe(rowOf(el, "packages/core/lib/"));
    expectFocusVisible(document.activeElement);
    const key = async (name, path) => {
      await userEvent.keyboard(name);
      await nextFrame();
      if (path) expect(document.activeElement.dataset.path).toBe(path);
    };
    await key("{ArrowDown}", "packages/core/lib/index.ts");
    await key("{ArrowDown}", "src/");
    // Closes the folder, opens it, goes to its first child
    await key("{ArrowLeft}", "src/");
    expect(rowOf(el, "src/").getAttribute("aria-expanded")).toBe("false");
    await key("{ArrowRight}", "src/");
    expect(rowOf(el, "src/").getAttribute("aria-expanded")).toBe("true");
    await key("{ArrowRight}", "src/ui/");
    // From a file to its folder
    await key("{End}", "README.md");
    await key("{ArrowUp}", "src/old.ts");
    await key("{ArrowLeft}", "src/");
    await key("{Home}", "packages/core/lib/");
    // A file at the top: ArrowLeft stays
    await key("{End}", "README.md");
    await key("{ArrowLeft}", "README.md");
    await key("{ArrowDown}", "README.md");
    await key("{Home}");
    await key("{ArrowUp}", "packages/core/lib/");
    // ArrowRight on a file does nothing
    await key("{ArrowDown}", "packages/core/lib/index.ts");
    await key("{ArrowRight}", "packages/core/lib/index.ts");
    // Enter and Space select a file, toggle a folder
    await key("{Enter}");
    await key("{ArrowUp}");
    await key(" ");
    expect(rowOf(el, "packages/core/lib/").getAttribute("aria-expanded")).toBe(
      "false"
    );
    // Another key: nothing
    await key("a", "packages/core/lib/");
    expect(selected).toEqual(["packages/core/lib/index.ts"]);
  });

  it("selects a file from the page: its folders open, in view", async () => {
    const { el, select, collapseAll, selectedPath, selected } = Setup({
      style: "height: 6rem",
    });
    await nextFrame();
    collapseAll();
    await nextFrame();
    select("src/ui/icons/check.svg");
    await nextFrame();
    await nextFrame();
    const row = rowOf(el, "src/ui/icons/check.svg");
    expect(row.getAttribute("aria-selected")).toBe("true");
    expect(row.tabIndex).toBe(0);
    expect(selectedPath.val).toBe("src/ui/icons/check.svg");
    // Not reported: the page selected it
    expect(selected).toEqual([]);
    const list = el.querySelector("ul").getBoundingClientRect();
    const { top, bottom } = row.getBoundingClientRect();
    // Scrolled: in view, to a pixel
    expect(el.querySelector("ul").scrollTop).toBeGreaterThan(0);
    expect(top >= list.top - 1 && bottom <= list.bottom + 1).toBe(true);
    // Already open: nothing to open
    select("README.md");
    await nextFrame();
    expect(selectedPath.val).toBe("README.md");
  });

  it("moves the focus to a folder closed over it", async () => {
    const { el, collapseAll } = Setup();
    await nextFrame();
    rowOf(el, "src/ui/button.ts").click();
    await nextFrame();
    expect(rowOf(el, "src/ui/button.ts").tabIndex).toBe(0);
    collapseAll();
    await nextFrame();
    expect(rowOf(el, "src/").tabIndex).toBe(0);
  });

  it("keeps its folders and selection for the files of another diff", async () => {
    const control = fileTree(context);
    const first = mount(control.FileTree({ entries }));
    await nextFrame();
    rowOf(first, "src/ui/").click();
    rowOf(first, "README.md").click();
    await nextFrame();
    first.remove();
    const next = mount(
      control.FileTree({
        entries: [...entries, { path: "src/ui/menu.ts", status: "added" }],
      })
    );
    await nextFrame();
    expect(rowOf(next, "src/ui/").getAttribute("aria-expanded")).toBe("false");
    expect(rowOf(next, "README.md").getAttribute("aria-selected")).toBe("true");
    expect(rowOf(next, "README.md").tabIndex).toBe(0);
    next.remove();
    // Its active row gone: the first row
    const other = mount(control.FileTree({ entries: [{ path: "a.ts" }] }));
    await nextFrame();
    expect(rowOf(other, "a.ts").tabIndex).toBe(0);
  });

  it("without folders nor status: a list of files", async () => {
    const { FileTree } = fileTree(context, { class: "files" });
    const el = mount(
      FileTree({
        entries: [{ path: "b.ts" }, { path: "a10.ts" }, { path: "a9.ts" }],
      })
    );
    await nextFrame();
    expect(el.querySelector("header button")).toBeNull();
    expect(el.classList.contains("files")).toBe(true);
    expect(rowsOf(el)).toEqual(["a9.ts", "a10.ts", "b.ts"]);
    expect(el.querySelector(".status")).toBeNull();
    // A click without onSelect
    rowOf(el, "a9.ts").click();
  });

  itMeetsWcag((design) => fileTree(context).FileTree({ ...design, entries }));
});
