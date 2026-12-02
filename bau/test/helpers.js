import { onTestFinished } from "vitest";

// Wait until bau has updated the DOM.
//
// bau applies state changes in a requestAnimationFrame callback. Waiting a
// fixed time, like setTimeout(50), is flaky: when the machine is busy (e.g.
// many test workers), the next frame can come later than that.
// This callback is registered after bau's one, so it runs after it in the
// same frame; the setTimeout lets the frame finish.
export const nextFrame = () =>
  new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve, 0)));

// Put an element in the document for the current test, removed when the test
// ends, even when it fails. bau drops the bindings of the elements not in the
// document: an element must be mounted to receive updates.
export const mount = (element) => {
  document.body.append(element);
  onTestFinished(() => element.remove());
  return element;
};

// The text of each child of an element
export const texts = (element) =>
  [...element.children].map((child) => child.textContent);
