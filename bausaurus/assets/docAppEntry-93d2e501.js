import { C as when, S as tryCatch, _ as not, a as context_default, b as switchCase, c as Footer_default, d as assign, f as get, g as eq, h as callProp, i as pathFromLocation, l as Header_default, m as and, n as isProd, o as button_default, p as pick, r as mountApp, s as toPropsAndChildren, t as inBrowser, u as all, v as objOf, w as globalStyle, x as tap, y as pipe } from "./utils-35ef3b0a.js";
// ../../bausaurus-core/constants.js
var docPath = "/docs/";
// ../../bausaurus-core/router.js
var state = { hashMap: void 0 };
var jsAssetFileFromHref = pipe(all({
	base: get("context.config.base"),
	pathname: pipe(get("nextPage"), pathFromLocation),
	hashMap: () => state.hashMap
}), switchCase(({ hashMap, pathname }) => hashMap?.[pathname], ({ base, hashMap, pathname }) => `${base}assets${pathname}.md-${hashMap[pathname]}.js`, get("hashMap"), ({ pathname }) => `/assets${pathname}.md.js`, ({ pathname }) => `${pathname}.md`));
var importFile = (jsFile) => import(
	/* @vite-ignore */
	jsFile
);
var createNotFoundContent = ({ context, pageNotFound }) => pipe(context, pageNotFound, ({ NotFound }) => ({
	contentHtml: NotFound().outerHTML,
	toc: "{}",
	breadcrumbs: [],
	paginationNav: {}
}));
var loadContent = tryCatch(pipe(jsAssetFileFromHref, importFile), (...[error, param]) => pipe(param, switchCase(get("pageNotFound"), createNotFoundContent, () => Promise.reject(error))));
var fetchFile = (url) => fetch(url);
var fetchHashMap = tryCatch(pipe(({ base }) => `${base}docs/hashmap.json`, fetchFile, callProp("json")), () => void 0);
var isRelativeHref = and(Boolean, not(callProp("startsWith", "http")), not(callProp("startsWith", "#")));
var isDocLink = and(eq(get("tagName"), "A"), pipe(get("href"), callProp("includes", docPath)), pipe(callProp("getAttribute", "href"), isRelativeHref));
var navigate = ({ window, onLocationChange, event }) => (nextPage) => {
	window.history.pushState({}, null, nextPage);
	window.scrollTo({
		top: 0,
		left: 0
	});
	event.preventDefault();
	onLocationChange({ nextPage });
};
var onClick = ({ window, onLocationChange }) => when(pipe(get("target"), isDocLink), (event) => pipe(event, get("target.href"), callProp("replace", ".md", ""), navigate({
	window,
	onLocationChange,
	event
})));
var createRouter = (...[{ window, config }, { onLocationChange }]) => {
	pipe(config, when(and(inBrowser, isProd), (config) => {
		state.hashMap = fetchHashMap(config);
	}));
	window.addEventListener("popstate", () => onLocationChange({ nextPage: window.location.pathname }));
	window.addEventListener("click", onClick({
		window,
		onLocationChange
	}));
};
// ../../bausaurus-core/style.js
var createDocStyles = ({ createGlobalStyles }) => {
	createGlobalStyles`
    :root {
      --header-height: 3rem;

      --table-cell-padding: 0.75rem;
      --table-background: transparent;
      --table-stripe-background: rgba(0, 0, 0, 0.03);
      --table-border-width: 1px;
      --table-border-color: var(--color-emphasis-300);
      --table-head-background: inherit;
      --table-head-color: inherit;
      --table-head-font-weight: var(--font-weight-bold);
      --table-cell-color: inherit;
    }

    html {
      scroll-behavior: smooth;
      scroll-padding-top: calc(var(--header-height) + 1rem);
    }
    blockquote {
      margin: 1rem 0;
      border-left: 0.2rem solid var(--color-primary-lighter);
      padding: 0.25rem 0 0.25rem 1rem;
      font-size: 1rem;
      color: var(--color-emphasis-900);
      & > p {
        margin: 0;
      }
    }
    img {
      max-width: 100%;
    }
    code:hover > button {
      background: var(--background-color);
      visibility: visible;
    }
    table {
      border-collapse: collapse;
      display: block;
      margin-bottom: var(--spacing-vertical);

      & thead tr {
        border-bottom: 2px solid var(--table-border-color);
      }

      & thead, tr:nth-child(2n) {
        background-color: var(--table-stripe-background);
      }

      & tr {
        background-color: var(--table-background);
        border-top: var(--table-border-width) solid var(--table-border-color);
      }

      & td, th {
        border: var(--table-border-width) solid var(--table-border-color);
        padding: var(--table-cell-padding);
      }

      & th {
        background-color: var(--table-head-background);
        color: var(--table-head-color);
        font-weight: var(--table-head-font-weight);
      }

      & td {
        color: var(--table-cell-color);
      }
    }
  `;
};
var createContentStyles = ({ createGlobalStyles }) => {
	createGlobalStyles`
    :where(#main-content) {
      line-height: 1.65;
      overflow-wrap: break-word;
    }
    :where(#main-content) :is(p, ul, ol, pre, table, iframe) {
      margin-bottom: 1rem;
    }
    :where(#main-content) :is(h1, h2, h3, h4) {
      margin-top: 2rem;
      margin-bottom: 0.75rem;
      line-height: 1.25;
    }
    :where(#main-content) :is(h3, h4) {
      margin-top: 1.5rem;
      margin-bottom: 0.5rem;
    }
    :where(#main-content) > :first-child {
      margin-top: 0.5rem;
    }
    :where(#main-content) table {
      overflow-x: auto;
    }
    :where(#main-content) :is(ul, ol) {
      padding-left: 1.5rem;
    }
    :where(#main-content) ul {
      list-style: disc;
    }
    :where(#main-content) ol {
      list-style: decimal;
    }
    :where(#main-content) li {
      margin-bottom: 0.35rem;
    }
    :where(#main-content) :is(li > p, li > ul, li > ol) {
      margin-bottom: 0.35rem;
    }
    @media (max-width: 800px) {
      :where(#main-content) table {
        --table-cell-padding: 0.35rem;
      }
    }
  `;
};
var createStyles = pipe(tap(globalStyle), tap(createDocStyles), createContentStyles);
// ../../bausaurus-theme-classic/DocApp.js
var createComponents = ({ header, navBar, breadcrumbsDoc, mainContent, createPaginationNav, toc, footer }) => assign({
	Header: pipe(header, get("Header")),
	NavBar: pipe(navBar, get("NavBar")),
	BreadcrumbsDoc: pipe(breadcrumbsDoc, get("BreadcrumbsDoc")),
	MainContent: pipe(mainContent, get("MainContent")),
	PaginationNav: pipe(createPaginationNav, get("PaginationNavigation")),
	Toc: pipe(toc, get("Toc")),
	Footer: pipe(footer, get("Footer")),
	className: ({ css }) => css`
      display: grid;
      grid-template-columns: minmax(15%, 250px) minmax(50%, 70%) minmax(
          20%,
          30%
        );
      grid-template-rows: auto auto 1fr auto auto;
      grid-template-areas:
        "header header header"
        "navbar breadcrumbs toc"
        "navbar main toc"
        "navbar paginationnav toc"
        "footer footer footer";
      min-height: 100vh;
      & > .tableOfContent a {
        overflow-wrap: anywhere;
      }
      /* On a phone: one column, with the navigation under the content */
      @media (max-width: 800px) {
        grid-template-columns: minmax(0, 1fr);
        grid-template-rows: auto;
        grid-template-areas:
          "header"
          "breadcrumbs"
          "main"
          "paginationnav"
          "navbar"
          "footer";
        & > .tableOfContent {
          display: none;
        }
        & > nav > ul {
          flex-wrap: wrap;
        }
        & > article,
        & > nav {
          padding-left: 1rem;
          padding-right: 1rem;
        }
      }
    `
});
var createStates = ({ bau }) => ({ contentHtml, breadcrumbs, paginationNav = {} }) => ({
	contentHtmlState: bau.state(contentHtml),
	breadcrumbsState: bau.state(breadcrumbs),
	paginationNavState: bau.state(paginationNav)
});
var setFrontmatter = ({ document }) => pipe(tap(when(get("title"), ({ title }) => {
	document.title = title;
})), tap(when(get("description"), ({ description }) => {
	document.description = description;
})));
var loadPage = ({ context, pageNotFound, states }) => pipe(({ nextPage }) => ({
	nextPage,
	context,
	pageNotFound
}), loadContent, tap(pipe(get("frontmatter", {}), setFrontmatter(context.window))), tap(({ contentHtml, breadcrumbs, paginationNav }) => {
	states.contentHtmlState.val = contentHtml;
	states.breadcrumbsState.val = breadcrumbs;
	states.paginationNavState.val = paginationNav;
}));
var createOnLocationChange = ({ context, pathnameState, ...param }) => pipe(tap(() => {
	pathnameState.val = context.window.location.pathname;
}), loadPage({
	context,
	...param
}));
var docApp = ({ context, components, pathnameState, pageNotFound }) => ({ navBarTree = {}, ...content }) => pipe(content, createStates(context), (states) => ({
	...components,
	...states,
	states
}), assign({ mainElState: ({ bau, MainContent, contentHtmlState }) => bau.derive(() => MainContent({ contentHtml: contentHtmlState.val })) }), assign({
	tocElState: ({ bau, Toc, mainElState }) => bau.derive(() => Toc({ contentEl: mainElState.val })),
	navBarEl: ({ NavBar }) => NavBar({
		tree: navBarTree,
		pathnameState
	}),
	breadcrumbsElState: ({ bau, BreadcrumbsDoc, breadcrumbsState }) => bau.derive(() => BreadcrumbsDoc({ breadcrumbs: breadcrumbsState.val })),
	paginationNavElState: ({ bau, PaginationNav, paginationNavState }) => bau.derive(() => PaginationNav({ data: paginationNavState.val }))
}), tap(({ states }) => {
	createRouter(context, { onLocationChange: createOnLocationChange({
		context,
		pageNotFound,
		pathnameState,
		states
	}) });
}), ({ bau: { tags: { div } }, className, Header, Footer, navBarEl, breadcrumbsElState, tocElState, mainElState, paginationNavElState }) => div({ class: className }, Header(), navBarEl, () => breadcrumbsElState.val, () => tocElState.val, () => mainElState.val, () => paginationNavElState.val, Footer()));
var DocApp_default = (...[context, { pageNotFound, ...views }]) => pipe(context, tap(createStyles), createComponents(views), (components) => ({ DocApp: docApp({
	context,
	components,
	pathnameState: context.bau.state(context.window.location.pathname),
	pageNotFound
}) }));
var readDocAppProp = pipe(() => document, all({
	contentHtml: (document) => document.getElementById("main-content").innerHTML,
	breadcrumbs: (document) => JSON.parse(document.querySelector("ul[data-breadcrumbs]").dataset.breadcrumbs),
	paginationNav: (document) => JSON.parse(document.querySelector("nav[data-paginationnav]").dataset.paginationnav)
}));
var createDocAppProp = switchCase(isProd, readDocAppProp, pipe(({ context }) => ({
	nextPage: location.pathname,
	context
}), loadContent));
// ../../../bau-ui/paginationNavigation/paginationNavigation.js
function paginationNavigation_default(context, options = {}) {
	const { bau, css, config } = context;
	const { div, a, span, nav } = bau.tags;
	const className = css`
    margin-top: 3rem;
    margin-bottom: 1rem;
    display: grid;
    grid-area: paginationnav;
    gap: var(--spacing-horizontal);
    grid-template-columns: repeat(2, 1fr);
    & > a {
      padding: 0.5rem 1rem;
      text-decoration: none;
      border: 1px solid var(--color-emphasis-300);
      border-radius: var(--global-radius);
      transition: border-color var(--transition-slow);
      &:hover {
        border-color: var(--color-primary);
      }
      .sublabel {
        color: var(--color-content-secondary);
        font-size: 0.8rem;
        font-weight: var(--font-weight-semibold);
        margin-bottom: 0.25rem;
      }
      .label {
        color: var(--link-color);
        font-size: 1rem;
        font-weight: var(--font-weight-bold);
      }
      .Previous {
        &::before {
          content: "« ";
        }
      }
      .Next {
        &::after {
          content: " »";
        }
      }
    }
  `;
	const Link = ({ text }) => ({ name, label, href }) => a({ href: `${config?.base ?? ""}${href}` }, span({ class: "sublabel" }, text), div({ class: `label ${text}` }, label ?? name));
	function PaginationNavigation({ size = options.size ?? "md", variant = options.variant ?? "plain", color = options.color ?? "neutral", data = {}, ...props } = {}) {
		const { next, previous } = data;
		return nav({
			"data-paginationnav": JSON.stringify(data),
			"aria-label": "pages navigation",
			...props,
			class: [
				"paginationNavigation",
				size,
				className,
				options?.class,
				props?.class
			]
		}, previous?.href && Link({ text: "Previous" })(previous), next?.href && Link({ text: "Next" })(next));
	}
	return { PaginationNavigation };
}
// ../../../bau-ui/animate/animate.js
function animate_default(context, options = {}) {
	const { bau, window } = context;
	const { div } = bau.tags;
	const noop = () => void 0;
	function Animate({ animationHide = noop, animationShow = noop, ...props }, child) {
		return div({
			class: [
				"animate",
				options?.class,
				props.class
			],
			bauChildMutated: ({ record, element }) => {
				[...record.removedNodes].forEach((childNode) => {
					if (childNode.nodeType !== 1) return;
					if (!animationHide() || childNode.getAttribute("cloned")) return;
					const nodeCloned = childNode.cloneNode(true);
					window.requestAnimationFrame(() => {
						nodeCloned.setAttribute("cloned", true);
						nodeCloned.inert = true;
						nodeCloned.style.top = 0;
						nodeCloned.style.left = 0;
						nodeCloned.style.width = childNode.getAttribute("width");
						nodeCloned.style.height = childNode.getAttribute("height");
						nodeCloned.style.position = "absolute";
						nodeCloned.style.animation = animationHide();
						record.target.appendChild(nodeCloned);
						nodeCloned.addEventListener("animationend", () => nodeCloned.parentNode?.removeChild(nodeCloned));
					});
				});
				[...record.addedNodes].forEach((childNode) => {
					if (childNode.nodeType !== 1) return;
					if (childNode.getAttribute("cloned")) return;
					window.requestAnimationFrame(() => {
						element.style.position = "relative";
						const rect = childNode.getBoundingClientRect();
						childNode.setAttribute("width", rect.width + "px");
						childNode.setAttribute("height", rect.height + "px");
						if (animationShow()) {
							childNode.style.animation = animationShow();
							const animationEndHandler = () => {
								childNode.removeEventListener("animationend", animationEndHandler);
								childNode.style.animation = "";
							};
							childNode.addEventListener("animationend", animationEndHandler);
						}
					});
				});
			},
			...props
		}, child);
	}
	return { Animate };
}
// ../../../bau-ui/list/list.js
function list_default(context, options = {}) {
	const { bau, css } = context;
	const { ul } = bau.tags;
	const className = css`
    display: flex;
    flex-direction: column;
    list-style: none;
    padding: 0;
    margin: 0 0;
    &.solid {
      & li:hover {
        filter: brightness(var(--brightness-hover-always));
      }
      & li.active {
        filter: brightness(var(--brightness-active-always));
      }
    }
    & > li {
      padding: 0.4rem;
      cursor: pointer;
      background-color: inherit;
      transition: all var(--transition-slow) ease-out;
      display: flex;
      align-items: center;
      &:hover {
        filter: brightness(var(--brightness-hover));
      }
      &.active {
        filter: brightness(var(--brightness-active));
      }
    }
  `;
	function List(...args) {
		let [{ size = options.size ?? "md", variant = options.variant ?? "plain", color = options.color ?? "neutral", ...props }, children] = toPropsAndChildren(args);
		return ul({
			...props,
			class: [
				"list",
				className,
				color,
				variant,
				size,
				options?.class,
				props.class
			]
		}, children);
	}
	return { List };
}
// ../../../bau-ui/drillDownMenu/drillDownMenu.js
var animationDuration = "0.3s";
var treeAddParent = ({ parent, grandParent }) => (tree) => {
	const { children, ...othersTreeProps } = tree;
	const result = { ...othersTreeProps };
	result.children = children?.map(treeAddParent({
		parent: tree,
		grandParent: parent
	}));
	if (parent) parent.parentTree = grandParent;
	result.parentTree = parent;
	return result;
};
var findSubTree = (initialPathname) => (tree) => {
	if (!initialPathname) return tree;
	if (tree?.data?.href == initialPathname) return tree.children ? tree : tree.parentTree;
	if (!tree.children) return;
	for (const child of tree.children) {
		const result = findSubTree(initialPathname)(child);
		if (result) return result;
	}
};
function drillDownMenu_default(context, options = {}) {
	const { bau, css, keyframes, window, config } = context;
	const { base = "", hashBased = false } = options;
	const baseUrl = `${config?.base ?? ""}${base}`;
	const backHref = (currentTree) => currentTree.parentTree.data?.href ?? currentTree.parentTree.children[0].data.href;
	const renderHeaderDefault = ({ variant, color, size, currentTree, data }) => header(Button({
		variant,
		color,
		size,
		href: `${baseUrl}${backHref(currentTree)}`,
		class: css`
            flex-grow: 0;
          `,
		"data-buttonback": true,
		"aria-label": "Back"
	}, "←"), Button({
		variant,
		color,
		size,
		href: `${baseUrl}${data.href}`,
		class: css`
            flex-grow: 1;
          `,
		"data-ischild": true
	}, data.name));
	const renderMenuItemDefault = ({ size, subTree: { data: { name, href }, children = [] }, isCurrent }) => Button({
		size,
		href: `${baseUrl}${href}`,
		"data-ischild": !children.length,
		"aria-current": () => isCurrent() ? "page" : "false"
	}, name);
	const isActiveDefault = ({ pathname, subTree }) => pathname === subTree?.data?.href;
	const { renderHeader = renderHeaderDefault, renderMenuItem = renderMenuItemDefault, isActive = isActiveDefault } = options;
	const { li, nav, div, header, a } = bau.tags;
	const { Animate } = animate_default(context);
	const { List } = list_default(context);
	const { Button } = button_default(context, { class: css`
      &.button {
        justify-content: flex-start;
      }
    ` });
	const hideToLeft = keyframes`
    from {
      transform: translateX(0%);
      opacity: 1;
    }
    to {
      transform: translateX(-100%);
      opacity: 0;
    }
  `;
	const hideToRight = keyframes`
    from {
      transform: translateX(0%);
      opacity: 1;
    }
    to {
      transform: translateX(100%);
      opacity: 0;
    }
  `;
	const animations = {
		1: [`${hideToLeft} ${animationDuration}`, `${hideToRight} ${animationDuration} reverse`],
		[-1]: [`${hideToRight} ${animationDuration}`, `${hideToLeft} ${animationDuration} reverse`]
	};
	const className = css`
    font-weight: var(--font-weight-semibold);
    overflow: hidden;
    position: relative;
    & header {
      display: flex;
      align-items: center;
      font-weight: var(--font-weight-bold);
      & a {
        padding: 0.6rem;
        border-radius: 0;
        font-weight: 600;
      }
    }
    & a,
    & ul {
      border-width: 0 !important;
      box-shadow: none !important;
    }
    & ul {
      overflow: hidden;
      & .has-children {
        &::after {
          content: "\u203A";
          padding: 0 0.5rem 0 0.5rem;
        }
      }
      & li {
        padding: 0;
        & a {
          width: 100%;
        }
      }
    }
  `;
	const renderListDefault = ({ children, pathnameState, variant, color, size }) => List({ class: [
		variant,
		color,
		size
	] }, children.map((subTree) => {
		const isCurrent = () => isActive({
			pathname: pathnameState.val,
			subTree
		});
		return li({ class: () => [subTree.children && "has-children", isCurrent() && "active"] }, renderMenuItem({
			variant,
			color,
			size,
			subTree,
			isCurrent
		}));
	}));
	const Menu = ({ variant, color, size, currentTree, pathnameState }) => {
		const { children, parentTree, data, renderList } = currentTree;
		return div({ class: [
			"drillDownMenu",
			variant,
			color,
			size
		] }, parentTree && renderHeader({
			variant,
			color,
			size,
			data,
			currentTree
		}), children && renderList ? renderList({
			renderListDefault,
			children,
			pathnameState,
			variant,
			color,
			size
		}) : renderListDefault({
			children,
			pathnameState,
			variant,
			color,
			size
		}));
	};
	const findInitialTree = ({ tree, pathname }) => {
		let currentTree = treeAddParent({})({ ...tree });
		let subTree = findSubTree(pathname)(currentTree);
		if (!subTree) subTree = currentTree;
		return subTree;
	};
	const pathFromHref = ({ target }) => {
		let path = `${target.closest("a").pathname.replace(".md", "").replace(baseUrl, "")}${target.hash}`;
		if (!hashBased) path = path.replace(target.hash, "");
		return path;
	};
	function DrillDownMenu(props) {
		const { size = options.size ?? "md", variant = options.variant ?? "plain", color = options.color ?? "neutral", tree, ...otherProps } = props;
		const pathnameState = bau.state(window.location.pathname.replace(baseUrl, ""));
		let _currentTree = findInitialTree({
			tree,
			pathname: pathnameState.val
		});
		const nodeNameState = bau.state(JSON.stringify(_currentTree.data));
		let _direction;
		const onclickDocument = (navEl) => (event) => {
			const { target } = event;
			const anchor = target.closest?.("a");
			if (!anchor) return;
			const href = anchor.getAttribute("href");
			if (href && !href.startsWith("http") && !href.startsWith("#") && !href.startsWith("?")) {
				const previousTree = _currentTree;
				const previousNodeName = nodeNameState.val;
				_currentTree = findInitialTree({
					tree,
					pathname: pathFromHref(event)
				});
				nodeNameState.val = JSON.stringify(_currentTree.data);
				pathnameState.val = pathFromHref({ target });
				if (nodeNameState.val != previousNodeName && navEl.contains(window.document.activeElement)) focusAfterRender({
					navEl,
					previousTree
				});
			}
		};
		const focusAfterRender = ({ navEl, previousTree }) => window.requestAnimationFrame(() => {
			const menuEl = navEl.querySelector(".drillDownMenu:not([cloned])");
			const links = [...menuEl.querySelectorAll("li a[href]")];
			const previousHref = `${baseUrl}${previousTree.data?.href}`;
			(_direction == -1 && links.find((link) => link.getAttribute("href") == previousHref) || links[0] || menuEl.querySelector("a[href]"))?.focus();
		});
		let documentListener;
		const onclick = (event) => {
			const { buttonback, ischild } = event.target.dataset;
			if (buttonback == "true") _direction = -1;
			else if (ischild != void 0) _direction = ischild == "true" ? 0 : 1;
		};
		return nav({
			"aria-label": "Menu",
			...otherProps,
			class: [
				className,
				variant,
				color,
				size,
				options?.class,
				otherProps.class
			],
			onclick,
			bauMounted: (input) => {
				documentListener = onclickDocument(input.element);
				window.document.addEventListener("click", documentListener);
				otherProps.bauMounted?.(input);
			},
			bauUnmounted: (input) => {
				window.document.removeEventListener("click", documentListener);
				otherProps.bauUnmounted?.(input);
			}
		}, Animate({
			animationHide: () => animations[_direction]?.[0] ?? "",
			animationShow: () => animations[_direction]?.[1] ?? ""
		}, bau.bind({
			deps: [nodeNameState],
			render: () => () => Menu({
				variant,
				color,
				size,
				currentTree: _currentTree,
				pathnameState
			})
		})));
	}
	return { DrillDownMenu };
}
// ../../bausaurus-theme-classic/NavBar.js
var NavBar_default = pipe(assign({ DrillDownMenu: pipe(drillDownMenu_default, get("DrillDownMenu")) }), ({ bau: { tags: { div } }, css, DrillDownMenu }) => ({ NavBar: ({ tree, pathnameState }) => div({ class: css`
            grid-area: navbar;
            padding-right: 0.5rem;
            position: sticky;
            top: calc(var(--header-height));
            align-self: start;
            background-color: var(--background-color);
            max-height: calc(100vh - var(--header-height));
            overflow-y: scroll;
          ` }, DrillDownMenu({
	tree,
	pathnameState
})) }));
// ../../bausaurus-theme-classic/ButtonCopyText.js
var copyTextToClipboard = tryCatch((text) => navigator.clipboard.writeText(text), (error) => {
	console.error("Failed to copy: ", error);
});
var ButtonCopyText_default = pipe(assign({
	Button: pipe(button_default, get("Button")),
	className: ({ css }) => css`
      position: absolute;
      top: 0.5rem;
      right: 0.5rem;
      visibility: hidden;
    `
}), ({ tr, Button, className }) => ({ ButtonCopyText: () => Button({
	class: className,
	size: "sm",
	onclick: pipe(get("target.parentElement.dataset.code"), copyTextToClipboard)
}, tr("COPY")) }));
// ../../bausaurus-theme-classic/MainContent.js
var createHighlightStyle = ({ createGlobalStyles }) => {
	createGlobalStyles`pre code.hljs{display:block;overflow-x:auto;padding:1em}code.hljs{padding:3px 5px}.hljs{background:#2f1e2e;color:#a39e9b}.hljs-comment,.hljs-quote{color:#8d8687}.hljs-link,.hljs-meta,.hljs-name,.hljs-regexp,.hljs-selector-class,.hljs-selector-id,.hljs-tag,.hljs-template-variable,.hljs-variable{color:#ef6155}.hljs-built_in,.hljs-deletion,.hljs-literal,.hljs-number,.hljs-params,.hljs-type{color:#f99b15}.hljs-attribute,.hljs-section,.hljs-title{color:#fec418}.hljs-addition,.hljs-bullet,.hljs-string,.hljs-symbol{color:#48b685}.hljs-keyword,.hljs-selector-tag{color:#815ba4}.hljs-emphasis{font-style:italic}.hljs-strong{font-weight:700}`;
	createGlobalStyles`pre code.hljs{border-radius: var(--global-radius)}`;
};
var addCopyButtons = ({ el, ButtonCopyText }) => {
	el.querySelectorAll("pre > code").forEach((codeEl) => {
		codeEl.append(ButtonCopyText());
	});
};
var updateContent = ({ contentHtml, ButtonCopyText }) => (el) => {
	el.innerHTML = contentHtml;
	addCopyButtons({
		el,
		ButtonCopyText
	});
};
var createArticle = ({ bau: { tags: { article } }, css }) => article({
	id: "main-content",
	class: css`
      grid-area: main;
      overflow-y: scroll;
    `
});
var MainContent_default = pipe(assign({ ButtonCopyText: pipe(ButtonCopyText_default, get("ButtonCopyText")) }), tap(createHighlightStyle), (context) => ({ MainContent: ({ contentHtml }) => pipe(context, createArticle, tap(updateContent({
	contentHtml,
	ButtonCopyText: context.ButtonCopyText
}))) }));
// ../../../bau-ui/tableOfContent/tableOfContent.js
function tableOfContent_default(context, options = {}) {
	const { bau, css, window } = context;
	const { nav, ul, li, a } = bau.tags;
	const { headerSelector = "h2,h3" } = options;
	const activeHeadingId = bau.state("no");
	const className = css`
    grid-area: toc;
    position: sticky;
    right: 0;
    z-index: 1;
    top: calc(var(--header-height));
    height: fit-content;
    max-height: calc(100vh - var(--header-height));
    background-color: var(--background-color);
    border-left: 1px solid var(--color-emphasis-200);
    & ul {
      padding-left: 0rem;
      & ul {
        padding-left: 1rem;
      }
    }
    & li {
      display: block;
      &::before {
        content: "";
        border: 1px solid transparent;
        margin-right: 1rem;
        display: inline;
        height: 100%;
        vertical-align: middle;
      }
      &.active::before {
        transition: all 0.4s ease-in-out;
        border-color: var(--link-color);
      }
    }
    & a {
      font-size: 0.8rem;
      text-decoration: none;
      color: var(--color-content-secondary);
      &:hover {
        text-decoration: underline;
      }
      &.active {
        color: var(--link-color);
      }
    }
  `;
	const TocItem = ({ value, id, children }) => {
		const active = () => activeHeadingId.val == id;
		const link = a({
			class: () => [active() && "active"],
			href: `#${encodeURIComponent(id)}`,
			"aria-current": () => active() ? "location" : "false"
		});
		link.innerHTML = value;
		return li({ class: () => [active() && "active"] }, link, children.length > 0 && ul(children.map(TocItem)));
	};
	const createToc = (contentEl) => {
		const root = {
			level: 0,
			children: []
		};
		const parents = [root];
		for (const heading of contentEl.querySelectorAll(headerSelector)) {
			if (!heading.id) heading.id = heading.textContent;
			if (heading.innerHTML.includes("<button")) continue;
			const node = {
				level: Number(heading.tagName[1]),
				value: heading.innerHTML,
				id: heading.id,
				children: []
			};
			while (parents.at(-1).level >= node.level) parents.pop();
			parents.at(-1).children.push(node);
			parents.push(node);
		}
		return root.children;
	};
	function TableOfContent({ size = options.size ?? "md", variant = options.variant ?? "plain", color = options.color ?? "neutral", contentEl, ...props }) {
		let timeoutId;
		const onscroll = () => {
			clearTimeout(timeoutId);
			timeoutId = setTimeout(() => {
				const activeHeading = [...contentEl.querySelectorAll(headerSelector)].find((heading) => {
					const { top, height } = heading.getBoundingClientRect();
					return top + height > 60;
				});
				if (activeHeading) activeHeadingId.val = activeHeading.id;
			}, 100);
		};
		return nav({
			"aria-label": "Table of contents",
			...props,
			class: [
				"tableOfContent",
				size,
				variant,
				color,
				className,
				options.class,
				props.class
			],
			bauMounted: (input) => {
				window.addEventListener("scroll", onscroll);
				props.bauMounted?.(input);
			},
			bauUnmounted: (input) => {
				window.removeEventListener("scroll", onscroll);
				props.bauUnmounted?.(input);
			}
		}, ul(createToc(contentEl).map(TocItem)));
	}
	return { TableOfContent };
}
// ../../bausaurus-theme-classic/Toc.js
var Toc_default = pipe(tableOfContent_default, ({ TableOfContent }) => ({ Toc: pipe(pick("contentEl"), TableOfContent) }));
// ../../../bau-ui/breadcrumbs/breadcrumbs.js
function breadcrumbs_default(context, options = {}) {
	const { bau, css, config } = context;
	const { nav, ul, li, span } = bau.tags;
	const { separator = "〉" } = options;
	const { Button } = button_default(context);
	const className = css`
    list-style: none;
    display: flex;
    align-items: center;
    padding-left: 0;
    margin: 0;
    & li {
      display: flex;
      align-items: center;
      font-size: 0.9rem;
      &::after {
        /* Shown, not read: the list tells the structure */
        content: "${separator}" / "";
        padding: 0.5rem;
      }
      &:last-child {
        &::after {
          content: "";
        }
      }
      > a,
      span {
        display: flex;
        text-decoration: none;
        border-radius: var(--global-radius);
        padding: 0.5rem;
        &:hover {
          background-color: var(--color-emphasis-100);
        }
      }
    }
  `;
	function Breadcrumbs({ size = options.size ?? "md", variant = options.variant ?? "plain", color = options.color ?? "neutral", items, ...props }) {
		return nav({ "aria-label": "Breadcrumb" }, ul({
			...props,
			class: [
				className,
				options?.class,
				props?.class
			]
		}, items.map(({ href, name }, index) => li((href != void 0 ? Button : span)({
			"aria-current": index == items.length - 1 ? "page" : void 0,
			href: href != void 0 ? `${config?.base ?? ""}${href}` : void 0,
			color,
			variant,
			size,
			class: [
				color,
				variant,
				size
			]
		}, name)))));
	}
	return { Breadcrumbs };
}
// ../../bausaurus-theme-classic/BreadcrumbsDoc.js
var toBreadcrumbsProps = ({ css }) => ({ breadcrumbs }) => ({
	"data-breadcrumbs": JSON.stringify(breadcrumbs),
	class: css`
      grid-area: breadcrumbs;
    `,
	items: [{
		href: "",
		name: "⌂"
	}, ...breadcrumbs]
});
var BreadcrumbsDoc_default = pipe(assign({ Breadcrumbs: pipe(breadcrumbs_default, get("Breadcrumbs")) }), ({ css, Breadcrumbs }) => ({ BreadcrumbsDoc: pipe(toBreadcrumbsProps({ css }), Breadcrumbs) }));
// ../../bausaurus-theme-classic/NotFound.js
var NotFound_default = pipe(assign({ className: ({ css }) => css`
      grid-area: notfound;
      border: 1px dotted var(--color-emphasis-200);
      padding: 1rem;
      display: flex;
      flex-direction: column;
    ` }), ({ bau: { tags: { h1, h2, div, p, a, em } }, className, tr }) => ({ NotFound: () => div({ class: className }, h1(tr("Page Not Found")), h2(tr("We could not find what you were looking for.")), p("The following location cannot be found: ", em(location.href)), p(tr("Please contact the owner of the site that linked you to the original URL and let them know their link is broken.")), p(tr("Take me "), a({ href: location.origin }, tr("Home")))) }));
