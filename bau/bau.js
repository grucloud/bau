let getType = (obj) => Object.prototype.toString.call(obj ?? 0).slice(8, -1);
let protoOf = Object.getPrototypeOf;
// The same answers as getType, without building a string for the common
// cases: called for each prop and child of each element created
let isObject = (val) => {
  if (val == null || typeof val != "object" || Array.isArray(val)) return false;
  let proto = protoOf(val);
  return (proto === Object.prototype || proto === null) &&
    typeof val[Symbol.toStringTag] != "string"
    ? true
    : getType(val) == "Object";
};
let isFunction = (obj) =>
  typeof obj == "function" &&
  (protoOf(obj) === Function.prototype || getType(obj) == "Function");
let isArrayOrObject = (obj) => Array.isArray(obj) || isObject(obj);
let toVal = (state) => (isState(state) ? state.rawVal : state);
let toArray = (el) => (Array.isArray(el) ? el : [el]);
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

export const toPropsAndChildren = (args) =>
  !isState(args[0]) && isObject(args[0])
    ? [args[0], args.slice(1)]
    : [{}, args];

export default function Bau(input) {
  let _window = input?.window ?? window;
  let { document } = _window;
  let stateSet = new Set();
  let _stateOps = [];
  let _curDeps;
  let h = (tag) => document.createElement(tag);
  // The items of a loop: a value that is not an array has none
  let toItems = (v) => (Array.isArray(v) ? v : []);
  let runAndCaptureDeps = (render, deps, arg) => {
    let prevDeps = _curDeps;
    _curDeps = deps;

    try {
      return render(arg);
    } catch (e) {
      console.error(e);
      return arg;
    } finally {
      _curDeps = prevDeps;
    }
  };

  // Drop the bindings of the elements not in the document. An element
  // created but not inserted yet may be inserted by a later update: a
  // binding is dropped when its element is still not in the document at the
  // next clean up, a frame later.
  let _cleanUpCount = 0;
  // A binding kept by this clean up while its element is out of the
  // document: another clean up must follow to drop it, even when no state
  // changes anymore (a list cleared, then nothing else)
  let _keptDetached = false;
  let isBindingAlive = (binding) => {
    let { element } = binding;
    if ((Array.isArray(element) ? element[0] : element)?.isConnected) {
      binding.detachedAt = undefined;
      return true;
    }
    binding.detachedAt ??= _cleanUpCount;
    return binding.detachedAt == _cleanUpCount && (_keptDetached = true);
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
    _window.requestAnimationFrame(() =>
      _window.setTimeout(() => {
        _cleanUpPending = false;
        _cleanUpCount++;
        _keptDetached = false;
        stateSet.forEach((state) => {
          // In place: no array allocated for each state
          let { bindings } = state;
          let kept = 0;
          for (let binding of bindings)
            isBindingAlive(binding) && (bindings[kept++] = binding);
          bindings.length = kept;
          !kept && !state.computed && stateSet.delete(state);
        });
        // A binding is kept detached by one clean up only: this ends
        _keptDetached && bindingCleanUp();
      })
    );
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
      (_updating
        ? _window.requestAnimationFrame(processDom)
        : queueMicrotask(processDom));
    _stateOps.push([state, op, ++_opCount]);
    for (let l of state.listeners) l.state.dirty = true;
  };

  const processDom = () => {
    let iStart = 0;
    let iEnd = _stateOps.length;
    do {
      for (let listener of new Set(
        _stateOps.slice(iStart, iEnd).flatMap(([state]) => state.listeners)
      ))
        deriveInternal(listener.computed, listener.state);
      iStart = iEnd;
      iEnd = _stateOps.length;
    } while (iStart < iEnd);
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
        if (count <= binding.since) continue;
        if (!binding.renderItem) {
          opsByBinding.set(binding, op);
          continue;
        }
        opsByBinding.has(binding) ||
          opsByBinding.set(binding, { state, ops: [] });
        opsByBinding.get(binding).ops.push(op);
      }
    // A render that throws is logged: it must not stop the other bindings,
    // nor the next frames
    let update = (binding, op) => {
      binding.op = op;
      try {
        updateBinding(binding);
      } catch (e) {
        console.error(e);
      }
    };
    for (let [binding, entry] of opsByBinding) {
      if (!binding.renderItem) {
        // Plain bindings re-render from the current value: once is enough
        update(binding, entry);
        continue;
      }
      let { state, ops } = entry;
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
        toItems(state.rawVal).length == binding.element.children.length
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
    if (
      isState(dep) &&
      binding.dep !== dep &&
      !binding.depSet?.has(dep)
    ) {
      binding.dep === undefined
        ? (binding.dep = dep)
        : (binding.depSet ??= new Set()).add(dep);
      stateSet.add(dep);
      dep.bindings.push(binding);
    }
  };

  // Re-render an inferred binding and subscribe it to the states read during
  // this run too: a state read behind a condition that was false on the first
  // run is tracked once the condition becomes true. States are never
  // unsubscribed, like bau.derive.
  // States are subscribed as they are read, with a tracker created once per
  // binding: no allocation on each render.
  let renderAndTrack = (binding) => {
    let prevDeps = _curDeps;
    _curDeps = binding.tracker ??= {
      g: { add: (dep) => subscribe(binding, dep) },
    };
    try {
      return binding.renderInferred({ element: binding.element });
    } finally {
      _curDeps = prevDeps;
    }
  };

  let updateBinding = (binding) => {
    const {
      deps,
      element,
      renderInferred,
      render,
      renderItem,
      isAttribute,
      op = [],
    } = binding;
    const [method, result, args, data, parentProp = []] = op;
    if (method && renderItem) {
      // Array methods (push, splice...) on a nested array must not be applied
      // to this loop, but setting an item (or a property of an item) must.
      (method == "setItem" || !parentProp.length) &&
        methodToActionMapping(
          element,
          args,
          (...args) => toDom(renderItem(...args)),
          result,
          data,
          parentProp,
          renderItem.key
        )[method]?.call();
    } else {
      let newElement = renderInferred
        ? renderAndTrack(binding)
        : render({ element, renderItem })(...deps.map(toVal));
      if (newElement !== element && !isAttribute) {
        let newEls = toArray((binding.element = toDom(newElement)));
        let oldEls = toArray(element);
        if (oldEls.length == 1) {
          // The most common case
          oldEls[0].replaceWith(...newEls);
        } else if (newEls.some((el) => el.parentNode)) {
          // Elements already in the page are reused, maybe in another
          // order: replacing by index could replace an element just moved
          let reused = new Set(newEls);
          oldEls[0].before(...newEls);
          for (let el of oldEls) reused.has(el) || el.remove();
        } else {
          // New elements only, the fastest: replace the old ones by index
          let i = 0;
          for (; i < oldEls.length && i < newEls.length; i++)
            oldEls[i].replaceWith(newEls[i]);
          for (let j = i; j < newEls.length; j++)
            newEls[j - 1].after(newEls[j]);
          for (; i < oldEls.length; i++) oldEls[i].remove();
        }
      }
    }
  };

  let proxyHandler = (state, data, parentProp = []) => ({
    get(target, prop, receiver) {
      _curDeps?.g?.add(state);
      if (prop === "_isProxy") return true;
      if (prop === "_bauRaw") return target;
      if (
        !target[prop]?._isProxy &&
        !isState(target[prop]) &&
        isArrayOrObject(target[prop])
      ) {
        target[prop] = new Proxy(
          target[prop],
          proxyHandler(state, data, [...parentProp, prop])
        );
      } else if (METHODS.includes(prop)) {
        let origMethod = target[prop];
        return (...args) => {
          let result = origMethod.apply(target, args);
          updateDom(state, [prop, result, args, data, parentProp]);
          return result;
        };
      }
      return Reflect.get(target, prop, receiver);
    },
    set(target, prop, value, receiver) {
      let result = Reflect.set(target, prop, value, receiver);
      // The objects holding the changed property: a loop showing one of
      // them, a derived one included, renders it again
      let obj = data;
      for (let p of parentProp) _changedItems.add((obj = toRaw(toRaw(obj)[p])));
      updateDom(state, [
        "setItem",
        result,
        { prop, value },
        data,
        [...parentProp, prop],
      ]);
      return result;
    },
  });

  let createProxy = (state, data) => new Proxy(data, proxyHandler(state, data));

  let methodToActionMapping = (
    element,
    args,
    renderDomItem,
    result,
    data,
    parentProp,
    key
  ) => {
    // Update an item element with its bauUpdate, or render it again
    let updateItem = (oldEl, value, index) =>
      oldEl.bauUpdate
        ? oldEl.bauUpdate(oldEl, value)
        : oldEl.replaceWith(renderDomItem(value, index));
    // Keyed: the children follow the items. The element of an item already
    // rendered is kept, and moved if needed; the other items are rendered.
    let reconcile = () => {
      // Clearing a list: textContent is the fastest
      if (!result.length) return (element.textContent = "");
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
          return renderDomItem(item, i);
        }
        kept[at] = true;
        from[i] = at;
        return old[at];
      });
      if (from.every((at) => at < 0)) {
        // No element kept: replace them all at once
        element.textContent = "";
        return element.append(...els);
      }
      old.forEach((el, i) => kept[i] || el.remove());
      // The elements in the longest run of increasing old positions stay in
      // place, the others are moved: as few moves as possible
      let stay = longestIncreasing(from);
      for (let i = els.length - 1, next = null; i >= 0; next = els[i--])
        stay[i] || element.insertBefore(els[i], next);
    };
    return {
      assign: reconcile,
      // Items set by index (args: their setItem ops, data: the array), the
      // length unchanged. The element of an item already at one of these
      // indexes is moved, the other items rendered: the elements at the
      // other indexes are not even looked at.
      setIndexes: () => {
        let indexes = [...new Set(args.map((op) => +op[4][0]))];
        let olds = indexes.map((i) => element.children[i]);
        let byKey = new Map();
        for (let el of olds) byKey.has(el._bauKey) || byKey.set(el._bauKey, el);
        let news = indexes.map((i) => {
          let k = key(data[i]);
          let el = byKey.get(k);
          if (!el) return renderDomItem(data[i], i);
          byKey.delete(k);
          return el;
        });
        // The place of each index, before moving anything: the next sibling
        // of its old element that is not replaced. A swap is two moves.
        let replaced = new Set(olds);
        let anchors = olds.map((el) => {
          while ((el = el.nextSibling) && replaced.has(el));
          return el;
        });
        news.forEach((el, j) => element.insertBefore(el, anchors[j]));
        let kept = new Set(news);
        for (let el of olds) kept.has(el) || el.remove();
      },
      // Properties of items changed (args: their setItem ops): each item is
      // updated once. The children are walked once, in order:
      // element.children[i] after a change of the children walks the list
      // from its start again, quadratic for many items.
      setItems: () => {
        let items = new Map();
        for (let [, , , data, [index]] of args) items.set(+index, data[index]);
        let indexes = [...items.keys()].sort((a, b) => a - b);
        let el = element.firstElementChild;
        let at = 0;
        for (let index of indexes) {
          for (; el && at < index; at++) el = el.nextElementSibling;
          if (!el) break;
          let next = el.nextElementSibling;
          updateItem(el, items.get(index), index);
          el = next;
          at++;
        }
      },
      // A property of an item changed: its element is updated
      setItem: () => {
        let index = parentProp[0];
        let oldEl = element.children[index];
        oldEl && updateItem(oldEl, data[index], index);
      },
      push: () => {
        for (let i = 0; i < args.length; i++)
          // data already contains the pushed items
          element.appendChild(
            renderDomItem(args[i], data.length - args.length + i)
          );
      },
      unshift: () =>
        element.prepend(...args.map((item, i) => renderDomItem(item, i))),
      pop: () => element.lastChild?.remove(),
      shift: () => element.firstChild?.remove(),
      splice: () => {
        const { length } = element.children;
        let [start, deleteCount = length, ...newItems] = args;
        // Same start and count as Array.prototype.splice
        start =
          start < 0 ? Math.max(length + start, 0) : Math.min(start, length);
        deleteCount = Math.max(Math.min(deleteCount, length - start), 0);
        // The element at start, then the one after the deleted ones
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
      },
    };
  };

  // A state: its accessors are shared by all the states of this bau, on
  // the prototype, not two closures for each state
  class State {
    constructor(initVal, options) {
      this.name = options?.name;
      this.onUpdate = options?.onUpdate;
      this.initVal = initVal;
      this.rawVal = initVal;
      this.valProxy = undefined;
      this.bindings = [];
      this.listeners = [];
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
      // A state set to undefined reads its initial value: apps rely on it.
      return this.valProxy !== undefined
        ? this.valProxy
        : (this.valProxy = isArrayOrObject(this.initVal)
            ? createProxy(this, this.initVal)
            : this.initVal);
    }
    set val(value) {
      let oldVal = this.rawVal;
      _curDeps?.s?.add(this);
      this.onUpdate?.(oldVal, value);
      this.rawVal = value;
      if (isArrayOrObject(value)) {
        this.valProxy = createProxy(this, value);
        updateDom(this, ["assign", value]);
      } else if (value !== oldVal) {
        this.valProxy = value;
        this.bindings.length + this.listeners.length && updateDom(this);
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
    } else if (v.nodeType) {
      return v;
    } else if (Array.isArray(v)) {
      return v.map(toDom);
    } else {
      return document.createTextNode(v);
    }
  };

  let deriveInternal = (computed, state) => {
    let deps = { g: new Set(), s: new Set() };
    state.val = runAndCaptureDeps(computed, deps);

    let listener = { computed, state };
    for (let dep of deps.g)
      deps.s.has(dep) ||
        dep.listeners.some((l) => l.state === state) ||
        dep.listeners.push(listener);
    state.dirty = false;
  };

  let derive = (computed, options) => {
    let state = createState(undefined, options);
    state.computed = computed;
    deriveInternal(computed, state);
    return state;
  };

  // The render of a state child: its value. Shared, not a closure keeping
  // the children of the tag
  let renderValue = () => (v) => v;
  // The children from start: the arguments of a tag after its props
  let add = (element, children, start = 0) => {
    for (let i = start; i < children.length; i++) {
      let child = children[i];
      if (Array.isArray(child)) {
        add(element, child);
      } else if (child != null) {
        let newChild = isState(child)
          ? bind({ deps: [child], render: renderValue })
          : isFunction(child)
          ? bindInferred(child)
          : toDom(child);
        Array.isArray(newChild)
          ? element.append(...newChild)
          : element.appendChild(newChild);
      }
    }
  };

  let isSettablePropCache = {};

  let getPropDescriptor = (proto, key) =>
    proto &&
    (Object.getOwnPropertyDescriptor(proto, key) ??
      getPropDescriptor(protoOf(proto), key));

  // Cached by tag, then by key: no string built for each prop
  let isSettableProp = (tag, key, element) => {
    let byKey = (isSettablePropCache[tag] ??= {});
    return (byKey[key] ??= getPropDescriptor(protoOf(element), key)?.set ?? 0);
  };

  // The value of an attribute: a list of classes, nested lists included,
  // is joined
  let attributeValue = (v) =>
    Array.isArray(v) ? v.flat(Infinity).filter((c) => c).join(" ") : v;

  // Binds a prop to a state (kind 1), a function (2) or the states of a
  // renderProp (3). Outside createTag: its closures keep the element, the
  // key and the value only, not the arguments and props of the tag.
  let bindProp = (element, k, v, isProp, kind) => {
    // An attribute is set on the first render, then only when its value
    // changes: a class bound to a state shared by many elements (the
    // selected row) is written on the few that change
    let rendered = false;
    let setter = isProp
      ? (v) => v !== undefined && (element[k] = v)
      : (v) => {
          v = attributeValue(v);
          // null or undefined: no attribute, as a static prop. Not set on
          // the first render, removed after.
          if (v == null) rendered && element.removeAttribute(k);
          else
            (rendered && element.getAttribute(k) === "" + v) ||
              element.setAttribute(k, v);
          rendered = true;
        };
    if (kind == 1) {
      bind({ deps: [v], render: () => () => (setter(v.val), element) }, true);
    } else if (kind == 2) {
      bindInferred(() => (setter(v({ element })), element), true);
    } else {
      bind(
        {
          deps: v.deps,
          render: () => (...values) => (
            setter(v.renderProp({ element })(...values)), element
          ),
        },
        true
      );
    }
  };

  // Call back once the element is in the document, in the next frame. An
  // element created between two frames may be inserted by the update of the
  // next one, which runs after this callback: then it is called a frame later.
  let whenConnected = (element, callback, retries = 1) =>
    _window.requestAnimationFrame(() =>
      element.isConnected
        ? callback()
        : retries && whenConnected(element, callback, retries - 1)
    );

  // Call bauUnmounted once, when the element or one of its parents is removed
  let observerRemovedNode = (element, bauUnmounted) =>
    new _window.MutationObserver((mutationList, observer) => {
      if (
        mutationList.some((record) =>
          [...record.removedNodes].some((node) => node.contains(element))
        )
      ) {
        observer.disconnect();
        bauUnmounted?.({ element });
      }
    }).observe(element.ownerDocument, { childList: true, subtree: true });

  let observerChildNode = (element, bauChildMutated) =>
    new _window.MutationObserver((mutationList, observer) =>
      mutationList.forEach((record) => bauChildMutated({ record, element }))
    ).observe(element, { childList: true });

  let tagsNS = (namespace) =>
    new Proxy(
      function createTag(name, ...args) {
        // As toPropsAndChildren, without allocating: the props when the
        // first argument is a plain object, the children after them
        let hasProps = !isState(args[0]) && isObject(args[0]);
        let props = hasProps ? args[0] : NO_PROPS;
        let element = namespace
          ? document.createElementNS(namespace, name)
          : h(name);
        // Autofocus comes from a prop, in any case as an attribute: the
        // element is checked only then, reading element.autofocus is slow
        let autofocus = false;
        for (let k in props) {
          // Own props only, as Object.keys, without its array
          if (!Object.hasOwn(props, k)) continue;
          let v = props[k];
          if (k == "bauUpdate") element[k] = v;
          if (v == null || LIFECYCLE_PROPS.includes(k)) continue;
          autofocus ||= k.length == 9 && k.toLowerCase() == "autofocus";
          let isProp = isSettableProp(name, k, element);
          // Bound to a state, a function (not an event handler), or the
          // states of a renderProp; else a static value
          let kind = isState(v)
            ? 1
            : isFunction(v) && (!k.startsWith("on") || v.isDerived)
            ? 2
            : v.renderProp
            ? 3
            : 0;
          if (!kind) {
            // A static value, an event handler: set once, no setter
            isProp
              ? (element[k] = v)
              : element.setAttribute(k, attributeValue(v));
            continue;
          }
          bindProp(element, k, v, isProp, kind);
        }
        props.bauChildMutated &&
          observerChildNode(element, props.bauChildMutated);
        add(element, args, hasProps ? 1 : 0);
        autofocus &&
          element.autofocus &&
          element.focus &&
          whenConnected(element, () => element.focus());
        props.bauCreated?.({ element });
        (props.bauMounted || props.bauUnmounted) &&
          whenConnected(element, () => {
            observerRemovedNode(element, props.bauUnmounted);
            props.bauMounted?.({ element });
          });
        return element;
      },
      {
        get: (tag, name) => tag.bind(undefined, name),
      }
    );

  // states: the states read while rendering, the binding is subscribed to
  let bindFinalize = (binding, states, newElement, isAttribute) => {
    binding.since = _opCount;
    binding.element = toDom(newElement);
    binding.isAttribute = isAttribute;
    for (let dep of states) subscribe(binding, dep);
    return binding.element;
  };

  // The trackers of the states read by a render, reused: a Set for each
  // binding left as garbage costs a GC when creating many elements
  let trackers = [];
  // A binding records the states it reads (g); unlike derive, not the
  // states it sets (s)
  let bindInferred = (renderInferred, isAttribute) => {
    let deps = trackers.pop() ?? { g: new Set() };
    let newElement = runAndCaptureDeps(renderInferred, deps, {});
    let element = bindFinalize(
      { renderInferred },
      deps.g,
      newElement,
      isAttribute
    );
    deps.g.clear();
    trackers.push(deps);
    return element;
  };

  let bind = ({ deps, element, render, renderItem }, isAttribute) =>
    bindFinalize(
      { deps, render, renderItem },
      deps,
      render({ element, renderItem })(...deps.map(toVal)),
      isAttribute
    );

  // key: the key of an item, the item itself by default
  let loop = (stateArray, container, renderItem, { key = toRaw } = {}) => {
    // The element of an item knows the key of its item: a property, a
    // WeakMap is slower once it holds thousands of elements
    let renderKeyed = (item, i) => {
      let el = toDom(renderItem(item, i));
      el._bauKey = key(item);
      return el;
    };
    renderKeyed.key = key;
    return bind({
      deps: [stateArray],
      render:
        ({ renderItem }) =>
        (arr) => {
          for (let [i, item] of toItems(arr).entries())
            container.appendChild(renderItem(item, i));
          return container;
        },
      renderItem: renderKeyed,
    });
  };

  return {
    tags: tagsNS(),
    tagsNS,
    state: createState,
    bind,
    loop,
    derive,
    stateSet,
  };
}
