import type { Page } from "@playwright/test";
import { test, expect } from "./fixtures";

// Fake restcountries.com data, so the tests don't depend on the live API
const COUNTRIES = [
  {
    name: "Germany",
    nativeName: "Deutschland",
    alpha3Code: "DEU",
    population: 83240525,
    region: "Europe",
    subregion: "Western Europe",
    capital: "Berlin",
    topLevelDomain: [".de"],
    currencies: [{ name: "Euro" }],
    languages: [{ name: "German" }],
    borders: ["BEL", "FRA"],
  },
  {
    name: "France",
    nativeName: "France",
    alpha3Code: "FRA",
    population: 67391582,
    region: "Europe",
    subregion: "Western Europe",
    capital: "Paris",
    topLevelDomain: [".fr"],
    currencies: [{ name: "Euro" }],
    languages: [{ name: "French" }],
    borders: ["BEL", "DEU"],
  },
  {
    name: "Belgium",
    nativeName: "België",
    alpha3Code: "BEL",
    population: 11555997,
    region: "Europe",
    subregion: "Western Europe",
    capital: "Brussels",
    topLevelDomain: [".be"],
    currencies: [{ name: "Euro" }],
    languages: [{ name: "Dutch" }, { name: "French" }, { name: "German" }],
    borders: ["FRA", "DEU"],
  },
  {
    name: "Brazil",
    nativeName: "Brasil",
    alpha3Code: "BRA",
    population: 212559409,
    region: "Americas",
    subregion: "South America",
    capital: "Brasília",
    topLevelDomain: [".br"],
    currencies: [{ name: "Brazilian real" }],
    languages: [{ name: "Portuguese" }],
    borders: [],
  },
  {
    name: "United States of America",
    nativeName: "United States",
    alpha3Code: "USA",
    population: 329484123,
    region: "Americas",
    subregion: "Northern America",
    capital: "Washington, D.C.",
    topLevelDomain: [".us"],
    currencies: [{ name: "United States dollar" }],
    languages: [{ name: "English" }],
    borders: [],
  },
].map((country) => ({
  ...country,
  flag: `https://flagcdn.com/${country.alpha3Code.toLowerCase()}.svg`,
}));

