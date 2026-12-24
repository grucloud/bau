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
var variantToCss = () => ColorPaletteDefault.map(([color]) => `
.outline.${color} {
  border: 1px solid var(--color-border);
  color: var(--font-color-base)
}
/* A tint of the color on the background, light whatever the color: its lightest
   shade, a multiple of its lightness, stays dark for a dark color such as neutral */
.soft.${color} {
  background-color: color-mix(in srgb, var(--color-${color}) 15%, var(--background-color));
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
    }
    body {
      background-color: var(--background-color);
    }
    /* One focus ring for the keyboard, around the element */
    :focus-visible {
      outline: 2px solid var(--color-focus);
      outline-offset: 2px;
    }
    /* Text fields: the ring on their border, inside their box, so a
       parent with overflow and no padding does not clip it */
    input:not([type="checkbox"], [type="radio"], [type="range"]):focus-visible,
    textarea:focus-visible,
    select:focus-visible {
      outline-offset: -1px;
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
// ../../../node_modules/.pnpm/riocuru@0.10.2/node_modules/riocuru/lib/core.js
var identity = (value) => value;
var isFunction$1 = (value) => typeof value === "function";
var pending = (value) => isFunction$1(value?.then);
var next = (value, fn) => pending(value) ? Promise.resolve(value).then(fn) : fn(value);
var invoke = (fn, args) => args.length === 1 ? fn(args[0]) : fn(...args);
var resolve = (value, args) => isFunction$1(value) ? invoke(value, args) : value;
var expectFunction = (fn) => {
	if (!isFunction$1(fn)) throw new TypeError("Expected a function");
	return fn;
};
var operator = (build) => (fn, ...rest) => build(expectFunction(fn), ...rest);
function run(value, stages) {
	for (let i = 0; i < stages.length; i++) {
		const stage = stages[i];
		if (!isFunction$1(stage)) throw new TypeError("Expected variadic stages");
		value = typeof value?.then === "function" ? Promise.resolve(value).then(stage) : stage(value);
	}
	return value;
}
function pipe(first, ...rest) {
	if (!rest.length && !isFunction$1(first)) throw new TypeError("Expected variadic stages");
	if (!isFunction$1(first)) return run(first, rest);
	return (...args) => run(first(...args), rest);
}
var tapEffect = (effect) => (...args) => {
	const result = invoke(effect, args);
	const value = args[0];
	return pending(result) ? Promise.resolve(result).then(() => value) : value;
};
var tap = /* @__PURE__ */ Object.assign(tapEffect, { if: (test, effect) => when(test, tapEffect(effect)) });
var not = (test) => (...args) => next(resolve(test, args), (value) => !value);
var chooseAsync = (yes, fn, args, invert) => Promise.resolve(yes).then((ok) => Boolean(ok) !== invert ? resolve(fn, args) : args[0]);
var when = (test, fn) => (...args) => {
	const yes = invoke(test, args);
	if (typeof yes?.then === "function") return chooseAsync(yes, fn, args, false);
	return yes ? resolve(fn, args) : args[0];
};
function switchCase(...cases) {
	if (cases.length % 2 === 0 || cases.length === 1 && Array.isArray(cases[0])) throw new TypeError("Expected predicate/handler pairs and a fallback");
	function visit(args, i) {
		for (; i < cases.length - 1; i += 2) {
			const yes = resolve(cases[i], args);
			if (pending(yes)) return Promise.resolve(yes).then((ok) => ok ? resolve(cases[i + 1], args) : visit(args, i + 2));
			if (yes) return resolve(cases[i + 1], args);
		}
		return resolve(cases[i], args);
	}
	return (...args) => visit(args, 0);
}
var withRecovery = (attempt, recover) => (...args) => {
	try {
		const result = invoke(attempt, args);
		return pending(result) ? recoverAsync(result, recover, args) : result;
	} catch (error) {
		return recover(error, ...args);
	}
};
var recoverAsync = (result, recover, args) => Promise.resolve(result).catch((error) => recover(error, ...args));
var tryCatch = (attempt, recover, finalize) => {
	const run = recover ? withRecovery(attempt, recover) : attempt;
	if (!finalize) return run;
	return (...args) => {
		let result;
		try {
			result = invoke(run, args);
			if (pending(result)) return Promise.resolve(result).finally(() => invoke(finalize, args));
		} catch (error) {
			return next(invoke(finalize, args), () => {
				throw error;
			});
		}
		return next(invoke(finalize, args), () => result);
	};
};
var logic = (stop) => (...tests) => {
	if (tests.length === 1 && Array.isArray(tests[0])) throw new TypeError("Expected variadic tests");
	function check(args, i) {
		for (; i < tests.length; i++) {
			const result = resolve(tests[i], args);
			if (pending(result)) return Promise.resolve(result).then((value) => Boolean(value) === stop ? stop : check(args, i + 1));
			if (Boolean(result) === stop) return stop;
		}
		return !stop;
	}
	return (...args) => check(args, 0);
};
var and = /* @__PURE__ */ logic(false);
var compare = (op) => (...operands) => {
	const [left, right] = operands;
	return (...args) => {
		const a = resolve(left, args);
		const b = operands.length === 1 ? args[0] : resolve(right, args);
		return pending(a) || pending(b) ? Promise.all([a, b]).then(([x, y]) => op(x, y)) : op(a, b);
	};
};
var eq = /* @__PURE__ */ compare((a, b) => a === b || a instanceof Date && b instanceof Date && a.getTime() === b.getTime());
var callProp = (key, ...args) => (value) => value[key](...args);
var objOf = (key) => (value) => ({ [key]: value });
// ../../../node_modules/.pnpm/riocuru@0.10.2/node_modules/riocuru/lib/record.js
function checkKey(key) {
	if (key == null || key === "__proto__" || key === "constructor" || key === "prototype") throw new TypeError("Unsafe path");
}
// ../../../node_modules/.pnpm/riocuru@0.10.2/node_modules/riocuru/lib/object.js
var parts = (path) => typeof path === "symbol" ? [path] : Array.isArray(path) ? path : String(path).split(/[.[\]]+/).filter(Boolean);
var read = (value, key) => value instanceof Map ? value.get(key) : value?.[key];
var get = (path, fallback) => {
	const keys = parts(path);
	return (value) => {
		let result = value;
		for (let i = 0; i < keys.length; i++) result = read(result, keys[i]);
		return result === void 0 || result === null && fallback !== void 0 ? resolve(fallback, [value]) : result;
	};
};
var remove = Symbol();
function update(source, keys, value, i = 0) {
	const key = keys[i];
	checkKey(key);
	const out = Array.isArray(source) ? source.slice() : { ...source };
	if (i + 1 < keys.length) {
		if (value !== remove || Object.hasOwn(out, key)) out[key] = update(out[key], keys, value, i + 1);
	} else if (value === remove) delete out[key];
	else out[key] = value;
	return out;
}
var pick = (...paths) => {
	const selected = paths.flat().map(parts);
	return (source) => {
		let out = {};
		for (const path of selected) {
			const value = path.reduce(read, source);
			if (value === void 0) continue;
			if (path.length === 1) {
				checkKey(path[0]);
				out[path[0]] = value;
			} else out = update(out, path, value);
		}
		return out;
	};
};
var append = (tail) => (value) => Array.isArray(value) ? value.concat(tail) : `${value}${tail}`;
// ../../../node_modules/.pnpm/riocuru@0.10.2/node_modules/riocuru/lib/collection.js
var asyncIterable = (x) => isFunction$1(x?.[Symbol.asyncIterator]);
var iterable = (x) => isFunction$1(x?.[Symbol.iterator]);
function entries(x) {
	if (x instanceof Map) return [...x];
	if (x instanceof Set) return [...x].map((v) => [v, v]);
	if (iterable(x)) return Array.from(x, (v, i) => [i, v]);
	return Object.entries(x);
}
function rebuild(x, rows) {
	if (x instanceof Map) return new Map(rows);
	if (!iterable(x)) return Object.fromEntries(rows);
	const items = rows.map((row) => row[1]);
	if (x instanceof Set) return new Set(items);
	if (typeof x === "string") return items.join("");
	if (ArrayBuffer.isView(x)) return new x.constructor(items);
	return items;
}
function parallel(items, fn) {
	const out = new Array(items.length);
	let hasPromise = false;
	try {
		for (let i = 0; i < items.length; i++) {
			const result = fn(items[i], i, items);
			out[i] = result;
			hasPromise ||= typeof result?.then === "function";
		}
	} catch (error) {
		Promise.allSettled(out);
		throw error;
	}
	return hasPromise ? Promise.all(out) : out;
}
function pool(items, limit, fn) {
	const out = new Array(items.length);
	let i = 0;
	for (; i < items.length; i++) {
		const value = fn(items[i], i, items);
		if (typeof value?.then === "function") return finishPool(items, limit, fn, out, i, value);
		out[i] = value;
	}
	out.length = i;
	return out;
}
async function finishPool(items, limit, fn, out, i, first) {
	let cursor = i + 1;
	async function worker(start) {
		if (start === 0) out[i] = await first;
		while (cursor < items.length) {
			const j = cursor++;
			const value = fn(items[j], j, items);
			out[j] = typeof value?.then === "function" ? await value : value;
		}
	}
	if (limit === 1) await worker(0);
	else await Promise.all(Array.from({ length: Math.max(1, Math.min(limit, items.length - i)) }, (_, k) => worker(k)));
	out.length = cursor;
	return out;
}
function filterArray(xs, test) {
	const out = [];
	for (let i = 0; i < xs.length; i++) {
		const item = xs[i];
		const keep = test(item, i, xs);
		if (!keep) continue;
		if (typeof keep.then === "function") return filterAsync(xs, test, i, keep, out);
		if (i in xs) out.push(item);
	}
	return out;
}
function filterAsync(xs, test, i, keep, out, invert = false) {
	const flags = new Array(Math.max(1, xs.length - i));
	flags[0] = keep;
	try {
		for (let j = i + 1; j < xs.length; j++) flags[j - i] = test(xs[j], j, xs);
	} catch (error) {
		Promise.allSettled(flags);
		throw error;
	}
	return Promise.all(flags).then((results) => {
		for (let j = 0; j < results.length; j++) if (Boolean(results[j]) !== invert && i + j in xs) out.push(xs[i + j]);
		return out;
	});
}
var visit = (fn, limit, mode) => (x) => {
	if (asyncIterable(x)) {
		const result = next(Array.fromAsync(x), visit(fn, limit, mode));
		return mode === "each" ? next(result, () => x) : result;
	}
	if (Array.isArray(x)) {
		if (mode === "filter") return filterArray(x, fn);
		const work = limit ? pool(x, limit, fn) : parallel(x, fn);
		return mode === "map" ? work : next(work, () => x);
	}
	if (x == null) return x;
	const rows = entries(x);
	const invoke = ([key, value]) => fn(value, key, x);
	return next(limit ? pool(rows, limit, invoke) : parallel(rows, invoke), (items) => {
		if (mode === "each") return x;
		if (mode === "filter") return rebuild(x, rows.filter((_, i) => items[i]));
		return rebuild(x, rows.map(([k], i) => [k, items[i]]));
	});
};
var mapEach = (fn) => visit(expectFunction(fn), 0, "map");
var map = /* @__PURE__ */ Object.assign(mapEach, {
	series: (fn) => visit(expectFunction(fn), 1, "map"),
	pool: (limit, fn) => {
		if (!Number.isInteger(limit) || limit < 1) throw new RangeError("Expected positive concurrency");
		return visit(expectFunction(fn), limit, "map");
	},
	call: (fn, context) => mapEach(expectFunction(fn).bind(context)),
	entries: /* @__PURE__ */ operator((fn) => (x) => next(parallel(entries(x), fn), (rows) => rebuild(x, rows)))
});
var allOf = (shape) => {
	if (Array.isArray(shape)) return (...args) => parallel(shape, (item) => resolve(item, args));
	if (iterable(shape) || asyncIterable(shape)) return (...args) => map((item) => resolve(item, args))(shape);
	return (...args) => {
		const out = {};
		const keys = Object.keys(shape);
		let hasPromise = false;
		try {
			for (let i = 0; i < keys.length; i++) {
				const key = keys[i];
				const value = resolve(shape[key], args);
				if (key === "__proto__") Object.defineProperty(out, key, {
					value,
					enumerable: true,
					writable: true,
					configurable: true
				});
				else out[key] = value;
				hasPromise ||= typeof value?.then === "function";
			}
		} catch (error) {
			Promise.allSettled(Object.values(out));
			throw error;
		}
		if (!hasPromise) return out;
		return Promise.all(Object.values(out)).then((values) => {
			for (let i = 0; i < keys.length; i++) out[keys[i]] = values[i];
			return out;
		});
	};
};
var all = /* @__PURE__ */ Object.assign(allOf, { series: (shape) => (...args) => {
	if (!Array.isArray(shape)) return map.series((item) => resolve(item, args))(shape);
	const out = new Array(shape.length);
	for (let i = 0; i < shape.length; i++) {
		const value = resolve(shape[i], args);
		if (typeof value?.then === "function") return finishPool(shape, 1, (item) => resolve(item, args), out, i, value);
		out[i] = value;
	}
	return out;
} });
var assign = (shape) => {
	const construct = all(shape);
	return (x) => {
		const keys = Object.keys(shape);
		if (keys.length === 1) {
			const key = keys[0];
			const value = shape[key];
			return next(isFunction$1(value) ? value(x) : value, (field) => ({
				...x,
				[key]: field
			}));
		}
		return next(construct(x), (fields) => ({
			...x,
			...fields
		}));
	};
};
// src/views/Header.js
var navBarLeft = ({ bau: { tags: { div, a, img } }, css, tr, config }) => ({ NavBarLeft: () => div({ class: css`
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
}, tr("Bausaurus")), a({ href: `${config.base}docs/` }, tr("Docs"))) });
var navBarRight = ({ bau: { tags: { a, img } }, css, config }) => ({ NavBarRight: () => a({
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
})) });
var Header_default = pipe(assign({
	NavBarLeft: pipe(navBarLeft, get("NavBarLeft")),
	NavBarRight: pipe(navBarRight, get("NavBarRight"))
}), ({ bau: { tags: { header } }, css, NavBarLeft, NavBarRight }) => ({ Header: () => header({ class: css`
            z-index: 2;
            position: sticky;
            top: 0;
            grid-area: header;
            display: flex;
            justify-content: space-between;
            align-items: center;
            box-shadow: var(--shadow-s);
            background-color: var(--background-color);
          ` }, NavBarLeft(), NavBarRight()) }));
