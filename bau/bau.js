let isArray = Array.isArray;
// Called with objects and functions only
let getType = (obj) => Object.prototype.toString.call(obj).slice(8, -1);
let protoOf = Object.getPrototypeOf;
// The same answers as getType, without building a string for the common
// cases: called for each prop and child of each element created
let isObject = (val, Node) => {
  if (val == null || typeof val != "object" || isArray(val)) return false;
  let proto = protoOf(val);
  return (proto === Object.prototype || proto === null) &&
    typeof val[Symbol.toStringTag] != "string"
    ? true
    : !(Node && val instanceof Node) && getType(val) == "Object";
};
let isFunction = (obj) =>
  typeof obj == "function" &&
  (protoOf(obj) === Function.prototype || getType(obj) == "Function");
let isArrayOrObject = (obj) => isArray(obj) || isObject(obj);
let toVal = (state) => (isState(state) ? state.rawVal : state);
let toArray = (el) => (isArray(el) ? el : [el]);
let isState = (state) => state?.__isState;
// An item of a state, without the proxy that tracks its changes
let toRaw = (v) => v?._bauRaw ?? v;

// The indexes of the longest increasing subsequence of the positions, the
// negative ones left out: stay[i] is true for the indexes in it
let longestIncreasing = (positions) => {
  let tails = [];
  let prev = [];
  positions.forEach((p, i) => {
    if (p < 0) return;
    let lo = 0;
    let hi = tails.length;
    while (lo < hi) {
      let mid = (lo + hi) >> 1;
      positions[tails[mid]] < p ? (lo = mid + 1) : (hi = mid);
    }
    prev[i] = tails[lo - 1];
    tails[lo] = i;
  });
  let stay = [];
  for (let i = tails[tails.length - 1]; i != undefined; i = prev[i])
    stay[i] = true;
  return stay;
};
// The array methods that change a state: the first five, a loop applies
// to its children as is
let METHODS = ["push", "pop", "shift", "unshift", "splice", "sort", "reverse"];
let INCREMENTAL = METHODS.slice(0, 5);
// Props handled by bau, not set on the element
let LIFECYCLE_PROPS = [
  "bauUpdate",
  "bauCreated",
  "bauMounted",
  "bauUnmounted",
  "bauChildMutated",
];

// The props of a tag without any
let NO_PROPS = Object.freeze({});

let isProps = (arg, Node) => isObject(arg, Node) && !isState(arg);
export const toPropsAndChildren = (args) =>
  isProps(args[0]) ? [args[0], args.slice(1)] : [{}, args];

