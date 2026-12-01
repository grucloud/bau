import { readFileSync } from "node:fs";
import type { Page } from "@playwright/test";
import { test, expect } from "./fixtures";

const CDN = "https://cdn.jsdelivr.net/npm/@grucloud";

// The local sources, served in place of the CDN files
const LOCAL = {
  bau: readFileSync(new URL("../../../bau/bau.js", import.meta.url)),
  "bau-css": readFileSync(new URL("../../../bau-css/bau-css.js", import.meta.url)),
};

const checkPage = async (page: Page) => {
  await page.goto("index.html");
  await expect(page).toHaveTitle("Bau in one HTML file");

  const header = page.locator("body > div > header");
  const main = page.locator("body > div > main");
  const footer = page.locator("body > div > footer");
  await expect(header).toHaveText("Header");
  await expect(main).toHaveText("Main");
  await expect(footer).toHaveText("Footer");

  // The css`` class from bau-css is applied
  await expect(main).toHaveCSS("color", "rgb(255, 0, 0)");
  await expect(main).toHaveCSS("border", "1px solid rgb(0, 0, 255)");

  // main grows to push the footer to the bottom of the window
  const viewport = page.viewportSize()!;
  const footerBox = (await footer.boundingBox())!;
  expect(footerBox.y + footerBox.height).toBeCloseTo(viewport.height, 0);
};

test.describe("Bau in one HTML file", () => {
  test("works with bau from the CDN", async ({ page }) => {
    const loaded: string[] = [];
    page.on("response", (response) => {
      if (response.url().startsWith(CDN)) loaded.push(response.url());
    });
    await checkPage(page);
    // Both modules come from the CDN, in any order
    expect(loaded).toHaveLength(2);
    expect(loaded).toEqual(
      expect.arrayContaining([
        expect.stringMatching(/\/bau@[\d.]+\/\+esm$/),
        expect.stringMatching(/\/bau-css@[\d.]+\/\+esm$/),
      ])
    );
  });

  test("works with the local bau sources", async ({ page }) => {
    const served: string[] = [];
    for (const name of ["bau", "bau-css"] as const) {
      await page.route(`${CDN}/${name}@*/+esm`, (route) => {
        served.push(name);
        return route.fulfill({
          contentType: "application/javascript",
          body: LOCAL[name],
          headers: { "Access-Control-Allow-Origin": "*" },
        });
      });
    }
    await checkPage(page);
    expect(served.sort()).toEqual(["bau", "bau-css"]);
  });
});
