import BauI18n from "@grucloud/bau-i18n";
import { expect, test, vi } from "vitest";

const storageKey = "test-app:language";
const languages = [
  { code: "en", name: "English" },
  { code: "pt", name: "Português" },
  { code: "it", name: "Italiano" },
];
const translations = {
  pt: { Welcome: "Bem-vindo" },
  it: { Welcome: "Benvenuto" },
};

// A window with the languages of the browser, and the language stored, if any
const fakeWindow = ({ browser = ["en-US"], stored } = {}) => {
  const storage = new Map(stored ? [[storageKey, stored]] : []);
  return {
    navigator: { languages: browser },
    localStorage: {
      getItem: (key) => storage.get(key) ?? null,
      setItem: (key, value) => storage.set(key, value),
    },
    document: { documentElement: { lang: "" } },
    location: { reload: vi.fn() },
  };
};

// The context of an app, its translations loaded by load
const setup = ({
  load = async (code) => translations[code],
  ...window
} = {}) => {
  const context = { window: fakeWindow(window) };
  const loader = vi.fn(load);
  const i18n = BauI18n(context, { languages, storageKey, load: loader });
  return { context, load: loader, ...i18n };
};

test("requires the languages, a storage key and a load function", () => {
  const context = { window: fakeWindow() };
  const load = async () => ({});
  expect(() => BauI18n(context)).toThrow(TypeError);
  expect(() => BauI18n(context, { languages: [], storageKey, load })).toThrow(
    TypeError
  );
  expect(() => BauI18n(context, { languages, load })).toThrow(TypeError);
  expect(() => BauI18n(context, { languages, storageKey })).toThrow(TypeError);
});

test("the source language, the first, needs no translation", async () => {
  const { context, load, loadLanguage } = setup();
  await loadLanguage();
  expect(context.language).toBe("en");
  expect(context.tr("Welcome")).toBe("Welcome");
  expect(context.window.document.documentElement.lang).toBe("en");
  expect(load).not.toHaveBeenCalled();
});

test("the language of the browser, by its primary subtag, loads its translation only", async () => {
  const { context, load, loadLanguage } = setup({ browser: ["pt-BR", "en"] });
  await loadLanguage();
  expect(context.language).toBe("pt");
  expect(load).toHaveBeenCalledTimes(1);
  expect(load).toHaveBeenCalledWith("pt");
  expect(context.tr("Welcome")).toBe("Bem-vindo");
  // A text without a translation stays as it is
  expect(context.tr("Hello")).toBe("Hello");
  expect(context.window.document.documentElement.lang).toBe("pt");
});

test("the first language of the browser the app has", async () => {
  const { context, loadLanguage } = setup({
    browser: ["fr-FR", "it-IT", "pt"],
  });
  await loadLanguage();
  expect(context.language).toBe("it");
  expect(context.tr("Welcome")).toBe("Benvenuto");
});

test("the source language when the browser has none of them", async () => {
  const { context, loadLanguage } = setup({ browser: ["fr-FR", "de"] });
  await loadLanguage();
  expect(context.language).toBe("en");
});

test("a language selected on a previous visit, over the browser's", async () => {
  const { context, loadLanguage } = setup({ browser: ["pt-BR"], stored: "it" });
  await loadLanguage();
  expect(context.language).toBe("it");
});

test("a stored language the app doesn't have is left for the browser's", async () => {
  const { context, loadLanguage } = setup({ browser: ["pt-BR"], stored: "xx" });
  await loadLanguage();
  expect(context.language).toBe("pt");
});

test("the source language when a translation can't be loaded", async () => {
  const { context, loadLanguage } = setup({
    browser: ["pt-BR"],
    load: async () => {
      throw new Error("offline");
    },
  });
  await expect(loadLanguage()).resolves.toBeUndefined();
  expect(context.language).toBe("en");
  expect(context.tr("Welcome")).toBe("Welcome");
  expect(context.window.document.documentElement.lang).toBe("en");
});

test("a language selected is kept, and the page loads again in it", () => {
  const { context, selectLanguage } = setup();
  selectLanguage("pt");
  expect(context.window.localStorage.getItem(storageKey)).toBe("pt");
  expect(context.window.location.reload).toHaveBeenCalledTimes(1);
});
