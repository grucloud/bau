import assert from "node:assert";
import hljs from "highlight.js/lib/core";
import js from "highlight.js/lib/languages/javascript";
import sh from "highlight.js/lib/languages/shell";
import html from "highlight.js/lib/languages/xml";
import {
  all,
  callProp,
  forEach,
  get,
  has,
  identity,
  pipe,
  tap,
  unless,
} from "riocuru";

const languages = { js, sh, html };

pipe(
  languages,
  forEach((definition, name) => {
    hljs.registerLanguage(name, definition);
  })
);

const htmlDecode = (window) => (input) =>
  new window.DOMParser().parseFromString(input, "text/html").documentElement
    .textContent;

const isLanguage = (name) => pipe(languages, has(name));

const findLanguage = pipe(
  callProp("getAttribute", "class"),
  (className) => className?.replace("language-", ""),
  unless(isLanguage, "sh")
);

const highlightCode = (window) =>
  pipe(
    all({
      codeEl: identity,
      code: pipe(get("innerHTML"), htmlDecode(window)),
      language: findLanguage,
    }),
    tap(({ codeEl, code, language }) => {
      // Use by the copy to clipboard button
      codeEl.setAttribute("data-code", code);
      codeEl.innerHTML = hljs.highlight(code, { language }).value;
      codeEl.classList.add("hljs");
      // Needed for the button
      codeEl.style = "position: relative;";
    })
  );

export const highlighter =
  ({ dom: { window } }) =>
  (contentHtml) =>
    pipe(
      "main",
      tap(() => {
        assert(window);
      }),
      (tagName) => window.document.createElement(tagName),
      tap((el) => {
        el.innerHTML = contentHtml;
      }),
      tap(
        pipe(
          callProp("querySelectorAll", "pre > code"),
          forEach(highlightCode(window))
        )
      ),
      get("innerHTML")
    );
