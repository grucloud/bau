import type { Page } from "@playwright/test";
import { test, expect } from "./fixtures";

const VALID = {
  callsign: "NeonRaider_99",
  email: "operator@neoncore.gg",
  password: "Tr4nsm1t!Nexus",
};

const field = {
  // getByLabel() would also match the ">" prompt, hidden from screen readers
  callsign: (page: Page) => page.getByRole("textbox", { name: "Callsign" }),
  email: (page: Page) => page.getByRole("textbox", { name: "Email" }),
  password: (page: Page) => page.getByRole("textbox", { name: "Password", exact: true }),
  confirm: (page: Page) => page.getByRole("textbox", { name: "Confirm password" }),
  terms: (page: Page) => page.getByRole("checkbox", { name: /I accept the Terms/ }),
};
type Name = keyof typeof field;

const error = (page: Page, name: Name) => page.locator(`#${name}-error`);
const validIcon = (page: Page, name: Name) =>
  page.locator(`.field:has(#${name}) img.valid`);
const strength = (page: Page) => page.locator("#password-strength");
const meter = (page: Page) => page.locator(".field:has(#password)");
const submit = (page: Page) => page.getByRole("button", { name: /Initialize account|Transmitting/ });
const status = (page: Page) => page.getByRole("status");
// The status of a row of the Operator ID readout
const row = (page: Page, label: string) =>
  page
    .locator(".readout li", { has: page.locator("span", { hasText: label }) })
    .locator("[data-tone]");
const readout = {
  ready: (page: Page) => page.locator(".readout .ready"),
  operator: (page: Page) => page.locator(".readout .operator"),
};

const fillValid = async (page: Page) => {
  await field.callsign(page).fill(VALID.callsign);
  await field.email(page).fill(VALID.email);
  await field.password(page).fill(VALID.password);
  await field.confirm(page).fill(VALID.password);
  await field.terms(page).check();
};

// Screenshots to compare with the Frontend Mentor design, in test-results/
const screenshot = (page: Page, name: string) =>
  page.screenshot({ path: test.info().outputPath(`${name}.png`), fullPage: true });

