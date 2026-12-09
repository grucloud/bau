import { describe, expect, it, vi } from "vitest";
import Bau from "../../bau";
import templateFactory from "../../template";
import { mount, nextFrame } from "./helpers";

describe("template", () => {
  it("is available only when enabled for an instance", () => {
    expect(Bau({ templateFactory }).template).toBeTypeOf("function");
    expect(Bau()).not.toHaveProperty("template");
  });

  it("builds once and binds each keyed row to its own item", async () => {
    const bau = Bau({ templateFactory });
    const { template } = bau;
    const { a, span, table, tbody, td, tr } = bau.tags;
    const onSelect = vi.fn();
    const selected = bau.state(0);
    const build = vi.fn(({ text, prop }) =>
      tr(
        { class: prop(({ id }) => () => selected.val === id ? "selected" : "") },
        td(span("Row"), text(({ id }) => id)),
        td(
          a(
            {
              "data-index": prop((_item, index) => index),
              onclick: prop(({ id }) => () => {
                onSelect(id);
                selected.val = id;
              }),
            },
            text(({ label }) => label)
          )
        ),
        td("Static")
      )
    );
    const Row = template(build);
    const first = { id: 1, label: bau.state("First") };
    const second = { id: 2, label: bau.state("Second") };
    const state = bau.state([first, second]);
    const body = bau.loop(state, tbody(), Row, { key: ({ id }) => id });
    mount(table(body));
    const [row1, row2] = body.children;
    const link = row2.querySelector("a");

    expect(build).toHaveBeenCalledTimes(1);
    expect(row1.textContent).toBe("Row1FirstStatic");
    expect(row2.textContent).toBe("Row2SecondStatic");
    expect(link.dataset.index).toBe("1");
    link.click();
    second.label.val = "Updated";
    await nextFrame();
    expect(onSelect).toHaveBeenCalledWith(2);
    expect(row2.className).toBe("selected");
    expect(row1.className).toBe("");
    expect(link.textContent).toBe("Updated");
  });

  it("binds state props and clones static templates", async () => {
    const bau = Bau({ templateFactory });
    const { template } = bau;
    const { div } = bau.tags;
    const title = bau.state("Before");
    const stateTitle = template(({ prop }) =>
      div({ title: prop(() => title) })
    );
    const plain = template(() => div("Static"));
    const element = mount(stateTitle());
    expect(element.title).toBe("Before");
    title.val = "After";
    await nextFrame();
    expect(element.title).toBe("After");
    expect(plain().textContent).toBe("Static");
    expect(plain()).not.toBe(plain());
  });

  it("leaves absent props and text slots empty", () => {
    const bau = Bau({ templateFactory });
    const { template } = bau;
    const { div } = bau.tags;
    const Row = template(({ text, prop }) =>
      div(
        { title: prop((value) => value), "data-null": prop(() => null) },
        "[",
        text((value) => value),
        "]"
      )
    );

    for (const value of [null, undefined, false, "", 0]) {
      expect(Row(value).textContent).toBe(value === 0 ? "[0]" : "[]");
    }
    expect(Row(null).hasAttribute("title")).toBe(false);
    expect(Row(undefined).hasAttribute("title")).toBe(false);
    expect(Row(0).getAttribute("title")).toBe("0");
    expect(Row(0).hasAttribute("data-null")).toBe(false);
  });
});
