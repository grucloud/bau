// The components on the page following the query of the url, like the tabs
// and the stepper, told when it changes with pushState: by a click on one of
// them, or on a link of the app with the router. pushState is watched once,
// whatever the number of components.
const listeners = new Set();
let watching = false;

const watch = (window) => {
  if (watching) return;
  watching = true;
  window.history.pushState = new Proxy(window.history.pushState, {
    apply: (target, thisArg, argArray) => {
      target.apply(thisArg, argArray);
      const url = argArray[2] ?? "";
      if (["?", "#"].includes(url[0])) {
        listeners.forEach((listener) => listener());
      }
    },
  });
};

// Calls the listener on a change of the query or of the hash, until the
// function returned is called
export const onUrlChange = (window, listener) => {
  watch(window);
  listeners.add(listener);
  window.addEventListener("popstate", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("popstate", listener);
  };
};
