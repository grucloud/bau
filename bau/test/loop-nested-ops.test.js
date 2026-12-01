import { describe, it, assert } from "vitest";

import Bau from "../bau";

const sleep = (ms = 50) => new Promise((resolve) => setTimeout(resolve, ms));

// Which array ops a bau.loop applies to its own elements.
//
// Every change to a state's array is recorded as an op:
//   [method, result, args, data, parentProp]
// where parentProp is the path from the state's top-level array to what was
// changed. Nested arrays/objects are proxied with the SAME state, so a change
// deep inside an item is recorded on the outer state too:
//
// | code                              | op on `comments`               | loop  |
// |-----------------------------------|--------------------------------|-------|
// | comments.val.push(c)              | ["push", ..., []]              | apply |
// | comments.val[0] = c               | ["setItem", ..., ["0"]]        | apply |
// | comments.val[0].text = "x"        | ["setItem", ..., ["0","text"]] | apply |
// | comments.val[0].replies.push(r)   | ["push", ..., ["0","replies"]] | drop  |
// | comments.val = [...]              | ["assign", value]              | apply |
//
// A push on a nested array must not be applied to the outer loop, otherwise
// the reply would be appended as a new comment row.

describe("loop nested ops", () => {
  const bau = Bau();
  const { ul, li, span } = bau.tags;

  const createComments = () =>
    bau.state([
      { id: 1, text: "one", replies: [] },
      { id: 2, text: "two", replies: [] },
    ]);

  // Each comment renders its replies with its own state and loop
  const Comment = (comment) => {
    const repliesState = bau.state(comment.replies);
    const el = li(
      { class: "comment" },
      span({ class: "text" }, comment.text),
      bau.loop(repliesState, ul({ class: "replies" }), (reply) =>
        li({ class: "reply" }, reply.text)
      )
    );
    el.repliesState = repliesState;
    return el;
  };

  const render = (commentsState) => {
    const el = bau.loop(commentsState, ul(), Comment);
    document.body.appendChild(el);
    return el;
  };

  const comments = (el) => [...el.children];
  const texts = (el) =>
    comments(el).map((comment) => comment.querySelector(".text").textContent);
  const replies = (commentEl) =>
    [...commentEl.querySelectorAll(".reply")].map((reply) => reply.textContent);

  it("top-level push adds a row", async () => {
    const commentsState = createComments();
    const el = render(commentsState);

    commentsState.val.push({ id: 3, text: "three", replies: [] });
    await sleep();

    assert.deepEqual(texts(el), ["one", "two", "three"]);
    el.remove();
  });

  it("setItem by index redraws that row", async () => {
    const commentsState = createComments();
    const el = render(commentsState);

    commentsState.val[0] = { id: 3, text: "three", replies: [] };
    await sleep();

    assert.deepEqual(texts(el), ["three", "two"]);
    el.remove();
  });

  it("setting a property of an item redraws that row", async () => {
    const commentsState = createComments();
    const el = render(commentsState);

    commentsState.val[1].text = "two edited";
    await sleep();

    assert.deepEqual(texts(el), ["one", "two edited"]);
    el.remove();
  });

  it("push on a nested array does not add a row to the outer loop", async () => {
    const commentsState = createComments();
    // Reading the nested array through the outer state wraps it in a proxy of
    // the outer state, so the inner push below is ALSO recorded on
    // commentsState with parentProp ["0", "replies"].
    commentsState.val[0].replies;
    const el = render(commentsState);

    comments(el)[0].repliesState.val.push({ text: "hi" });
    await sleep();

    // Still 2 comments, the reply is rendered by the inner loop only
    assert.deepEqual(texts(el), ["one", "two"]);
    assert.deepEqual(replies(comments(el)[0]), ["hi"]);
    assert.deepEqual(replies(comments(el)[1]), []);
    el.remove();
  });

  it("assigning a new array redraws all rows", async () => {
    const commentsState = createComments();
    const el = render(commentsState);

    commentsState.val = [{ id: 3, text: "three", replies: [] }];
    await sleep();

    assert.deepEqual(texts(el), ["three"]);
    el.remove();
  });

  // Known limitation: a push on a nested array through the OUTER state is
  // dropped by the outer loop, and the inner state is not notified, so the
  // reply is not rendered. Push through the inner state instead (see above).
  // When this starts passing, remove `.fails`.
  it.fails("push on a nested array through the outer state", async () => {
    const commentsState = createComments();
    const el = render(commentsState);

    commentsState.val[0].replies.push({ text: "hi" });
    await sleep();

    assert.deepEqual(texts(el), ["one", "two"]);
    assert.deepEqual(replies(comments(el)[0]), ["hi"]);
    el.remove();
  });
});
