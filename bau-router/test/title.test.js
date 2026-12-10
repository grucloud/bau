import { describe, it, expect, afterAll } from "vitest";

import Bau from "@grucloud/bau";
import BauRouter from "../bau-router";

const bau = Bau();
const { div, h1 } = bau.tags;
// Resolves once bau has applied the states changed
const settled = () => new Promise((resolve) => setTimeout(resolve));

// The name of the user, loaded after the page shows
const name = bau.state("");
const count = bau.state(0);

history.replaceState(null, "", "/");
const container = div();
const context = { bau, window };
const router = BauRouter({
  context,
  container,
  routes: () => {
    return [
      { path: "", action: () => ({ title: () => "Home", component: () => h1("home") }) },
      {
        path: "user",
        action: () => ({
          title: () => `${name.val || "User"} · App`,
          component: () => h1("user"),
        }),
      },
      {
        path: "counter",
        action: () => ({
          title: () => `${count.val} clicks`,
          component: () => h1("counter"),
        }),
      },
      { path: "untitled", action: () => ({ component: () => h1("untitled") }) },
    ];
  },
});

describe("title", () => {
  afterAll(() => history.replaceState(null, "", "/"));

  it("the title of the document is the one the function gives", () => {
    expect(document.title).toBe("Home");
  });

  it("the title is set when the page shows", () => {
    router.navigate("/user");
    expect(document.title).toBe("User · App");
  });

  it("the title follows the states the function reads", async () => {
    name.val = "Ada";
    await settled();
    expect(document.title).toBe("Ada · App");
  });

  it("another page: the title follows its states only", async () => {
    router.navigate("/counter");
    expect(document.title).toBe("0 clicks");
    name.val = "Grace";
    await settled();
    expect(document.title).toBe("0 clicks");
    count.val = 2;
    await settled();
    expect(document.title).toBe("2 clicks");
  });

  it("a title reading no state: the states of the page before no longer change it", async () => {
    router.navigate("/");
    expect(document.title).toBe("Home");
    count.val = 3;
    name.val = "Linus";
    await settled();
    expect(document.title).toBe("Home");
  });

  it("a page without a title keeps the title of the document", async () => {
    router.navigate("/user");
    await settled();
    expect(document.title).toBe("Linus · App");
    router.navigate("/untitled");
    name.val = "Ken";
    await settled();
    expect(document.title).toBe("Linus · App");
  });
});
