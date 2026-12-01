import type { Page } from "@playwright/test";
import { test, expect } from "./fixtures";

const open = async (page: Page) => {
  // Don't depend on Google Fonts
  await page.route(/fonts\.(googleapis|gstatic)\.com/, (route) =>
    route.fulfill({ contentType: "text/css", body: "" })
  );
  await page.goto("./");
};

const field = {
  firstName: (page: Page) => page.getByLabel("First Name"),
  lastName: (page: Page) => page.getByLabel("Last Name"),
  email: (page: Page) => page.getByLabel("Email Address"),
  general: (page: Page) => page.getByLabel("General Enquiry"),
  support: (page: Page) => page.getByLabel("Support Request"),
  message: (page: Page) => page.getByLabel("Message"),
  consent: (page: Page) => page.getByLabel(/I consent to being contacted/),
};
// The visible error message of a field (they are shown with CSS)
const error = (page: Page, name: string) =>
  page
    .locator(
      [
        `label:has([name="${name}"]) .error`,
        `fieldset:has([name="${name}"]) > .error`,
        `.consent:has([name="${name}"]) .error`,
      ].join(", ")
    )
    .filter({ visible: true });
const submit = (page: Page) => page.getByRole("button", { name: "Submit" });
const toast = (page: Page) => page.getByRole("status");

const fillValid = async (page: Page) => {
  await field.firstName(page).fill("Jane");
  await field.lastName(page).fill("Doe");
  await field.email(page).fill("jane@example.com");
  await field.support(page).check();
  await field.message(page).fill("Hello, I need some help.");
  await field.consent(page).check();
};

const ERRORS = {
  firstName: "This field is required",
  lastName: "This field is required",
  email: "This field is required",
  queryType: "Please select a query type",
  message: "This field is required",
  consent: "To submit this form, please consent to being contacted",
};

// Screenshots to compare with the Frontend Mentor design, in test-results/
const screenshot = (page: Page, name: string) =>
  page.screenshot({ path: test.info().outputPath(`${name}.png`), fullPage: true });

