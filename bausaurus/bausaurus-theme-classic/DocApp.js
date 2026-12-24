import { createRouter, loadContent } from "@grucloud/bausaurus-core/router.js";
import { createStyles } from "@grucloud/bausaurus-core/style.js";
import { isProd } from "@grucloud/bausaurus-core/utils.js";
import { all, assign, get, pipe, switchCase, tap, when } from "riocuru";

// The components are created in this order, which is the one of their css
const createComponents = ({
  header,
  navBar,
  breadcrumbsDoc,
  mainContent,
  createPaginationNav,
  toc,
  footer,
}) =>
  assign({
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
    `,
  });

const createStates =
  ({ bau }) =>
  ({ contentHtml, breadcrumbs, paginationNav = {} }) => ({
    contentHtmlState: bau.state(contentHtml),
    breadcrumbsState: bau.state(breadcrumbs),
    paginationNavState: bau.state(paginationNav),
  });

const setFrontmatter = ({ document }) =>
  pipe(
    tap(
      when(get("title"), ({ title }) => {
        document.title = title;
      })
    ),
    tap(
      when(get("description"), ({ description }) => {
        document.description = description;
      })
    )
  );

const loadPage = ({ context, pageNotFound, states }) =>
  pipe(
    ({ nextPage }) => ({ nextPage, context, pageNotFound }),
    loadContent,
    tap(pipe(get("frontmatter", {}), setFrontmatter(context.window))),
    tap(({ contentHtml, breadcrumbs, paginationNav }) => {
      states.contentHtmlState.val = contentHtml;
      states.breadcrumbsState.val = breadcrumbs;
      states.paginationNavState.val = paginationNav;
    })
  );

const createOnLocationChange = ({ context, pathnameState, ...param }) =>
  pipe(
    tap(() => {
      pathnameState.val = context.window.location.pathname;
    }),
    loadPage({ context, ...param })
  );

const docApp =
  ({ context, components, pathnameState, pageNotFound }) =>
  ({ navBarTree = {}, ...content }) =>
    pipe(
      content,
      createStates(context),
      (states) => ({ ...components, ...states, states }),
      assign({
        mainElState: ({ bau, MainContent, contentHtmlState }) =>
          bau.derive(() => MainContent({ contentHtml: contentHtmlState.val })),
      }),
      assign({
        tocElState: ({ bau, Toc, mainElState }) =>
          bau.derive(() => Toc({ contentEl: mainElState.val })),
        navBarEl: ({ NavBar }) => NavBar({ tree: navBarTree, pathnameState }),
        breadcrumbsElState: ({ bau, BreadcrumbsDoc, breadcrumbsState }) =>
          bau.derive(() =>
            BreadcrumbsDoc({ breadcrumbs: breadcrumbsState.val })
          ),
        paginationNavElState: ({ bau, PaginationNav, paginationNavState }) =>
          bau.derive(() => PaginationNav({ data: paginationNavState.val })),
      }),
      tap(({ states }) => {
        createRouter(context, {
          onLocationChange: createOnLocationChange({
            context,
            pageNotFound,
            pathnameState,
            states,
          }),
        });
      }),
      ({
        bau: {
          tags: { div },
        },
        className,
        Header,
        Footer,
        navBarEl,
        breadcrumbsElState,
        tocElState,
        mainElState,
        paginationNavElState,
      }) =>
        div(
          { class: className },
          Header(),
          navBarEl,
          () => breadcrumbsElState.val,
          () => tocElState.val,
          () => mainElState.val,
          () => paginationNavElState.val,
          Footer()
        )
    );

export default (...[context, { pageNotFound, ...views }]) =>
  pipe(context, tap(createStyles), createComponents(views), (components) => ({
    DocApp: docApp({
      context,
      components,
      pathnameState: context.bau.state(context.window.location.pathname),
      pageNotFound,
    }),
  }));

// The content is already in the page
const readDocAppProp = pipe(
  () => document,
  all({
    contentHtml: (document) =>
      document.getElementById("main-content").innerHTML,
    breadcrumbs: (document) =>
      JSON.parse(
        document.querySelector("ul[data-breadcrumbs]").dataset.breadcrumbs
      ),
    paginationNav: (document) =>
      JSON.parse(
        document.querySelector("nav[data-paginationnav]").dataset.paginationnav
      ),
  })
);

export const createDocAppProp = switchCase(
  isProd,
  readDocAppProp,
  pipe(({ context }) => ({ nextPage: location.pathname, context }), loadContent)
);
