import { describe, it, assert } from "vitest";

import Bau from "../../bau";

// The value of an array state behaves like the array. How a loop renders
// each method is tested in loop-ops.test.js.
describe("state array", () => {
  const bau = Bau();
  const fruits = () => bau.state(["banana", "apple", "mango"]);

  it("is an array", () => {
    const state = bau.state([]);
    assert(Array.isArray(state.val));
    assert.equal(state.val.length, 0);
  });

  it("set an item", () => {
    const state = fruits();
    state.val[0] = "kiwi";
    assert.deepEqual(state.val, ["kiwi", "apple", "mango"]);
  });

  it("set a new array", () => {
    const state = fruits();
    state.val = ["kiwi"];
    assert.deepEqual(state.val, ["kiwi"]);
    assert.deepEqual(state.rawVal, ["kiwi"]);
  });

  it("push returns the new length", () => {
    const state = fruits();
    assert.equal(state.val.push("kiwi", "lemon"), 5);
    assert.deepEqual(state.val.slice(3), ["kiwi", "lemon"]);
  });

  it("pop returns the last item", () => {
    const state = fruits();
    assert.equal(state.val.pop(), "mango");
    assert.deepEqual(state.val, ["banana", "apple"]);
  });

  it("shift returns the first item", () => {
    const state = fruits();
    assert.equal(state.val.shift(), "banana");
    assert.deepEqual(state.val, ["apple", "mango"]);
  });

  it("unshift adds items at the front, in order", () => {
    const state = fruits();
    state.val.unshift("kiwi", "lemon");
    assert.deepEqual(state.val, ["kiwi", "lemon", "banana", "apple", "mango"]);
  });

  it("splice returns the removed items", () => {
    const state = fruits();
    assert.deepEqual(state.val.splice(1, 1), ["apple"]);
    assert.deepEqual(state.val, ["banana", "mango"]);
  });

  it("splice with a negative start", () => {
    const state = fruits();
    assert.deepEqual(state.val.splice(-2, 1), ["apple"]);
    assert.deepEqual(state.val, ["banana", "mango"]);
  });

  it("sort", () => {
    const state = fruits();
    state.val.sort();
    assert.deepEqual(state.val, ["apple", "banana", "mango"]);
  });

  it("reverse", () => {
    const state = fruits();
    state.val.reverse();
    assert.deepEqual(state.val, ["mango", "apple", "banana"]);
  });

  it("an object item is a proxy of the same state", () => {
    const state = bau.state([{ name: "a" }]);
    state.val[0].name = "b";
    assert.equal(state.rawVal[0].name, "b");
  });
});
