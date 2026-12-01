// Wait until bau has updated the DOM.
//
// bau applies state changes in a requestAnimationFrame callback. Waiting a
// fixed time, like setTimeout(50), is flaky: when the machine is busy (e.g.
// many test workers), the next frame can come later than that.
// This callback is registered after bau's one, so it runs after it in the
// same frame; the setTimeout lets the frame finish.
export const nextFrame = () =>
  new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve, 0)));
