import { a as context_default, c as Footer_default, d as assign, f as get, l as Header_default, o as button_default, r as mountApp, w as globalStyle, x as tap, y as pipe } from "./utils-35ef3b0a.js";
// \0vite/modulepreload-polyfill.js
(function polyfill() {
	const relList = document.createElement("link").relList;
	if (relList && relList.supports && relList.supports("modulepreload")) return;
	for (const link of document.querySelectorAll("link[rel=\"modulepreload\"]")) processPreload(link);
	new MutationObserver((mutations) => {
		for (const mutation of mutations) {
			if (mutation.type !== "childList") continue;
			for (const node of mutation.addedNodes) if (node.tagName === "LINK" && node.rel === "modulepreload") processPreload(node);
		}
	}).observe(document, {
		childList: true,
		subtree: true
	});
	function getFetchOpts(link) {
		const fetchOpts = {};
		if (link.integrity) fetchOpts.integrity = link.integrity;
		if (link.referrerPolicy) fetchOpts.referrerPolicy = link.referrerPolicy;
		if (link.crossOrigin === "use-credentials") fetchOpts.credentials = "include";
		else if (link.crossOrigin === "anonymous") fetchOpts.credentials = "omit";
		else fetchOpts.credentials = "same-origin";
		return fetchOpts;
	}
	function processPreload(link) {
		if (link.ep) return;
		link.ep = true;
		const fetchOpts = getFetchOpts(link);
		fetch(link.href, fetchOpts);
	}
})();
// src/appLanding/Hero.js
var createButton = (options) => (context) => button_default(context, options).Button;
var createLine = ({ bau: { tags: { span } } }) => ({ Line: (command) => span(span({ class: "prompt" }, "$ "), command, "\n") });
var Hero_default = pipe(assign({
	ButtonPrimary: createButton({
		color: "primary",
		variant: "solid",
		size: "lg"
	}),
	ButtonSecondary: createButton({
		color: "neutral",
		variant: "outline",
		size: "lg"
	}),
	className: ({ css }) => css`
      /* The primary color, lighter on a dark background */
      --accent: var(--color-primary);
      html[data-theme="dark"] & {
        --accent: hsl(230, 80%, 75%);
      }
      position: relative;
      overflow: hidden;
      padding: 6rem 1.5rem 4rem;
      text-align: center;
      /* A soft halo of the primary color behind the title */
      background: radial-gradient(
        ellipse 60% 50% at 50% 0%,
        color-mix(in srgb, var(--accent) 18%, transparent),
        transparent
      );
      & .inner {
        max-width: 52rem;
        margin: 0 auto;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 1.5rem;
      }
      & .eyebrow {
        font-size: 0.875rem;
        font-weight: var(--font-weight-semibold);
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: var(--accent);
        padding: 0.25rem 0.75rem;
        border-radius: 999px;
        background-color: color-mix(in srgb, var(--accent) 12%, transparent);
      }
      & h1 {
        margin: 0;
        font-size: clamp(3rem, 9vw, 5.5rem);
        line-height: 1;
        letter-spacing: -0.04em;
        font-weight: 800;
      }
      & h1 .accent {
        color: var(--accent);
      }
      & .lead {
        margin: 0;
        max-width: 36rem;
        font-size: clamp(1.125rem, 2.5vw, 1.375rem);
        line-height: 1.5;
        color: var(--font-color-secondary);
      }
      & .actions {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 0.75rem;
        & > * {
          min-width: 11rem;
          justify-content: center;
        }
      }
      & .terminal {
        width: 100%;
        max-width: 40rem;
        margin-top: 1.5rem;
        text-align: left;
        border-radius: 0.75rem;
        background-color: hsl(230, 25%, 12%);
        color: hsl(230, 20%, 90%);
        box-shadow: 0 20px 40px -20px rgba(0, 0, 0, 0.45);
        overflow: hidden;
      }
      & .terminal .bar {
        display: flex;
        gap: 0.4rem;
        padding: 0.75rem 1rem;
        background-color: hsl(230, 22%, 17%);
      }
      & .terminal .bar span {
        width: 0.7rem;
        height: 0.7rem;
        border-radius: 50%;
        background-color: hsl(230, 15%, 32%);
      }
      & .terminal pre {
        margin: 0;
        padding: 1rem 1.25rem 1.25rem;
        overflow-x: auto;
        font-family: var(--font-family-monospace);
        font-size: 0.875rem;
        line-height: 1.8;
        background: none;
      }
      & .terminal .prompt {
        color: hsl(150, 55%, 60%);
        user-select: none;
      }
      & .terminal .comment {
        color: hsl(230, 12%, 55%);
      }
    `,
	Line: pipe(createLine, get("Line"))
}), ({ bau: { tags: { section, div, h1, p, span, pre, code } }, config, className, ButtonPrimary, ButtonSecondary, Line }) => ({ Hero: ({ name, tagLine }) => section({ class: className }, div({ class: "inner" }, span({ class: "eyebrow" }, "Static site generator"), h1(name.slice(0, 3), span({ class: "accent" }, name.slice(3))), p({ class: "lead" }, tagLine), div({ class: "actions" }, ButtonPrimary({ href: `${config.base}docs/` }, "Get started"), ButtonSecondary({
	href: "https://github.com/grucloud/bau",
	target: "_blank"
}, "View on GitHub")), div({
	class: "terminal",
	"aria-label": "Getting started commands"
}, div({
	class: "bar",
	"aria-hidden": "true"
}, span(), span(), span()), pre(code(span({ class: "comment" }, "# Grab the template\n"), Line("npx degit github:grucloud/bau/bausaurus/example/bausaurus-template \\\n    my-site-doc"), Line("cd my-site-doc && npm install"), span({ class: "comment" }, "# Write markdown in docs/, then\n"), Line("npm run dev")))))) }));
// src/appLanding/Features.js
var iconPaths = {
	markdown: [
		"M4 5h16v14H4z",
		"M7 15V9l2.5 3L12 9v6",
		"M15 9v6m-2-2 2 2 2-2"
	],
	navigation: [
		"M4 6h7",
		"M8 12h8",
		"M8 18h8",
		"M4 6v12h4",
		"M4 12h4"
	],
	customize: [
		"M4 7h10",
		"M18 7h2",
		"M4 17h4",
		"M12 17h8",
		"M16 5v4",
		"M10 15v4"
	],
	landing: [
		"M3 5h18v14H3z",
		"M3 9h18",
		"M7 13h6",
		"M7 16h4"
	],
	dev: ["M13 3 5 14h6l-1 7 8-11h-6z"],
	bau: [
		"M12 3 20 7.5v9L12 21l-8-4.5v-9z",
		"M4 7.5 12 12l8-4.5",
		"M12 12v9"
	]
};
var createIcon = pipe(({ bau }) => bau.tagsNS("http://www.w3.org/2000/svg"), ({ svg, path }) => ({ Icon: (name) => svg({
	width: 22,
	height: 22,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": 1.8,
	"stroke-linecap": "round",
	"stroke-linejoin": "round",
	"aria-hidden": "true"
}, iconPaths[name].map((d) => path({ d }))) }));
var createFeature = ({ bau: { tags: { div, h3, p } }, Icon }) => ({ Feature: ({ icon, title, Content }) => div({ class: "feature" }, div({ class: "icon" }, Icon(icon)), h3(title), p(Content())) });
var Features_default = pipe(assign({
	className: ({ css }) => css`
      --accent: var(--color-primary);
      html[data-theme="dark"] & {
        --accent: hsl(230, 80%, 75%);
      }
      max-width: 68rem;
      margin: 0 auto;
      padding: 3rem 1.5rem 5rem;
      & > h2 {
        margin: 0 0 2rem;
        text-align: center;
        font-size: clamp(1.5rem, 4vw, 2rem);
        letter-spacing: -0.02em;
      }
      & .grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        @media (max-width: 960px) {
          grid-template-columns: repeat(2, 1fr);
        }
        @media (max-width: 600px) {
          grid-template-columns: 1fr;
        }
        gap: 1rem;
      }
      & .feature {
        padding: 1.5rem;
        border: 1px solid var(--color-emphasis-200);
        border-radius: 0.75rem;
        background-color: var(--background-color);
        transition: border-color var(--transition-fast),
          transform var(--transition-fast);
      }
      & .feature:hover {
        border-color: color-mix(in srgb, var(--accent) 50%, transparent);
        transform: translateY(-2px);
      }
      & .icon {
        display: grid;
        place-items: center;
        width: 2.5rem;
        height: 2.5rem;
        margin-bottom: 1rem;
        border-radius: 0.5rem;
        color: var(--accent);
        background-color: color-mix(in srgb, var(--accent) 12%, transparent);
      }
      & h3 {
        margin: 0 0 0.5rem;
        font-size: 1.0625rem;
      }
      & p {
        margin: 0;
        color: var(--font-color-secondary);
        line-height: 1.6;
      }
      & p a {
        color: var(--accent);
      }
      & p code {
        font-family: var(--font-family-monospace);
        font-size: 0.875em;
        padding: 0.1rem 0.35rem;
        border-radius: 0.25rem;
        white-space: nowrap;
        background-color: var(--color-emphasis-100);
      }
    `,
	Icon: pipe(createIcon, get("Icon"))
}), assign({ Feature: pipe(createFeature, get("Feature")) }), ({ bau: { tags: { section, div, h2 } }, className, Feature }) => ({ Features: ({ title, featuresContent }) => section({ class: className }, h2(title), div({ class: "grid" }, featuresContent.map(Feature))) }));
// src/appLanding/LandingPage.js
var createFeaturesContent = ({ bau: { tags: { span, a, code } } }) => [
	{
		icon: "markdown",
		title: "Markdown in, HTML out",
		Content: () => "Write your pages in Markdown. Each one is generated as a static HTML page at build time."
	},
	{
		icon: "navigation",
		title: "Navigation built in",
		Content: () => "A navigation tree, breadcrumbs, a table of contents and previous / next links around every page."
	},
	{
		icon: "customize",
		title: "Customize everything",
		Content: () => "The header, the footer, the navigation tree and the styles are your own components."
	},
	{
		icon: "landing",
		title: "A landing page",
		Content: () => "A client side rendered app for the home page of your site, like this one."
	},
	{
		icon: "dev",
		title: "Instant feedback",
		Content: () => span(code("npm run dev"), " refreshes the page on every change, ", code("npm run build"), " writes the site.")
	},
	{
		icon: "bau",
		title: "Built with Bau",
		Content: () => span(a({ href: "https://github.com/grucloud/bau" }, "Bau"), ", a lean library to build web interfaces.")
	}
];
var LandingPage_default = pipe(assign({
	Hero: pipe(Hero_default, get("Hero")),
	Features: pipe(Features_default, get("Features")),
	className: ({ css }) => css`
      grid-area: main;
      min-width: 0;
    `,
	featuresContent: createFeaturesContent
}), ({ bau: { tags: { main } }, className, featuresContent, Hero, Features }) => ({ LandingPage: () => main({ class: className }, Hero({
	name: "Bausaurus",
	tagLine: "Turn a folder of Markdown files into a fast, static documentation site."
}), Features({
	title: "Everything a documentation site needs",
	featuresContent
})) }));
var { Layout } = pipe(tap(globalStyle), tap(({ createGlobalStyles }) => {
	createGlobalStyles`
img  {
  max-width: 100%;
}`;
}), assign({
	className: ({ css }) => css`
      display: grid;
      justify-content: space-between;
      grid-template-columns: minmax(15%, 200px) minmax(50%, 70%) minmax(
          20%,
          350px
        );
      grid-template-rows: auto 1fr auto;
      grid-template-areas:
        "header header header"
        "main main main"
        "footer footer footer";
      min-height: 100vh;
    `,
	Header: pipe(Header_default, get("Header")),
	Footer: pipe(Footer_default, get("Footer")),
	LandingPage: pipe(LandingPage_default, get("LandingPage"))
}), ({ bau: { tags: { div } }, className, Header, Footer, LandingPage }) => ({ Layout: () => div({ class: className }, Header(), LandingPage({}), Footer()) }))(context_default());
mountApp(Layout({}));