test.describe("Gamer sign-up form", () => {
  test.use({ viewport: { width: 1440, height: 900 } });
  test.beforeEach(async ({ page }) => {
    await page.goto("./");
  });

  test("loads without JS errors", async ({ page }) => {
    await expect(page).toHaveTitle("Gamer Sign-up Form | FrontendMentor");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("//Join the nexus");
    await expect(page.getByRole("img", { name: "NEONCORE" })).toBeVisible();
    await expect(readout.ready(page)).toHaveText("0/5 ready");
    await expect(readout.operator(page)).toHaveText("Unassigned");
    for (const label of ["Callsign", "Email", "Password", "Confirm"]) {
      await expect(row(page, label)).toHaveText("Pending");
    }
    await expect(row(page, "Terms")).toHaveText("Required");
    await expect(page.locator(".error")).toHaveCount(0);
    await expect(page.getByText("3–20 characters: letters, numbers, _ or -")).toBeVisible();
    await expect(page.getByText("At least 8 characters")).toBeVisible();
    await screenshot(page, "desktop-design");
  });

  test("leaving an empty field shows nothing", async ({ page }) => {
    for (const name of ["callsign", "email", "password", "confirm"] as Name[]) {
      await field[name](page).focus();
      await field[name](page).blur();
      await expect(error(page, name)).toHaveCount(0);
    }
  });

  test("a field is checked on blur, then on every keystroke", async ({ page }) => {
    const callsign = field.callsign(page);
    await callsign.fill("ab");
    // Not checked while typing
    await expect(error(page, "callsign")).toHaveCount(0);
    await callsign.blur();
    await expect(error(page, "callsign")).toHaveText("Use at least 3 characters");
    await expect(callsign).toHaveAttribute("aria-invalid", "true");
    await expect(callsign).toHaveAttribute("aria-describedby", "callsign-error");
    await expect(row(page, "Callsign")).toHaveText("Too short");
    // Fixed as soon as the value is valid, while still typing
    await callsign.focus();
    await callsign.press("End");
    await callsign.pressSequentially("c");
    await expect(error(page, "callsign")).toHaveCount(0);
    await expect(validIcon(page, "callsign")).toBeVisible();
    await expect(callsign).toHaveAttribute("aria-invalid", "false");
    await expect(callsign).toHaveAttribute("aria-describedby", "callsign-hint");
    await expect(row(page, "Callsign")).toHaveText("OK");
    await expect(readout.operator(page)).toHaveText("abc");
    await expect(readout.ready(page)).toHaveText("1/5 ready");
  });

  test("callsign rules", async ({ page }) => {
    const cases = [
      ["   ", "Enter a callsign", "Missing"],
      ["ab", "Use at least 3 characters", "Too short"],
      ["a".repeat(21), "Use 20 characters or fewer", "Too long"],
      ["neon raider", "Use letters, numbers, _ or - only", "Bad character"],
      ["neon!", "Use letters, numbers, _ or - only", "Bad character"],
    ];
    for (const [value, message, code] of cases) {
      await field.callsign(page).fill(value);
      await field.callsign(page).blur();
      await expect(error(page, "callsign")).toHaveText(message);
      await expect(row(page, "Callsign")).toHaveText(code);
    }
    // Trimmed
    await field.callsign(page).fill("  Vortex_07  ");
    await expect(error(page, "callsign")).toHaveCount(0);
    await expect(readout.operator(page)).toHaveText("Vortex_07");
  });

  test("email, password and confirm rules", async ({ page }) => {
    await field.email(page).fill("operator@");
    await field.email(page).blur();
    await expect(error(page, "email")).toHaveText("Enter a valid email, like you@example.com");
    await expect(row(page, "Email")).toHaveText("Malformed");

    await field.password(page).fill("12345");
    await field.password(page).blur();
    await expect(error(page, "password")).toHaveText("Use at least 8 characters");
    await expect(row(page, "Password")).toHaveText("Too short");

    await field.confirm(page).fill("1234");
    await field.confirm(page).blur();
    await expect(error(page, "confirm")).toHaveText("Passwords don't match");
    await expect(row(page, "Confirm")).toHaveText("Mismatch");

    // Typing the password re-checks the confirmation
    await field.password(page).fill("1234");
    await expect(error(page, "confirm")).toHaveCount(0);
    await expect(validIcon(page, "confirm")).toBeVisible();
    await screenshot(page, "rules");
  });

  test("password strength meter", async ({ page }) => {
    await expect(meter(page)).toHaveAttribute("data-strength", "0");
    await expect(strength(page)).toHaveText("");
    const cases = [
      ["n", "1", "Weak"],
      ["neoncore", "1", "Weak"],
      ["neoncore99", "2", "Fair"],
      ["Neoncore99", "3", "Good"],
      ["Tr4nsm1t!Nexus", "4", "Strong"],
      ["", "0", ""],
    ];
    for (const [value, level, label] of cases) {
      await field.password(page).fill(value);
      await expect(meter(page)).toHaveAttribute("data-strength", level);
      await expect(strength(page)).toHaveText(label ? `Strength: ${label}` : "");
    }
    await field.password(page).fill("Neoncore99");
    await expect(field.password(page)).toHaveAttribute(
      "aria-describedby",
      "password-hint password-strength",
    );
    await screenshot(page, "desktop-design-strength-good");
  });

  test("shows and hides each password", async ({ page }) => {
    for (const [name, label] of [
      ["password", "Show password"],
      ["confirm", "Show confirm password"],
    ] as const) {
      const reveal = page.getByRole("button", { name: label });
      await field[name](page).fill(VALID.password);
      await expect(field[name](page)).toHaveAttribute("type", "password");
      await expect(reveal).toHaveAttribute("aria-pressed", "false");
      await reveal.click();
      await expect(field[name](page)).toHaveAttribute("type", "text");
      await expect(reveal).toHaveAttribute("aria-pressed", "true");
      await reveal.click();
      await expect(field[name](page)).toHaveAttribute("type", "password");
    }
  });

  test("an empty submit checks every field", async ({ page }) => {
    await submit(page).click();
    await expect(error(page, "callsign")).toHaveText("Enter a callsign");
    await expect(error(page, "email")).toHaveText("Enter your email");
    await expect(error(page, "password")).toHaveText("Enter a password");
    await expect(error(page, "confirm")).toHaveText("Confirm your password");
    await expect(error(page, "terms")).toHaveText("Accept the terms to continue");
    await expect(field.callsign(page)).toBeFocused();
    await expect(status(page)).toHaveText("5 fields need attention");
    for (const label of ["Callsign", "Email", "Password", "Confirm"]) {
      await expect(row(page, label)).toHaveText("Missing");
    }
    await expect(row(page, "Terms")).toHaveText("Required");
    await expect(row(page, "Terms")).toHaveAttribute("data-tone", "fault");
  });

  test("an invalid submit focuses the first invalid field", async ({ page }) => {
    await field.callsign(page).fill("ab");
    await field.email(page).fill("operator@");
    await field.password(page).fill("12345");
    await field.confirm(page).fill("1234");
    await submit(page).click();
    await expect(field.callsign(page)).toBeFocused();
    await expect(status(page)).toHaveText("5 fields need attention");
    await screenshot(page, "desktop-design-error");

    await field.callsign(page).fill("Vortex_07");
    await field.email(page).fill(VALID.email);
    await submit(page).click();
    await expect(field.password(page)).toBeFocused();
    await expect(status(page)).toHaveText("3 fields need attention");
  });

  test("the terms error shows on submit and clears on change", async ({ page }) => {
    await fillValid(page);
    await field.terms(page).uncheck();
    await expect(error(page, "terms")).toHaveCount(0);
    await submit(page).click();
    await expect(error(page, "terms")).toHaveText("Accept the terms to continue");
    await expect(field.terms(page)).toBeFocused();
    await expect(status(page)).toHaveText("1 field needs attention");
    await screenshot(page, "desktop-design-terms-error");
    await field.terms(page).check();
    await expect(error(page, "terms")).toHaveCount(0);
    await expect(row(page, "Terms")).toHaveText("OK");
  });

  test("a valid submit shows the success message", async ({ page }) => {
    await fillValid(page);
    await page.getByRole("button", { name: "Show password" }).click();
    await field.confirm(page).blur();
    await expect(readout.ready(page)).toHaveText("5/5 ready");
    await expect(readout.operator(page)).toHaveText(VALID.callsign);
    await screenshot(page, "desktop-design-filled");

    await submit(page).click();
    // Submitting: passwords hidden, fields locked
    await expect(submit(page)).toHaveText("Transmitting_");
    await expect(field.password(page)).toHaveAttribute("type", "password");
    await expect(field.callsign(page)).toBeDisabled();
    await expect(field.terms(page)).toBeDisabled();
    await screenshot(page, "desktop-design-submitting");
    // A second submit is ignored
    await submit(page).click({ force: true });

    const heading = page.getByRole("heading", { name: "Handshake complete" });
    await expect(heading).toBeFocused();
    await expect(page.getByText(`Operator ${VALID.callsign} provisioned.`)).toBeVisible();
    await expect(page.getByRole("link", { name: "Continue to log in" })).toBeVisible();
    await expect(page.getByRole("form")).toBeHidden();
    await expect(readout.ready(page)).toHaveText("Provisioned");
    for (const label of ["Callsign", "Email", "Password", "Confirm", "Terms"]) {
      await expect(row(page, label)).toHaveText("Locked");
    }
    await screenshot(page, "desktop-design-success");
  });

  test("can be completed with the keyboard only", async ({ page }) => {
    await page.keyboard.press("Tab");
    await expect(field.callsign(page)).toBeFocused();
    await page.keyboard.type(VALID.callsign);
    await page.keyboard.press("Tab");
    await page.keyboard.type(VALID.email);
    await page.keyboard.press("Tab");
    await page.keyboard.type(VALID.password);
    await page.keyboard.press("Tab");
    await expect(page.getByRole("button", { name: "Show password" })).toBeFocused();
    await page.keyboard.press("Tab");
    await page.keyboard.type(VALID.password);
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    await expect(field.terms(page)).toBeFocused();
    await page.keyboard.press("Space");
    await expect(field.terms(page)).toBeChecked();
    // Terms and Privacy Policy links
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    await expect(submit(page)).toBeFocused();
    await screenshot(page, "active-states-focus");
    await page.keyboard.press("Enter");
    await expect(page.getByRole("heading", { name: "Handshake complete" })).toBeFocused();
  });
});

test.describe("Gamer sign-up form on mobile", () => {
  test.use({ viewport: { width: 375, height: 812 } });

  test("shows the Operator ID as a one-line strip", async ({ page }) => {
    await page.goto("./");
    await expect(page.locator(".brand-bar .ready")).toHaveText("0/5 ready");
    await expect(readout.ready(page)).toBeHidden();
    await expect(page.locator(".readout .rows")).toBeHidden();
    await expect(readout.operator(page)).toHaveText("Unassigned");
    await expect(page.getByText("All required", { exact: true })).toBeVisible();
    await expect(page.getByText("All fields required")).toBeHidden();
    await screenshot(page, "mobile-design");

    await submit(page).click();
    await screenshot(page, "mobile-design-error");

    await fillValid(page);
    await submit(page).click();
    await expect(page.getByRole("heading", { name: "Handshake complete" })).toBeFocused();
    await expect(page.locator(".brand-bar .ready")).toHaveText("Provisioned");
    await expect(readout.operator(page)).toHaveText(VALID.callsign);
    await screenshot(page, "mobile-design-success");
  });
});
