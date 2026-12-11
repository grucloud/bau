import { describe, it, expect, vi } from "vitest";
import { userEvent } from "vitest/browser";

import form from "../form";
import { context, mount, expectAccessible } from "./helpers";

describe("form", () => {
  const { label, input, button, h1 } = context.bau.tags;
  const { Form } = form(context);

  it("a form submitted with Enter in a field", async () => {
    const onsubmit = vi.fn((event) => event.preventDefault());
    const el = mount(
      Form(
        { onsubmit, "aria-label": "Login" },
        h1("Login"),
        label("Email ", input({ name: "email", type: "email" })),
        button("Login")
      )
    );
    expect(el.tagName).toBe("FORM");
    await userEvent.tab();
    await userEvent.keyboard("a@b.c{Enter}");
    expect(onsubmit).toHaveBeenCalledOnce();
    expect(el.elements.email.value).toBe("a@b.c");
    await expectAccessible(el);
  });
});
