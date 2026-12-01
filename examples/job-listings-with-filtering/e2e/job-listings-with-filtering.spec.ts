import { readFileSync } from "node:fs";
import type { Page } from "@playwright/test";
import { test, expect } from "./fixtures";

type Job = {
  company: string;
  languages: string[];
  tools: string[];
};
const data: Job[] = JSON.parse(
  readFileSync(new URL("../src/data.json", import.meta.url), "utf8")
);

const ALL_COMPANIES = data.map(({ company }) => company);

// Companies whose job has every tag, computed from the data
const companiesWith = (...tags: string[]) =>
  data
    .filter((job) =>
      tags.every((tag) => [...job.tools, ...job.languages].includes(tag))
    )
    .map(({ company }) => company);

const jobs = (page: Page) => page.locator("ul.job-list > li");
const companies = (page: Page) => jobs(page).locator(".company");
// The bar listing the selected tags, hidden when there is none
const filterBar = (page: Page) => page.locator("form > section");
// The tag name only, not the "❌" span inside its remove button
const selectedTags = (page: Page) => filterBar(page).locator("ul > li > span");

// Click a tag on the first job that has it
const addTag = (page: Page, tag: string) =>
  jobs(page)
    .locator("button", { hasText: new RegExp(`^${tag}$`) })
    .first()
    .click();

const removeTag = (page: Page, tag: string) =>
  filterBar(page).locator("li", { hasText: tag }).getByRole("button").click();

test.describe("Job Listings With Filtering", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("./");
  });

  test("loads all the jobs without JS errors", async ({ page }) => {
    await expect(page).toHaveTitle(/Job Listings With Filtering/);
    await expect(companies(page)).toHaveText(ALL_COMPANIES);
    await expect(filterBar(page)).toBeHidden();
  });

  test("shows a job's details, badges and tags", async ({ page }) => {
    const photosnap = jobs(page).first();
    await expect(photosnap).toHaveClass(/featured/);
    await expect(photosnap.locator(".badge")).toHaveText(["New!", "Featured"]);
    await expect(photosnap).toContainText("Senior Frontend Developer");
    await expect(photosnap).toContainText("1d ago • Full Time • USA Only");
    await expect(photosnap.locator("ul button")).toHaveText([
      "HTML",
      "CSS",
      "JavaScript",
    ]);
    // Company logos are loaded
    for (const logo of await jobs(page).locator("img").all()) {
      expect(
        await logo.evaluate((el: HTMLImageElement) => el.naturalWidth)
      ).toBeGreaterThan(0);
    }
  });

  test("filters by one tag", async ({ page }) => {
    await addTag(page, "Python");
    await expect(filterBar(page)).toBeVisible();
    await expect(selectedTags(page)).toHaveText(["Python"]);
    await expect(companies(page)).toHaveText(companiesWith("Python"));
  });

  test("combines tags: a job must have all of them", async ({ page }) => {
    await addTag(page, "JavaScript");
    await expect(companies(page)).toHaveText(companiesWith("JavaScript"));

    await addTag(page, "Sass");
    await expect(companies(page)).toHaveText(
      companiesWith("JavaScript", "Sass")
    );

    await addTag(page, "React");
    await expect(selectedTags(page)).toHaveText(["JavaScript", "Sass", "React"]);
    await expect(companies(page)).toHaveText(["Account", "The Air Filter Company"]);
  });

  test("matches tools and languages", async ({ page }) => {
    // Ruby is a tool for Loop Studios and a language for FaceIt
    await addTag(page, "Ruby");
    await expect(companies(page)).toHaveText(["Loop Studios", "FaceIt"]);
  });

  test("a tag is only added once", async ({ page }) => {
    await addTag(page, "JavaScript");
    await addTag(page, "JavaScript");
    await expect(selectedTags(page)).toHaveText(["JavaScript"]);
  });

  test("removes one tag", async ({ page }) => {
    await addTag(page, "JavaScript");
    await addTag(page, "Sass");
    await expect(companies(page)).toHaveText(
      companiesWith("JavaScript", "Sass")
    );

    await removeTag(page, "JavaScript");
    await expect(selectedTags(page)).toHaveText(["Sass"]);
    await expect(companies(page)).toHaveText(companiesWith("Sass"));

    await removeTag(page, "Sass");
    await expect(companies(page)).toHaveText(ALL_COMPANIES);
    await expect(filterBar(page)).toBeHidden();
  });

  test("clear removes all the tags", async ({ page }) => {
    await addTag(page, "JavaScript");
    await addTag(page, "React");
    await page.getByRole("button", { name: "Clear" }).click();

    await expect(selectedTags(page)).toHaveCount(0);
    await expect(filterBar(page)).toBeHidden();
    await expect(companies(page)).toHaveText(ALL_COMPANIES);
  });
});
