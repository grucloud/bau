import { describe, it, expect, vi } from "vitest";
import { userEvent } from "vitest/browser";

import autocomplete from "../autocomplete";
import {
  context,
  mount,
  nextFrame,
  expectAccessible,
  itMeetsWcag,
} from "./helpers";

describe("autocomplete", () => {
  const { span, form, button } = context.bau.tags;
  const { AutoComplete } = autocomplete(context);
  const options = [
    { code: "FR", label: "France" },
    { code: "FI", label: "Finland" },
    { code: "DE", label: "Germany" },
  ];

  const Setup = (props = {}) => {
    const onSelect = vi.fn();
    const el = mount(
      form(
        AutoComplete({
          id: "country",
          name: "country",
          label: "Country",
          placeholder: "Search a country",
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
    const trigger = el.querySelector("button");
    const dialog = el.querySelector("dialog");
    const input = dialog.querySelector("input[type=search]");
    const listbox = () => dialog.querySelector("[role=listbox]");
    const shown = () =>
      [...listbox().querySelectorAll("[role=option]")].map(
        (o) => o.textContent
      );
    const active = () =>
      document.getElementById(input.getAttribute("aria-activedescendant"));
    return { el, trigger, dialog, input, listbox, shown, active, onSelect };
  };

  it("a button opening a dialog with a combobox and its listbox", async () => {
    const { el, trigger, input, listbox } = Setup();
    expect(trigger.getAttribute("aria-haspopup")).toBe("dialog");
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    expect(trigger.textContent).toBe("Country");
    expect(input.getAttribute("role")).toBe("combobox");
    expect(input.getAttribute("aria-controls")).toBe(listbox().id);
    expect(input.getAttribute("aria-label")).toBe("Country");
    await expectAccessible(el);
  });

  it("typing filters the options, the arrows move, Enter selects", async () => {
    const { el, trigger, dialog, input, shown, active, onSelect } = Setup();
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    await nextFrame();
    expect(dialog.open).toBe(true);
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    expect(document.activeElement).toBe(input);
    await userEvent.keyboard("f");
    await nextFrame();
    expect(shown()).toEqual(["France", "Finland"]);
    expect(active().textContent).toBe("France");
    await expectAccessible(el);
    await userEvent.keyboard("{ArrowDown}");
    await nextFrame();
    expect(active().textContent).toBe("Finland");
    expect(active().getAttribute("aria-selected")).toBe("false");
    await userEvent.keyboard("{Enter}");
    await nextFrame();
    expect(dialog.open).toBe(false);
    expect(onSelect).toHaveBeenCalledWith(options[1]);
    expect(trigger.textContent).toBe("Finland");
    expect(el.elements.country.value).toBe("FI");
    expect(document.activeElement).toBe(trigger);
  });

  it("a text with special characters is searched as is", async () => {
    const { input, shown } = Setup();
    input.closest("dialog").showModal();
    input.focus();
    await userEvent.keyboard("(");
    await nextFrame();
    expect(shown()).toEqual([]);
  });

  it("Escape closes it, the focus back on the button", async () => {
    const { trigger, dialog, onSelect } = Setup();
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    await nextFrame();
    await userEvent.keyboard("{Escape}");
    await vi.waitFor(() =>
      expect(trigger.getAttribute("aria-expanded")).toBe("false")
    );
    expect(dialog.open).toBe(false);
    expect(onSelect).not.toHaveBeenCalled();
    expect(document.activeElement).toBe(trigger);
  });

  it("the hidden input of the form is out of the Tab order and of the readers", async () => {
    const { el } = Setup({ defaultOption: options[2] });
    const hidden = el.querySelector("input[name=country]");
    expect(hidden.value).toBe("DE");
    expect(hidden.getAttribute("aria-hidden")).toBe("true");
    await userEvent.tab();
    await userEvent.tab();
    expect(document.activeElement.textContent).toBe("Next");
  });

  const open = async () => {
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    await nextFrame();
  };

  it("the arrows wrap around; a click on an option selects it", async () => {
    const { dialog, active, onSelect, trigger, listbox } = Setup();
    await open();
    await userEvent.keyboard("{ArrowUp}");
    await nextFrame();
    expect(active().textContent).toBe("Germany");
    await userEvent.keyboard("{ArrowDown}");
    await nextFrame();
    expect(active().textContent).toBe("France");
    await userEvent.keyboard("{ArrowDown}{ArrowUp}");
    await nextFrame();
    expect(active().textContent).toBe("France");
    await userEvent.click(listbox().querySelectorAll("[role=option]")[2]);
    await nextFrame();
    expect(dialog.open).toBe(false);
    expect(onSelect).toHaveBeenCalledWith(options[2]);
    expect(trigger.textContent).toBe("Germany");
  });

  it("opened again: the text is cleared, the selected option is active", async () => {
    const { input, shown, active } = Setup({ defaultOption: options[1] });
    await open();
    expect(input.value).toBe("");
    expect(active().textContent).toBe("Finland");
    expect(active().getAttribute("aria-selected")).toBe("true");
    await userEvent.keyboard("ger");
    await nextFrame();
    expect(shown()).toEqual(["Germany"]);
    await userEvent.keyboard("{Backspace>3/}");
    await nextFrame();
    expect(shown()).toEqual(["France", "Finland", "Germany"]);
  });

  it("Enter with no option matching closes it, nothing selected", async () => {
    const { dialog, onSelect, trigger } = Setup();
    await open();
    await userEvent.keyboard("xyz{Enter}");
    await nextFrame();
    expect(dialog.open).toBe(false);
    expect(onSelect).not.toHaveBeenCalled();
    expect(trigger.textContent).toBe("Country");
  });

  it("the button closes it too", async () => {
    const { dialog, trigger } = Setup();
    await userEvent.click(trigger);
    await nextFrame();
    expect(dialog.open).toBe(true);
    trigger.click();
    await nextFrame();
    expect(dialog.open).toBe(false);
  });

  it("loading: the button is disabled, with a spinner; no onSelect needed", async () => {
    const { el, trigger } = Setup({ loading: true, onSelect: undefined });
    expect(trigger.disabled).toBe(true);
    expect(trigger.classList.contains("loading")).toBe(true);
    expect(el.querySelector("[role=progressbar]")).not.toBe(null);
    const { trigger: other } = Setup({
      onSelect: undefined,
      defaultOption: options[0],
      // Its own ids
      id: undefined,
    });
    expect(other.getAttribute("class")).not.toContain("false");
    expect(other.parentElement.querySelector("[role=listbox]").id).toMatch(
      /^autocomplete-\d+-listbox$/
    );
  });

  it("the props: the ones of the form on its hidden input, the others on it", () => {
    const oninvalid = vi.fn();
    const el = mount(
      AutoComplete({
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
    const [search, hidden] = [
      el.querySelector("[role=combobox]"),
      el.querySelector("input.shadow"),
    ];
    expect([el.title, search.title, hidden.title]).toEqual(["Country", "", ""]);
    expect([el.getAttribute("name"), hidden.name]).toEqual([null, "country"]);
    expect(hidden.checkValidity()).toBe(false);
    expect(oninvalid).toHaveBeenCalled();
  });

  itMeetsWcag((design) =>
    AutoComplete({
      ...design,
      label: "Country",
      options,
      Option: (option) => span(option.label),
      getOptionLabel: ({ label }) => label,
      getOptionValue: ({ code }) => code,
    })
  );
});
