import { describe, it, assert } from "vitest";

import Bau from "../../bau";
import { mount, nextFrame } from "./helpers";

// Random changes of the array of a loop, several in the same frame, checked
// against the same changes on a plain array. processDom picks how to update
// the loop from the changes of the frame: items set by index, properties of
// items, push, splice..., or the keyed reconcile. Each path has its tests;
// these check their combinations.
//
// After each frame:
// - the children show the items of the array, in order;
// - an item still in the array, its label unchanged, keeps its element:
//   moved, not rendered again.
//
// Seeded: a failure prints its seed and its changes, to replay them.
// SEEDS: 1000 to look further.

// A small seeded random generator (mulberry32)
const random = (seed) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const SEEDS = 40;
const FRAMES = 12;

const run = async ({ seed, keyed, bauUpdate }) => {
  const rand = random(seed);
  const int = (n) => Math.floor(rand() * n);
  let nextId = 0;
  const item = () => ({ id: nextId++, label: `item ${nextId}` });

  const bau = Bau();
  const { ul, li } = bau.tags;
  const model = Array.from({ length: int(8) }, item);
  const state = bau.state(model.map((i) => ({ ...i })));
  const renderItem = (it) =>
    li(
      bauUpdate && {
        bauUpdate: (el, it) => (el.textContent = `${it.id}:${it.label}`),
      },
      `${it.id}:${it.label}`
    );
  const list = mount(
    bau.loop(state, ul(), renderItem, keyed ? { key: ({ id }) => id } : {})
  );

  // The changes: each on the state and on the model
  const changes = [
    ["push", () => {
      const items = Array.from({ length: 1 + int(3) }, item);
      model.push(...items);
      state.val.push(...items.map((i) => ({ ...i })));
    }],
    ["pop", () => (model.pop(), state.val.pop())],
    ["shift", () => (model.shift(), state.val.shift())],
    ["unshift", () => {
      const items = Array.from({ length: 1 + int(2) }, item);
      model.unshift(...items);
      state.val.unshift(...items.map((i) => ({ ...i })));
    }],
    ["splice", () => {
      const start = int(model.length + 1) - (rand() < 0.2 ? 2 : 0);
      const count = int(3);
      const items = Array.from({ length: int(3) }, item);
      model.splice(start, count, ...items);
      state.val.splice(start, count, ...items.map((i) => ({ ...i })));
    }],
    ["sort", () => {
      const by = (a, b) => (a.label < b.label ? 1 : a.label > b.label ? -1 : 0);
      model.sort(by);
      state.val.sort(by);
    }],
    ["reverse", () => (model.reverse(), state.val.reverse())],
    ["swap", () => {
      if (model.length < 2) return;
      const a = int(model.length);
      const b = int(model.length);
      [model[a], model[b]] = [model[b], model[a]];
      const items = state.val;
      const tmp = items[a];
      items[a] = items[b];
      items[b] = tmp;
    }],
    ["set item", () => {
      if (!model.length) return;
      const i = int(model.length);
      const it = item();
      model[i] = it;
      state.val[i] = { ...it };
    }],
    ["set label", () => {
      if (!model.length) return;
      const i = int(model.length);
      const label = `${model[i].label}!`;
      model[i] = { ...model[i], label };
      state.val[i].label = label;
    }],
    ["assign", () => {
      // Some items kept, shuffled, and new ones
      const kept = model.filter(() => rand() < 0.7);
      for (let i = kept.length - 1; i > 0; i--) {
        const j = int(i + 1);
        [kept[i], kept[j]] = [kept[j], kept[i]];
      }
      const items = [...kept, ...Array.from({ length: int(3) }, item)];
      // The items kept are the same objects: their raw items in the state
      const raw = new Map(state.val.map((it) => [it.id, it._bauRaw ?? it]));
      model.splice(0, model.length, ...items);
      state.val = items.map((it) => raw.get(it.id) ?? { ...it });
    }],
  ];

  const log = [];
  for (let frame = 0; frame < FRAMES; frame++) {
    // The element of each item before the frame
    const before = new Map(
      [...list.children].map((el, i) => [model[i]?.id, { el, label: model[i]?.label }])
    );
    const count = 1 + int(3);
    for (let c = 0; c < count; c++) {
      const [name, change] = changes[int(changes.length)];
      log.push(`${frame}: ${name}`);
      change();
    }
    await nextFrame();

    const where = `seed ${seed}${keyed ? " keyed" : ""}${bauUpdate ? " bauUpdate" : ""}, ${log.join(", ")}`;
    assert.deepEqual(
      [...list.children].map((el) => el.textContent),
      model.map(({ id, label }) => `${id}:${label}`),
      where
    );
    // Without a key, an item is its object: set again, it is another item
    if (!keyed) continue;
    model.forEach(({ id, label }, i) => {
      const was = before.get(id);
      if (was && (was.label === label || bauUpdate))
        assert.equal(list.children[i], was.el, `item ${id} kept its element, ${where}`);
    });
  }
};

describe("loop, random changes", () => {
  for (const keyed of [false, true])
    for (const bauUpdate of [false, true])
      it(`${keyed ? "keyed by id" : "keyed by item"}${bauUpdate ? ", bauUpdate" : ""}`, async () => {
        // Each run has its own bau: they run at the same time, a frame for all
        await Promise.all(
          Array.from({ length: SEEDS }, (_, i) =>
            run({ seed: i + 1, keyed, bauUpdate })
          )
        );
      });
});
