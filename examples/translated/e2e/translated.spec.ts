import type { Page } from "@playwright/test";
import { test, expect } from "./fixtures";

const storageKey = "bau-example-translated:language";

// The translation files the page fetches, by their language: the chunk of pt.json is assets/pt-<hash>.js
const translationsFetched = (page: Page) => {
  const fetched: string[] = [];
  page.on("request", (request) => {
    const file = new URL(request.url()).pathname.split("/").pop() ?? "";
    const language = file.split("-")[0];
    if (["pt", "it"].includes(language) && file.endsWith(".js"))
      fetched.push(language);
  });
  return fetched;
};

test.describe("in the language of the browser", () => {
  test("English by default, without a translation to fetch", async ({
    page,
  }) => {
    const fetched = translationsFetched(page);
    await page.goto("./");
    await expect(page).toHaveTitle("Translated App");
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.getByRole("banner")).toContainText("Translated App");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Welcome");
    await expect(page.getByRole("main")).toContainText(
      "This page is in English."
    );
    await expect(page.getByRole("contentinfo")).toHaveText("Made with Bau.js");
    await expect(page.getByRole("combobox", { name: "Language" })).toHaveValue(
      "en"
    );
    expect(fetched).toEqual([]);
  });

  test.describe("Brazilian Portuguese", () => {
    test.use({ locale: "pt-BR" });
    test("shows Portuguese, by its primary subtag, its translation only fetched", async ({
      page,
    }) => {
      const fetched = translationsFetched(page);
      await page.goto("./");
      await expect(page).toHaveTitle("Aplicativo Traduzido");
      await expect(page.locator("html")).toHaveAttribute("lang", "pt");
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(
        "Bem-vindo"
      );
      await expect(page.getByRole("main")).toContainText(
        "Esta página está em Português."
      );
      await expect(page.getByRole("contentinfo")).toHaveText(
        "Feito com Bau.js"
      );
      await expect(page.getByRole("combobox", { name: "Idioma" })).toHaveValue(
        "pt"
      );
      expect(fetched).toEqual(["pt"]);
    });
  });

  test.describe("Italian", () => {
    test.use({ locale: "it-IT" });
    test("shows Italian, its translation only fetched", async ({ page }) => {
      const fetched = translationsFetched(page);
      await page.goto("./");
      await expect(page).toHaveTitle("App Tradotta");
      await expect(page.locator("html")).toHaveAttribute("lang", "it");
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(
        "Benvenuto"
      );
      await expect(page.getByRole("main")).toContainText(
        "Questa pagina è in Italiano."
      );
      await expect(page.getByRole("contentinfo")).toHaveText(
        "Realizzato con Bau.js"
      );
      await expect(page.getByRole("combobox", { name: "Lingua" })).toHaveValue(
        "it"
      );
      expect(fetched).toEqual(["it"]);
    });
  });

  test.describe("a language the app doesn't have", () => {
    test.use({ locale: "fr-FR" });
    test("falls back to English", async ({ page }) => {
      await page.goto("./");
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(
        "Welcome"
      );
    });
  });
});

test("a language the user selects loads the page again in it, and is kept for the next visits", async ({
  page,
}) => {
  await page.goto("./");
  await page
    .getByRole("combobox", { name: "Language" })
    .selectOption("Português");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Bem-vindo");
  await expect(page).toHaveTitle("Aplicativo Traduzido");
  await expect(page.locator("html")).toHaveAttribute("lang", "pt");
  await expect(page.getByRole("combobox", { name: "Idioma" })).toHaveValue(
    "pt"
  );
  expect(
    await page.evaluate((key) => localStorage.getItem(key), storageKey)
  ).toBe("pt");

  await page.reload();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Bem-vindo");

  // Back to English: it overrides the browser's language too
  await page.getByRole("combobox", { name: "Idioma" }).selectOption("English");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Welcome");
  await page.reload();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Welcome");
});

test("each language selected fetches its translation only", async ({
  page,
}) => {
  const fetched = translationsFetched(page);
  await page.goto("./");
  await page.locator("select").selectOption("Italiano");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Benvenuto");
  expect(fetched).toEqual(["it"]);
  await page.locator("select").selectOption("Português");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Bem-vindo");
  expect(fetched).toEqual(["it", "pt"]);
});

test.describe("while the translation loads", () => {
  test.use({ locale: "pt-BR" });

  test("a loader shows, replaced by the app once ready", async ({ page }) => {
    // The translation held until the loader is seen
    let release = () => {};
    const held = new Promise<void>((resolve) => (release = resolve));
    await page.route("**/assets/pt-*.js", async (route) => {
      await held;
      await route.continue();
    });
    await page.goto("./");
    const loader = page.getByRole("status", { name: "Loading" });
    await expect(loader).toBeVisible();
    await expect(loader).toHaveText("Translated App");
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(0);

    release();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Bem-vindo"
    );
    await expect(loader).toHaveCount(0);
  });

  test.describe("a translation that can't be loaded", () => {
    test.use({
      // The request of the translation, aborted
      allowedErrors: /pt-.*\.js|Failed to load resource/,
    });
    test("shows the app in English", async ({ page }) => {
      await page.route("**/assets/pt-*.js", (route) => route.abort());
      await page.goto("./");
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(
        "Welcome"
      );
      await expect(page.getByRole("status", { name: "Loading" })).toHaveCount(
        0
      );
    });
  });
});

test.describe("English selected over a Portuguese browser", () => {
  test.use({ locale: "pt-BR" });
  test("stays English", async ({ page }) => {
    await page.addInitScript(
      (key) => localStorage.setItem(key, "en"),
      storageKey
    );
    await page.goto("./");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Welcome");
  });
});

test("a stored language the app doesn't have is left for the browser's", async ({
  page,
}) => {
  await page.addInitScript(
    (key) => localStorage.setItem(key, "xx"),
    storageKey
  );
  await page.goto("./");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Welcome");
});
