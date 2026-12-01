import type { Locator } from "@playwright/test";
import { test, expect } from "./fixtures";

const MATHML_NS = "http://www.w3.org/1998/Math/MathML";

// Tag names of an element and its descendants, with their namespace
const tree = (locator: Locator) =>
  locator.evaluate((root) =>
    [root, ...root.querySelectorAll("*")].map((el) => ({
      tag: el.localName,
      ns: el.namespaceURI,
    }))
  );

test.describe("MathML with Bau.js", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("./");
  });

  test("loads without JS errors", async ({ page }) => {
    await expect(page).toHaveTitle("MathML with Bau.js");
    await expect(page.locator("h1")).toHaveText(["Euler", "Bau view function"]);
    await expect(page.locator("math")).toHaveCount(2);
  });

  test("creates the elements in the MathML namespace", async ({ page }) => {
    for (const math of await page.locator("math").all()) {
      const elements = await tree(math);
      expect(elements.length).toBeGreaterThan(1);
      for (const { tag, ns } of elements) {
        expect(ns, `<${tag}>`).toBe(MATHML_NS);
      }
    }
  });

  test("renders Euler's identity", async ({ page }) => {
    const euler = page.locator("math").first();
    await expect(euler).toHaveText("eiπ+1=0");
    // e raised to the power iπ
    const msup = euler.locator("msup");
    await expect(msup.locator(":scope > mi")).toHaveText("e");
    await expect(msup.locator("mrow")).toHaveText("iπ");
    expect((await tree(euler)).map(({ tag }) => tag)).toEqual([
      "math",
      "msup",
      "mi",
      "mrow",
      "mi",
      "mi",
      "mo",
      "mn",
      "mo",
      "mn",
    ]);
  });

  test("renders the view function", async ({ page }) => {
    const view = page.locator("math").nth(1);
    await expect(view).toHaveText("view=f(state)");
    // The parentheses keep their normal size
    for (const paren of await view.locator("mo", { hasText: /^[()]$/ }).all()) {
      await expect(paren).toHaveAttribute("stretchy", "false");
    }
  });

  test("the browser lays out the formulas", async ({ page }) => {
    // MathML elements get a real size only when the browser renders them
    for (const math of await page.locator("math").all()) {
      const box = (await math.boundingBox())!;
      expect(box.width).toBeGreaterThan(20);
      expect(box.height).toBeGreaterThan(5);
    }
    // The exponent is raised above the base
    const euler = page.locator("math").first();
    const base = (await euler.locator("msup > mi").boundingBox())!;
    const exponent = (await euler.locator("msup mrow").boundingBox())!;
    expect(exponent.y).toBeLessThan(base.y);
  });
});
