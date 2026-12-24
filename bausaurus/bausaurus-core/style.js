import globalStyle from "@grucloud/bau-ui/globalStyle/globalStyle.js";
import { pipe, tap } from "riocuru";

const createDocStyles = ({ createGlobalStyles }) => {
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

// The global styles reset the margin and the padding of every element: give them
// back to the content of the pages.
// The selectors have the weight of an element: more than the reset, and no more
// than the other styles, such as the ones of the website.
const createContentStyles = ({ createGlobalStyles }) => {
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

export const createStyles = pipe(
  tap(globalStyle),
  tap(createDocStyles),
  createContentStyles
);