// src/appDoc/App.js
var App = (context) => DocApp_default(context, {
	header: Header_default,
	navBar: NavBar_default,
	breadcrumbsDoc: BreadcrumbsDoc_default,
	mainContent: MainContent_default,
	toc: Toc_default,
	createPaginationNav: paginationNavigation_default,
	footer: Footer_default,
	pageNotFound: NotFound_default
});
// \0virtual:/home/runner/work/bau/bau/bausaurus/example/bausaurus-doc/src/appDoc/navBarTree.js
var navBarTree = { "children": [
	{
		"data": {
			"name": "Introduction",
			"href": "docs/index"
		},
		"index": true
	},
	{ "data": {
		"name": "Installation",
		"href": "docs/Installation"
	} },
	{ "data": {
		"name": "Commands",
		"href": "docs/Commands"
	} },
	{ "data": {
		"name": "Configuration",
		"href": "docs/Configuration"
	} },
	{ "data": {
		"name": "Markdown",
		"href": "docs/Markdown"
	} }
] };
// src/appDoc/docAppEntry.js
var context = context_default();
tryCatch(pipe(all({
	DocApp: pipe(App, get("DocApp")),
	props: pipe(objOf("context"), createDocAppProp)
}), ({ DocApp, props }) => DocApp({
	...props,
	navBarTree
}), mountApp), (error) => {
	console.error("Error: ", error);
	console.error("pathname", location.pathname);
})(context);
