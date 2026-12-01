import type { Page } from "@playwright/test";
import { test, expect } from "./fixtures";

// Only the current step is displayed
const step = (page: Page) => page.locator("ul.content > li.active");
const heading = (page: Page) => step(page).locator("h1");
const activeStepNumber = (page: Page) =>
  page.locator("header li.active .step-number");

// bau switches steps on the next animation frame: each helper first waits
// for its step to be displayed, and buttons are matched exactly ("Next" vs
// "Next Step").
const fillYourInfo = async (page: Page) => {
  await expect(heading(page)).toHaveText("Personal Info");
  await page.getByPlaceholder("e.g Stephen King").fill("Stephen King");
  await page
    .getByPlaceholder("e.g stephenking@lorem.com")
    .fill("stephenking@lorem.com");
  await page.getByPlaceholder("e.g. 1234567890").fill("1234567890");
  await step(page).getByRole("button", { name: "Next", exact: true }).click();
};

const selectPlan = async (
  page: Page,
  { plan = "Arcade", yearly = false } = {}
) => {
  await expect(heading(page)).toHaveText("Select your plan");
  if (yearly) {
    await step(page).getByRole("switch").check();
  }
  await step(page).locator("label", { hasText: plan }).click();
  await step(page)
    .getByRole("button", { name: "Next Step", exact: true })
    .click();
};

const pickAddOns = async (page: Page, names: string[]) => {
  await expect(heading(page)).toHaveText("Pick add-ons");
  for (const name of names) {
    await step(page).getByRole("checkbox", { name: new RegExp(name) }).check();
  }
  await step(page).getByRole("button", { name: "Next", exact: true }).click();
  await expect(heading(page)).toHaveText("Finishing up");
};

test.describe("Multi Step Form", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("./");
  });

  test("loads on step 1 without JS errors", async ({ page }) => {
    await expect(page).toHaveTitle(/Multi Step Form/);
    await expect(heading(page)).toHaveText("Personal Info");
    await expect(activeStepNumber(page)).toHaveText("1");
    await expect(page.locator("header li .label")).toHaveText([
      "Your Info",
      "Select Plan",
      "Add on",
      "Summary",
    ]);
  });

  test("step 1 requires valid personal info", async ({ page }) => {
    const next = step(page).getByRole("button", { name: "Next", exact: true });
    await next.click();
    await expect(heading(page)).toHaveText("Personal Info");

    await page.getByPlaceholder("e.g Stephen King").fill("Stephen King");
    await page.getByPlaceholder("e.g stephenking@lorem.com").fill("not-an-email");
    await page.getByPlaceholder("e.g. 1234567890").fill("12ab");
    await next.click();
    await expect(heading(page)).toHaveText("Personal Info");
  });

  test("step 1 collects name, email and phone", async ({ page }) => {
    // The step logs the submitted form data
    const logged = page.waitForEvent(
      "console",
      (msg) => msg.type() === "log" && msg.text().includes("Stephen King")
    );
    await fillYourInfo(page);
    const payload = await (await logged).args()[0].jsonValue();
    expect(payload).toEqual({
      name: "Stephen King",
      email: "stephenking@lorem.com",
      phone: "1234567890",
    });
  });

  test("step 2 shows monthly and yearly prices", async ({ page }) => {
    await fillYourInfo(page);
    await expect(heading(page)).toHaveText("Select your plan");
    await expect(activeStepNumber(page)).toHaveText("2");

    const plans = step(page).locator("label", { has: page.locator('input[name="plan"]') });
    await expect(plans).toHaveCount(3);
    await expect(plans.nth(0)).toContainText("$9/mo");
    await expect(plans.nth(2)).toContainText("$15/mo");

    await step(page).getByRole("switch").check();
    await expect(plans.nth(0)).toContainText("$90/year");
    await expect(plans.nth(0)).toContainText("2 months free");
  });

  test("step 2 requires a plan", async ({ page }) => {
    await fillYourInfo(page);
    await step(page)
      .getByRole("button", { name: "Next Step", exact: true })
      .click();
    await expect(heading(page)).toHaveText("Select your plan");
  });

  test("monthly subscription summary", async ({ page }) => {
    await fillYourInfo(page);
    await selectPlan(page, { plan: "Arcade" });
    await expect(heading(page)).toHaveText("Pick add-ons");
    await pickAddOns(page, ["Online service", "Larger storage"]);

    await expect(heading(page)).toHaveText("Finishing up");
    await expect(activeStepNumber(page)).toHaveText("4");
    const summary = step(page);
    await expect(summary.locator("thead")).toContainText("Arcade (Monthly)");
    await expect(summary.locator("thead td")).toHaveText("$9/mo");
    await expect(summary.locator("tbody tr")).toHaveText([
      "Online service$1/mo",
      "Larger storage$2/mo",
    ]);
    await expect(summary.locator(".total")).toHaveText("Total (per month)$12/mo");
  });

  test("yearly subscription summary", async ({ page }) => {
    await fillYourInfo(page);
    await selectPlan(page, { plan: "Pro", yearly: true });
    await pickAddOns(page, ["Customizable profile"]);

    const summary = step(page);
    await expect(summary.locator("thead")).toContainText("Pro (Yearly)");
    await expect(summary.locator("thead td")).toHaveText("$150/year");
    await expect(summary.locator("tbody tr")).toHaveText([
      "Customizable profile$30/year",
    ]);
    await expect(summary.locator(".total")).toHaveText("Total (per year)$180/year");
  });

  test("go back returns to the previous step", async ({ page }) => {
    await fillYourInfo(page);
    await selectPlan(page);
    await expect(heading(page)).toHaveText("Pick add-ons");

    await step(page).getByRole("button", { name: "Go back" }).click();
    await expect(heading(page)).toHaveText("Select your plan");
    await step(page).getByRole("button", { name: "Go back" }).click();
    await expect(heading(page)).toHaveText("Personal Info");
  });

  test("change in the summary returns to the plan step", async ({ page }) => {
    await fillYourInfo(page);
    await selectPlan(page, { plan: "Arcade" });
    await pickAddOns(page, []);
    await step(page).getByRole("link", { name: "change" }).click();
    await expect(heading(page)).toHaveText("Select your plan");

    await selectPlan(page, { plan: "Advanced" });
    await pickAddOns(page, []);
    await expect(step(page).locator("thead")).toContainText("Advanced (Monthly)");
    await expect(step(page).locator(".total")).toHaveText("Total (per month)$12/mo");
  });

  test("confirm shows the thank you page", async ({ page }) => {
    await fillYourInfo(page);
    await selectPlan(page);
    await pickAddOns(page, []);
    const url = page.url();

    await step(page).getByRole("button", { name: "Confirm" }).click();
    await expect(heading(page)).toHaveText("Thank you!");

    // It stays there: the form must not be submitted, which would reload the page
    await page.waitForTimeout(500);
    await expect(heading(page)).toHaveText("Thank you!");
    expect(page.url()).toBe(url);
  });
});
