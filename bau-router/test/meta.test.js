import { describe, it, expect, afterAll } from "vitest";

import Bau from "@grucloud/bau";
import BauRouter from "../bau-router";

const bau = Bau();
const { div, h1 } = bau.tags;
// Resolves once bau has applied the states changed
const settled = () => new Promise((resolve) => setTimeout(resolve));
// The content of the <meta name> tag, undefined without one
const metaOf = (name) =>
  [...document.head.querySelectorAll("meta[name]")].find((tag) => tag.name == name)?.content;

// The description of the html, before the router
const fromHtml = document.createElement("meta");
fromHtml.name = "description";
fromHtml.content = "The app";
document.head.append(fromHtml);

// The name of the user, loaded after the page shows
const name = bau.state("");

history.replaceState(null, "", "/");
const container = div();
const context = { bau, window };
const router = BauRouter({
  context,
  container,
  routes: () => [
    { path: "", action: () => ({ title: () => "Home", component: () => h1("home") }) },
    {
      path: "user",
      action: () => ({
        title: () => "User",
        meta: () => ({
          description: `The profile of ${name.val || "a user"}`,
          robots: "noindex",
        }),
        component: () => h1("user"),
      }),
    },
    {
      path: "public",
      action: () => ({
        title: () => "Public",
        meta: () => ({ description: "A public page", robots: undefined }),
        component: () => h1("public"),
      }),
    },
  ],
});

describe("meta", () => {
  afterAll(() => {
    history.replaceState(null, "", "/");
    fromHtml.remove();
  });

  it("a page without meta keeps the tags of the html", () => {
    expect(metaOf("description")).toBe("The app");
    expect(metaOf("robots")).toBeUndefined();
  });

  it("sets the tags the function gives when the page shows, creating those missing", () => {
    router.navigate("/user");
    expect(metaOf("description")).toBe("The profile of a user");
    expect(metaOf("robots")).toBe("noindex");
  });

  it("the tags follow the states the function reads", async () => {
    name.val = "Ada";
    await settled();
    expect(metaOf("description")).toBe("The profile of Ada");
  });

  it("a name undefined: its tag created by the router is removed", () => {
    router.navigate("/public");
    expect(metaOf("description")).toBe("A public page");
    expect(metaOf("robots")).toBeUndefined();
  });

  it("a page without meta: the tags of the html get their content back", async () => {
    router.navigate("/user");
    router.navigate("/");
    expect(metaOf("description")).toBe("The app");
    expect(metaOf("robots")).toBeUndefined();
    // The states of the page left no longer change them
    name.val = "Grace";
    await settled();
    expect(metaOf("description")).toBe("The app");
  });

  it("a name undefined without a tag: none is created", () => {
    router.navigate("/public");
    expect(metaOf("description")).toBe("A public page");
    expect(metaOf("robots")).toBeUndefined();
  });
});
