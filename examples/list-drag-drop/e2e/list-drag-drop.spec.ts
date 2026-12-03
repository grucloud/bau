import type { Page } from "@playwright/test";
import { test, expect } from "./fixtures";

const cards = (page: Page) => page.locator("ul > li");
const titles = (page: Page) => cards(page).locator("h1");
const card = (page: Page, title: string) =>
  cards(page).filter({ has: page.getByRole("heading", { name: title }) });

// Drop `title` just above or below the card `target`.
// locator.dragTo() jumps to the target in one move, and Chrome sometimes has
// not started the HTML5 drag yet, so no drop happens: move step by step.
const drag = async (
  page: Page,
  title: string,
  target: string,
  where: "above" | "below"
) => {
  const from = (await card(page, title).boundingBox())!;
  const to = (await card(page, target).boundingBox())!;
  const x = from.x + from.width / 2;
  await page.mouse.move(x, from.y + from.height / 2);
  await page.mouse.down();
  // A first small move starts the drag
  await page.mouse.move(x, from.y + from.height / 2 + 5, { steps: 2 });
  await page.mouse.move(
    to.x + to.width / 2,
    where == "above" ? to.y + 2 : to.y + to.height - 2,
    { steps: 10 }
  );
  await page.mouse.up();
};

test.describe("List Drag & Drop", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("./");
  });

  test("loads without JS errors", async ({ page }) => {
    await expect(page).toHaveTitle("Bau List Drag & Drop");
    await expect(titles(page)).toHaveText(["Card 1", "Card 2", "Card 3"]);
    for (const li of await cards(page).all()) {
      await expect(li).toHaveAttribute("draggable", "true");
    }
  });

  test("moves the first card to the end", async ({ page }) => {
    await drag(page, "Card 1", "Card 3", "below");
    await expect(titles(page)).toHaveText(["Card 2", "Card 3", "Card 1"]);
  });

  test("moves the last card to the top", async ({ page }) => {
    await drag(page, "Card 3", "Card 1", "above");
    await expect(titles(page)).toHaveText(["Card 3", "Card 1", "Card 2"]);
  });

  test("moves a card to the middle", async ({ page }) => {
    await drag(page, "Card 1", "Card 3", "above");
    await expect(titles(page)).toHaveText(["Card 2", "Card 1", "Card 3"]);
  });

  test("dropping a card at its place keeps the order", async ({ page }) => {
    await drag(page, "Card 2", "Card 2", "above");
    await expect(titles(page)).toHaveText(["Card 1", "Card 2", "Card 3"]);
  });

  test("several moves in a row", async ({ page }) => {
    await drag(page, "Card 1", "Card 3", "below");
    await expect(titles(page)).toHaveText(["Card 2", "Card 3", "Card 1"]);
    await drag(page, "Card 1", "Card 2", "above");
    await expect(titles(page)).toHaveText(["Card 1", "Card 2", "Card 3"]);
  });

  test("all cards stay visible after a drop", async ({ page }) => {
    await drag(page, "Card 1", "Card 3", "below");
    for (const li of await cards(page).all()) {
      await expect(li).toBeVisible();
      // Hidden with opacity while dragged
      await expect(li).toHaveCSS("opacity", "1");
    }
    await expect(page.locator("li.dragging")).toHaveCount(0);
  });

  test("a card dropped outside the list stays visible", async ({ page }) => {
    const list = (await page.locator("ul").boundingBox())!;
    const from = (await card(page, "Card 2").boundingBox())!;
    const viewport = page.viewportSize()!;

    await page.mouse.move(from.x + from.width / 2, from.y + from.height / 2);
    await page.mouse.down();
    // Somewhere outside the list
    const outside =
      list.y + list.height + 20 < viewport.height
        ? { x: 10, y: list.y + list.height + 10 }
        : { x: list.x + list.width + 10, y: from.y };
    await page.mouse.move(outside.x, outside.y, { steps: 5 });
    await page.mouse.up();

    await expect(titles(page)).toHaveText(["Card 1", "Card 2", "Card 3"]);
    await expect(card(page, "Card 2")).toBeVisible();
    await expect(card(page, "Card 2")).toHaveCSS("opacity", "1");
    await expect(page.locator("li.dragging")).toHaveCount(0);
  });

  // A drop moves the elements of the cards: their inputs, with what was typed
  // and the focus, are the same elements
  test("the inputs keep their value after a drop", async ({ page }) => {
    for (const n of [1, 2, 3])
      await page.getByLabel(`Card ${n} note`).fill(`note ${n}`);

    await drag(page, "Card 1", "Card 3", "below");
    await expect(titles(page)).toHaveText(["Card 2", "Card 3", "Card 1"]);
    for (const n of [1, 2, 3])
      await expect(page.getByLabel(`Card ${n} note`)).toHaveValue(`note ${n}`);
  });

  // A mouse drag cannot keep the focus: the mouse down on the card moves it
  // to the page, before the drag. The drag events are sent here without it:
  // the input of the card moved keeps the focus.
  test("a focused input keeps the focus when its card moves", async ({ page }) => {
    const note = page.getByLabel("Card 1 note");
    await note.fill("note 1");
    await note.focus();

    const below = (await card(page, "Card 3").boundingBox())!;
    const dataTransfer = await page.evaluateHandle(() => new DataTransfer());
    // By id: hidden while dragged, the card has no heading to find it by
    const dragged = page.locator('li[id="1"]');
    await dragged.dispatchEvent("dragstart", { dataTransfer });
    await card(page, "Card 3").dispatchEvent("drop", {
      dataTransfer,
      clientY: below.y + below.height - 2,
    });
    await dragged.dispatchEvent("dragend", { dataTransfer });

    await expect(titles(page)).toHaveText(["Card 2", "Card 3", "Card 1"]);
    await expect(note).toBeFocused();
    await page.keyboard.type(" more");
    await expect(note).toHaveValue("note 1 more");
  });
});