test.describe("Contact Form", () => {
  test.beforeEach(async ({ page }) => open(page));

  test("loads without JS errors", async ({ page }) => {
    await expect(page).toHaveTitle("Contact Form | FrontendMentor");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Contact Us");
    // No errors and no confirmation before submitting
    for (const name of Object.keys(ERRORS)) {
      await expect(error(page, name)).toHaveCount(0);
    }
    await expect(toast(page)).toBeHidden();
  });

  test("an empty form shows every error", async ({ page }) => {
    await submit(page).click();
    for (const [name, message] of Object.entries(ERRORS)) {
      await expect(error(page, name)).toHaveText(message);
    }
    // The browser focuses the first invalid field
    await expect(field.firstName(page)).toBeFocused();
    await expect(toast(page)).toBeHidden();
    await screenshot(page, "errors");
  });

  test("the browser tooltip uses the same messages", async ({ page }) => {
    await submit(page).click();
    const tooltip = (locator: ReturnType<typeof field.email>) =>
      locator.evaluate((el: HTMLInputElement) => el.validationMessage);
    expect(await tooltip(field.firstName(page))).toBe(ERRORS.firstName);
    expect(await tooltip(field.email(page))).toBe(ERRORS.email);
    expect(await tooltip(field.general(page))).toBe(ERRORS.queryType);
    expect(await tooltip(field.message(page))).toBe(ERRORS.message);
    expect(await tooltip(field.consent(page))).toBe(ERRORS.consent);

    await field.email(page).fill("jane@");
    await submit(page).click();
    expect(await tooltip(field.email(page))).toBe("Please enter a valid email address");
  });

  test("a form fixed after errors can be sent", async ({ page }) => {
    // The custom messages must not keep the fields invalid
    await submit(page).click();
    await expect(error(page, "firstName")).toHaveText(ERRORS.firstName);
    await field.email(page).fill("jane@");
    await submit(page).click();

    await fillValid(page);
    // Pick the other radio than the one reported invalid
    await field.support(page).check();
    await submit(page).click();
    await expect(toast(page)).toContainText("Message Sent!");
  });

  test("an invalid email has its own error", async ({ page }) => {
    await fillValid(page);
    await field.email(page).fill("jane@");
    await submit(page).click();
    // Only the format error, not "required"
    await expect(error(page, "email")).toHaveText("Please enter a valid email address");
    await expect(field.email(page)).toBeFocused();
    await expect(toast(page)).toBeHidden();
  });

  test("an error goes away once the field is fixed", async ({ page }) => {
    await submit(page).click();
    await expect(error(page, "firstName")).toBeVisible();

    await field.firstName(page).fill("Jane");
    await expect(error(page, "firstName")).toHaveCount(0);
    // The others are still there
    await expect(error(page, "lastName")).toHaveText(ERRORS.lastName);

    await field.general(page).check();
    await expect(error(page, "queryType")).toHaveCount(0);
    await field.consent(page).check();
    await expect(error(page, "consent")).toHaveCount(0);
  });

  test("sends a valid form", async ({ page }) => {
    const sent = page.waitForEvent("console", (msg) => msg.text().startsWith("Message sent"));
    await fillValid(page);
    await submit(page).click();

    await expect(toast(page)).toContainText("Message Sent!");
    await expect(toast(page)).toContainText(
      "Thanks for completing the form. We'll be in touch soon!"
    );
    // Every field is sent, with the chosen query type
    const payload = await (await sent).args()[1].jsonValue();
    expect(payload).toEqual({
      firstName: "Jane",
      lastName: "Doe",
      email: "jane@example.com",
      queryType: "support",
      message: "Hello, I need some help.",
      consent: "on",
    });
    // The form is cleared, without showing errors on the empty fields
    await expect(field.firstName(page)).toHaveValue("");
    await expect(error(page, "firstName")).toHaveCount(0);
    await expect(field.support(page)).not.toBeChecked();
    await expect(field.consent(page)).not.toBeChecked();
    await screenshot(page, "sent");
  });
});

test.describe("Contact Form - confirmation", () => {
  test("the confirmation goes away after 5 seconds", async ({ page }) => {
    await page.clock.install();
    await open(page);
    await fillValid(page);
    await submit(page).click();
    await expect(toast(page)).toBeVisible();

    await page.clock.runFor(4000);
    await expect(toast(page)).toBeVisible();
    await page.clock.runFor(1100);
    await expect(toast(page)).toBeHidden();
  });
});

test.describe("Contact Form - confirmation, sent again", () => {
  test("sending again while visible restarts the 5 seconds", async ({ page }) => {
    await page.clock.install();
    await open(page);
    await fillValid(page);
    await submit(page).click();
    await expect(toast(page)).toBeVisible();

    await page.clock.runFor(3000);
    await fillValid(page);
    await submit(page).click();
    // 6 seconds after the first message, 3 after the second
    await page.clock.runFor(3000);
    await expect(toast(page)).toBeVisible();
    await page.clock.runFor(2100);
    await expect(toast(page)).toBeHidden();
    // A single toast at a time
    await expect(page.getByRole("status")).toHaveCount(0);
  });
});

for (const { name, viewport } of [
  { name: "desktop", viewport: { width: 1440, height: 1000 } },
  { name: "mobile", viewport: { width: 375, height: 812 } },
]) {
  test.describe(`Contact Form - ${name}`, () => {
    test.use({ viewport });

    test("layout", async ({ page }) => {
      await open(page);
      const first = (await field.firstName(page).boundingBox())!;
      const last = (await field.lastName(page).boundingBox())!;
      if (name == "desktop") {
        // First and last names side by side
        expect(Math.abs(first.y - last.y)).toBeLessThan(2);
      } else {
        expect(last.y).toBeGreaterThan(first.y + first.height);
      }
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth)
      ).toBeLessThanOrEqual(viewport.width);
      await screenshot(page, name);
    });
  });
}
