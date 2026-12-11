import { describe, it, expect, vi } from "vitest";
import { userEvent } from "vitest/browser";

import select from "../select";
import {
  context,
  mount,
  nextFrame,
  expectAccessible,
  itMeetsWcag,
} from "./helpers";

describe("select", () => {
  const { span, form, button } = context.bau.tags;
  const { Select } = select(context);
  const options = [
    { code: "AD", label: "Andorra" },
    { code: "AE", label: "Emirates" },
    { code: "AF", label: "Afghanistan" },
  ];

  const Setup = (props = {}) => {
    const onSelect = vi.fn();
    const el = mount(
      form(
        Select({
          name: "country",
          label: "Country",
          options,
          Option: (option) => span(option.label),
          getOptionLabel: ({ label }) => label,
          getOptionValue: ({ code }) => code,
          onSelect,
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
    return { el, combobox, listbox, dialog, active, onSelect };
  };

  it("a combobox that opens a listbox of options", async () => {
    const { el, combobox, listbox } = Setup();
    expect(combobox.getAttribute("aria-haspopup")).toBe("listbox");
    expect(combobox.getAttribute("aria-controls")).toBe(listbox.id);
    expect(combobox.getAttribute("aria-expanded")).toBe("false");
    expect(combobox.textContent).toBe("Country");
    const items = listbox.querySelectorAll("[role=option]");
    expect([...items].map((o) => o.textContent)).toEqual([
      "Andorra",
      "Emirates",
      "Afghanistan",
    ]);
    expect(listbox.getAttribute("aria-label")).toBe("Country");
    await expectAccessible(el);
  });

  it("Enter opens it, the arrow keys move, Enter selects, the focus comes back", async () => {
    const { el, combobox, listbox, dialog, active, onSelect } = Setup();
    await userEvent.tab();
    expect(document.activeElement).toBe(combobox);
    await userEvent.keyboard("{Enter}");
    await nextFrame();
    expect(dialog.open).toBe(true);
    expect(combobox.getAttribute("aria-expanded")).toBe("true");
    expect(document.activeElement).toBe(listbox);
    expect(active().textContent).toBe("Andorra");
    await expectAccessible(el);
    await userEvent.keyboard("{ArrowDown}");
    await nextFrame();
    expect(active().textContent).toBe("Emirates");
    await userEvent.keyboard("{End}");
    await nextFrame();
    expect(active().textContent).toBe("Afghanistan");
    await userEvent.keyboard("{Home}");
    await nextFrame();
    expect(active().textContent).toBe("Andorra");
    await userEvent.keyboard("{ArrowUp}");
    await nextFrame();
    expect(active().textContent).toBe("Afghanistan");
    await userEvent.keyboard("{Enter}");
    await nextFrame();
    expect(dialog.open).toBe(false);
    expect(onSelect).toHaveBeenCalledWith(options[2]);
    expect(combobox.textContent).toBe("Afghanistan");
    expect(el.elements.country.value).toBe("AF");
    expect(document.activeElement).toBe(combobox);
    expect(combobox.getAttribute("aria-expanded")).toBe("false");
  });

  it("opened again: on the selected option, marked selected", async () => {
    const { combobox, listbox, active } = Setup({ defaultOption: options[1] });
    expect(combobox.textContent).toBe("Emirates");
    await userEvent.tab();
    await userEvent.keyboard("{ArrowDown}");
    await nextFrame();
    expect(document.activeElement).toBe(listbox);
    expect(active().textContent).toBe("Emirates");
    expect(active().getAttribute("aria-selected")).toBe("true");
  });

  it("Escape closes without selecting", async () => {
    const { combobox, dialog, onSelect } = Setup();
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    await nextFrame();
    await userEvent.keyboard("{ArrowDown}{Escape}");
    await vi.waitFor(() =>
      expect(combobox.getAttribute("aria-expanded")).toBe("false")
    );
    expect(dialog.open).toBe(false);
    expect(onSelect).not.toHaveBeenCalled();
    expect(document.activeElement).toBe(combobox);
  });

  it("a click on an option selects it", async () => {
    const { el, combobox, listbox, onSelect } = Setup();
    combobox.click();
    await nextFrame();
    listbox.querySelectorAll("[role=option]")[1].click();
    await nextFrame();
    expect(onSelect).toHaveBeenCalledWith(options[1]);
    expect(el.elements.country.value).toBe("AE");
  });

  it("closed, Tab goes on to the next control", async () => {
    Setup();
    await userEvent.tab();
    await userEvent.tab();
    expect(document.activeElement.textContent).toBe("Next");
  });

  it("the arrows wrap around, the other keys are left; no onSelect needed", async () => {
    const { combobox, dialog, active } = Setup({ onSelect: undefined });
    combobox.focus();
    await userEvent.keyboard("{Enter}");
    await nextFrame();
    await userEvent.keyboard("{ArrowUp}");
    await nextFrame();
    expect(active().textContent).toBe("Afghanistan");
    await userEvent.keyboard("{ArrowDown}");
    await nextFrame();
    expect(active().textContent).toBe("Andorra");
    await userEvent.keyboard("{ArrowDown}{ArrowUp}");
    await nextFrame();
    expect(active().textContent).toBe("Andorra");
    await userEvent.keyboard("a");
    await nextFrame();
    expect(dialog.open).toBe(true);
    await userEvent.keyboard("{Enter}");
    await nextFrame();
    expect(combobox.textContent).toBe("Andorra");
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
      Select({
        id: "country-select",
        title: "Country",
        name: "country",
        required: true,
        oninvalid,
        label: "Country",
        options,
        Option: (option) => span(option.label),
        getOptionLabel: ({ label }) => label,
        getOptionValue: ({ code }) => code,
      })
    );
    const hidden = el.querySelector("select");
    expect([...document.querySelectorAll("#country-select")]).toEqual([el]);
    expect([el.title, hidden.title]).toEqual(["Country", ""]);
    expect([el.getAttribute("name"), hidden.name]).toEqual([null, "country"]);
    expect(hidden.checkValidity()).toBe(false);
    expect(oninvalid).toHaveBeenCalled();
  });

  itMeetsWcag((design) =>
    Select({
      ...design,
      label: "Country",
      options,
      Option: (option) => span(option.label),
      getOptionLabel: ({ label }) => label,
      getOptionValue: ({ code }) => code,
    })
  );
});
