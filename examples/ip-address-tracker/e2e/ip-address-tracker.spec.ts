import { readFileSync } from "node:fs";
import type { Page } from "@playwright/test";
import { test, expect } from "./fixtures";

// Same shape as the geo.ipify.org answer (and the app's own mock)
const IPIFY_RESPONSE = {
  ip: "8.8.8.8",
  location: {
    country: "US",
    region: "California",
    city: "Mountain View",
    lat: 37.40599,
    lng: -122.078514,
    postalCode: "94043",
    timezone: "-07:00",
  },
  isp: "Google LLC",
};

const TILE = readFileSync(new URL("./tile.png", import.meta.url));
const IPIFY_URL = "https://proxy.cors.sh/https://geo.ipify.org/api/v2/**";

// Don't depend on external services: map tiles, fonts and the IP API
const mockExternal = async (page: Page) => {
  await page.route("https://tile.openstreetmap.org/**", (route) =>
    route.fulfill({ contentType: "image/png", body: TILE })
  );
  await page.route(/fonts\.(googleapis|gstatic)\.com/, (route) =>
    route.fulfill({ contentType: "text/css", body: "" })
  );
};

const mockIpify = async (page: Page, response: object, status = 200) => {
  const searched: string[] = [];
  await page.route(IPIFY_URL, (route) => {
    searched.push(new URL(route.request().url()).searchParams.get("domain")!);
    return route.fulfill({
      status,
      json: response,
      headers: { "Access-Control-Allow-Origin": "*" },
    });
  });
  return searched;
};

const search = async (page: Page, text: string) => {
  await page.getByPlaceholder("Search for any IP address or domain").fill(text);
  await page.getByRole("button", { name: "Search" }).click();
};

const result = (page: Page, title: string) =>
  page.locator(".result section", { has: page.getByRole("heading", { name: title }) }).locator("p");

test.describe("IP Address Tracker", () => {
  test.beforeEach(async ({ page }) => {
    await mockExternal(page);
  });

  test("loads without JS errors", async ({ page }) => {
    await page.goto("./");
    await expect(page).toHaveTitle(/IP Address Tracker/);
    await expect(page.locator("h1")).toHaveText("Ip Address Tracker");
    for (const title of ["IP Address", "Location", "Timezone", "ISP"]) {
      await expect(result(page, title)).toHaveText("");
    }
  });

  test("shows the map with a marker", async ({ page }) => {
    await page.goto("./");
    await expect(page.locator("#leaflet-map.leaflet-container")).toBeVisible();
    await expect(page.locator("#leaflet-map .leaflet-tile-loaded").first()).toBeVisible();
    const marker = page.locator("#leaflet-map img.leaflet-marker-icon");
    await expect(marker).toHaveCount(1);
    // naturalWidth is 0 when the marker image failed to load
    await expect
      .poll(() => marker.evaluate((el: HTMLImageElement) => el.naturalWidth))
      .toBeGreaterThan(0);
  });

  test("search shows the IP address details", async ({ page }) => {
    const searched = await mockIpify(page, IPIFY_RESPONSE);
    await page.goto("./");
    await search(page, "8.8.8.8");

    await expect(result(page, "IP Address")).toHaveText("8.8.8.8");
    await expect(result(page, "Location")).toHaveText("Mountain View, California");
    await expect(result(page, "Timezone")).toHaveText("UTC -07:00");
    await expect(result(page, "ISP")).toHaveText("Google LLC");
    expect(searched).toEqual(["8.8.8.8"]);
  });

  test("search moves the map to the location", async ({ page }) => {
    await mockIpify(page, IPIFY_RESPONSE);
    await page.goto("./");
    await search(page, "8.8.8.8");
    await expect(result(page, "IP Address")).toHaveText("8.8.8.8");

    // The tiles requested are the ones around Mountain View at zoom 13
    await expect(
      page.locator('#leaflet-map img.leaflet-tile[src*="/13/1318/3176"]')
    ).toHaveCount(1);
  });

  test("an empty search is not submitted", async ({ page }) => {
    const searched = await mockIpify(page, IPIFY_RESPONSE);
    await page.goto("./");
    await page.getByRole("button", { name: "Search" }).click();
    await expect(result(page, "IP Address")).toHaveText("");
    expect(searched).toEqual([]);
  });
});

test.describe("IP Address Tracker - API error", () => {
  // The failed request is expected here
  test.use({ allowedErrors: /geo\.ipify\.org|Failed to load resource/ });

  test("shows an error when the address cannot be located", async ({ page }) => {
    await mockExternal(page);
    await mockIpify(page, { messages: "Input correct domain." }, 422);
    await page.goto("./");
    await search(page, "not a domain");

    await expect(page.getByRole("alert")).toHaveText(
      'Cannot locate "not a domain" (status 422)'
    );
    await expect(result(page, "IP Address")).toHaveText("");
  });
});