// src/views/Footer.js
var Footer_default = pipe(assign({ className: ({ css }) => css`
      grid-area: footer;
      min-height: 4rem;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      color: var(--font-color-secondary);
    ` }), ({ bau: { tags: { footer, span } }, className }) => ({ Footer: () => footer({ class: className }, span("Released under the MIT License."), span(`Copyright © ${(/* @__PURE__ */ new Date()).getFullYear()}`)) }));
// ../../../bau/bau.js
var isArray = Array.isArray;
var getType = (obj) => Object.prototype.toString.call(obj).slice(8, -1);
var protoOf = Object.getPrototypeOf;
var isObject = (val, Node) => {
	if (val == null || typeof val != "object" || isArray(val)) return false;
	let proto = protoOf(val);
	return (proto === Object.prototype || proto === null) && typeof val[Symbol.toStringTag] != "string" ? true : !(Node && val instanceof Node) && getType(val) == "Object";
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
var isProps = (arg, Node) => isObject(arg, Node) && !isState(arg);
var toPropsAndChildren = (args) => isProps(args[0]) ? [args[0], args.slice(1)] : [{}, args];
function Bau(input) {
	let _window = input?.window ?? window;
	let onError = input?.onError ?? (({ error }) => console.error(error));
	let { document, Node } = _window;
	let prepareProp;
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
		let { el } = binding;
		if ((isArray(el) ? el[0] : el)?.isConnected) {
			binding.det = -1;
			return true;
		}
		if (binding.det === -1) return false;
		binding.det ??= _cleanUpCount;
		return binding.det == _cleanUpCount && (_keptDetached = true);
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
		if (state.listeners) for (let s of state.listeners) s.dirty = true;
	};
	const processDom = () => {
		for (let iStart = 0, iEnd = _stateOps.length; iStart < iEnd;) {
			let toRun;
			for (let i = iStart; i < iEnd; i++) {
				let ls = _stateOps[i][0].listeners;
				if (ls) for (let s of ls) (toRun ??= /* @__PURE__ */ new Set()).add(s);
			}
			iStart = iEnd;
			if (toRun) for (let s of toRun) deriveInternal(s.computed, s);
			iEnd = _stateOps.length;
		}
		let stateOps = _stateOps;
		_stateOps = [];
		let changedItems = _changedItems;
		_changedItems = /* @__PURE__ */ new Set();
		_updating = true;
		let opsByBinding = /* @__PURE__ */ new Map();
		for (let [state, op, count] of stateOps) for (let binding of state.bindings) {
			if (count <= binding.op) continue;
			if (!binding.itm) {
				opsByBinding.set(binding, 0);
				continue;
			}
			opsByBinding.has(binding) || opsByBinding.set(binding, {
				state,
				ops: []
			});
			opsByBinding.get(binding).ops.push(op);
		}
		let update = (binding, op) => {
			try {
				updateBinding(binding, op);
			} catch (error) {
				onError({ error });
			}
		};
		for (let [binding, entry] of opsByBinding) {
			if (!entry) {
				update(binding);
				continue;
			}
			let { state, ops } = entry;
			if (ops.length == 1 && ops[0]?.[0] == "assign" && !ops[0][1].length) {
				update(binding, ops[0]);
				continue;
			}
			ops = ops.map((op) => op ?? ["assign", []]).filter((op) => !(op[0] != "setItem" && op[4]?.length));
			if (ops.every((op) => op[0] == "setItem" && op[4].length > 1)) update(binding, [
				"setItems",
				void 0,
				ops
			]);
			else if (!changedItems.size && ops.every((op) => op[0] == "setItem" && op[4].length == 1) && toItems(state.rawVal).length == binding.el.children.length) update(binding, [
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
		if (binding.dep !== dep && !binding.all?.has(dep)) {
			binding.dep === void 0 ? binding.dep = dep : (binding.all ??= /* @__PURE__ */ new Set()).add(dep);
			stateSet.add(dep);
			dep.bindings.push(binding);
		}
	};
	let subscribeAll = (binding, deps) => {
		for (let dep of deps) if (isState(dep)) subscribe(binding, dep);
	};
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
			this.dep = void 0;
			this.all = void 0;
			this.det = void 0;
		}
	}
	let updateBinding = (binding, op) => {
		let { dps: deps, el: element, fn: renderInferred, rnd: render, itm: renderItem, key, prp: isProp } = binding;
		if (op) return updateLoop(element, renderItem, op);
		if (key !== void 0) return writeProp(element, key, isProp, renderInferred ? renderAndTrack(binding) : render ? render({ element })(...deps.map(toVal)) : deps.val, true);
		let newElement = renderInferred ? renderAndTrack(binding) : render ? render({
			element,
			renderItem
		})(...deps.map(toVal)) : deps.rawVal;
		if (newElement !== element) {
			if (element.nodeType == 3 && newElement != null && newElement !== false && typeof newElement != "object") {
				element.data = newElement;
				return;
			}
			let newEls = toArray(binding.el = toDom(newElement));
			let oldEls = toArray(element);
			if (oldEls.length == 1) oldEls[0].replaceWith(...newEls);
			else {
				let reused = new Set(newEls);
				oldEls[0].before(...newEls);
				for (let el of oldEls) reused.has(el) || el.remove();
			}
		}
	};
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
			if (path ? !parentProp.length && path[0] !== prop : !isState(value) && isArrayOrObject(value)) {
				let raw = toRaw(value);
				target[prop] = new Proxy(raw, new ProxyHandler(state, data, [...parentProp, prop], top ?? raw));
			} else if (isArray(target) && METHODS.includes(prop)) {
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
		}
		set(target, prop, value, receiver) {
			let { s: state, d: data, p: parentProp, t: top } = this;
			let result = Reflect.set(target, prop, value, receiver);
			let path = [...parentProp, prop];
			let items = toRaw(data);
			if (top && toRaw(items[path[0]]) !== top) {
				let at = items.findIndex?.((it) => toRaw(it) === top);
				if (!(at >= 0)) return updateDom(state), result;
				path[0] = "" + at;
			}
			let obj = items;
			for (let i = 0; i < path.length - 1; i++) _changedItems.add(obj = toRaw(obj[path[i]]));
			updateDom(state, [
				"setItem",
				0,
				0,
				data,
				path
			]);
			return result;
		}
	}
	let createProxy = (state, data) => new Proxy(data, new ProxyHandler(state, data));
	let updateLoop = (element, renderDomItem, [method, result, args, data]) => {
		if (method == "assign" && !result.length) return element.textContent = "";
		let { key } = renderDomItem;
		let moveBefore = (el, next) => element.moveBefore && el.parentNode == element ? element.moveBefore(el, next) : element.insertBefore(el, next);
		let appendItems = (items, offset) => {
			let nodes = new Array(items.length);
			for (let i = 0; i < items.length; i++) nodes[i] = renderDomItem(items[i], offset + i);
			for (let node of nodes) element.insertBefore(node, null);
		};
		switch (method) {
			case "assign": {
				if (!element.children.length) return appendItems(result, 0);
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
						return renderDomItem(item, i, k);
					}
					kept[at] = true;
					from[i] = at;
					return old[at];
				});
				if (from.every((at) => at < 0)) {
					element.replaceChildren(...els);
					return;
				}
				old.forEach((el, i) => kept[i] || el.remove());
				let stay = longestIncreasing(from);
				for (let i = els.length - 1, next = null; i >= 0; next = els[i--]) stay[i] || moveBefore(els[i], next);
				return;
			}
			case "setIndexes": {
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
					moveBefore(el ?? renderDomItem(data[i], i, k), anchors[j]);
				});
				for (let el of removed) el.remove();
				return;
			}
			case "setItems": {
				let items = /* @__PURE__ */ new Map();
				for (let [, , , d, [index]] of args) items.set(+index, toRaw(d)[index]);
				for (let [index, val] of items) {
					let el = element.children[index];
					el && (el.bauUpdate ? el.bauUpdate(el, val) : el.replaceWith(renderDomItem(val, index)));
				}
				return;
			}
			case "push": return appendItems(args, data.length - args.length);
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
		}
	};
	class State {
		constructor(initVal, options) {
			this.onUpdate = options?.onUpdate;
			this.rawVal = initVal;
			this.valProxy = initVal && typeof initVal == "object" && isArrayOrObject(initVal) ? void 0 : initVal;
			this.bindings = [];
			this.listeners = void 0;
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
				this.valProxy = void 0;
				(this.bindings.length || this.listeners) && updateDom(this, ["assign", value]);
			} else if (value !== oldVal) {
				this.valProxy = value;
				(this.bindings.length || this.listeners) && updateDom(this);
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
		}
		if (typeof v == "object") {
			if (v.nodeType) return v;
			if (isArray(v)) {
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
		let deps = deriveTrackers.pop() ?? {
			g: /* @__PURE__ */ new Set(),
			s: /* @__PURE__ */ new Set()
		};
		state.val = runAndCaptureDeps(computed, deps, state.rawVal);
		for (let dep of deps.g) dep === state || deps.s.has(dep) || (dep.listeners ??= /* @__PURE__ */ new Set()).add(state);
		deps.g.clear();
		deps.s.clear();
		deriveTrackers.push(deps);
		state.dirty = false;
	};
	let derive = (computed, options) => {
		let state = createState(void 0, options);
		state.computed = computed;
		deriveInternal(computed, state);
		return state;
	};
	let subscribeChild = (node, state) => subscribe(new Binding(node, void 0, void 0, void 0, state), state);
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
		if (typeof child == "object" && child.nodeType) return element.appendChild(child);
		if (isState(child)) return bindStateChild(element, child);
		if (!isFunction(child)) return element.appendChild(toDom(child));
		let newChild = bindInferred(child);
		isArray(newChild) ? element.append(...newChild) : element.appendChild(newChild);
	};
	let add = (element, children, start) => {
		for (let i = start; i < children.length; i++) addOne(element, children[i]);
	};
	let getPropDescriptor = (proto, key) => proto && (Object.getOwnPropertyDescriptor(proto, key) ?? getPropDescriptor(protoOf(proto), key));
	let attributeValue = (v) => isArray(v) ? v.flat(1e400).filter((c) => c).join(" ") : v;
	let writeProp = (element, k, isProp, v, rendered) => {
		if (isProp) v !== void 0 && (element[k] = v);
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
				(rendered ? element.getAttribute(k) : null) === "" + v || element.setAttribute(k, v);
			}
		}
	};
	let getPropKind = (v, event) => isState(v) ? 1 : v.renderProp || (typeof v == "function" && (!event || v.isDerived) && isFunction(v) ? 2 : 0);
	let bindProp = (element, k, v, isProp, kind) => {
		let binding;
		let val;
		if (kind == 1) {
			val = v.rawVal;
			binding = new Binding(element, k, isProp, void 0, v);
			subscribe(binding, v);
		} else if (kind == 2) {
			binding = new Binding(element, k, isProp, v);
			val = captureForBinding(binding, v, { element });
		} else {
			if (kind === prepareProp) return prepareProp(element, k, v, isProp);
			val = v.renderProp({ element })(...v.deps.map(toVal));
			binding = new Binding(element, k, isProp, void 0, v.deps, v.renderProp);
			subscribeAll(binding, v.deps);
		}
		writeProp(element, k, isProp, val, false);
	};
	let whenConnected = (element, callback, retries = 1) => raf(() => element.isConnected ? callback() : retries && whenConnected(element, callback, retries - 1));
	let unmountWatchers = /* @__PURE__ */ new Map();
	let unmountObserver;
	let observeUnmount = (element, cb) => {
		unmountObserver ??= new _window.MutationObserver((mutations) => {
			if (mutations.some((m) => m.removedNodes.length)) for (let [el, fn] of unmountWatchers) el.isConnected || (unmountWatchers.delete(el), fn({ element: el }));
			unmountWatchers.size || unmountObserver.disconnect();
		});
		unmountWatchers.size || unmountObserver.observe(element.ownerDocument, {
			childList: true,
			subtree: true
		});
		unmountWatchers.set(element, cb);
	};
	let observerChildNode = (element, bauChildMutated) => new _window.MutationObserver((mutationList) => mutationList.forEach((record) => bauChildMutated({
		record,
		element
	}))).observe(element, { childList: true });
	let tagsNS = (namespace = "") => {
		return new Proxy({}, { get: (cache, name) => name != "then" && (cache[name] ??= (() => {
			let protoEl = namespace ? document.createElementNS(namespace, name) : h(name);
			let proto = protoOf(protoEl);
			let clone = namespace || name.includes("-");
			let byKey = Object.create(null);
			return function() {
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
						let { isProp, autofocus: isAutofocus, htmlClass, event } = byKey[k] ??= {
							isProp: !!getPropDescriptor(proto, k)?.set,
							autofocus: k.length == 9 && k.toLowerCase() == "autofocus",
							htmlClass: !namespace && k == "class",
							event: k.startsWith("on")
						};
						autofocus ||= isAutofocus;
						if (typeof v == "string") {
							if (isProp) element[k] = v;
							else if (htmlClass) element.className = v;
							else element.setAttribute(k, v);
							continue;
						}
						if (typeof v == "function" && isProp && event && !v.isDerived && !("renderProp" in v)) {
							element[k] = v;
							continue;
						}
						let kind = getPropKind(v, event);
						kind ? bindProp(element, k, v, isProp, kind) : isProp ? element[k] = v : element.setAttribute(k, attributeValue(v));
					}
					hasLifecycle && a0.bauChildMutated && observerChildNode(element, a0.bauChildMutated);
				}
				let start = hasProps ? 1 : 0;
				if (len - start == 1) {
					let c = arguments[start];
					typeof c == "string" && c || typeof c == "number" ? element.textContent = c : addOne(element, c);
				} else if (len > start) add(element, arguments, start);
				autofocus && element.autofocus && element.focus && whenConnected(element, () => element.focus());
				if (hasLifecycle) {
					a0.bauCreated?.({ element });
					(a0.bauMounted || a0.bauUnmounted) && whenConnected(element, () => {
						a0.bauUnmounted && observeUnmount(element, a0.bauUnmounted);
						a0.bauMounted?.({ element });
					});
				}
				return element;
			};
		})()) });
	};
	let bindInferred = (renderInferred) => {
		let binding = new Binding(void 0, void 0, void 0, renderInferred);
		return binding.el = toDom(captureForBinding(binding, renderInferred, NO_PROPS));
	};
	let bind = ({ deps, element, render, renderItem }) => {
		let el = toDom(render({
			element,
			renderItem
		})(...deps.map(toVal)));
		let binding = new Binding(el, void 0, void 0, void 0, deps, render, renderItem);
		subscribeAll(binding, deps);
		return el;
	};
	let loop = (stateArray, container, renderItem, { key = toRaw } = {}) => {
		let renderKeyed = (item, i, k) => {
			let el = toDom(renderItem(item, i));
			el._bauKey = k === void 0 ? key(item) : k;
			return el;
		};
		renderKeyed.key = key;
		return bind({
			deps: [stateArray],
			render: ({ renderItem }) => (arr) => {
				let items = toItems(arr);
				for (let i = 0; i < items.length; i++) container.appendChild(renderItem(items[i], i));
				return container;
			},
			renderItem: renderKeyed
		});
	};
	let bau = {
		tags: tagsNS(),
		tagsNS,
		state: createState,
		bind,
		loop,
		derive,
		stateSet
	};
	if (input?.templateFactory) {
		const feature = input.templateFactory({
			document,
			isState,
			subscribeChild,
			getPropKind,
			bindProp,
			writeProp
		});
		prepareProp = feature.prepareProp;
		bau.template = feature.template;
	}
	return bau;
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
	function Button(...args) {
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
	}
	return { Button };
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
var createContext = ({ window, config }) => ({
	bau: Bau({ window }),
	...BauCss({ window }),
	window,
	config,
	tr: identity
});
// src/common/context.js
var context_default = () => createContext({
	window,
	config: { base: "/bau/bausaurus/" }
});
// ../../bausaurus-core/utils.js
var inBrowser = () => Boolean(globalThis.document);
var isProd = () => __BAUSAURUS_SITE_DATA__.prod;
var removeOrigin = pipe(all({
	href: identity,
	origin: () => window.location.origin
}), ({ href, origin }) => href.replace(origin, ""));
var pathFromLocation = pipe(when(callProp("endsWith", "/"), append("index")), removeOrigin);
var getApp = () => document.getElementById("app");
var mountApp = (el) => getApp()?.replaceChildren(el);
export { when as C, tryCatch as S, not as _, context_default as a, switchCase as b, Footer_default as c, assign as d, get as f, eq as g, callProp as h, pathFromLocation as i, Header_default as l, and as m, isProd as n, button_default as o, pick as p, mountApp as r, toPropsAndChildren as s, inBrowser as t, all as u, objOf as v, globalStyle as w, tap as x, pipe as y };
