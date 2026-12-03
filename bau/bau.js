let getType = (obj) => Object.prototype.toString.call(obj ?? 0).slice(8, -1);
let isObject = (val) => getType(val) == "Object";
let isFunction = (obj) => getType(obj) == "Function";
let isArrayOrObject = (obj) => ["Object", "Array"].includes(getType(obj));
let protoOf = Object.getPrototypeOf;
let toVal = (state) => (isState(state) ? state.rawVal : state);
let toArray = (el) => (Array.isArray(el) ? el : [el]);
let isState = (state) => state?.__isState;
let METHODS = ["splice", "push", "pop", "shift", "unshift", "sort", "reverse"];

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
  // created between two frames may not be inserted yet: it is inserted by
  // the update of the frame, which runs after this clean up. A binding is
  // dropped when its element is still not in the document at the next one.
  let _cleanUpCount = 0;
  let isBindingAlive = (binding) => {
    let { element } = binding;
    if ((Array.isArray(element) ? element[0] : element)?.isConnected) {
      binding.detachedAt = undefined;
      return true;
    }
    binding.detachedAt ??= _cleanUpCount;
    return binding.detachedAt == _cleanUpCount;
  };
  // Called at the end of processDom only. processDom runs at most once a
  // frame: it is scheduled when no state change is pending, and the changes
  // made while it runs are scheduled for the next frame. A clean up runs at
  // most once a frame too, so a binding is dropped only when its element
  // has been out of the document for a frame.
  let bindingCleanUp = () =>
    _window.requestAnimationFrame(() => {
      _cleanUpCount++;
      stateSet.forEach((state) => {
        state.bindings = state.bindings.filter(isBindingAlive);
        !state.bindings.length && !state.computed && stateSet.delete(state);
      });
    });
  // The number of state changes so far: a binding ignores the changes made
  // before it was created, its element already shows them
  let _opCount = 0;
  let updateDom = (state, op) => {
    !_stateOps.length && _window.requestAnimationFrame(processDom);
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
    // Group the ops of this frame by binding, keeping their order
    let opsByBinding = new Map();
    for (let [state, op, count] of stateOps)
      for (let binding of state.bindings) {
        if (count <= binding.since) continue;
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
    for (let [binding, { state, ops }] of opsByBinding) {
      if (!binding.renderItem) {
        // Plain bindings re-render from the current value: once is enough
        update(binding, ops[ops.length - 1]);
        continue;
      }
      // Loop bindings: a state set to a value that is not an array (null
      // while loading...) has no item. Ops on a nested array are not for
      // this loop.
      ops = ops
        .map((op) => op ?? ["assign", []])
        .filter((op) => !(op[0] != "setItem" && op[4]?.length));
      if (ops.length <= 1 || ops.every((op) => op[0] == "setItem")) {
        // setItem reads the current item, so applying each one is safe
        for (let op of ops) update(binding, op);
      } else {
        // Different kinds of ops in one frame: redraw from the current array
        update(binding, ["assign", toItems(state.rawVal)]);
      }
    }
    bindingCleanUp();
  };

  // Subscribe a binding to a state, once
  let subscribe = (binding, dep) => {
    if (isState(dep) && !binding.depSet.has(dep)) {
      binding.depSet.add(dep);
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
    _curDeps =
      binding.tracker ??
      (binding.tracker = { g: { add: (dep) => subscribe(binding, dep) } });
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
          parentProp
        )[method]?.call();
    } else {
      let newElement = renderInferred
        ? renderAndTrack(binding)
        : render({ element, renderItem })(...deps.map(toVal));
      if (newElement !== element && !isAttribute) {
        let newEls = toArray((binding.element = toDom(newElement)));
        let oldEls = toArray(element);
        let i = 0;
        for (; i < oldEls.length && i < newEls.length; i++) {
          oldEls[i].replaceWith(toDom(newEls[i]));
        }
        let newI = i;
        while (newEls.length > newI) {
          newEls[newI - 1].after(newEls[newI]);
          newI++;
        }
        while (oldEls.length > i) {
          oldEls[i].remove();
          i++;
        }
      }
    }
  };

  let proxyHandler = (state, data, parentProp = []) => ({
    get(target, prop, receiver) {
      _curDeps?.g?.add(state);
      if (prop === "_isProxy") return true;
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
    parentProp
  ) => {
    let replaceChildren = () => {
      if (result.length == 0) {
        element.textContent = "";
      } else {
        for (var i = 0; i < result.length && i < element.children.length; i++) {
          const oldEl = element.children[i];
          oldEl?.bauUpdate
            ? oldEl.bauUpdate(oldEl, result[i])
            : oldEl.replaceWith(renderDomItem(result[i], i));
        }

        let old = element.children[i];
        if (old) {
          while (old) {
            const next = old.nextSibling;
            old.remove();
            old = next;
          }
        } else {
          for (; i < result.length; i++) {
            element.appendChild(renderDomItem(result[i], i));
          }
        }
      }
    };
    let removeChild = (key) =>
      element[key] && element.removeChild(element[key]);
    return {
      assign: replaceChildren,
      sort: replaceChildren,
      reverse: replaceChildren,
      setItem: () => {
        let index = parentProp[0];
        let oldEl = element.children[index];
        let value = data[index];
        if (oldEl) {
          oldEl?.bauUpdate
            ? oldEl.bauUpdate(oldEl, value)
            : oldEl.replaceWith(renderDomItem(value, index));
        }
      },
      push: () => {
        for (let i = 0; i < args.length; i++)
          // data already contains the pushed items
          element.appendChild(
            renderDomItem(args[i], data.length - args.length + i)
          );
      },
      unshift: () => {
        for (let i = args.length - 1; i >= 0; i--)
          element.prepend(renderDomItem(args[i], i));
      },
      pop: () => removeChild("lastChild"),
      shift: () => removeChild("firstChild"),
      splice: () => {
        const { length } = element.children;
        let [start, deleteCount = length, ...newItems] = args;
        // Same start and count as Array.prototype.splice
        start =
          start < 0 ? Math.max(length + start, 0) : Math.min(start, length);
        deleteCount = Math.max(Math.min(deleteCount, length - start), 0);
        for (let i = start + deleteCount - 1; i >= start; i--) {
          element.children[i].remove();
        }
        if (newItems.length) {
          let elementNewItems = newItems.map((item, index) =>
            renderDomItem(item, start + index)
          );
          element.children[start]
            ? element.children[start].before(...elementNewItems)
            : element.append(...elementNewItems);
        }
      },
    };
  };

  let createState = (initVal, { onUpdate, name } = {}) => ({
    name,
    rawVal: initVal,
    bindings: [],
    listeners: [],
    dirty: false,
    __isState: true,
    get val() {
      let _state = this;
      _curDeps?.g?.add(_state);
      if (_state.computed && _state.dirty) {
        deriveInternal(_state.computed, _state);
      }
      return _state.valProxy !== undefined
        ? _state.valProxy
        : (_state.valProxy = isArrayOrObject(initVal)
            ? createProxy(_state, initVal)
            : initVal);
    },
    set val(value) {
      let state = this;
      let oldVal = state.rawVal;
      _curDeps?.s?.add(state);
      onUpdate?.(oldVal, value);
      state.rawVal = value;
      if (isArrayOrObject(value)) {
        state.valProxy = createProxy(state, value);
        updateDom(state, ["assign", value]);
      } else if (value !== oldVal) {
        state.valProxy = value;
        state.bindings.length + state.listeners.length && updateDom(state);
      }
    },
  });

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
    for (let dep of new Set([...deps.g].filter((dep) => !deps.s.has(dep)))) {
      if (!dep.listeners.some((l) => l.state === state)) dep.listeners.push(listener);
    }
    state.dirty = false;
  };

  let derive = (computed, options) => {
    let state = createState(undefined, options);
    state.computed = computed;
    deriveInternal(computed, state);
    return state;
  };

  let add = (element, children) => {
    for (let child of children) {
      if (Array.isArray(child)) {
        add(element, child);
      } else if (child != null) {
        let newChild = isState(child)
          ? bind({ deps: [child], render: () => (v) => v })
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

  let isSettableProp = (tag, key, proto) =>
    isSettablePropCache[tag + "," + key] ??
    (isSettablePropCache[tag + "," + key] =
      getPropDescriptor(proto, key)?.set ?? 0);

  let isParent = (p, e) => e && (e === p || isParent(p, e.parentNode));

  // Call back once the element is in the document, in the next frame. An
  // element created between two frames may be inserted by the update of the
  // next one, which runs after this callback: then it is called a frame later.
  let whenConnected = (element, callback, retries = 1) =>
    _window.requestAnimationFrame(() =>
      element.isConnected
        ? callback()
        : retries && whenConnected(element, callback, retries - 1)
    );

  let observerRemovedNode = (element, bauUnmounted = () => {}) => {
    new _window.MutationObserver((mutationList, observer) => {
      mutationList
        .filter((record) => record.removedNodes)
        .forEach((record) =>
          [...record.removedNodes].find(
            (removedNode) =>
              isParent(removedNode, element) &&
              (bauUnmounted({ element }), observer.disconnect(), true)
          )
        );
    }).observe(element.ownerDocument, { childList: true, subtree: true });
  };

  let observerChildNode = (element, bauChildMutated) =>
    new _window.MutationObserver((mutationList, observer) =>
      mutationList.forEach((record) => bauChildMutated({ record, element }))
    ).observe(element, { childList: true });

  let tagsNS = (namespace) =>
    new Proxy(
      function createTag(name, ...args) {
        let [props, children] = toPropsAndChildren(args);
        let element = namespace
          ? document.createElementNS(namespace, name)
          : h(name);
        for (let [k, v] of Object.entries(props)) {
          if (k == "bauUpdate") {
            element[k] = v;
          } else if (
            [
              "bauCreated",
              "bauMounted",
              "bauUnmounted",
              "bauChildMutated",
            ].includes(k)
          ) {
          } else {
            let setter = isSettableProp(name, k, protoOf(element))
              ? (v) => v !== undefined && (element[k] = v)
              : (v) =>
                  element.setAttribute(
                    k,
                    // A list of classes, nested lists included
                    Array.isArray(v) ? v.flat(Infinity).filter((c) => c).join(" ") : v
                  );
            if (v == null) {
            } else if (isState(v)) {
              bind(
                { deps: [v], render: () => () => (setter(v.val), element) },
                true
              );
            } else if (isFunction(v) && (!k.startsWith("on") || v.isDerived)) {
              bindInferred(() => (setter(v({ element })), element), true);
            } else if (v.renderProp) {
              bind(
                {
                  deps: v["deps"],
                  render: () => () => (
                    setter(
                      v["renderProp"]({ element })(...v["deps"].map(toVal))
                    ),
                    element
                  ),
                },
                true
              );
            } else {
              setter(v);
            }
          }
        }
        props.bauChildMutated &&
          observerChildNode(element, props.bauChildMutated);
        add(element, children);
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

  let bindFinalize = (binding, deps, newElement, isAttribute) => {
    binding.since = _opCount;
    binding.element = toDom(newElement);
    binding.isAttribute = isAttribute;
    // The states this binding is subscribed to
    binding.depSet = deps.g;
    for (let dep of deps.g) {
      if (isState(dep)) {
        stateSet.add(dep);
        dep.bindings.push(binding);
      }
    }
    return binding.element;
  };

  let bindInferred = (renderInferred, isAttribute) => {
    let deps = { g: new Set(), s: new Set() };
    let newElement = runAndCaptureDeps(renderInferred, deps, {});
    return bindFinalize({ renderInferred }, deps, newElement, isAttribute);
  };

  let bind = ({ deps, element, render, renderItem }, isAttribute) =>
    bindFinalize(
      { deps, render, renderItem },
      { g: new Set(deps), s: new Set() },
      render({ element, renderItem })(...deps.map(toVal)),
      isAttribute
    );

  let loop = (stateArray, container, renderItem) =>
    bind({
      deps: [stateArray],
      render:
        ({ renderItem }) =>
        (arr) => {
          arr = toItems(arr);
          for (let i = 0; i < arr.length; i++)
            container.appendChild(renderItem(arr[i], i));
          return container;
        },
      renderItem,
    });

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
