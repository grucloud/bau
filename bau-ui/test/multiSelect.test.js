import { describe, it, expect, vi } from "vitest";
import { userEvent } from "vitest/browser";

import multiSelect from "../multiSelect";
import {
  context,
  mount,
  nextFrame,
  expectAccessible,
  itMeetsWcag,
} from "./helpers";

describe("multiSelect", () => {
  const { span, form, button } = context.bau.tags;
  const { MultiSelect } = multiSelect(context);
  const options = [{ group: "IAM" }, { group: "EC2" }, { group: "S3" }];

  const Setup = (props = {}) => {
    const el = mount(
      form(
        MultiSelect({
          name: "services",
          label: "Services",
          options,
          Option: ({ group }) => span(group),
          getOptionValue: ({ group }) => group,
          getOptionLabel: ({ group }) => group,
          renderValue: (selected) =>
            selected.map(({ group }) => group).join(", "),
          ...props,
        }),
        button("Next")
      )
    );
    const combobox = el.querySelector("[role=combobox]");
    const listbox = el.querySelector("[role=listbox]");
    const dialog = el.querySelector("dialog");
    const active = () =>
      document.getElementById(listbox.getAttribute("aria-activedescendant"));
    const selected = () =>
      [...listbox.querySelectorAll("[aria-selected=true]")].map(
        (o) => o.textContent
      );
    const values = () =>
      [...el.querySelector("select").selectedOptions].map((o) => o.value);
    return { el, combobox, listbox, dialog, active, selected, values };
  };

  it("a combobox opening a listbox of several choices", async () => {
    const { el, combobox, listbox } = Setup();
    expect(combobox.getAttribute("aria-haspopup")).toBe("listbox");
    expect(combobox.getAttribute("aria-controls")).toBe(listbox.id);
    expect(listbox.getAttribute("aria-multiselectable")).toBe("true");
    expect(listbox.querySelectorAll("[role=option]")).toHaveLength(3);
    await expectAccessible(el);
  });

  it("Space toggles the active option, the value follows", async () => {
    const { el, combobox, listbox, active, selected, values } = Setup();
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    await nextFrame();
    expect(document.activeElement).toBe(listbox);
    expect(active().textContent).toBe("IAM");
    await userEvent.keyboard(" ");
    await userEvent.keyboard("{ArrowDown}{ArrowDown}");
    await userEvent.keyboard("{Enter}");
    await nextFrame();
    expect(selected()).toEqual(["IAM", "S3"]);
    expect(values()).toEqual(["IAM", "S3"]);
    await expectAccessible(el);
    // Toggled off
    await userEvent.keyboard(" ");
    await nextFrame();
    expect(selected()).toEqual(["IAM"]);
    await userEvent.keyboard("{Escape}");
    await vi.waitFor(() =>
      expect(combobox.getAttribute("aria-expanded")).toBe("false")
    );
    expect(document.activeElement).toBe(combobox);
    expect(combobox.textContent).toBe("IAM");
  });

  it("a click on an option toggles it, once", async () => {
    const { combobox, listbox, selected } = Setup();
    combobox.click();
    await nextFrame();
    listbox.querySelectorAll("[role=option]")[1].click();
    await nextFrame();
    expect(selected()).toEqual(["EC2"]);
    listbox.querySelectorAll("[role=option] input")[1].click();
    await nextFrame();
    expect(selected()).toEqual([]);
  });

  it("the default value, selected; the hidden select out of the Tab order", async () => {
    const { selected, values } = Setup({ defaultValue: [{ group: "EC2" }] });
    expect(selected()).toEqual(["EC2"]);
    expect(values()).toEqual(["EC2"]);
    await userEvent.tab();
    expect(document.activeElement.getAttribute("role")).toBe("combobox");
    await userEvent.tab();
    expect(document.activeElement.textContent).toBe("Next");
  });

  it("closed, the arrow keys open it; open, they wrap, Home and End", async () => {
    const { combobox, dialog, active } = Setup({ onSelect: undefined });
    combobox.focus();
    await userEvent.keyboard("{ArrowDown}");
    await nextFrame();
    expect(dialog.open).toBe(true);
    await userEvent.keyboard("{ArrowUp}");
    await nextFrame();
    expect(active().textContent).toBe("S3");
    await userEvent.keyboard("{ArrowDown}");
    await nextFrame();
    expect(active().textContent).toBe("IAM");
    await userEvent.keyboard("{End}{ArrowUp}");
    await nextFrame();
    expect(active().textContent).toBe("EC2");
    await userEvent.keyboard("{Home}");
    await nextFrame();
    expect(active().textContent).toBe("IAM");
    // The other keys are left to the browser; no onSelect needed
    await userEvent.keyboard("a ");
    await nextFrame();
    expect(dialog.open).toBe(true);
    await userEvent.keyboard("{Escape}");
    await vi.waitFor(() => expect(dialog.open).toBe(false));
    combobox.focus();
    await userEvent.keyboard("{ArrowUp}");
    await nextFrame();
    expect(dialog.open).toBe(true);
  });

  it("the button closes it; loading, it is disabled with a spinner", async () => {
    const { combobox, dialog } = Setup();
    await userEvent.click(combobox);
    await nextFrame();
    expect(dialog.open).toBe(true);
    combobox.click();
    await nextFrame();
    expect(dialog.open).toBe(false);
    const { el, combobox: loading } = Setup({ loading: true });
    expect(loading.disabled).toBe(true);
    expect(loading.classList.contains("loading")).toBe(true);
    expect(el.querySelector("[role=progressbar]")).not.toBe(null);
    expect(combobox.getAttribute("class")).not.toContain("false");
  });

  it("the props: the ones of the form on its hidden select, the others on it", () => {
    const oninvalid = vi.fn();
    const el = mount(
      MultiSelect({
        id: "services-select",
        title: "Services",
        name: "services",
        required: true,
        oninvalid,
        label: "Services",
        options,
        Option: ({ group }) => span(group),
        getOptionValue: ({ group }) => group,
        getOptionLabel: ({ group }) => group,
        renderValue: (selected) => selected.join(", "),
      })
    );
    const hidden = el.querySelector("select");
    expect([...document.querySelectorAll("#services-select")]).toEqual([el]);
    expect([el.title, hidden.title]).toEqual(["Services", ""]);
    expect([el.getAttribute("name"), hidden.name]).toEqual([null, "services"]);
    expect(hidden.checkValidity()).toBe(false);
    expect(oninvalid).toHaveBeenCalled();
  });

  itMeetsWcag((design) =>
    MultiSelect({
      ...design,
      name: "services",
      label: "Services",
      options,
      Option: ({ group }) => span(group),
      getOptionValue: ({ group }) => group,
      getOptionLabel: ({ group }) => group,
      renderValue: (selected) => selected.map(({ group }) => group).join(", "),
    })
  );
});
