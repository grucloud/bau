import { describe, it, expect } from "vitest";
import { userEvent } from "vitest/browser";

import calendar from "../calendar";
import { context, mount, expectAccessible, itMeetsWcag } from "./helpers";

describe("calendar", () => {
  const { label } = context.bau.tags;
  const { Calendar } = calendar(context);

  // Each segment, day, month and year in the order of the locale, is set
  // with the arrow keys
  it("a date input, typed into with the keyboard", async () => {
    const el = mount(
      label("Start ", Calendar({ name: "start", min: "2020-01-01" }))
    );
    const input = el.querySelector("input");
    expect(input.type).toBe("date");
    await userEvent.tab();
    expect(document.activeElement).toBe(input);
    await userEvent.keyboard(
      "{ArrowUp}{ArrowRight}{ArrowUp}{ArrowRight}{ArrowUp}"
    );
    expect(input.value).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    await expectAccessible(el);
  });

  itMeetsWcag((design) => Calendar({ ...design, "aria-label": "Date" }));
});
