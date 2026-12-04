export default function BauCss(input?: {
  // The window whose document gets the styles; default: the global window
  window?: { document: Document };
  // Where the styles are inserted; default: the head of the document
  target?: HTMLElement | ShadowRoot | null;
}): {
  css: (
    tag: TemplateStringsArray,
    ...tagArgs: TagArgs
  ) => string;
  keyframes: (
    tag: TemplateStringsArray,
    ...tagArgs: TagArgs
  ) => string;
  createGlobalStyles: (
    tag: TemplateStringsArray,
    ...tagArgs: TagArgs
  ) => string;
};

type TagArgs = (string | number | null | undefined)[];
