import { describe, it, expect, afterEach, vi } from "vitest";
import { userEvent } from "vitest/browser";

import modal from "../modal";
import button from "../button";
import { context, mount, nextFrame, expectAccessible } from "./helpers";

describe("modal", () => {
  const { div, h2, header, footer, input, label } = context.bau.tags;
  const { Button } = button(context);
  afterEach(() => history.replaceState({}, "", location.pathname));

  // A dialog, its button opening it, and its control
  const open = () => {
    const control = modal(context);
    const { Modal } = control;
    const dialog = Modal(
      { id: "edit", "aria-labelledby": "edit-title" },
      header(h2({ id: "edit-title" }, "Edit")),
      label("Name ", input({ name: "name", autofocus: true })),
      footer(Button({ onclick: control.close }, "Close"))
    );
    const opener = Button({ onclick: control.open }, "Open");
    mount(div(opener, dialog));
    return { ...control, dialog, opener };
  };

  it("a modal dialog, named by its title", async () => {
    const { dialog } = open();
    expect(dialog.tagName).toBe("DIALOG");
    dialog.showModal();
    await expectAccessible(dialog);
  });

  it("opened from a button: the focus goes in, Escape closes, the focus comes back", async () => {
    const { dialog, opener } = open();
    await userEvent.tab();
    expect(document.activeElement).toBe(opener);
    await userEvent.keyboard("{Enter}");
    expect(dialog.open).toBe(true);
    expect(document.activeElement.name).toBe("name");
    // The page behind is inert: Tab goes to the next control of the dialog,
    // then to the browser, never to the page
    await userEvent.tab();
    expect(document.activeElement.textContent).toBe("Close");
    await userEvent.tab();
    expect(opener.contains(document.activeElement)).toBe(false);
    await userEvent.keyboard("{Escape}");
    expect(dialog.open).toBe(false);
    expect(document.activeElement).toBe(opener);
  });

  it("the url tells the modal open, for the back button", async () => {
    const { dialog } = open();
    dialog.showModal();
    await nextFrame();
    expect(new URLSearchParams(location.search).get("modal")).toBe("edit");
    dialog.close();
    await nextFrame();
    expect(location.search).toBe("");
  });

  it("open() shows it, close() closes it", async () => {
    const { dialog, open: show, close } = open();
    show();
    // Once bau has rendered: in a microtask
    expect(dialog.open).toBe(false);
    await Promise.resolve();
    expect(dialog.open).toBe(true);
    close();
    expect(dialog.open).toBe(false);
  });

  it("a content set from a state just before open(): rendered, its field focused", async () => {
    const { bind, state } = context.bau;
    const { Modal, open: show } = modal(context);
    const content = state(undefined);
    const dialog = mount(
      Modal(
        { id: "rename", "aria-label": "Rename" },
        bind({
          deps: [content],
          render: () => (name) =>
            name
              ? input({ name: "name", value: name, autofocus: true })
              : div(),
        })
      )
    );
    content.val = "Eco Paradise";
    show();
    await vi.waitFor(() => expect(dialog.open).toBe(true));
    expect(document.activeElement.value).toBe("Eco Paradise");
    dialog.close();
  });

  it("rendered again: open() and close() act on the last dialog", async () => {
    const { Modal, open: show, close } = modal(context);
    const first = mount(Modal({ id: "first", "aria-label": "First" }));
    const second = mount(Modal({ id: "second", "aria-label": "Second" }));
    show();
    await Promise.resolve();
    expect(first.open).toBe(false);
    expect(second.open).toBe(true);
    close();
    expect(second.open).toBe(false);
  });

  it("a modal without an id: modal in the url, opened from it", async () => {
    const { Modal } = modal(context);
    const first = mount(Modal({ "aria-label": "Info" }, "Info"));
    first.showModal();
    await nextFrame();
    expect(new URLSearchParams(location.search).get("modal")).toBe("modal");
    first.close();
    await nextFrame();
    history.replaceState({}, "", "?modal=modal");
    const second = mount(Modal({ "aria-label": "Info" }, "Info"));
    await nextFrame();
    expect(second.open).toBe(true);
    second.close();
    await nextFrame();
    // An empty id is no id
    history.replaceState({}, "", "?modal=modal");
    const third = mount(Modal({ id: "", "aria-label": "Info" }, "Info"));
    await nextFrame();
    expect(third.open).toBe(true);
    third.close();
  });

  it("another attribute changed: the url stays", async () => {
    const { dialog } = open();
    await nextFrame();
    dialog.setAttribute("title", "Edit");
    await nextFrame();
    expect(location.search).toBe("");
  });

  it("the back button closes it, forward opens it again", async () => {
    const { dialog } = open();
    await nextFrame();
    const length = history.length;
    dialog.showModal();
    await nextFrame();
    expect(history.length).toBe(length + 1);
    history.back();
    await vi.waitFor(() => expect(dialog.open).toBe(false));
    expect(location.search).toBe("");
    // Closed by the back button: no new page in the history
    await nextFrame();
    expect(history.length).toBe(length + 1);
    history.forward();
    await vi.waitFor(() => expect(dialog.open).toBe(true));
    dialog.close();
  });

  it("opened from the url: no page added to the history", async () => {
    history.replaceState({}, "", "?modal=edit");
    const length = history.length;
    const { dialog } = open();
    await nextFrame();
    expect(dialog.open).toBe(true);
    await nextFrame();
    expect(history.length).toBe(length);
    dialog.close();
  });

  it("opened along another change of attribute: the url follows", async () => {
    const { dialog } = open();
    await nextFrame();
    dialog.setAttribute("title", "Edit");
    dialog.showModal();
    await nextFrame();
    expect(new URLSearchParams(location.search).get("modal")).toBe("edit");
    dialog.close();
  });

  it("calls user bauMounted and bauUnmounted callbacks", async () => {
    let mounted = 0;
    let unmounted = 0;
    const { Modal } = modal(context);
    const el = mount(
      Modal({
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
