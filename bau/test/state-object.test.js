import { describe, it, assert, vi, expect } from "vitest";

import Bau from "../bau";
import { mount, nextFrame } from "./helpers";

describe("state object", () => {
  const bau = Bau();
  const { pre } = bau.tags;

  const show = (state) => {
    const render = vi.fn(() => JSON.stringify(state.val));
    return { el: mount(pre(render)), render };
  };

  it("setting properties re-renders once per frame", async () => {
    const state = bau.state({ name: "", surname: "" });
    const { el, render } = show(state);
    assert.equal(el.textContent, '{"name":"","surname":""}');

    state.val.name = "john";
    state.val.surname = "doe";
    await nextFrame();
    assert.equal(el.textContent, '{"name":"john","surname":"doe"}');
    expect(render).toHaveBeenCalledTimes(2);
  });

  it("setting a nested property re-renders", async () => {
    const state = bau.state({ user: { name: "john" } });
    const { el } = show(state);

    state.val.user.name = "jane";
    await nextFrame();
    assert.equal(el.textContent, '{"user":{"name":"jane"}}');
  });

  it("assigning a new object re-renders", async () => {
    const state = bau.state({ name: "john" });
    const { el } = show(state);

    state.val = { name: "jane" };
    await nextFrame();
    assert.equal(el.textContent, '{"name":"jane"}');
  });

  // A proxy kept of a property replaced since: setting it changes the old
  // object, no longer in the state, and renders the state again
  it("a proxy kept of a replaced property", async () => {
    const state = bau.state({ user: { name: "a" } });
    const { el } = show(state);
    const old = state.val.user;
    state.val.user = { name: "b" };
    await nextFrame();

    old.name = "c";
    await nextFrame();

    assert.equal(el.textContent, '{"user":{"name":"b"}}');
  });
});