const FLAG = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="200"><rect width="300" height="200" fill="#888"/></svg>`;

const json = (body: unknown, status = 200) => ({
  status,
  json: body,
  headers: { "Access-Control-Allow-Origin": "*" },
});

const mockApi = async (page: Page) => {
  const requests: string[] = [];
  await page.route("https://restcountries.com/**", (route) => {
    const url = new URL(route.request().url());
    requests.push(url.pathname);
    if (url.pathname == "/v2/all") {
      return route.fulfill(
        json(
          COUNTRIES.map(({ name, capital, flag, population, region }) => ({
            name,
            capital,
            flag,
            population,
            region,
          }))
        )
      );
    }
    const byName = url.pathname.match(/^\/v2\/name\/(.+)$/);
    if (byName) {
      const name = decodeURIComponent(byName[1]);
      const found = COUNTRIES.filter((country) => country.name == name);
      return route.fulfill(
        found.length ? json(found) : json({ status: 404, message: "Not Found" }, 404)
      );
    }
    if (url.pathname == "/v3.1/alpha") {
      const codes = url.searchParams.get("codes")!.split(",");
      return route.fulfill(
        json(
          COUNTRIES.filter(({ alpha3Code }) => codes.includes(alpha3Code)).map(
            ({ name }) => ({ name: { common: name } })
          )
        )
      );
    }
    return route.fulfill(json({ message: "unexpected" }, 500));
  });
  await page.route("https://flagcdn.com/**", (route) =>
    route.fulfill({ contentType: "image/svg+xml", body: FLAG })
  );
  return requests;
};

const cards = (page: Page) => page.locator("figcaption h1");
const card = (page: Page, name: string) =>
  page.getByRole("link").filter({ has: page.getByRole("heading", { name, exact: true }) });
const search = (page: Page) => page.getByPlaceholder("Search for a country");
const regionSelect = (page: Page) =>
  page.getByRole("combobox", { name: "Filter by region" });
const selectRegion = async (page: Page, region: string) => {
  await regionSelect(page).click();
  await page.locator("li").filter({ hasText: new RegExp(`^${region}$`) }).click();
};
// The paragraph whose own label is `label`, e.g. "Native Name: Deutschland"
// (an outer paragraph wraps all the details)
const detail = (page: Page, label: string) =>
  page.locator("p:has(> strong)").filter({
    has: page.locator(":scope > strong", { hasText: new RegExp(`^${label}:`) }),
  });

test.describe("Rest Countries - list", () => {
  test.beforeEach(async ({ page }) => {
    await mockApi(page);
    await page.goto("./");
  });

  test("loads without JS errors", async ({ page }) => {
    await expect(page).toHaveTitle("Countries - Rest Countries");
    await expect(page.getByRole("heading", { name: "Where in the world?" })).toBeVisible();
    await expect(cards(page)).toHaveText(COUNTRIES.map(({ name }) => name));
  });

  test("shows each country's details", async ({ page }) => {
    const germany = card(page, "Germany");
    await expect(germany).toContainText("Population: 83,240,525");
    await expect(germany).toContainText("Region: Europe");
    await expect(germany).toContainText("Capital: Berlin");
    const flag = germany.getByRole("img", { name: "Germany" });
    expect(await flag.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
  });

  test("searches countries by name", async ({ page }) => {
    await search(page).fill("an");
    await expect(cards(page)).toHaveText(["Germany", "France"]);
    // Case insensitive
    await search(page).fill("BRA");
    await expect(cards(page)).toHaveText(["Brazil"]);
    await search(page).fill("");
    await expect(cards(page)).toHaveCount(COUNTRIES.length);
  });

  test("special characters in the search don't break it", async ({ page }) => {
    for (const text of ["(", "[", "*", "\\"]) {
      await search(page).fill(text);
      await expect(cards(page)).toHaveCount(0);
    }
  });

  test("filters by region", async ({ page }) => {
    await selectRegion(page, "Americas");
    await expect(cards(page)).toHaveText(["Brazil", "United States of America"]);
    await expect(regionSelect(page)).toHaveText("Americas");

    await selectRegion(page, "Europe");
    await expect(cards(page)).toHaveText(["Germany", "France", "Belgium"]);

    await selectRegion(page, "All");
    await expect(cards(page)).toHaveCount(COUNTRIES.length);
  });

  test("filters by region with the keyboard", async ({ page }) => {
    await regionSelect(page).click();
    // All, Africa, Americas
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("Enter");
    await expect(cards(page)).toHaveText(["Brazil", "United States of America"]);
  });

  test("combines search and region", async ({ page }) => {
    await selectRegion(page, "Europe");
    await search(page).fill("an");
    await expect(cards(page)).toHaveText(["Germany", "France"]);
  });

  test("switches to the dark theme", async ({ page }) => {
    const html = page.locator("html");
    const switcher = page.getByTitle("Switch Theme");
    const before = await html.getAttribute("data-theme");
    await switcher.click();
    await expect(html).not.toHaveAttribute("data-theme", before ?? "");
    await switcher.click();
    await expect(html).toHaveAttribute("data-theme", before ?? "light");
  });
});

test.describe("Rest Countries - country page", () => {
  let requests: string[];
  test.beforeEach(async ({ page }) => {
    requests = await mockApi(page);
  });

  test("opens a country from the list", async ({ page }) => {
    await page.goto("./");
    await card(page, "Germany").click();

    await expect(page).toHaveURL(/\/rest-countries\/Germany$/);
    await expect(page).toHaveTitle("Germany - Rest Countries");
    await expect(page.getByRole("heading", { level: 1, name: "Germany" })).toBeVisible();
    await expect(detail(page, "Native Name")).toHaveText("Native Name: Deutschland");
    await expect(detail(page, "Population")).toHaveText("Population: 83,240,525");
    await expect(detail(page, "Sub Region")).toHaveText("Sub Region: Western Europe");
    await expect(detail(page, "Capital")).toHaveText("Capital: Berlin");
    await expect(detail(page, "Top Level Domain")).toHaveText("Top Level Domain: .de");
    await expect(detail(page, "Currencies")).toHaveText("Currencies: Euro");
    await expect(detail(page, "Languages")).toHaveText("Languages: German");
  });

  test("lists the border countries and opens them", async ({ page }) => {
    await page.goto("./Germany");
    const borders = page.locator("li a");
    await expect(borders).toHaveText(["France", "Belgium"]);

    await borders.filter({ hasText: "Belgium" }).click();
    await expect(page).toHaveURL(/\/Belgium$/);
    await expect(detail(page, "Native Name")).toHaveText("Native Name: België");
    await expect(detail(page, "Languages")).toHaveText("Languages: Dutch, French, German");
  });

  test("back returns to the list", async ({ page }) => {
    await page.goto("./");
    await card(page, "France").click();
    await expect(page).toHaveTitle("France - Rest Countries");

    await page.getByText("BACK").click();
    await expect(page).toHaveTitle("Countries - Rest Countries");
    await expect(cards(page)).toHaveCount(COUNTRIES.length);
  });

  test("country names with spaces", async ({ page }) => {
    await page.goto("./United%20States%20of%20America");
    await expect(page).toHaveTitle("United States of America - Rest Countries");
    await expect(detail(page, "Capital")).toHaveText("Capital: Washington, D.C.");
    expect(requests).toContain("/v2/name/United%20States%20of%20America");
  });

  test("the base url without trailing slash shows the list", async ({ page }) => {
    // The vite dev server answers 404 for it, check the router client-side
    await page.goto("./Germany");
    await page.evaluate(() => {
      history.pushState({}, "", "/bau/frontendmentor/rest-countries");
      dispatchEvent(new PopStateEvent("popstate"));
    });
    await expect(page).toHaveTitle("Countries - Rest Countries");
    await expect(cards(page)).toHaveCount(COUNTRIES.length);
  });
});

test.describe("Rest Countries - API errors", () => {
  test.use({ allowedErrors: /restcountries\.com|Failed to load resource/ });

  test("shows an error when the countries cannot be loaded", async ({ page }) => {
    await page.route("https://restcountries.com/**", (route) =>
      route.fulfill(json({ message: "down" }, 503))
    );
    await page.goto("./");
    await expect(page.getByRole("alert")).toBeVisible();
    await expect(cards(page)).toHaveCount(0);
  });

  test("shows an error for an unknown country", async ({ page }) => {
    await mockApi(page);
    await page.goto("./Atlantis");
    await expect(page.getByRole("alert")).toBeVisible();
  });
});
