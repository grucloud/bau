import type { Page } from "@playwright/test";
import { test, expect } from "./fixtures";

const messages = (page: Page) => page.getByRole("listitem");
const send = async (page: Page, text: string) => {
  await page.getByLabel("Message").fill(text);
  await page.getByRole("button", { name: "Send" }).click();
};

test.describe("Optimistic messages", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("./");
  });

  test("loads without JS errors", async ({ page }) => {
    await expect(page).toHaveTitle("Bau Optimistic Messages");
    await expect(messages(page)).toHaveCount(0);
  });

  test("a message is shown at once, then as sent", async ({ page }) => {
    await send(page, "hello");
    // Before the server answers, after one second
    await expect(messages(page)).toHaveText(["hello (Sending...)"]);
    await expect(page.getByLabel("Message")).toHaveValue("");
    await expect(messages(page)).toHaveText(["hello"]);
  });

  test("a message not sent is removed, with an error", async ({ page }) => {
    await send(page, "hello");
    await expect(messages(page)).toHaveText(["hello"]);
    await send(page, "fail");
    await expect(messages(page)).toHaveText(["hello", "fail (Sending...)"]);
    await expect(page.getByRole("alert")).toHaveText("The message was not sent");
    await expect(messages(page)).toHaveText(["hello"]);
  });

  test("several messages are sent at once", async ({ page }) => {
    await send(page, "one");
    await send(page, "two");
    await expect(messages(page)).toHaveText(["one (Sending...)", "two (Sending...)"]);
    await expect(messages(page)).toHaveText(["one", "two"]);
  });

  test("the error goes away with the next message", async ({ page }) => {
    await send(page, "fail");
    await expect(page.getByRole("alert")).toBeVisible();
    await send(page, "hello");
    await expect(page.getByRole("alert")).toHaveCount(0);
    await expect(messages(page)).toHaveText(["hello"]);
  });

  test("an empty message is not sent", async ({ page }) => {
    await page.getByRole("button", { name: "Send" }).click();
    await expect(messages(page)).toHaveCount(0);
  });
});
