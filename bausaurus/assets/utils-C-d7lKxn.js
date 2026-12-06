// ../../../bau-ui/globalStyle/globalStyle.js
var ColorPaletteDefault = [
	["neutral", {
		h: "240",
		s: "6%",
		l: "10%"
	}],
	["primary", {
		h: "221",
		s: "83%",
		l: "53%"
	}],
	["secondary", {
		h: "262",
		s: "83%",
		l: "58%"
	}],
	["success", {
		h: "142",
		s: "72%",
		l: "29%"
	}],
	["info", {
		h: "201",
		s: "96%",
		l: "32%"
	}],
	["warning", {
		h: "26",
		s: "90%",
		l: "37%"
	}],
	["danger", {
		h: "0",
		s: "72%",
		l: "51%"
	}]
];
var SHADES_LIGHT = [
	["light", "1.15"],
	["lighter", "1.3"],
	["lightest", "1.7"]
];
var SHADES_DARK = [
	["dark", "0.9"],
	["darker", "0.7"],
	["darkest", "0.5"]
];
var darkVar = (color) => `var(--color-${color})`;
var lightestVar = (color) => `var(--color-${color}-lightest)`;
var variantToCss = () => ColorPaletteDefault.map(([color]) => `
.outline.${color} {
  border: 1px solid var(--color-border);
  color: var(--font-color-base)
}
.soft.${color} {
  background-color: ${lightestVar(color)};
}
.solid.${color} {
  background-color: ${darkVar(color)};
}
`).join("\n");
var accentToCss = (colorPalette) => colorPalette.map(([color]) => `
.${color} {
  --accent: var(--color-${color});
  --accent-text: var(--color-${color}-text);
  /* The edge of a field: gray for neutral, else the color */
  --accent-border: ${color == "neutral" ? "var(--color-border)" : `var(--color-${color}-text)`};
  --accent-light: var(--color-${color}-light);
  --accent-lightest: var(--color-${color}-lightest);
}
`).join("\n");
var darkColors = () => ColorPaletteDefault.flatMap(([color]) => [`--color-${color}-s: var(--color-${color}-dark-s);`, `--color-${color}-text: hsl(var(--color-${color}-h), var(--color-${color}-s), 70%);`]).join("\n");
var indexToColor = (index) => {
	return 100 - index * 10;
};
var buildGrays = () => new Array(10).fill("").map((v, index) => `--color-gray-${index * 100}: hsl(240, 5%, ${indexToColor(index)}%);`).join("\n");
var buildEmphasis = ({ dark }) => new Array(10).fill("").map((v, index) => `--color-emphasis-${index * 100}: var(--color-gray-${dark ? 1e3 - index * 100 : index * 100});`).join("\n");
var buildColor = ([color, { h, s, l }]) => [
	`--color-${color}-h: ${h};`,
	`--color-${color}-l: ${l};`,
	`--color-${color}-base-s: ${s};`,
	`--color-${color}-text: var(--color-${color});`,
	`--color-${color}-s: var(--color-${color}-base-s);`,
	`--color-${color}-dark-s: calc(${s} - 25%);`,
	`--color-${color}-hsl: var(--color-${color}-h), var(--color-${color}-s), var(--color-${color}-l);`,
	`--color-${color}: hsl(var(--color-${color}-hsl));`,
	...SHADES_LIGHT.map(([shade, value]) => `--color-${color}-${shade}: hsl(var(--color-${color}-h), var(--color-${color}-s), calc(var(--color-${color}-l) * ${value}));`),
	...SHADES_DARK.map(([shade, value]) => `--color-${color}-${shade}: hsl(var(--color-${color}-h), var(--color-${color}-s), calc(var(--color-${color}-l) * ${value}));`),
	`--color-${color}-contrast-background: hsl(var(--color-${color}-h), var(--color-${color}-s), calc(var(--color-${color}-l) / var(--contrast-background-value)));`,
	`--color-${color}-contrast-foreground: hsl(var(--color-${color}-h), var(--color-${color}-s), calc(var(--color-${color}-l) * var(--contrast-foreground-value)));`
].join("\n");
function globalStyle({ createGlobalStyles }, { colorPalette = ColorPaletteDefault } = {}) {
	createGlobalStyles`
    * {
      margin: 0;
      padding: 0;
    }
   
    :root {
      --color-scheme: light;
      --contrast-background-value: 90%;
      --contrast-foreground-value: 70%;
      --contrast-background-dark-value: 70%;
      --contrast-foreground-dark-value: 90%;
      --color-white: #fff;
      --color-black: #000;
      ${colorPalette.map(([color, hsl]) => buildColor([color, hsl])).join("\n")}
      ${buildGrays()}
      ${buildEmphasis({})}
      ${variantToCss()}
      ${accentToCss(colorPalette)}
      --color-content: hsl(240, 10%, 4%);
      --color-content-inverse: hsl(0, 0%, 98%);
      --color-content-secondary: hsl(240, 4%, 46%);
      /* The edge of the fields, 3:1 at least on the background */
      --color-border: hsl(240, 5%, 58%);
      /* The edge of a card or a button, its text tells it */
      --color-border-subtle: hsl(240, 6%, 90%);
      --color-hover: hsl(240, 5%, 96%);
      --color-focus: var(--color-content);
      --background-color: var(--color-white);
      --global-border-width: 1px;
      --global-radius: 0.375rem;
      --font-color: var(--color-content);
      --font-color-base: var(--color-content);
      --font-color-disabled: var(--color-emphasis-600);
      --font-color-inverse: var(--color-content-inverse);
      --font-color-secondary: var(--color-content-secondary);
      --font-color-inverse-secondary: hsl(0, 0%, 85%);
      --font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto,
        "Helvetica Neue", Arial, sans-serif;
      --font-family-monospace: Consolas, monospace;
      --font-weight-light: 300;
      --font-weight-normal: 400;
      --font-weight-semibold: 500;
      --font-weight-bold: 700;
      --global-spacing: 1rem;
      --spacing-vertical: var(--global-spacing);
      --spacing-horizontal: var(--global-spacing);
      --transition-fast: 200ms;
      --transition-slow: 400ms;
      /* Barely there */
      --shadow-s: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
      --shadow-m: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1);
      --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1),
        0 4px 6px -4px rgba(0, 0, 0, 0.1);
      --font-size-base: 100%;
      --line-height-base: 1.65;
      --link-color: var(--color-primary);
      --brightness-hover-always: 110%;
      --brightness-active-always: 120%;
      --brightness-hover: 95%;
      --brightness-hover-reverse: 140%;
      --brightness-active: 90%;
      .plain {
        background-color: var(--background-color);
      }
      .outline {
        background-color: var(--background-color);
      }
      .solid {
        color: var(--font-color-inverse);
      }
      .sm {
        font-size: 0.8rem;
      }
      .md {
        font-size: 1rem;
      }
      .lg {
        font-size: 1.2rem;
      }
    }
    :root {
      font-family: var(--font-family);
      color-scheme: var(--color-scheme);
      color: var(--color-content);
      font: var(--font-size-base) / var(--line-height-base) var(--font-family);
      background-color: var(--background-color);
    }
    /* One focus ring for the keyboard, around the element */
    :focus-visible {
      outline: 2px solid var(--color-focus);
      outline-offset: 2px;
    }
    html:has(dialog[open]) {
      overflow: hidden;
    }
    html[data-theme="dark"] {
      ${darkColors()}
      --color-scheme: dark;
      --background-color: hsl(240, 10%, 4%);
      --color-border: hsl(240, 5%, 42%);
      --color-border-subtle: hsl(240, 4%, 18%);
      --color-hover: hsl(240, 4%, 14%);
      /* A neutral fill seen on the dark background */
      --color-neutral-l: 26%;
      /* The primary color, light enough to be read on the dark background */
      --link-color: hsl(var(--color-primary-h), var(--color-primary-s), 70%);
      --hover-overlay: rgba(255, 255, 255, 0.05);
      --color-content: hsl(0, 0%, 98%);
      --color-content-secondary: hsl(240, 5%, 65%);
      --brightness-hover-always: 115%;
      --brightness-active-always: 120%;
      --brightness-active: 140%;
      --brightness-hover: 125%;
      --brightness-hover-reverse: 70% ${buildEmphasis({ dark: true })};
    }
  `;
}
// src/views/Header.js
function Header_default(context) {
	const { tr, bau, css, config } = context;
	const { header, div, a, img } = bau.tags;
	const NavBarLeft = () => div({ class: css`
          grid-area: header;
          display: flex;
          align-items: center;
          & .title {
            font-weight: var(--font-weight-bold);
          }
          & a {
            color: var(--font-color);
            text-decoration: none;
            padding: 1rem 0.5rem;
          }
          > img {
            padding: 0.5rem;
          }
        ` }, img({
		alt: "GruCloud",
		src: `${config.base}grucloud.svg`,
		width: 30,
		height: 30
	}), a({
		class: "title",
		href: config.base
	}, tr("Bausaurus")), a({ href: `${config.base}docs/` }, tr("Docs")));
	const NavBarRight = () => a({
		target: "_blank",
		href: "https://github.com/grucloud/bau",
		title: "GitHub"
	}, img({
		class: css`
          vertical-align: middle;
          padding-right: 1rem;
          html[data-theme="dark"] & {
            filter: invert(1);
          }
        `,
		alt: "GitHub",
		src: `${config.base}github.svg`,
		width: 30,
		height: 30
	}));
	return function Header() {
		return header({ class: css`
          z-index: 2;
          position: sticky;
          top: 0;
          grid-area: header;
          display: flex;
          justify-content: space-between;
          align-items: center;
          box-shadow: var(--shadow-s);
          background-color: var(--background-color);
        ` }, NavBarLeft(), NavBarRight());
	};
}
// src/views/Footer.js
function Footer_default({ bau, css }) {
	const { footer, span } = bau.tags;
	const className = css`
    grid-area: footer;
    min-height: 4rem;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    color: var(--font-color-secondary);
  `;
	return function Footer() {
		return footer({ class: className }, span("Released under the MIT License."), span(`Copyright © ${(/* @__PURE__ */ new Date()).getFullYear()}`));
	};
}
// ../../../bau/bau.js
var isArray = Array.isArray;
var getType = (obj) => Object.prototype.toString.call(obj).slice(8, -1);
var protoOf = Object.getPrototypeOf;
var isObject = (val) => {
	if (val == null || typeof val != "object" || isArray(val)) return false;
	let proto = protoOf(val);
	return (proto === Object.prototype || proto === null) && typeof val[Symbol.toStringTag] != "string" ? true : getType(val) == "Object";
};
var isFunction = (obj) => typeof obj == "function" && (protoOf(obj) === Function.prototype || getType(obj) == "Function");
var isArrayOrObject = (obj) => isArray(obj) || isObject(obj);
var toVal = (state) => isState(state) ? state.rawVal : state;
var toArray = (el) => isArray(el) ? el : [el];
var isState = (state) => state?.__isState;
var toRaw = (v) => v?._bauRaw ?? v;
var longestIncreasing = (positions) => {
	let tails = [];
	let prev = [];
	positions.forEach((p, i) => {
		if (p < 0) return;
		let lo = 0;
		let hi = tails.length;
		while (lo < hi) {
			let mid = lo + hi >> 1;
			positions[tails[mid]] < p ? lo = mid + 1 : hi = mid;
		}
		prev[i] = tails[lo - 1];
		tails[lo] = i;
	});
	let stay = [];
	for (let i = tails[tails.length - 1]; i != void 0; i = prev[i]) stay[i] = true;
	return stay;
};
var METHODS = [
	"push",
	"pop",
	"shift",
	"unshift",
	"splice",
	"sort",
	"reverse"
];
var INCREMENTAL = METHODS.slice(0, 5);
var LIFECYCLE_PROPS = [
	"bauUpdate",
	"bauCreated",
	"bauMounted",
	"bauUnmounted",
	"bauChildMutated"
];
var NO_PROPS = Object.freeze({});
var toPropsAndChildren = (args) => !isState(args[0]) && isObject(args[0]) ? [args[0], args.slice(1)] : [{}, args];
function Bau(input) {
	let _window = input?.window ?? window;
	let onError = input?.onError ?? (({ error }) => console.error(error));
	let { document } = _window;
	let stateSet = /* @__PURE__ */ new Set();
	let _stateOps = [];
	let _curDeps;
	let h = (tag) => document.createElement(tag);
	let raf = (callback) => _window.requestAnimationFrame(callback);
	let toItems = (v) => isArray(v) ? v : [];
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
	let _cleanUpCount = 0;
	let _keptDetached = false;
	let isBindingAlive = (binding) => {
		let { element } = binding;
		if ((isArray(element) ? element[0] : element)?.isConnected) {
			binding.detachedAt = -1;
			return true;
		}
		if (binding.detachedAt === -1) return false;
		binding.detachedAt ??= _cleanUpCount;
		return binding.detachedAt == _cleanUpCount && (_keptDetached = true);
	};
	let _changedItems = /* @__PURE__ */ new Set();
	let _cleanUpPending = false;
	let bindingCleanUp = () => {
		if (_cleanUpPending) return;
		_cleanUpPending = true;
		raf(() => _window.setTimeout(cleanUp));
	};
	let cleanUp = () => {
		_cleanUpPending = false;
		_cleanUpCount++;
		_keptDetached = false;
		stateSet.forEach((state) => {
			let { bindings } = state;
			let kept = 0;
			for (let binding of bindings) isBindingAlive(binding) && (bindings[kept++] = binding);
			bindings.length = kept;
			!kept && !state.computed && stateSet.delete(state);
		});
		if (_keptDetached) {
			_cleanUpPending = true;
			_window.setTimeout(cleanUp, 100);
		}
	};
	let _opCount = 0;
	let _updating = false;
	let updateDom = (state, op) => {
		!_stateOps.length && (_updating ? raf(processDom) : queueMicrotask(processDom));
		_stateOps.push([
			state,
			op,
			++_opCount
		]);
		for (let l of state.listeners) l.state.dirty = true;
	};
	const processDom = () => {
		let iStart = 0;
		let iEnd = _stateOps.length;
		do {
			for (let listener of new Set(_stateOps.slice(iStart, iEnd).flatMap(([state]) => state.listeners))) deriveInternal(listener.computed, listener.state);
			iStart = iEnd;
			iEnd = _stateOps.length;
		} while (iStart < iEnd);
		let stateOps = _stateOps;
		_stateOps = [];
		let changedItems = _changedItems;
		_changedItems = /* @__PURE__ */ new Set();
		_updating = true;
		let opsByBinding = /* @__PURE__ */ new Map();
		for (let [state, op, count] of stateOps) for (let binding of state.bindings) {
			if (count <= binding.since) continue;
			if (!binding.renderItem) {
				opsByBinding.set(binding, op);
				continue;
			}
			opsByBinding.has(binding) || opsByBinding.set(binding, {
				state,
				ops: []
			});
			opsByBinding.get(binding).ops.push(op);
		}
		let update = (binding, op) => {
			binding.op = op;
			try {
				updateBinding(binding);
			} catch (error) {
				onError({ error });
			}
		};
		for (let [binding, entry] of opsByBinding) {
			if (!binding.renderItem) {
				update(binding, entry);
				continue;
			}
			let { state, ops } = entry;
			ops = ops.map((op) => op ?? ["assign", []]).filter((op) => !(op[0] != "setItem" && op[4]?.length));
			if (ops.every((op) => op[0] == "setItem" && op[4].length > 1)) update(binding, [
				"setItems",
				void 0,
				ops
			]);
			else if (!changedItems.size && ops.every((op) => op[0] == "setItem" && op[4].length == 1) && toItems(state.rawVal).length == binding.element.children.length) update(binding, [
				"setIndexes",
				void 0,
				ops,
				state.rawVal
			]);
			else if (ops.length == 1 && INCREMENTAL.includes(ops[0][0])) update(binding, ops[0]);
			else update(binding, [
				"assign",
				toItems(state.rawVal),
				changedItems
			]);
		}
		_updating = false;
		bindingCleanUp();
	};
	let subscribe = (binding, dep) => {
		if (isState(dep) && binding.dep !== dep && !binding.depSet?.has(dep)) {
			binding.dep === void 0 ? binding.dep = dep : (binding.depSet ??= /* @__PURE__ */ new Set()).add(dep);
			stateSet.add(dep);
			dep.bindings.push(binding);
		}
	};
	let renderAndTrack = (binding) => {
		let prevDeps = _curDeps;
		_curDeps = binding.tracker ??= { g: { add: (dep) => subscribe(binding, dep) } };
		try {
			return binding.renderInferred({ element: binding.element });
		} finally {
			_curDeps = prevDeps;
		}
	};
	let updateBinding = (binding) => {
		const { deps, element, renderInferred, render, renderItem, isAttribute, op = [] } = binding;
		const [method, result, args, data] = op;
		if (method && renderItem) methodToActionMapping(element, args, (...args) => toDom(renderItem(...args)), result, data, renderItem.key)[method]?.call();
		else {
			let newElement = renderInferred ? renderAndTrack(binding) : render({
				element,
				renderItem
			})(...deps.map(toVal));
			if (newElement !== element && !isAttribute) {
				let newEls = toArray(binding.element = toDom(newElement));
				let oldEls = toArray(element);
				if (oldEls.length == 1) oldEls[0].replaceWith(...newEls);
				else {
					let reused = new Set(newEls);
					oldEls[0].before(...newEls);
					for (let el of oldEls) reused.has(el) || el.remove();
				}
			}
		}
	};
	let proxyHandler = (state, data, parentProp = [], top) => ({
		get(target, prop, receiver) {
			_curDeps?.g?.add(state);
			if (prop === "_bauRaw") return target;
			if (prop === "_bauPath") return parentProp;
			let value = target[prop];
			let path = value?._bauPath;
			if (path ? !parentProp.length && path[0] !== prop : !isState(value) && isArrayOrObject(value)) {
				let raw = toRaw(value);
				target[prop] = new Proxy(raw, proxyHandler(state, data, [...parentProp, prop], top ?? raw));
			} else if (METHODS.includes(prop) && Array.isArray(target)) {
				let origMethod = target[prop];
				return (...args) => {
					let result = origMethod.apply(target, args);
					updateDom(state, [
						prop,
						result,
						args,
						data,
						parentProp
					]);
					return result;
				};
			}
			return Reflect.get(target, prop, receiver);
		},
		set(target, prop, value, receiver) {
			let result = Reflect.set(target, prop, value, receiver);
			let path = [...parentProp, prop];
			let items = toRaw(data);
			if (top && toRaw(items[path[0]]) !== top) {
				let at = items.findIndex?.((it) => toRaw(it) === top);
				if (!(at >= 0)) return updateDom(state), result;
				path[0] = "" + at;
			}
			let obj = items;
			for (let p of path.slice(0, -1)) _changedItems.add(obj = toRaw(obj[p]));
			updateDom(state, [
				"setItem",
				result,
				{
					prop,
					value
				},
				data,
				path
			]);
			return result;
		}
	});
	let createProxy = (state, data) => new Proxy(data, proxyHandler(state, data));
	let methodToActionMapping = (element, args, renderDomItem, result, data, key) => {
		let updateItem = (oldEl, value, index) => oldEl.bauUpdate ? oldEl.bauUpdate(oldEl, value) : oldEl.replaceWith(renderDomItem(value, index));
		let moveBefore = (el, next) => element.moveBefore && el.parentNode == element ? element.moveBefore(el, next) : element.insertBefore(el, next);
		let reconcile = () => {
			if (!result.length) return element.textContent = "";
			let old = [...element.children];
			let byKey = /* @__PURE__ */ new Map();
			old.forEach((el, i) => {
				let k = el._bauKey;
				byKey.has(k) ? byKey.get(k).push(i) : byKey.set(k, [i]);
			});
			let kept = [];
			let changed = args;
			let from = [];
			let els = Array.from(result, (item, i) => {
				let k = key(item);
				let at = byKey.get(k)?.shift();
				if (at != void 0 && changed.has(toRaw(item))) old[at].bauUpdate ? old[at].bauUpdate(old[at], item) : at = void 0;
				if (at == void 0) {
					from[i] = -1;
					return renderDomItem(item, i);
				}
				kept[at] = true;
				from[i] = at;
				return old[at];
			});
			if (from.every((at) => at < 0)) {
				element.textContent = "";
				return element.append(...els);
			}
			old.forEach((el, i) => kept[i] || el.remove());
			let stay = longestIncreasing(from);
			for (let i = els.length - 1, next = null; i >= 0; next = els[i--]) stay[i] || moveBefore(els[i], next);
		};
		return {
			assign: reconcile,
			setIndexes: () => {
				let indexes = [...new Set(args.map((op) => +op[4][0]))].sort((a, b) => a - b);
				let olds = indexes.map((i) => element.children[i]);
				let byKey = new Map(olds.map((el) => [el._bauKey, el]));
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
					moveBefore(el ?? renderDomItem(data[i], i), anchors[j]);
				});
				for (let el of removed) el.remove();
			},
			setItems: () => {
				let items = /* @__PURE__ */ new Map();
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
			push: () => {
				for (let i = 0; i < args.length; i++) element.appendChild(renderDomItem(args[i], data.length - args.length + i));
			},
			unshift: () => element.prepend(...args.map((item, i) => renderDomItem(item, i))),
			pop: () => element.lastChild?.remove(),
			shift: () => element.firstChild?.remove(),
			splice: () => {
				const { length } = element.children;
				let [start, , ...newItems] = args;
				start = start < 0 ? Math.max(length + start, 0) : Math.min(start, length);
				let deleteCount = result.length;
				let el = element.children[start];
				for (let next; deleteCount--; el = next) {
					next = el.nextElementSibling;
					el.remove();
				}
				if (newItems.length) {
					let elementNewItems = newItems.map((item, index) => renderDomItem(item, start + index));
					el ? el.before(...elementNewItems) : element.append(...elementNewItems);
				}
			}
		};
	};
	class State {
		constructor(initVal, options) {
			this.name = options?.name;
			this.onUpdate = options?.onUpdate;
			this.rawVal = initVal;
			this.valProxy = void 0;
			this.bindings = [];
			this.listeners = [];
			this.dirty = false;
			this.computed = void 0;
		}
		get val() {
			_curDeps?.g?.add(this);
			if (this.computed && this.dirty) deriveInternal(this.computed, this);
			return this.valProxy !== void 0 ? this.valProxy : this.valProxy = isArrayOrObject(this.rawVal) ? createProxy(this, this.rawVal) : this.rawVal;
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
	State.prototype.__isState = true;
	let createState = (initVal, options) => new State(initVal, options);
	let toDom = (v) => {
		if (v == null || v === false) {
			let spanEl = h("span");
			spanEl.style.display = "none";
			return spanEl;
		} else if (v.nodeType) return v;
		else if (isArray(v)) {
			let els = [];
			pushDom(els, v);
			return els;
		} else return document.createTextNode(v);
	};
	let pushDom = (els, v) => {
		for (let c of v) isArray(c) ? pushDom(els, c) : els.push(toDom(c));
	};
	let deriveInternal = (computed, state) => {
		let deps = {
			g: /* @__PURE__ */ new Set(),
			s: /* @__PURE__ */ new Set()
		};
		state.val = runAndCaptureDeps(computed, deps, state.rawVal);
		let listener = {
			computed,
			state
		};
		for (let dep of deps.g) dep === state || deps.s.has(dep) || dep.listeners.some((l) => l.state === state) || dep.listeners.push(listener);
		state.dirty = false;
	};
	let derive = (computed, options) => {
		let state = createState(void 0, options);
		state.computed = computed;
		deriveInternal(computed, state);
		return state;
	};
	let renderValue = () => (v) => v;
	let add = (element, children, start = 0) => {
		for (let i = start; i < children.length; i++) {
			let child = children[i];
			if (isArray(child)) add(element, child);
			else if (child != null) {
				let newChild = isState(child) ? bind({
					deps: [child],
					render: renderValue
				}) : isFunction(child) ? bindInferred(child) : toDom(child);
				isArray(newChild) ? element.append(...newChild) : element.appendChild(newChild);
			}
		}
	};
	let isSettablePropCache = {};
	let getPropDescriptor = (proto, key) => proto && (Object.getOwnPropertyDescriptor(proto, key) ?? getPropDescriptor(protoOf(proto), key));
	let isSettableProp = (tag, key, element) => {
		let byKey = isSettablePropCache[tag] ??= {};
		return byKey[key] ??= getPropDescriptor(protoOf(element), key)?.set ?? 0;
	};
	let attributeValue = (v) => isArray(v) ? v.flat(1e400).filter((c) => c).join(" ") : v;
	let bindProp = (element, k, v, isProp, kind) => {
		let rendered = false;
		let setter = isProp ? (v) => v !== void 0 && (element[k] = v) : (v) => {
			v = attributeValue(v);
			if (v == null) rendered && element.removeAttribute(k);
			else rendered && element.getAttribute(k) === "" + v || element.setAttribute(k, v);
			rendered = true;
		};
		if (kind == 1) bind({
			deps: [v],
			render: () => () => (setter(v.val), element)
		}, true);
		else if (kind == 2) bindInferred(() => (setter(v({ element })), element), true);
		else bind({
			deps: v.deps,
			render: () => (...values) => (setter(v.renderProp({ element })(...values)), element)
		}, true);
	};
	let whenConnected = (element, callback, retries = 1) => raf(() => element.isConnected ? callback() : retries && whenConnected(element, callback, retries - 1));
	let observerRemovedNode = (element, bauUnmounted) => new _window.MutationObserver((mutationList, observer) => {
		if (mutationList.some((record) => [...record.removedNodes].some((node) => node.contains(element)))) {
			observer.disconnect();
			bauUnmounted?.({ element });
		}
	}).observe(element.ownerDocument, {
		childList: true,
		subtree: true
	});
	let observerChildNode = (element, bauChildMutated) => new _window.MutationObserver((mutationList, observer) => mutationList.forEach((record) => bauChildMutated({
		record,
		element
	}))).observe(element, { childList: true });
	let tagsNS = (namespace) => new Proxy(function createTag(name, ...args) {
		let hasProps = !isState(args[0]) && isObject(args[0]);
		let props = hasProps ? args[0] : NO_PROPS;
		let element = namespace ? document.createElementNS(namespace, name) : h(name);
		let autofocus = false;
		for (let k in props) {
			if (!Object.hasOwn(props, k)) continue;
			let v = props[k];
			if (k == "bauUpdate") element[k] = v;
			if (v == null || LIFECYCLE_PROPS.includes(k)) continue;
			autofocus ||= k.length == 9 && k.toLowerCase() == "autofocus";
			let isProp = isSettableProp(name, k, element);
			let kind = isState(v) ? 1 : isFunction(v) && (!k.startsWith("on") || v.isDerived) ? 2 : v.renderProp ? 3 : 0;
			if (!kind) {
				isProp ? element[k] = v : element.setAttribute(k, attributeValue(v));
				continue;
			}
			bindProp(element, k, v, isProp, kind);
		}
		props.bauChildMutated && observerChildNode(element, props.bauChildMutated);
		add(element, args, hasProps ? 1 : 0);
		autofocus && element.autofocus && element.focus && whenConnected(element, () => element.focus());
		props.bauCreated?.({ element });
		(props.bauMounted || props.bauUnmounted) && whenConnected(element, () => {
			observerRemovedNode(element, props.bauUnmounted);
			props.bauMounted?.({ element });
		});
		return element;
	}, { get: (tag, name) => tag.bind(void 0, name) });
	let bindFinalize = (binding, states, newElement, isAttribute) => {
		binding.since = _opCount;
		binding.element = toDom(newElement);
		binding.isAttribute = isAttribute;
		for (let dep of states) subscribe(binding, dep);
		return binding.element;
	};
	let trackers = [];
	let bindInferred = (renderInferred, isAttribute) => {
		let deps = trackers.pop() ?? { g: /* @__PURE__ */ new Set() };
		let newElement = runAndCaptureDeps(renderInferred, deps, {});
		let element = bindFinalize({ renderInferred }, deps.g, newElement, isAttribute);
		deps.g.clear();
		trackers.push(deps);
		return element;
	};
	let bind = ({ deps, element, render, renderItem }, isAttribute) => bindFinalize({
		deps,
		render,
		renderItem
	}, deps, render({
		element,
		renderItem
	})(...deps.map(toVal)), isAttribute);
	let loop = (stateArray, container, renderItem, { key = toRaw } = {}) => {
		let renderKeyed = (item, i) => {
			let el = toDom(renderItem(item, i));
			el._bauKey = key(item);
			return el;
		};
		renderKeyed.key = key;
		return bind({
			deps: [stateArray],
			render: ({ renderItem }) => (arr) => {
				for (let [i, item] of toItems(arr).entries()) container.appendChild(renderItem(item, i));
				return container;
			},
			renderItem: renderKeyed
		});
	};
	return {
		tags: tagsNS(),
		tagsNS,
		state: createState,
		bind,
		loop,
		derive,
		stateSet
	};
}
var ofColor = `:is(${[
	"neutral",
	"primary",
	"success",
	"danger",
	"warning"
].map((color) => `.${color}`).join(", ")})`;
// ../../../bau-ui/button/button.js
function button_default(context, options = {}) {
	const { bau, css } = context;
	const className = css`
    color: inherit;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    border: none;
    border-radius: var(--global-radius);
    font-weight: var(--font-weight-semibold);
    text-align: center;
    text-decoration: none;
    overflow: hidden;
    box-sizing: border-box;
    user-select: none;
    transition: all var(--transition-slow);
    /* A subtle edge and the text of the color, or a fill */
    &.outline${ofColor} {
      border: 1px solid var(--color-border-subtle);
      box-shadow: var(--shadow-s);
      color: var(--accent-text);
    }
    &.plain${ofColor} {
      color: var(--accent-text);
    }
    &:hover {
      cursor: pointer;
    }
    &:is(.plain, .outline):hover {
      background-color: var(--color-hover);
    }
    &.solid:hover {
      opacity: 0.9;
    }
    &.button:disabled {
      opacity: 0.5;
      cursor: not-allowed;
      pointer-events: none;
    }
    &.sm {
      padding: 0.25rem 0.75rem;
      font-size: 0.75rem;
      /* WCAG 2.5.8, the size of a target */
      min-width: 1.75rem;
      min-height: 1.75rem;
    }
    &.md {
      padding: 0.5rem 1rem;
      font-size: 0.875rem;
      min-width: 2.25rem;
      min-height: 2.25rem;
    }
    &.lg {
      padding: 0.5rem 2rem;
      font-size: 1rem;
      min-width: 2.5rem;
      min-height: 2.5rem;
    }
    & i {
      font-style: normal;
    }
  `;
	return function Button(...args) {
		let [{ size = options.size ?? "md", variant = options.variant ?? "none", color = options.color ?? "none", href, ...props }, children] = toPropsAndChildren(args);
		return (href ? bau.tags.a : bau.tags.button)({
			...!href && { type: "button" },
			...props,
			class: [
				"button",
				variant,
				size,
				color,
				className,
				options.class,
				props.class
			],
			href
		}, children);
	};
}
// ../../../bau-css/bau-css.js
var toHash = (str) => {
	let i = 0, out = 11;
	while (i < str.length) out = 101 * out + str.charCodeAt(i++) >>> 0;
	return "bau" + out;
};
var addStyle = (document, target, className, cssText) => {
	const style = document.createElement("style");
	style.id = className;
	style.append(cssText);
	(target ?? document.head).append(style);
};
var compile = (strings, args) => strings.reduce((acc, value, i) => acc + value + (args[i] ?? ""), "");
function BauCss(input) {
	let { document } = input?.window ?? window;
	let root = input?.target?.getElementById ? input.target : document;
	const doIt = (styleMake) => (strings, ...args) => {
		const compiled = compile(strings, args);
		const name = toHash(compiled);
		!root.getElementById(name) && addStyle(document, input?.target, name, styleMake(name, compiled));
		return name;
	};
	return {
		css: doIt((className, compiled) => `.${className} { ${compiled} }`),
		keyframes: doIt((name, compiled) => `@keyframes ${name} { ${compiled} }`),
		createGlobalStyles: doIt((name, compiled) => compiled)
	};
}
// ../../bausaurus-core/context.js
function createContext({ window, config }) {
	const { document } = window;
	return {
		bau: Bau({ window }),
		...BauCss({ window }),
		window,
		config,
		tr: (x) => x
	};
}
// src/common/context.js
function context_default() {
	return createContext({
		window,
		config: { base: "/bau/bausaurus/" }
	});
}
// ../../bausaurus-core/utils.js
var inBrowser = () => typeof document !== "undefined";
var isProd = () => __BAUSAURUS_SITE_DATA__.prod;
var pathFromLocation = (pathname) => {
	return (pathname.endsWith("/") ? `${pathname}index` : pathname).replace(window.location.origin, "");
};
var getAppId = () => document.getElementById("app");
var mountApp = (el) => getAppId()?.replaceChildren(el);
export { context_default as a, Footer_default as c, pathFromLocation as i, Header_default as l, isProd as n, button_default as o, mountApp as r, toPropsAndChildren as s, inBrowser as t, globalStyle as u };
