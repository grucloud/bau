import jsdom from "jsdom";
import { pipe, tap } from "riocuru";

const { JSDOM, VirtualConsole } = jsdom;

const createJSDOM = pipe(
  () => new VirtualConsole(),
  // See https://github.com/jsdom/jsdom/issues/2230
  tap((virtualConsole) => {
    virtualConsole.on("error", (error) => {
      console.log(error);
    });
  }),
  (virtualConsole) => new JSDOM(``, { virtualConsole, pretendToBeVisual: true })
);

export default createJSDOM;
