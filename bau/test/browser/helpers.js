import { onTestFinished } from "vitest";

// Wait until bau has updated the DOM.
//
// bau applies state changes in a microtask, once the code that changed them
// returns; a state changed by a render, and bauMounted, wait for the next
// frame. Waiting for the next frame covers them all. Waiting a fixed time,
// like setTimeout(50), is flaky: when the machine is busy (e.g. many test
// workers), the next frame can come later than that. The setTimeout lets the
// frame finish.
export const nextFrame = () =>
  new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve, 0)));

// Wait until bau has cleaned up the bindings of the elements out of the
// document: the first clean up a frame after an update, then, for the
// bindings it kept, a second one on a timer, 100 ms later
export const cleanedUp = async () => {
  await nextFrame();
  await nextFrame();
  await new Promise((resolve) => setTimeout(resolve, 150));
};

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
