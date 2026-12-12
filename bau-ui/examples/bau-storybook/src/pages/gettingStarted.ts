import { Context } from "@grucloud/bau-ui/context";
import highligher from "../components/highligher";

export default function (context: Context) {
  const { bau, css } = context;
  const { article, h1, h2, p, code, a, ul, li } = bau.tags;

  const { HighlighContainer: Code } = highligher(context);

  const Shell = (text: string) => Code({ text, language: "sh" });
  const Js = (text: string) => Code({ text });

  const constantsUrl =
    "https://github.com/grucloud/bau/blob/main/bau-ui/constants.d.ts";

  function GettingStarted() {
    return article(
      {
        class: css`
          background-color: var(--background-color);
          max-width: 48rem;
          /* A grid item: as narrow as the screen, the long lines of code
             scrolling in their block */
          min-width: 0;
          & pre {
            max-width: 100%;
            box-sizing: border-box;
            overflow-x: auto;
          }
          & h2 {
            margin-top: 2rem;
          }
        `,
      },
      h1("Getting Started"),
      p(
        "Bau UI is a library of over 50 components for the web, built with ",
        a({ href: "https://github.com/grucloud/bau" }, "Bau"),
        ". It works with JavaScript and TypeScript, and needs no framework."
      ),

      h2("Start a new project"),
      p("Copy the template, in JavaScript:"),
      Shell(
        "npx degit grucloud/bau/bau-ui/examples/bau-ui-template-js my-bau-project"
      ),
      p("or in TypeScript:"),
      Shell(
        "npx degit grucloud/bau/bau-ui/examples/bau-ui-template-ts my-bau-project"
      ),
      p(
        "Install the dependencies with the package manager of your choice, then start the Vite development server:"
      ),
      Shell(`cd my-bau-project
npm install
npm run dev`),
      p(
        "The application starts in ",
        code("main.js"),
        " (",
        code("src/main.ts"),
        " in TypeScript), which renders ",
        code("MyComponent"),
        ", the component of ",
        code("myComponent.js"),
        ": a title and a button."
      ),

      h2("Add Bau UI to a project"),
      Shell("npm install @grucloud/bau-ui"),
      p(
        "Create one context for the application: it holds Bau, the CSS functions and the global style, with the light and dark themes."
      ),
      Js(`import { createContext } from "@grucloud/bau-ui/context";

const context = createContext();`),

      h2("Use a component"),
      p(
        "Each component has a factory: a function taking the context, called once, returning an object with the component. Import the factory of the ",
        a({ href: "components/button" }, "button"),
        ", and take the component from the object it returns:"
      ),
      Js(`import button from "@grucloud/bau-ui/button";

const { Button } = button(context);`),
      p(
        "The component is a function: it takes the props, then the children, and returns a DOM element."
      ),
      Js(`document.getElementById("app").replaceChildren(
  Button(
    {
      color: "primary",
      variant: "outline",
      size: "lg",
      onclick: () => alert("clicked"),
    },
    "Click me"
  )
);`),

      h2("Variant, color and size"),
      p(
        "Most components take a ",
        a({ href: constantsUrl }, code("variant")),
        " (plain, outline, solid), a ",
        a({ href: constantsUrl }, code("color")),
        " (neutral, primary, success, danger, warning) and a ",
        a({ href: constantsUrl }, code("size")),
        " (sm, md, lg) as props. Given to the factory, they apply to every element it creates; rename the component to tell the variants apart:"
      ),
      Js(`const { Button: ButtonPrimary } = button(context, {
  variant: "solid",
  color: "primary",
});

ButtonPrimary({ type: "submit" }, "Save");`),
      p(
        "The ",
        a({ href: "components" }, "component gallery"),
        " shows every component in its variants and colors."
      ),

      h2("Components with controls"),
      p(
        "Some components are driven from the code: their factory returns their controls with them. The ",
        a({ href: "components/modal" }, "modal"),
        " returns ",
        code("open"),
        " and ",
        code("close"),
        ":"
      ),
      Js(`import modal from "@grucloud/bau-ui/modal";

const { Modal, open, close } = modal(context);

document.body.append(
  Modal({ "aria-label": "Hello" }, "Hello", Button({ onclick: close }, "Close")),
  Button({ onclick: open }, "Open the dialog")
);`),

      h2("Next steps"),
      ul(
        li(
          a({ href: "components" }, "The component gallery"),
          ": every component, with its examples and their code."
        ),
        li(
          a({ href: "https://github.com/grucloud/bau" }, "Bau"),
          ": states, reactive functions and the other features the components are built with."
        ),
        li(
          a(
            { href: "https://github.com/grucloud/bau/tree/main/bau-ui" },
            "The source code"
          ),
          " of Bau UI."
        )
      )
    );
  }

  return { GettingStarted };
}
