import { describe, it, expect, afterEach, vi } from "vitest";
import { userEvent } from "vitest/browser";

import stepper, { NextUrl } from "../stepper";
import button from "../button";
import {
  context,
  mount,
  nextFrame,
  expectAccessible,
  itMeetsWcag,
} from "./helpers";

describe("stepper", () => {
  const { div } = context.bau.tags;
  const { Stepper } = stepper(context);
  const { Button } = button(context);
  afterEach(() => history.replaceState({}, "", location.pathname));

  const stepperDefs = ["Account", "Profile", "Done"].map((name) => ({
    name,
    Header: () => name,
    Content: ({ nextStep }) =>
      div(
        `Step ${name}`,
        nextStep &&
          Button(
            {
              onclick: () =>
                history.pushState({}, "", `?steps=${nextStep.name}`),
            },
            "Next"
          )
      ),
  }));

  it("the steps, the current one marked, its content shown", async () => {
    const el = mount(Stepper({ stepperDefs, stepperName: "steps" }));
    const current = el.querySelectorAll("[aria-current=step]");
    expect(current).toHaveLength(1);
    expect(current[0].textContent).toBe("1Account");
    await expectAccessible(el);
  });

  it("the Next button of a step moves to the next one", async () => {
    const el = mount(Stepper({ stepperDefs, stepperName: "steps" }));
    await userEvent.tab();
    expect(document.activeElement.textContent).toBe("Next");
    await userEvent.keyboard("{Enter}");
    await nextFrame();
    expect(el.querySelector("[aria-current=step]").textContent).toBe(
      "2Profile"
    );
    const visible = [...el.querySelectorAll("section > .content")].filter(
      (c) => getComputedStyle(c).display != "none"
    );
    expect(visible.map((c) => c.textContent)).toEqual(["Step ProfileNext"]);
    await expectAccessible(el);
  });

  it("the back button goes to the previous step", async () => {
    const el = mount(Stepper({ stepperDefs, stepperName: "steps" }));
    await nextFrame();
    history.pushState({}, "", "?steps=Profile");
    await nextFrame();
    expect(el.querySelector("[aria-current=step]").textContent).toBe(
      "2Profile"
    );
    history.back();
    await vi.waitFor(() =>
      expect(el.querySelector("[aria-current=step]").textContent).toBe(
        "1Account"
      )
    );
    expect(el.querySelectorAll("section > .content")).toHaveLength(1);
    const [account, profile] = el.querySelectorAll("li");
    expect(account.className).not.toContain("completed");
    expect(profile.className).toContain("not-completed");
  });

  it("a disabled step; an unknown step is the first one", async () => {
    history.replaceState({}, "", "?steps=Unknown");
    const el = mount(
      Stepper({
        stepperDefs: [
          { ...stepperDefs[0], disabled: true },
          ...stepperDefs.slice(1),
        ],
        stepperName: "steps",
      })
    );
    expect(el.querySelector("li").className).toContain("disabled");
    expect(el.querySelector("[aria-current=step]").textContent).toBe(
      "1Account"
    );
  });

  it("NextUrl: the url of a step, with a state, keeping the query", () => {
    history.replaceState({}, "", "?other=1&steps=Account");
    const nextUrl = NextUrl(context, "steps");
    expect(nextUrl("Profile")).toBe("?other=1&steps=Profile");
    expect(nextUrl("Done", { user: "me" })).toBe("?other=1&steps=Done&user=me");
  });

  it("unmounted, the url is not followed", async () => {
    const el = mount(Stepper({ stepperDefs, stepperName: "steps" }));
    await nextFrame();
    el.remove();
    await nextFrame();
    history.pushState({}, "", "?steps=Done");
    expect(el.querySelector("[aria-current=step]").textContent).toBe(
      "1Account"
    );
  });

  itMeetsWcag((design) =>
    Stepper({
      ...design,
      stepperName: "steps",
      stepperDefs: ["One", "Two"].map((name) => ({
        name,
        Header: () => name,
        Content: () => div(name),
      })),
    })
  );
});