export default function Bau(input) {
  let _window = input?.window ?? window;
  // Told of an error thrown by a derivation or a render; logged by default
  let onError = input?.onError ?? (({ error }) => console.error(error));
  let { document, Node } = _window;
  let prepareProp;
  let stateSet = new Set();
  let _stateOps = [];
  let _curDeps;
  let h = (tag) => document.createElement(tag);
  let raf = (callback) => _window.requestAnimationFrame(callback);
  // The items of a loop: a value that is not an array has none
  let toItems = (v) => (isArray(v) ? v : []);
  let runAndCaptureDeps = (render, deps, arg) => {
    let prevDeps = _curDeps;
    _curDeps = deps;

    try {
      return render(arg);
    } catch (error) {
      onError({ error });
      return arg;
    } finally {
      _curDeps = prevDeps;
    }
  };

  // Drop the bindings of the elements not in the document. An element
  // removed from the document: at once. An element created but not
  // inserted yet may be inserted by a later update: its binding is dropped
  // when its element is still not in the document at the next clean up.
  let _cleanUpCount = 0;
  // A binding kept by this clean up while its element, never in the
  // document yet, is out of it: another clean up must follow to drop it,
  // even when no state changes anymore
  let _keptDetached = false;
  // detachedAt: -1 once a clean up found the element in the document. Out
  // of it after that, the element was removed: its binding is dropped at
  // once, without waiting for another clean up.
  let isBindingAlive = (binding) => {
    let { el } = binding;
    if ((isArray(el) ? el[0] : el)?.isConnected) {
      binding.det = -1;
      return true;
    }
    if (binding.det === -1) return false;
    binding.det ??= _cleanUpCount;
    return binding.det == _cleanUpCount && (_keptDetached = true);
  };
  // Called at the end of processDom, which can run several times a frame:
  // a single clean up is pending at a time, so a binding is dropped only
  // when its element has been out of the document for a frame.
  // The objects whose properties changed since the last update
  let _changedItems = new Set();
  let _cleanUpPending = false;
  let bindingCleanUp = () => {
    if (_cleanUpPending) return;
    _cleanUpPending = true;
    // After the paint of the next frame, not in its animation frame: the
    // clean up, long after many elements are removed, must not delay the
    // paint of the update. Still once a frame.
    raf(() => _window.setTimeout(cleanUp));
  };
  let cleanUp = () => {
    _cleanUpPending = false;
    _cleanUpCount++;
    _keptDetached = false;
    stateSet.forEach((state) => {
      // Compact in place, writing only when a binding was dropped.
      let { bindings } = state;
      let kept = 0;
      for (let i = 0; i < bindings.length; i++) {
        let binding = bindings[i];
        if (isBindingAlive(binding)) {
          if (kept !== i) bindings[kept] = binding;
          kept++;
        }
      }
      if (kept < bindings.length) bindings.length = kept;
      !kept && !state.computed && stateSet.delete(state);
    });
    // A binding is kept detached by one clean up only: the next one drops
    // it. On a timer, not a frame: requesting a frame paints once more,
    // after the update that removed the elements.
    if (_keptDetached) {
      _cleanUpPending = true;
      _window.setTimeout(cleanUp, 100);
    }
  };
  // The number of state changes so far: a binding ignores the changes made
  // before it was created, its element already shows them
  let _opCount = 0;
  // The DOM is updated in a microtask, once the code that changed the states
  // is done: the changes made together are applied at once, before the next
  // paint. A state changed by a render while updating the DOM is applied at
  // the next frame: a render changing a state each time can not block the
  // page.
  let _updating = false;
  let updateDom = (state, op) => {
    !_stateOps.length &&
      (_updating ? raf(processDom) : queueMicrotask(processDom));
    _stateOps.push([state, op, ++_opCount]);
    if (state.listeners) for (let s of state.listeners) s.dirty = true;
  };

  const processDom = () => {
    for (let iStart = 0, iEnd = _stateOps.length; iStart < iEnd; ) {
      let toRun;
      for (let i = iStart; i < iEnd; i++) {
        let ls = _stateOps[i][0].listeners;
        if (ls) for (let s of ls) (toRun ??= new Set()).add(s);
      }
      iStart = iEnd;
      if (toRun) for (let s of toRun) deriveInternal(s.computed, s);
      iEnd = _stateOps.length;
    }
    // The states changed while updating the DOM (by a render) are applied
    // at the next frame
    let stateOps = _stateOps;
    _stateOps = [];
    let changedItems = _changedItems;
    _changedItems = new Set();
    _updating = true;
    // Group the ops of this frame by binding, keeping their order. A plain
    // binding re-renders from the current value: only its last op is kept,
    // without allocating for each binding, as a state read by many
    // elements has as many bindings.
    let opsByBinding = new Map();
    for (let [state, op, count] of stateOps)
      for (let binding of state.bindings) {
        if (count <= binding.op) continue;
        if (!binding.itm) {
          opsByBinding.set(binding, 0);
          continue;
        }
        opsByBinding.has(binding) ||
          opsByBinding.set(binding, { state, ops: [] });
        opsByBinding.get(binding).ops.push(op);
      }
    // A render that throws is logged: it must not stop the other bindings,
    // nor the next frames
    let update = (binding, op) => {
      try {
        updateBinding(binding, op);
      } catch (error) {
        onError({ error });
      }
    };
    for (let [binding, entry] of opsByBinding) {
      if (!entry) {
        // Plain bindings re-render from the current value: once is enough
        update(binding);
        continue;
      }
      let { state, ops } = entry;
      if (ops.length == 1 && ops[0]?.[0] == "assign" && !ops[0][1].length) {
        update(binding, ops[0]);
        continue;
      }
      // Loop bindings: a state set to a value that is not an array (null
      // while loading...) has no item. Ops on a nested array are not for
      // this loop.
      ops = ops
        .map((op) => op ?? ["assign", []])
        .filter((op) => !(op[0] != "setItem" && op[4]?.length));
      if (ops.every((op) => op[0] == "setItem" && op[4].length > 1)) {
        // Properties of items changed: their elements are updated at once
        update(binding, ["setItems", undefined, ops]);
      } else if (
        !changedItems.size &&
        ops.every((op) => op[0] == "setItem" && op[4].length == 1) &&
        toItems(state.rawVal).length == binding.el.children.length
      ) {
        // Items set by index (a swap), the length unchanged: only the
        // elements at these indexes change
        update(binding, ["setIndexes", undefined, ops, state.rawVal]);
      } else if (ops.length == 1 && INCREMENTAL.includes(ops[0][0])) {
        // One push, splice...: applied as is
        update(binding, ops[0]);
      } else {
        // A new array, sort, reverse, items set, or several changes: the
        // children follow the array. The items whose properties changed,
        // here or in the state a derived array comes from, are rendered again.
        update(binding, ["assign", toItems(state.rawVal), changedItems]);
      }
    }
    _updating = false;
    bindingCleanUp();
  };

  // Subscribe a binding to a state, once. The states of a binding: most
  // have one, kept in dep; a Set only from the second one, as a Set for
  // each binding is most of its memory.
  let subscribe = (binding, dep) => {
    if (binding.dep !== dep && !binding.all?.has(dep)) {
      binding.dep === undefined
        ? (binding.dep = dep)
        : (binding.all ??= new Set()).add(dep);
      stateSet.add(dep);
      dep.bindings.push(binding);
    }
  };
  // Explicit dependency lists can also contain plain values.
  let subscribeAll = (binding, deps) => {
    for (let dep of deps) if (isState(dep)) subscribe(binding, dep);
  };

  // Re-render an inferred binding and subscribe it to the states read during
  // this run too: a state read behind a condition that was false on the first
  // run is tracked once the condition becomes true. States are never
  // unsubscribed, like bau.derive. All inferred bindings share one tracker.
  let _curBinding;
  let _bindingDeps = { g: { add: (dep) => subscribe(_curBinding, dep) } };
  let captureForBinding = (binding, fn, arg) => {
    let prevDeps = _curDeps;
    let prevBinding = _curBinding;
    _curDeps = _bindingDeps;
    _curBinding = binding;
    try {
      return fn(arg);
    } catch (error) {
      onError({ error });
      return arg;
    } finally {
      _curDeps = prevDeps;
      _curBinding = prevBinding;
    }
  };
  let renderAndTrack = (binding) => {
    let prevDeps = _curDeps;
    let prevBinding = _curBinding;
    _curDeps = _bindingDeps;
    _curBinding = binding;
    try {
      return binding.fn({ element: binding.el });
    } finally {
      _curDeps = prevDeps;
      _curBinding = prevBinding;
    }
  };

  // One monomorphic shape for all bindings (child, loop, and attribute/prop):
  // op: since, el: element, key: prop key, prp: isProp, fn: renderInferred,
  // dps: deps, rnd: render, itm: renderItem, dep: first dep, all: dep Set,
  // det: detachedAt
  class Binding {
    constructor(el, key, prp, fn, dps, rnd, itm) {
      this.op = _opCount;
      this.el = el;
      this.key = key;
      this.prp = prp;
      this.fn = fn;
      this.dps = dps;
      this.rnd = rnd;
      this.itm = itm;
      this.dep = undefined;
      this.all = undefined;
      this.det = undefined;
    }
  }

  let updateBinding = (binding, op) => {
    let {
      dps: deps,
      el: element,
      fn: renderInferred,
      rnd: render,
      itm: renderItem,
      key,
      prp: isProp,
    } = binding;
    if (op) return updateLoop(element, renderItem, op);
    if (key !== undefined)
      return writeProp(
        element,
        key,
        isProp,
        renderInferred
          ? renderAndTrack(binding)
          : render
          ? render({ element })(...deps.map(toVal))
          : deps.val,
        true
      );
    let newElement = renderInferred
      ? renderAndTrack(binding)
      : render
      ? render({ element, renderItem })(...deps.map(toVal))
      : deps.rawVal;
    if (newElement !== element) {
      if (
        element.nodeType == 3 &&
        newElement != null &&
        newElement !== false &&
        typeof newElement != "object"
      ) {
        element.data = newElement;
        return;
      }
      let newEls = toArray((binding.el = toDom(newElement)));
      let oldEls = toArray(element);
      if (oldEls.length == 1) {
        // The most common case
        oldEls[0].replaceWith(...newEls);
      } else {
        // Several elements: the new ones before the old ones, then the
        // old ones not reused removed. Elements already in the page may
        // be reused, in another order.
        let reused = new Set(newEls);
        oldEls[0].before(...newEls);
        for (let el of oldEls) reused.has(el) || el.remove();
      }
    }
  };

  // The proxy of a value of a state. Prototype methods use `this` (guaranteed
  // by ECMAScript Proxy traps to be the handler) instead of allocating get/set
  // closures for every proxied object or array item.
  class ProxyHandler {
    constructor(state, data, parentProp = [], top) {
      this.s = state;
      this.d = data;
      this.p = parentProp;
      this.t = top;
    }
    get(target, prop, receiver) {
      let { s: state, d: data, p: parentProp, t: top } = this;
      _curDeps?.g?.add(state);
      if (prop === "_bauRaw") return target;
      if (prop === "_bauPath") return parentProp;
      let value = target[prop];
      let path = value?._bauPath;
      if (
        path
          ? // An item moved since its proxy was made: a new one, its index
            // in the path
            !parentProp.length && path[0] !== prop
          : !isState(value) && isArrayOrObject(value)
      ) {
        let raw = toRaw(value);
        target[prop] = new Proxy(
          raw,
          new ProxyHandler(state, data, [...parentProp, prop], top ?? raw)
        );
      } else if (isArray(target) && METHODS.includes(prop)) {
        // A mutating method of an array, not a property of an object named
        // like one: { sort: "name" }
        let origMethod = target[prop];
        return (...args) => {
          let result = origMethod.apply(target, args);
          updateDom(state, [prop, result, args, data, parentProp]);
          return result;
        };
      }
      return Reflect.get(target, prop, receiver);
    }
    set(target, prop, value, receiver) {
      let { s: state, d: data, p: parentProp, t: top } = this;
      let result = Reflect.set(target, prop, value, receiver);
      let path = [...parentProp, prop];
      // A proxy kept since its item moved: the index of the item now
      let items = toRaw(data);
      if (top && toRaw(items[path[0]]) !== top) {
        let at = items.findIndex?.((it) => toRaw(it) === top);
        // No longer in the array: the loops follow the array
        if (!(at >= 0)) return updateDom(state), result;
        path[0] = "" + at;
      }
      // The objects holding the changed property: a loop showing one of
      // them, a derived one included, renders it again
      let obj = items;
      for (let i = 0; i < path.length - 1; i++)
        _changedItems.add((obj = toRaw(obj[path[i]])));
      updateDom(state, ["setItem", 0, 0, data, path]);
      return result;
    }
  }

  let createProxy = (state, data) =>
    new Proxy(data, new ProxyHandler(state, data));

  let updateLoop = (element, renderDomItem, [method, result, args, data]) => {
    // Clearing a list: textContent is the fastest
    if (method == "assign" && !result.length) return (element.textContent = "");
    let { key } = renderDomItem;
    // Move a kept element: moveBefore keeps its state (focus, iframe, video,
    // animations), where the browser has it; a new element is inserted
    let moveBefore = (el, next) =>
      element.moveBefore && el.parentNode == element
        ? element.moveBefore(el, next)
        : element.insertBefore(el, next);
    let appendItems = (items, offset) => {
      let nodes = new Array(items.length);
      for (let i = 0; i < items.length; i++)
        nodes[i] = renderDomItem(items[i], offset + i);
      for (let node of nodes) element.insertBefore(node, null);
    };
    switch (method) {
      case "assign": {
        if (!element.children.length) return appendItems(result, 0);
        let old = [...element.children];
        // The old positions of each key: several for duplicates
        let byKey = new Map();
        old.forEach((el, i) => {
          let k = el._bauKey;
          byKey.has(k) ? byKey.get(k).push(i) : byKey.set(k, [i]);
        });
        let kept = [];
        // The items whose properties changed: updated with bauUpdate, else
        // rendered again
        let changed = args;
        // For each item, the old position of its element, -1 for a new one
        let from = [];
        // Array.from: the holes of a sparse array are items too
        let els = Array.from(result, (item, i) => {
          let k = key(item);
          let at = byKey.get(k)?.shift();
          if (at != undefined && changed.has(toRaw(item)))
            old[at].bauUpdate
              ? old[at].bauUpdate(old[at], item)
              : (at = undefined);
          if (at == undefined) {
            from[i] = -1;
            return renderDomItem(item, i, k);
          }
          kept[at] = true;
          from[i] = at;
          return old[at];
        });
        if (from.every((at) => at < 0)) {
          // No element kept: replace them all at once
          element.replaceChildren(...els);
          return;
        }
        old.forEach((el, i) => kept[i] || el.remove());
        // The elements in the longest run of increasing old positions stay in
        // place, the others are moved: as few moves as possible
        let stay = longestIncreasing(from);
        for (let i = els.length - 1, next = null; i >= 0; next = els[i--])
          stay[i] || moveBefore(els[i], next);
        return;
      }
      case "setIndexes": {
        // In order: the elements placed before the same anchor, adjacent
        // ones, are inserted in their order
        let indexes = [...new Set(args.map((op) => +op[4][0]))].sort(
          (a, b) => a - b
        );
        let olds = indexes.map((i) => element.children[i]);
        let byKey = new Map(olds.map((el) => [el._bauKey, el]));
        // The place of each index, before moving anything: the next sibling
        // of its old element that is not replaced. A swap is two moves.
        let removed = new Set(olds);
        let anchors = olds.map((el) => {
          while ((el = el.nextSibling) && removed.has(el));
          return el;
        });
        indexes.forEach((i, j) => {
          let k = key(data[i]);
          let el = byKey.get(k);
          byKey.delete(k);
          removed.delete(el);
          moveBefore(el ?? renderDomItem(data[i], i, k), anchors[j]);
        });
        for (let el of removed) el.remove();
        return;
      }
      case "setItems": {
        let items = new Map();
        for (let [, , , d, [index]] of args) items.set(+index, toRaw(d)[index]);
        for (let [index, val] of items) {
          let el = element.children[index];
          el &&
            (el.bauUpdate
              ? el.bauUpdate(el, val)
              : el.replaceWith(renderDomItem(val, index)));
        }
        return;
      }
      case "push":
        // data already contains the pushed items
        return appendItems(args, data.length - args.length);
      case "unshift":
        element.prepend(...args.map((item, i) => renderDomItem(item, i)));
        return;
      case "pop":
        element.lastChild?.remove();
        return;
      case "shift":
        element.firstChild?.remove();
        return;
      default: {
        // splice
        const { length } = element.children;
        let [start, , ...newItems] = args;
        start =
          start < 0 ? Math.max(length + start, 0) : Math.min(start, length);
        let deleteCount = result.length;
        let el = element.children[start];
        for (let next; deleteCount--; el = next) {
          next = el.nextElementSibling;
          el.remove();
        }
        if (newItems.length) {
          let elementNewItems = newItems.map((item, index) =>
            renderDomItem(item, start + index)
          );
          el
            ? el.before(...elementNewItems)
            : element.append(...elementNewItems);
        }
      }
    }
  };

  // A state: its accessors are shared by all the states of this bau, on
  // the prototype, not two closures for each state
  class State {
    constructor(initVal, options) {
      this.onUpdate = options?.onUpdate;
      this.rawVal = initVal;
      this.valProxy =
        initVal && typeof initVal == "object" && isArrayOrObject(initVal)
          ? undefined
          : initVal;
      this.bindings = [];
      this.listeners = undefined;
      this.dirty = false;
      // Set by derive: here too, all the states have the same shape
      this.computed = undefined;
    }
    get val() {
      _curDeps?.g?.add(this);
      if (this.computed && this.dirty) {
        deriveInternal(this.computed, this);
      }
      // The proxy of an array or an object is created on the first read.
      // The initial value is not kept: a list replaced would keep its first
      // items as long as its state.
      return this.valProxy !== undefined
        ? this.valProxy
        : (this.valProxy = isArrayOrObject(this.rawVal)
            ? createProxy(this, this.rawVal)
            : this.rawVal);
    }
    set val(value) {
      let oldVal = this.rawVal;
      _curDeps?.s?.add(this);
      this.onUpdate?.(oldVal, value);
      this.rawVal = value;
      if (isArrayOrObject(value)) {
        this.valProxy = undefined;
        (this.bindings.length || this.listeners) &&
          updateDom(this, ["assign", value]);
      } else if (value !== oldVal) {
        this.valProxy = value;
        (this.bindings.length || this.listeners) && updateDom(this);
      }
    }
  }
  // On the prototype: true for every state, not a field of each
  State.prototype.__isState = true;
  let createState = (initVal, options) => new State(initVal, options);

  let toDom = (v) => {
    if (v == null || v === false) {
      let spanEl = h("span");
      spanEl.style.display = "none";
      return spanEl;
    }
    if (typeof v == "object") {
      if (v.nodeType) return v;
      if (isArray(v)) {
        // Flat, whatever the depth: [dt(), dd()] per item of a list
        let els = [];
        pushDom(els, v);
        return els;
      }
    }
    return document.createTextNode(v);
  };

  let pushDom = (els, v) => {
    for (let c of v) isArray(c) ? pushDom(els, c) : els.push(toDom(c));
  };

  let deriveTrackers = [];
  let deriveInternal = (computed, state) => {
    let deps = deriveTrackers.pop() ?? { g: new Set(), s: new Set() };
    // Given the previous value, which a derivation that throws keeps
    state.val = runAndCaptureDeps(computed, deps, state.rawVal);

    // Never itself: the items of the array it returned become proxies of its
    // state once read, and reading them again on the next run would make it
    // listen to itself, an update looping forever
    for (let dep of deps.g)
      dep === state ||
        deps.s.has(dep) ||
        (dep.listeners ??= new Set()).add(state);
    deps.g.clear();
    deps.s.clear();
    deriveTrackers.push(deps);
    state.dirty = false;
  };

  let derive = (computed, options) => {
    let state = createState(undefined, options);
    state.computed = computed;
    deriveInternal(computed, state);
    return state;
  };

  let subscribeChild = (node, state) =>
    subscribe(new Binding(node, undefined, undefined, undefined, state), state);

  // A state child can read its value directly. It shares the DOM update
  // path with rendered children, including transitions to arrays or nodes.
  let bindStateChild = (element, state) => {
    let value = state.rawVal;
    let text = typeof value == "string";
    let el = text ? document.createTextNode(value) : toDom(value);
    subscribeChild(el, state);
    if (text || !isArray(el)) element.appendChild(el);
    else element.append(...el);
  };
  let addOne = (element, child) => {
    if (isArray(child)) return add(element, child, 0);
    if (child == null) return;
    if (typeof child == "object" && child.nodeType)
      return element.appendChild(child);
    if (isState(child)) return bindStateChild(element, child);
    // Static arrays were handled above, so a static child produces one node.
    if (!isFunction(child)) return element.appendChild(toDom(child));
    let newChild = bindInferred(child);
    isArray(newChild)
      ? element.append(...newChild)
      : element.appendChild(newChild);
  };
  // The children from start: the arguments of a tag after its props
  let add = (element, children, start) => {
    for (let i = start; i < children.length; i++) addOne(element, children[i]);
  };

  let getPropDescriptor = (proto, key) =>
    proto &&
    (Object.getOwnPropertyDescriptor(proto, key) ??
      getPropDescriptor(protoOf(proto), key));

  // The value of an attribute: a list of classes, nested lists included,
  // is joined
  let attributeValue = (v) =>
    isArray(v)
      ? v
          .flat(Infinity)
          .filter((c) => c)
          .join(" ")
      : v;

  // Writes a property or attribute; on updates (`rendered`), skips unchanged
  // attributes and removes null/undefined ones.
  let writeProp = (element, k, isProp, v, rendered) => {
    if (isProp) v !== undefined && (element[k] = v);
    else {
      v = attributeValue(v);
      if (v == null) rendered && element.removeAttribute(k);
      else {
        if (k == "class") {
          let current = element.className;
          if (typeof current == "string") {
            let next = "" + v;
            if (current !== next) element.className = next;
            return;
          }
        }
        let cur = rendered ? element.getAttribute(k) : null;
        cur === "" + v || element.setAttribute(k, v);
      }
    }
  };

  let getPropKind = (v, event) =>
    isState(v)
      ? 1
      : v.renderProp ||
        (typeof v == "function" && (!event || v.isDerived) && isFunction(v)
          ? 2
          : 0);

  // Binds a prop to a state (kind 1), a function (kind 2) or a renderProp
  // without allocating per-attribute setter or wrapper closures.
  let bindProp = (element, k, v, isProp, kind) => {
    let binding;
    let val;
    if (kind == 1) {
      val = v.rawVal;
      binding = new Binding(element, k, isProp, undefined, v);
      subscribe(binding, v);
    } else if (kind == 2) {
      binding = new Binding(element, k, isProp, v);
      val = captureForBinding(binding, v, { element });
    } else {
      if (kind === prepareProp) return prepareProp(element, k, v, isProp);
      val = v.renderProp({ element })(...v.deps.map(toVal));
      binding = new Binding(
        element,
        k,
        isProp,
        undefined,
        v.deps,
        v.renderProp
      );
      subscribeAll(binding, v.deps);
    }
    writeProp(element, k, isProp, val, false);
  };

  // Call back once the element is in the document, in the next frame. An
  // element created between two frames may be inserted by the update of the
  // next one, which runs after this callback: then it is called a frame later.
  let whenConnected = (element, callback, retries = 1) =>
    raf(() =>
      element.isConnected
        ? callback()
        : retries && whenConnected(element, callback, retries - 1)
    );

  // Share one MutationObserver for all bauUnmounted elements instead of
  // observing the document separately for each element.
  let unmountWatchers = new Map();
  let unmountObserver;
  let observeUnmount = (element, cb) => {
    unmountObserver ??= new _window.MutationObserver((mutations) => {
      if (mutations.some((m) => m.removedNodes.length))
        for (let [el, fn] of unmountWatchers)
          el.isConnected || (unmountWatchers.delete(el), fn({ element: el }));
      unmountWatchers.size || unmountObserver.disconnect();
    });
    unmountWatchers.size ||
      unmountObserver.observe(element.ownerDocument, {
        childList: true,
        subtree: true,
      });
    unmountWatchers.set(element, cb);
  };

  let observerChildNode = (element, bauChildMutated) =>
    new _window.MutationObserver((mutationList) =>
      mutationList.forEach((record) => bauChildMutated({ record, element }))
    ).observe(element, { childList: true });

  let tagsNS = (namespace = "") => {
    let tagFns = {};
    return new Proxy(tagFns, {
      get: (cache, name) =>
        // Not a tag: with a "then" function, the tags would be taken for a
        // promise, by await or by a pipe
        name != "then" &&
        (cache[name] ??= (() => {
          let protoEl = namespace
            ? document.createElementNS(namespace, name)
            : h(name);
          let proto = protoOf(protoEl);
          let clone = namespace || name.includes("-");
          let byKey = Object.create(null);
          return function () {
            let len = arguments.length;
            let a0 = arguments[0];
            let hasProps = len > 0 && isProps(a0, Node);
            let element = clone ? protoEl.cloneNode(false) : h(name);
            let autofocus = false;
            let hasLifecycle = false;
            if (hasProps) {
              for (let k in a0) {
                if (!Object.hasOwn(a0, k)) continue;
                let v = a0[k];
                if (k[0] == "b" && LIFECYCLE_PROPS.includes(k)) {
                  if (k == "bauUpdate") element[k] = v;
                  else hasLifecycle = true;
                  continue;
                }
                if (v == null) continue;
                let {
                  isProp,
                  autofocus: isAutofocus,
                  htmlClass,
                  event,
                } = (byKey[k] ??= {
                  isProp: !!getPropDescriptor(proto, k)?.set,
                  autofocus: k.length == 9 && k.toLowerCase() == "autofocus",
                  htmlClass: !namespace && k == "class",
                  event: k.startsWith("on"),
                });
                autofocus ||= isAutofocus;
                if (typeof v == "string") {
                  if (isProp) element[k] = v;
                  else if (htmlClass) element.className = v;
                  else element.setAttribute(k, v);
                  continue;
                }
                if (
                  typeof v == "function" &&
                  isProp &&
                  event &&
                  !v.isDerived &&
                  !("renderProp" in v)
                ) {
                  element[k] = v;
                  continue;
                }
                let kind = getPropKind(v, event);
                kind
                  ? bindProp(element, k, v, isProp, kind)
                  : isProp
                  ? (element[k] = v)
                  : element.setAttribute(k, attributeValue(v));
              }
              hasLifecycle &&
                a0.bauChildMutated &&
                observerChildNode(element, a0.bauChildMutated);
            }
            let start = hasProps ? 1 : 0;
            if (len - start == 1) {
              let c = arguments[start];
              (typeof c == "string" && c) || typeof c == "number"
                ? (element.textContent = c)
                : addOne(element, c);
            } else if (len > start) {
              add(element, arguments, start);
            }
            autofocus &&
              element.autofocus &&
              element.focus &&
              whenConnected(element, () => element.focus());
            if (hasLifecycle) {
              a0.bauCreated?.({ element });
              (a0.bauMounted || a0.bauUnmounted) &&
                whenConnected(element, () => {
                  a0.bauUnmounted && observeUnmount(element, a0.bauUnmounted);
                  a0.bauMounted?.({ element });
                });
            }
            return element;
          };
        })()),
    });
  };

  // A binding records the states it reads (g); unlike derive, not the
  // states it sets (s)
  let bindInferred = (renderInferred) => {
    let binding = new Binding(undefined, undefined, undefined, renderInferred);
    return (binding.el = toDom(
      captureForBinding(binding, renderInferred, NO_PROPS)
    ));
  };

  let bind = ({ deps, element, render, renderItem }) => {
    let el = toDom(render({ element, renderItem })(...deps.map(toVal)));
    let binding = new Binding(
      el,
      undefined,
      undefined,
      undefined,
      deps,
      render,
      renderItem
    );
    subscribeAll(binding, deps);
    return el;
  };

  // key: the key of an item, the item itself by default
  let loop = (stateArray, container, renderItem, { key = toRaw } = {}) => {
    // The element of an item knows the key of its item: a property, a
    // WeakMap is slower once it holds thousands of elements
    let renderKeyed = (item, i, k) => {
      let el = toDom(renderItem(item, i));
      el._bauKey = k === undefined ? key(item) : k;
      return el;
    };
    renderKeyed.key = key;
    return bind({
      deps: [stateArray],
      render:
        ({ renderItem }) =>
        (arr) => {
          let items = toItems(arr);
          for (let i = 0; i < items.length; i++)
            container.appendChild(renderItem(items[i], i));
          return container;
        },
      renderItem: renderKeyed,
    });
  };

  let bau = {
    tags: tagsNS(),
    tagsNS,
    state: createState,
    bind,
    loop,
    derive,
    stateSet,
  };
  if (input?.templateFactory) {
    const feature = input.templateFactory({
      document,
      isState,
      subscribeChild,
      getPropKind,
      bindProp,
      writeProp,
    });
    prepareProp = feature.prepareProp;
    bau.template = feature.template;
  }
  return bau;
}
