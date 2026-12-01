import type { Locator, Page } from "@playwright/test";
import { test, expect } from "./fixtures";

// The comment card of a user, e.g. comment(page, "amyrobson").
// The `has` locator must come from the page: built from a Locator scope it
// would be an absolute chain that never matches inside the card.
const comment = (scope: Page | Locator, username: string) => {
  const page = "goto" in scope ? scope : scope.page();
  return scope.locator(".comment", {
    has: page.locator("figcaption", { hasText: new RegExp(`^${username}$`) }),
  });
};
// The <li> holding a top-level comment and its replies
const thread = (page: Page, username: string) =>
  page
    .locator("ul.comments > li")
    .filter({ has: page.locator(":scope > .comment", { has: page.locator("figcaption", { hasText: new RegExp(`^${username}$`) }) }) });
const usernames = (scope: Locator) => scope.locator(".comment figcaption");
const score = (card: Locator) => card.locator("span").filter({ hasText: /^-?\d+$/ });
const NEW_REPLY = "Thanks! The drag feature will come next week.";

test.describe("Interactive Comments Section", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("./");
  });

  test("loads the comments without JS errors", async ({ page }) => {
    await expect(page).toHaveTitle(/Interactive Comments Section/);
    // Top-level comments sorted by score
    await expect(
      page.locator("ul.comments > li > .comment figcaption")
    ).toHaveText(["amyrobson", "maxblagun"]);
    await expect(usernames(thread(page, "maxblagun").locator("ul.replies"))).toHaveText([
      "ramsesmiron",
      "juliusomo",
    ]);
    await expect(score(comment(page, "amyrobson"))).toHaveText("12");
  });

  test("shows when each comment was posted", async ({ page }) => {
    await expect(page.locator(".comment time")).toHaveText([
      "1 month ago",
      "2 weeks ago",
      "1 week ago",
      "2 days ago",
    ]);
  });

  test("shows avatars, mentions and the 'you' badge", async ({ page }) => {
    for (const avatar of await page.locator(".comment figure img").all()) {
      expect(
        await avatar.evaluate((el: HTMLImageElement) => el.naturalWidth)
      ).toBeGreaterThan(0);
    }
    await expect(comment(page, "ramsesmiron").locator("a")).toHaveText("@maxblagun");
    await expect(page.locator(".you-badge")).toHaveCount(1);
    await expect(comment(page, "juliusomo").locator(".you-badge")).toHaveText("you");
    // Own comments can be edited and deleted, the others replied to
    await expect(comment(page, "juliusomo").getByRole("button", { name: "Edit" })).toBeVisible();
    await expect(comment(page, "juliusomo").getByRole("button", { name: "Delete" })).toBeVisible();
    await expect(comment(page, "amyrobson").getByRole("button", { name: "Reply" })).toBeVisible();
    await expect(comment(page, "amyrobson").getByRole("button", { name: "Delete" })).toHaveCount(0);
  });

  test("votes a comment up and down", async ({ page }) => {
    const amy = comment(page, "amyrobson");
    const up = amy.getByRole("button", { name: "+" });
    const down = amy.getByRole("button", { name: "−" });

    await up.click();
    await expect(score(amy)).toHaveText("13");
    await expect(up).toBeDisabled();
    await expect(down).toBeEnabled();

    await down.click();
    await expect(score(amy)).toHaveText("12");
    await expect(down).toBeDisabled();
    await expect(up).toBeEnabled();
  });

  test("replies to a comment", async ({ page }) => {
    const amyThread = thread(page, "amyrobson");
    await comment(page, "amyrobson").getByRole("button", { name: "Reply" }).click();
    const replyForm = amyThread.locator("form.reply");
    await replyForm.getByPlaceholder("Insert a comment").fill(NEW_REPLY);
    await replyForm.getByRole("button", { name: "SEND" }).click();

    await expect(replyForm).toHaveCount(0);
    const reply = comment(amyThread.locator("ul.replies"), "juliusomo");
    await expect(reply.locator(".content")).toHaveText(`@amyrobson ${NEW_REPLY}`);
    await expect(reply.locator(".you-badge")).toHaveText("you");
    await expect(reply.locator("time")).toHaveText("a few seconds ago");
    await expect(score(reply)).toHaveText("0");
  });

  test("an empty reply is not sent", async ({ page }) => {
    const amyThread = thread(page, "amyrobson");
    await comment(page, "amyrobson").getByRole("button", { name: "Reply" }).click();
    await amyThread.locator("form.reply").getByRole("button", { name: "SEND" }).click();

    await expect(amyThread.locator("form.reply")).toBeVisible();
    await expect(amyThread.locator("ul.replies > li")).toHaveCount(0);
  });

  test("the reply button toggles the reply form", async ({ page }) => {
    const replyButton = comment(page, "amyrobson").getByRole("button", { name: "Reply" });
    await replyButton.click();
    await expect(thread(page, "amyrobson").locator("form.reply")).toBeVisible();
    await replyButton.click();
    await expect(thread(page, "amyrobson").locator("form.reply")).toHaveCount(0);
  });

  test("edits an own comment", async ({ page }) => {
    const own = comment(page, "juliusomo");
    await own.getByRole("button", { name: "Edit" }).click();
    const textarea = own.locator("textarea");
    await expect(textarea).toHaveValue(/^I couldn't agree more/);

    await textarea.fill("Edited: agreed!");
    await own.getByRole("button", { name: "UPDATE" }).click();

    await expect(comment(page, "juliusomo").locator(".content")).toHaveText(
      "@ramsesmiron Edited: agreed!"
    );
    await expect(comment(page, "juliusomo").locator("textarea")).toHaveCount(0);
  });

  test("cancelling the delete dialog keeps the comment", async ({ page }) => {
    await comment(page, "juliusomo").getByRole("button", { name: "Delete" }).click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("heading")).toHaveText("Delete comment");

    await dialog.getByRole("button", { name: "NO, CANCEL" }).click();
    await expect(dialog).toBeHidden();
    await expect(comment(page, "juliusomo")).toBeVisible();
  });

  test("deletes an own comment", async ({ page }) => {
    await comment(page, "juliusomo").getByRole("button", { name: "Delete" }).click();
    await page.getByRole("dialog").getByRole("button", { name: "YES, DELETE" }).click();

    await expect(comment(page, "juliusomo")).toHaveCount(0);
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect(usernames(thread(page, "maxblagun").locator("ul.replies"))).toHaveText([
      "ramsesmiron",
    ]);
  });

  test("deletes a reply just posted", async ({ page }) => {
    const amyThread = thread(page, "amyrobson");
    await comment(page, "amyrobson").getByRole("button", { name: "Reply" }).click();
    await amyThread.getByPlaceholder("Insert a comment").fill(NEW_REPLY);
    await amyThread.getByRole("button", { name: "SEND" }).click();
    const reply = comment(amyThread.locator("ul.replies"), "juliusomo");
    await expect(reply).toBeVisible();

    await reply.getByRole("button", { name: "Delete" }).click();
    await page.getByRole("dialog").getByRole("button", { name: "YES, DELETE" }).click();
    await expect(amyThread.locator("ul.replies > li")).toHaveCount(0);
  });
});
